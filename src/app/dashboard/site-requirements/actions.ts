'use server';

import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import type { SiteRequirements } from './lib/types';

export async function saveSiteRequirements(data: SiteRequirements) {
  if (!data.name) {
    return { success: false, error: 'Site name is required.' };
  }

  try {
    const docRef = await addDoc(collection(db, 'sites'), {
      ...data,
      createdAt: new Date(),
    });
    console.log('Site requirements saved with ID: ', docRef.id);
    return { success: true, docId: docRef.id };
  } catch (error) {
    console.error('Error saving site requirements: ', error);
    return { success: false, error: 'Failed to save site requirements.' };
  }
}
