// src/lib/data.ts - COMPLETE DATA + STORAGE LOGIC

import { AppData, Doctor, Patient, Appointment, User, Payment, MedicalRecord } from '@/types';

// ============ INITIAL JSON DATA ============
export const INITIAL_DATA: AppData = {
  users: [
    {
      id: 'user1',
      name: 'Dr. Ahmed Khan',
      email: 'ahmed@doctor.com',
      password: 'doctor123',
      role: 'doctor',
      phone: '0300-1234567',
      profileImage: '/doctor1.jpg',
      createdAt: new Date().toISOString()
    },
    {
      id: 'user2',
      name: 'Dr. Fatima Ali',
      email: 'fatima@doctor.com',
      password: 'doctor123',
      role: 'doctor',
      phone: '0300-7654321',
      profileImage: '/doctor2.jpg',
      createdAt: new Date().toISOString()
    },
    {
      id: 'user3',
      name: 'Ali Raza',
      email: 'ali@patient.com',
      password: 'patient123',
      role: 'patient',
      phone: '0312-3456789',
      createdAt: new Date().toISOString()
    },
    {
      id: 'user4',
      name: 'Sara Ahmed',
      email: 'sara@assistant.com',
      password: 'assistant123',
      role: 'assistant',
      phone: '0321-9876543',
      createdAt: new Date().toISOString()
    },
    {
      id: 'user5',
      name: 'Admin User',
      email: 'admin@hub.com',
      password: 'admin123',
      role: 'admin',
      phone: '0300-5555555',
      createdAt: new Date().toISOString()
    },
    {
      id: 'user6',
      name: 'Super Admin',
      email: 'super@hub.com',
      password: 'super123',
      role: 'super_admin',
      phone: '0300-6666666',
      createdAt: new Date().toISOString()
    }
  ],

  doctors: [
    {
      id: 'doc1',
      name: 'Dr. Ahmed Khan',
      email: 'ahmed@doctor.com',
      password: 'doctor123',
      role: 'doctor',
      phone: '0300-1234567',
      profileImage: '/doctor1.jpg',
      createdAt: new Date().toISOString(),
      specialty: 'Cardiology',
      experience: 15,
      fees: 2500,
      qualification: 'MBBS, FCPS (Cardiology)',
      clinicAddress: '123 Main Street, Lahore',
      availableDays: ['Monday', 'Wednesday', 'Friday'],
      availableTime: { start: '09:00', end: '17:00' },
      rating: 4.8,
      totalPatients: 150,
      clinicName: 'Heart Care Clinic'
    },
    {
      id: 'doc2',
      name: 'Dr. Fatima Ali',
      email: 'fatima@doctor.com',
      password: 'doctor123',
      role: 'doctor',
      phone: '0300-7654321',
      profileImage: '/doctor2.jpg',
      createdAt: new Date().toISOString(),
      specialty: 'Dermatology',
      experience: 10,
      fees: 2000,
      qualification: 'MBBS, FCPS (Dermatology)',
      clinicAddress: '456 Garden Town, Lahore',
      availableDays: ['Tuesday', 'Thursday', 'Saturday'],
      availableTime: { start: '10:00', end: '18:00' },
      rating: 4.9,
      totalPatients: 100,
      clinicName: 'Skin & Beauty Clinic'
    }
  ],

  patients: [
    {
      id: 'pat1',
      name: 'Ali Raza',
      email: 'ali@patient.com',
      password: 'patient123',
      role: 'patient',
      phone: '0312-3456789',
      createdAt: new Date().toISOString(),
      age: 35,
      gender: 'Male',
      address: '789 Model Town, Lahore',
      bloodGroup: 'B+',
      allergies: ['Penicillin', 'Dust'],
      medicalHistory: [
        {
          id: 'mh1',
          patientId: 'pat1',
          doctorId: 'doc1',
          diagnosis: 'Hypertension',
          prescription: [
            {
              id: 'pre1',
              medicine: 'Losartan',
              dosage: '50mg',
              duration: '2 months',
              instructions: 'Take once daily',
              prescribedBy: 'doc1',
              date: new Date().toISOString(),
              refillCount: 2
            }
          ],
          reports: [
            {
              id: 'rep1',
              name: 'Blood Test Report',
              type: 'lab',
              fileData: 'base64_data_here',
              uploadedBy: 'pat1',
              date: new Date().toISOString(),
              isVerified: true
            }
          ],
          notes: 'Blood pressure under control',
          date: new Date().toISOString(),
          isShared: true
        }
      ]
    }
  ],

  assistants: [
    {
      id: 'ass1',
      name: 'Sara Ahmed',
      email: 'sara@assistant.com',
      password: 'assistant123',
      role: 'assistant',
      phone: '0321-9876543',
      createdAt: new Date().toISOString(),
      assignedDoctorId: 'doc1',
      permissions: ['view_appointments', 'book_appointments', 'verify_payments']
    }
  ],

  appointments: [
    {
      id: 'app1',
      doctorId: 'doc1',
      patientId: 'pat1',
      assistantId: 'ass1',
      date: new Date(Date.now() + 86400000).toISOString(),
      time: '10:00 AM',
      status: 'confirmed',
      paymentStatus: 'paid',
      paymentAmount: 2500,
      paymentMethod: 'cash',
      paymentVerification: 'verified_by_assistant',
      symptoms: 'Chest pain, shortness of breath',
      notes: 'Patient needs ECG',
      createdAt: new Date().toISOString()
    }
  ],

  clinics: [
    {
      id: 'clinic1',
      doctorId: 'doc1',
      name: 'Heart Care Clinic',
      address: '123 Main Street, Lahore',
      phone: '042-1234567',
      timings: '9:00 AM - 5:00 PM',
      isActive: true
    },
    {
      id: 'clinic2',
      doctorId: 'doc2',
      name: 'Skin & Beauty Clinic',
      address: '456 Garden Town, Lahore',
      phone: '042-7654321',
      timings: '10:00 AM - 6:00 PM',
      isActive: true
    }
  ],

  payments: [
    {
      id: 'pay1',
      appointmentId: 'app1',
      patientId: 'pat1',
      doctorId: 'doc1',
      amount: 2500,
      status: 'verified',
      method: 'cash',
      transactionId: 'TXN123456',
      verifiedBy: 'ass1',
      date: new Date().toISOString()
    }
  ],

  medicalRecords: [
    {
      id: 'mr1',
      patientId: 'pat1',
      doctorId: 'doc1',
      diagnosis: 'Hypertension',
      prescription: [
        {
          id: 'pre1',
          medicine: 'Losartan',
          dosage: '50mg',
          duration: '2 months',
          instructions: 'Take once daily',
          prescribedBy: 'doc1',
          date: new Date().toISOString(),
          refillCount: 2
        }
      ],
      reports: [
        {
          id: 'rep1',
          name: 'Blood Test Report',
          type: 'lab',
          fileData: 'base64_data_here',
          uploadedBy: 'pat1',
          date: new Date().toISOString(),
          isVerified: true
        }
      ],
      notes: 'Blood pressure under control',
      date: new Date().toISOString(),
      isShared: true
    }
  ]
};

