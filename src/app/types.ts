// src/types.ts - ALL TYPES IN ONE FILE

export type UserRole = 'patient' | 'doctor' | 'assistant' | 'admin' | 'super_admin';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone: string;
  profileImage?: string;
  createdAt: string;
}

export interface Doctor extends User {
  role: 'doctor';
  specialty: string;
  experience: number;
  fees: number;
  qualification: string;
  clinicAddress: string;
  availableDays: string[];
  availableTime: { start: string; end: string };
  rating: number;
  totalPatients: number;
  clinicName: string;
}

export interface Patient extends User {
  role: 'patient';
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  bloodGroup?: string;
  allergies?: string[];
  medicalHistory: MedicalRecord[];
}

export interface Assistant extends User {
  role: 'assistant';
  assignedDoctorId: string;
  permissions: string[];
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  doctorId: string;
  diagnosis: string;
  prescription: Prescription[];
  reports: Report[];
  notes: string;
  date: string;
  isShared: boolean;
}

export interface Prescription {
  id: string;
  medicine: string;
  dosage: string;
  duration: string;
  instructions: string;
  prescribedBy: string;
  date: string;
  refillCount: number;
}

export interface Report {
  id: string;
  name: string;
  type: 'lab' | 'imaging' | 'other';
  fileData: string;
  uploadedBy: string;
  date: string;
  isVerified: boolean;
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientId: string;
  assistantId?: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'verified';
  paymentStatus: 'pending' | 'paid' | 'verified';
  paymentAmount: number;
  paymentMethod?: string;
  paymentVerification?: string;
  symptoms: string;
  notes: string;
  createdAt: string;
}

export interface Clinic {
  id: string;
  doctorId: string;
  name: string;
  address: string;
  phone: string;
  timings: string;
  isActive: boolean;
}

export interface Payment {
  id: string;
  appointmentId: string;
  patientId: string;
  doctorId: string;
  amount: number;
  status: 'pending' | 'paid' | 'verified' | 'failed';
  method: 'cash' | 'card' | 'online';
  transactionId?: string;
  verifiedBy?: string;
  date: string;
}

export interface AppData {
  users: User[];
  doctors: Doctor[];
  patients: Patient[];
  assistants: Assistant[];
  appointments: Appointment[];
  clinics: Clinic[];
  payments: Payment[];
  medicalRecords: MedicalRecord[];
}