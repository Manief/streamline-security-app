
export interface Site {
  id: number;
  name: string;
  requirements: ShiftRequirement[];
}

export interface ShiftRequirement {
  shiftType: 'Day' | 'Night';
  time: string;
  required: number;
}

export interface Officer {
  id: string;
  name: string;
  grade: 'A' | 'B' | 'C' | 'D';
}
