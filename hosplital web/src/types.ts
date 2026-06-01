/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide icon name
  bannerImage: string;
  treatments: string[];
  services: string[];
  diagnosticOffering: string[];
  symptomsTreated: string[];
  headOfDept: string;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  departmentId: string;
  image: string;
  bio: string;
  rating: number;
  patients: number;
  experience: number; // years
  availability: {
    days: string[];
    slots: string[];
  };
  education: string;
  contactEmail: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  departmentId: string;
  departmentName: string;
  date: string;
  time: string;
  symptoms: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  insuranceProvider?: string;
  createdAt: string;
}

export interface LabTest {
  id: string;
  name: string;
  category: 'blood' | 'imaging' | 'cardiac' | 'general';
  description: string;
  price: number;
  preparation: string;
  duration: string; // e.g. "20 mins"
}

export interface TestBooking {
  id: string;
  patientId: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  testId: string;
  testName: string;
  date: string;
  time: string;
  mode: 'clinic' | 'home'; // home collection vs in-clinic
  homeAddress?: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  resultReport?: string;
  createdAt: string;
}

export interface LabResultItem {
  key: string;
  value: string;
  referenceRange: string;
  status: 'normal' | 'high' | 'low';
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  date: string;
  type: 'Lab Report' | 'Prescription' | 'Clinical Notes' | 'Discharge Summary';
  title: string;
  doctorName: string;
  departmentName: string;
  diagnosis: string;
  notes: string;
  prescriptionItems?: { medication: string; dosage: string; frequency: string; duration: string }[];
  labResults?: LabResultItem[];
  pdfSimulatedUrl?: string;
}

export interface ChatMessage {
  id: string;
  patientId: string;
  doctorId: string;
  sender: 'patient' | 'doctor';
  content: string;
  timestamp: string;
  doctorName: string;
}

export interface PatientUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  bloodGroup: string;
  address?: string;
  insuranceId?: string;
}
