
export enum UserRole {
  PATIENT = 'PATIENT',
  STAFF = 'STAFF',
  ADMIN = 'ADMIN'
}

export enum TokenStatus {
  WAITING = 'WAITING',
  NEXT = 'NEXT',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  DELAYED = 'DELAYED',
  NO_SHOW = 'NO_SHOW'
}

export enum QueueLoad {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface Hospital {
  id: string;
  name: string;
  location: string;
  specialties: string[];
  queueLoad: QueueLoad;
  imageUrl: string;
}

export interface Department {
  id: string;
  name: string;
  hospitalId: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  departmentId: string;
  hospitalId: string;
}

export interface Token {
  id: string;
  number: string;
  patientName: string;
  hospitalName: string;
  doctorName: string;
  department: string;
  estimatedWait: number; // in minutes
  status: TokenStatus;
  position: number;
}

export interface AppState {
  theme: 'light' | 'dark';
  role: UserRole | null;
  user: any | null;
  activeToken: Token | null;
  notifications: string[];
}
