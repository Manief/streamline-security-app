
import type { Site, Officer } from './types';

// This data can be used as a fallback or for development.
// For production, the app now fetches site data from Firestore.
export const sampleSites: Site[] = [
  {
    id: 'corporate-hq',
    name: 'Corporate HQ',
    requirements: [
      { shiftType: 'Day', time: '06:00-18:00', required: 2 },
      { shiftType: 'Night', time: '18:00-06:00', required: 3 },
    ],
  },
  {
    id: 'warehouse-alpha',
    name: 'Warehouse Alpha',
    requirements: [
      { shiftType: 'Day', time: '07:00-19:00', required: 4 },
      { shiftType: 'Night', time: '19:00-07:00', required: 4 },
    ],
  },
  {
    id: 'downtown-retail',
    name: 'Downtown Retail Center',
    requirements: [
      { shiftType: 'Day', time: '08:00-20:00', required: 5 },
      { shiftType: 'Night', time: '20:00-08:00', required: 2 },
    ],
  },
   {
    id: 'eagle-eye-logistics',
    name: 'Eagle Eye Logistics',
    requirements: [
      { shiftType: 'Day', time: '06:00-18:00', required: 3 },
      { shiftType: 'Night', time: '18:00-06:00', required: 3 },
    ],
  },
  {
    id: 'silverlake-data-center',
    name: 'Silverlake Data Center',
    requirements: [
      { shiftType: 'Day', time: '00:00-12:00', required: 5 },
      { shiftType: 'Night', time: '12:00-00:00', required: 5 },
    ],
  },
];


export const sampleOfficers: Officer[] = [
  { id: 'S001', name: 'John Smith', grade: 'A', role: 'Supervisor', shifts: [] },
  { id: 'S002', name: 'Jane Doe', grade: 'B', role: 'Access Controller', shifts: [] },
  { id: 'S003', name: 'Peter Jones', grade: 'C', role: 'Patroller', shifts: [] },
  { id: 'S004', name: 'Mary Williams', grade: 'B', role: 'CCTV Operator', shifts: [] },
  { id: 'S005', name: 'David Brown', grade: 'C', role: 'Patroller', shifts: [] },
  { id: 'S006', name: 'Susan Davis', grade: 'A', role: 'Site Manager', shifts: [] },
  { id: 'S007', name: 'Michael Miller', grade: 'D', role: 'Armed Response', shifts: [] },
  { id: 'S008', name: 'Linda Wilson', grade: 'C', role: 'Access Controller', shifts: [] },
  { id: 'S009', name: 'Robert Moore', grade: 'B', role: 'Dog Handler', shifts: [] },
  { id: 'S010', name: 'Karen Taylor', grade: 'B', role: 'Supervisor', shifts: [] },
];
