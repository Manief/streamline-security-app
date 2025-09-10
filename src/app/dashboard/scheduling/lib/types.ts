
export interface Site {
  id: string; // Firestore document ID
  name: string;
  requirements: ShiftRequirement[];
}

export interface ShiftRequirement {
  shiftType: 'Day' | 'Night' | 'Evening' | string;
  time: string;
  required: number;
}

export interface Officer {
  id: string;
  name: string;
  grade: 'A' | 'B' | 'C' | 'D' | 'E' | 'Manager';
  role: string;
  shifts: string[];
}
