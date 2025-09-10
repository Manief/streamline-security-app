'use server';

import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import type { Site, Officer } from './lib/types';

interface RosterData {
    site: Site;
    officers: Officer[];
}

export async function saveRosterToFirestore(rosterData: RosterData) {
  try {
    const docRef = await addDoc(collection(db, 'rosters'), {
        siteName: rosterData.site.name,
        siteId: rosterData.site.id,
        // In a real app, you would store the full schedule details
        // For now, we'll just store the list of assigned officers
        assignedOfficerIds: rosterData.officers.map(o => o.id),
        createdAt: new Date(),
    });
    console.log('Roster saved with ID: ', docRef.id);
    return { success: true, docId: docRef.id };
  } catch (error) {
    console.error('Error saving roster: ', error);
    return { success: false, error: 'Failed to save roster.' };
  }
}
