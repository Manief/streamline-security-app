'use server';

import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, limit } from 'firebase/firestore';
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
    const rostersList = rosterSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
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
      return { name: "Your Company", clients: [] };
    }

    const companyDoc = querySnapshot.docs[0];
    const companyData = companyDoc.data() as Omit<CompanyProfile, 'id'>;
    
    return {
      name: companyData.companyName || "Your Company",
      clients: companyData.clients ? companyData.clients.map(client => client.clientName) : [],
    };
  } catch (error) {
    console.error("Error fetching company setup: ", error);
    return { name: "Your Company", clients: [] };
  }
}
