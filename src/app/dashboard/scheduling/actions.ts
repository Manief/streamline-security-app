
'use server';

import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, limit, Timestamp } from 'firebase/firestore';
import type { Site, Officer } from './lib/types';
import type { CompanyProfile } from '../company-setup/lib/types';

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

export async function getSites(): Promise<Site[]> {
    try {
        const sitesCollection = collection(db, 'sites');
        const siteSnapshot = await getDocs(sitesCollection);
        const sitesList = siteSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Site));
        return sitesList;
    } catch (error) {
        console.error("Error fetching sites: ", error);
        return []; // Return an empty array in case of an error
    }
}


export async function getRosters() {
  try {
    const rostersCollection = collection(db, 'rosters');
    const rosterSnapshot = await getDocs(rostersCollection);
    const rostersList = rosterSnapshot.docs.map(doc => {
      const data = doc.data();
      // Firestore timestamps are not serializable for Client Components.
      // We need to convert it to a plain object.
      const createdAt = data.createdAt as Timestamp;
      return {
        id: doc.id,
        ...data,
        createdAt: {
          seconds: createdAt.seconds,
          nanoseconds: createdAt.nanoseconds
        }
      };
    });
    return rostersList;
  } catch (error) {
    console.error("Error fetching rosters: ", error);
    return [];
  }
}

export async function getCompanySetup() {
  try {
    const q = query(collection(db, "company_profile"), limit(1));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      console.log("No company profile found.");
      return null;
    }

    const companyDoc = querySnapshot.docs[0];
    const companyData = companyDoc.data();

    // The data fetched from firestore is not a plain object and cannot be passed to client components
    // It needs to be serialized.
    const sanitizedData: { [key: string]: any } = {};
    for (const key in companyData) {
      const value = companyData[key];
      if (value instanceof Timestamp) {
        // Skipping timestamps for now as they are not directly used in the form
        // and cause serialization issues. If you need them, convert to string or number.
        continue;
      }
      sanitizedData[key] = value;
    }
    
    return {
      name: companyData.companyName || "Your Company",
      ...sanitizedData
    };
  } catch (error) {
    console.error("Error fetching company setup: ", error);
    return { name: "Your Company", clients: [] };
  }
}
