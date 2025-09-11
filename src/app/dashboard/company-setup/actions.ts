
'use server';

import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, limit, updateDoc, doc } from 'firebase/firestore';
import type { CompanyProfile } from './lib/types';

export async function saveCompanyProfile(data: Omit<CompanyProfile, 'id'>) {
  if (!data.companyName) {
    return { success: false, error: 'Company name is required.' };
  }

  try {
    const profileCollection = collection(db, 'company_profile');
    const q = query(profileCollection, limit(1));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      // Update existing document
      const docRef = querySnapshot.docs[0].ref;
      await updateDoc(docRef, {
        ...data,
        updatedAt: new Date(),
      });
      console.log('Company profile updated with ID: ', docRef.id);
      return { success: true, docId: docRef.id };
    } else {
      // Add new document
      const docRef = await addDoc(profileCollection, {
        ...data,
        createdAt: new Date(),
      });
      console.log('Company profile saved with ID: ', docRef.id);
      return { success: true, docId: docRef.id };
    }
  } catch (error) {
    console.error('Error saving company profile: ', error);
    return { success: false, error: 'Failed to save company profile to the database.' };
  }
}