// ============ STORAGE FUNCTIONS ============
const STORAGE_KEY = 'doctor_hub_data';

// Get data
export const getData = (): AppData => {
  if (typeof window === 'undefined') return INITIAL_DATA;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
      return INITIAL_DATA;
    }
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error reading data:', error);
    return INITIAL_DATA;
  }
};

// Save data
export const saveData = (data: AppData): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data:', error);
  }
};

// Generate ID
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
};

// ============ CRUD OPERATIONS ============

// Users
export const getUsers = (): User[] => getData().users;
export const addUser = (user: User): User => {
  const data = getData();
  data.users.push(user);
  saveData(data);
  return user;
};

// Doctors
export const getDoctors = (): Doctor[] => getData().doctors;
export const addDoctor = (doctor: Doctor): Doctor => {
  const data = getData();
  data.doctors.push(doctor);
  saveData(data);
  return doctor;
};
export const updateDoctor = (id: string, updates: Partial<Doctor>): Doctor | null => {
  const data = getData();
  const index = data.doctors.findIndex(d => d.id === id);
  if (index === -1) return null;
  data.doctors[index] = { ...data.doctors[index], ...updates };
  saveData(data);
  return data.doctors[index];
};
export const deleteDoctor = (id: string): boolean => {
  const data = getData();
  data.doctors = data.doctors.filter(d => d.id !== id);
  saveData(data);
  return true;
};

