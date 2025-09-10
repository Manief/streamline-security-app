
'use server';

import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import type { CompanyProfile } from './lib/types';

export async function saveCompanyProfile(data: Omit<CompanyProfile, 'id'>) {
  if (!data.companyName) {
    return { success: false, error: 'Company name is required.' };
  }

  try {
    // In a real app with auth, you'd likely use a specific doc ID, e.g., user's company ID
    const docRef = await addDoc(collection(db, 'company_profile'), {
      ...data,
      createdAt: new Date(),
    });
    console.log('Company profile saved with ID: ', docRef.id);
    return { success: true, docId: docRef.id };
  } catch (error) {
    console.error('Error saving company profile: ', error);
    return { success: false, error: 'Failed to save company profile to the database.' };
  }
}
