
export interface Client {
    id: string;
    clientName: string;
    clientAddress: string;
    contactName: string;
    title: string;
    contactNumber: string;
}

export interface CompanyProfile {
    id: string; // Firestore document ID
    companyName: string;
    registrationNumber: string;
    vatNumber: string;
    sarsNumber: string;
    uifNumber: string;
    sdlNumber: string;
    providentFundNumber: string;
    psiraNumber: string;
    compensationFundNumber: string;
    cidbNumber: string;
    bbbeeLevel: string;
    clients: Client[];
}
