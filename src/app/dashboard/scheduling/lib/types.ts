
export interface Site {
  id: string; // Firestore document ID
  name: string;
  requirements: ShiftRequirement[];
}

export interface ShiftRequirement {
  shiftType: 'Day' | 'Night' | 'Evening';
  time: string;
  required: number;
}

export interface Officer {
  id: string;
  name: string;
  grade: 'A' | 'B' | 'C' | 'D';
}