// Patients
export const getPatients = (): Patient[] => getData().patients;
export const addPatient = (patient: Patient): Patient => {
  const data = getData();
  data.patients.push(patient);
  saveData(data);
  return patient;
};
export const updatePatient = (id: string, updates: Partial<Patient>): Patient | null => {
  const data = getData();
  const index = data.patients.findIndex(p => p.id === id);
  if (index === -1) return null;
  data.patients[index] = { ...data.patients[index], ...updates };
  saveData(data);
  return data.patients[index];
};

// Appointments
export const getAppointments = (): Appointment[] => getData().appointments;
export const addAppointment = (appointment: Appointment): Appointment => {
  const data = getData();
  data.appointments.push(appointment);
  saveData(data);
  return appointment;
};
export const updateAppointment = (id: string, updates: Partial<Appointment>): Appointment | null => {
  const data = getData();
  const index = data.appointments.findIndex(a => a.id === id);
  if (index === -1) return null;
  data.appointments[index] = { ...data.appointments[index], ...updates };
  saveData(data);
  return data.appointments[index];
};
export const deleteAppointment = (id: string): boolean => {
  const data = getData();
  data.appointments = data.appointments.filter(a => a.id !== id);
  saveData(data);
  return true;
};

// Payments
export const getPayments = (): Payment[] => getData().payments;
export const addPayment = (payment: Payment): Payment => {
  const data = getData();
  data.payments.push(payment);
  saveData(data);
  return payment;
};
export const verifyPayment = (id: string, verifiedBy: string): Payment | null => {
  const data = getData();
  const index = data.payments.findIndex(p => p.id === id);
  if (index === -1) return null;
  data.payments[index].status = 'verified';
  data.payments[index].verifiedBy = verifiedBy;
  saveData(data);
  return data.payments[index];
};

// Medical Records
export const getMedicalRecords = (patientId?: string): MedicalRecord[] => {
  const data = getData();
  if (patientId) {
    return data.medicalRecords.filter(r => r.patientId === patientId);
  }
  return data.medicalRecords;
};
export const addMedicalRecord = (record: MedicalRecord): MedicalRecord => {
  const data = getData();
  data.medicalRecords.push(record);
  saveData(data);
  return record;
};
export const shareMedicalRecord = (id: string): MedicalRecord | null => {
  const data = getData();
  const index = data.medicalRecords.findIndex(r => r.id === id);
  if (index === -1) return null;
  data.medicalRecords[index].isShared = true;
  saveData(data);
  return data.medicalRecords[index];
};

// Dashboard Stats
export const getDashboardStats = () => {
  const data = getData();
  const today = new Date().toDateString();
  
  const todayAppointments = data.appointments.filter(
    a => new Date(a.date).toDateString() === today
  );

  const pendingPayments = data.payments.filter(p => p.status === 'pending');
  const verifiedPayments = data.payments.filter(p => p.status === 'verified');

  return {
    totalDoctors: data.doctors.length,
    totalPatients: data.patients.length,
    totalAppointments: data.appointments.length,
    todayAppointments: todayAppointments.length,
    pendingAppointments: data.appointments.filter(a => a.status === 'pending').length,
    pendingPayments: pendingPayments.length,
    verifiedPayments: verifiedPayments.length,
    totalRevenue: data.payments
      .filter(p => p.status === 'verified')
      .reduce((sum, p) => sum + p.amount, 0)
  };
};

// Search Functions
export const searchDoctors = (query: string): Doctor[] => {
  const doctors = getDoctors();
  return doctors.filter(d => 
    d.name.toLowerCase().includes(query.toLowerCase()) ||
    d.specialty.toLowerCase().includes(query.toLowerCase()) ||
    d.clinicAddress.toLowerCase().includes(query.toLowerCase())
  );
};

export const searchPatients = (query: string): Patient[] => {
  const patients = getPatients();
  return patients.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.email.toLowerCase().includes(query.toLowerCase())
  );
};