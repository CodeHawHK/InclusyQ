
import { Hospital, QueueLoad, Doctor, Department, Token, TokenStatus } from '../types';

export const HOSPITALS: Hospital[] = [
  {
    id: 'h1',
    name: 'City General Hospital',
    location: 'Downtown Core',
    specialties: ['General Medicine', 'Cardiology', 'Pediatrics'],
    queueLoad: QueueLoad.HIGH,
    imageUrl: 'https://picsum.photos/seed/hosp1/600/400'
  },
  {
    id: 'h2',
    name: 'Wellness Specialty Center',
    location: 'North Suburbs',
    specialties: ['Orthopedics', 'Dermatology', 'Neurology'],
    queueLoad: QueueLoad.LOW,
    imageUrl: 'https://picsum.photos/seed/hosp2/600/400'
  },
  {
    id: 'h3',
    name: 'Grace Medical Institute',
    location: 'West Riverside',
    specialties: ['Ophthalmology', 'ENT', 'Gynecology'],
    queueLoad: QueueLoad.MEDIUM,
    imageUrl: 'https://picsum.photos/seed/hosp3/600/400'
  }
];

export const DEPARTMENTS: Department[] = [
  { id: 'd1', name: 'Cardiology', hospitalId: 'h1' },
  { id: 'd2', name: 'Pediatrics', hospitalId: 'h1' },
  { id: 'd3', name: 'Orthopedics', hospitalId: 'h2' },
  { id: 'd4', name: 'Neurology', hospitalId: 'h2' },
  { id: 'd5', name: 'ENT', hospitalId: 'h3' }
];

export const DOCTORS: Doctor[] = [
  { id: 'doc1', name: 'Dr. Sarah Mitchell', specialty: 'Cardiology', departmentId: 'd1', hospitalId: 'h1' },
  { id: 'doc2', name: 'Dr. James Wilson', specialty: 'Pediatrics', departmentId: 'd2', hospitalId: 'h1' },
  { id: 'doc3', name: 'Dr. Elena Rodriguez', specialty: 'Orthopedics', departmentId: 'd3', hospitalId: 'h2' },
  { id: 'doc4', name: 'Dr. Michael Chen', specialty: 'Neurology', departmentId: 'd4', hospitalId: 'h2' },
  { id: 'doc5', name: 'Dr. David Kim', specialty: 'ENT', departmentId: 'd5', hospitalId: 'h3' }
];

export const INITIAL_QUEUE: Token[] = [
  {
    id: 't1',
    number: 'C-104',
    patientName: 'John Doe',
    hospitalName: 'City General Hospital',
    doctorName: 'Dr. Sarah Mitchell',
    department: 'Cardiology',
    estimatedWait: 15,
    status: TokenStatus.WAITING,
    position: 4
  },
  {
    id: 't2',
    number: 'C-101',
    patientName: 'Alice Smith',
    hospitalName: 'City General Hospital',
    doctorName: 'Dr. Sarah Mitchell',
    department: 'Cardiology',
    estimatedWait: 0,
    status: TokenStatus.IN_PROGRESS,
    position: 1
  },
  {
    id: 't3',
    number: 'C-102',
    patientName: 'Bob Johnson',
    hospitalName: 'City General Hospital',
    doctorName: 'Dr. Sarah Mitchell',
    department: 'Cardiology',
    estimatedWait: 5,
    status: TokenStatus.NEXT,
    position: 2
  }
];
