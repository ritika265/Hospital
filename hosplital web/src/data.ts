/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Department, Doctor, LabTest, MedicalRecord, ChatMessage } from './types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'dept-cardio',
    name: 'Cardiology',
    description: 'State-of-the-art cardiovascular care providing comprehensive diagnosis, prevention, treatment, and rehabilitation for complex heart diseases.',
    icon: 'Heart',
    bannerImage: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&q=80&w=1200',
    treatments: [
      'Coronary Angioplasty & Stenting',
      'Cardiac Resynchronization Therapy',
      'Valvular Heart Disease Repair',
      'Electrophysiology Studies (EP)',
      'Hypertension & Coronary Management'
    ],
    services: [
      '24/7 Abrupt Chest Pain Emergency Response',
      'Non-invasive Cardiac Imaging Center',
      'Advanced Outpatient Heart Failure Clinic',
      'Pediatric Cardiology Diagnostics'
    ],
    diagnosticOffering: [
      'Electrocardiogram (ECG)',
      'Echocardiogram (TTE/TEE)',
      'Cardiac Stress Testing',
      '24-Hour Holter Monitoring'
    ],
    symptomsTreated: [
      'Severe Chest tightness or pain',
      'Persistent breathlessness or palpitations',
      'Dizziness, fainting spells, or standard syncope',
      'Uncontrolled high blood pressure'
    ],
    headOfDept: 'Dr. Arthur Pendelton, FACC'
  },
  {
    id: 'dept-neuro',
    name: 'Neurology & Neurosurgery',
    description: 'Providing profound clinical care for structural disorders affecting the brain, spinal cord, nerves, and complex neurovascular pathways.',
    icon: 'Activity',
    bannerImage: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1200',
    treatments: [
      'Microvascular Brain Decompression',
      'Endovascular Stroke Interventions',
      'Comprehensive Epilepsy Management',
      'Minimally Invasive Spine Surgery',
      'Parkinson’s Deep Brain Stimulation (DBS)'
    ],
    services: [
      'Mechanical Thrombectomy Stroke Unit (24/7)',
      'Comprehensive Sleep Disorders Lab',
      'Neuro-Rehabilitation & Physical Therapy Unit',
      'Migraine and Chronic Headache Center'
    ],
    diagnosticOffering: [
      'Electroencephalography (EEG)',
      'High-Resolution MRI & Brain MRA',
      'Electromyography (EMG)',
      'Sleep Study (Polysomnogram)'
    ],
    symptomsTreated: [
      'Chronic debilitating migraines or sensory aura',
      'Sudden numbness, weakness, or loss of speech',
      'Focal or tonic-clonic seizures',
      'Tremors, gait imbalance, or progressive memory loss'
    ],
    headOfDept: 'Dr. Helena Vance, PhD, FAAN'
  },
  {
    id: 'dept-peds',
    name: 'Pediatrics & Neonatology',
    description: 'Compassionate, family-centered medical care for infants, growing children, and teenagers, staffed by leading pediatric clinicians and neonatologists.',
    icon: 'Baby',
    bannerImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200',
    treatments: [
      'Neonatal Intensive Care (Level IV NICU)',
      'Pediatric Asthma & Allergy Management',
      'Childhood Infectious Disease Care',
      'Developmental & Behavioral Tracking',
      'Pediatric Immunization Regimes'
    ],
    services: [
      'Postnatal Consultation and Well-Baby Checks',
      'Pediatric Emergency Ward (24/7)',
      'Childhood Nutrition & Obesity Consulting',
      'Pediatric Sports Medicine'
    ],
    diagnosticOffering: [
      'Pediatric Allergy Testing Panel',
      'Developmental Delay Milestones Assessment',
      'Pediatric Respiratory Spirometry',
      'Hearing and Vision Screenings'
    ],
    symptomsTreated: [
      'Persistent high fever or severe respiratory distress',
      'Atypical behavioral regressions or developmental delays',
      'Extreme childhood lethargy or dehydration',
      'Acute unexplained rashes or pain'
    ],
    headOfDept: 'Dr. Marcus Patel, MD, FAAP'
  },
  {
    id: 'dept-ortho',
    name: 'Orthopedics & Joint Care',
    description: 'Dedicated to restoring fluid physical mobility and strength through advanced joint reconstruction, arthroscopy, and spine corrective care.',
    icon: 'Shield',
    bannerImage: 'https://images.unsplash.com/photo-1530026405186-ed1ea0dc7a63?auto=format&fit=crop&q=80&w=1200',
    treatments: [
      'Robotic-Assisted Joint Replacements',
      'Arthroscopic ACL & Meniscus Reconstruction',
      'Complex Spinal Fusion and Decompression',
      'Advanced Pediatric Orthopedics',
      'Traumatic Fracture Fixation and Recovery'
    ],
    services: [
      'LifeCare Sports Medicine & Athletic Therapy',
      'Osteoarthritis Holistic Care Program',
      'Advanced Post-Tramatic Ortho-Rehab',
      'Custom Orthotics and Joint Bracing Support'
    ],
    diagnosticOffering: [
      'Digital Bone Mineral DXA Scans',
      'MSK High-Resolution Ultrasound',
      'Fluoroscopic Motion Assessments',
      'Joint Fluid Analysis (Aspiration)'
    ],
    symptomsTreated: [
      'Chronic orthopedic knee, hip, or shoulder distress',
      'Substantial joint stiffness or severe swelling',
      'Acute sports accidents, torn ligaments, or fractures',
      'Persistent backache or sciatica patterns'
    ],
    headOfDept: 'Dr. David Mercer, MD, FRCS'
  },
  {
    id: 'dept-onco',
    name: 'Oncology',
    description: 'Integrating state-of-the-art chemotherapy, immunotherapy, targeted therapy, and radiation oncology under one compassionate, multi-disciplinary tumor board.',
    icon: 'Users',
    bannerImage: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200',
    treatments: [
      'High-Precision Chemotherapy Protocols',
      'T-Cell & Anti-PD-1 Immunotherapies',
      'Stereotactic Body Radiotherapy (SBRT)',
      'Hormone & Kinase Targeted Treatments',
      'Comprehensive Surgical Oncology'
    ],
    services: [
      'Multi-Specialty Tumor Board Consultations',
      'Oncology Supportive and Palliative Care',
      'Precision Genetic Tumor Sequencing Center',
      'Survivorship Guidance and Physical Therapy'
    ],
    diagnosticOffering: [
      'Biopsy Pathological Examination',
      'Oncological Whole-Body PET/CT Scans',
      'Genetic Mutation & Cancer Biomarker Tests',
      'Tumor Marker Screening (PSA, CA-125, etc.)'
    ],
    symptomsTreated: [
      'Rapid, unintended weight loss with high fatigue',
      'Firm, enlarging lymph nodes or palpable skin lumps',
      'Persistent night sweats or unexplained prolonged fevers',
      'Marked skin moles changing outline or size'
    ],
    headOfDept: 'Dr. Kimberly Shaw, FACP'
  },
  {
    id: 'dept-general',
    name: 'General Medicine & Family Health',
    description: 'Serving as the anchor of LifeCare, focused on preventative screening, primary care diagnostics, complex systemic health, and routine physical wellness.',
    icon: 'Briefcase',
    bannerImage: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=1200',
    treatments: [
      'Chronic Disease Management (Diabetes, COPD)',
      'Executive Annual Wellness Screenings',
      'Adulthood Vaccination Programs',
      'Common Respiratory & Intestinal Infection Care',
      'Travel Medicine & Vital Guidance'
    ],
    services: [
      'Preventative Medicine and Annual Physicals',
      'In-Clinic General Diagnostic Assessments',
      'Telehealth Primary Care Consultations',
      'Nutritional Counseling & Mental Well-being'
    ],
    diagnosticOffering: [
      'Comprehensive Executive Diagnostic Lab Panel',
      'Thyroid Profile Testing',
      'Spirometry Lung Function Assessment',
      'Metabolic Panel Screening'
    ],
    symptomsTreated: [
      'General feeling of weakness or fatigue',
      'Mild-to-moderate throat, sinus, or chest congestion',
      'Gastrointestinal distress, cramps, or indigestion',
      'Routine follow-ups for diabetic or hypertensive control'
    ],
    headOfDept: 'Dr. Robert Cole, FACP'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-arthur',
    name: 'Dr. Arthur Pendelton',
    role: 'Chief of Interventional Cardiology',
    departmentId: 'dept-cardio',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    bio: 'With over 22 years of global cardiology experience, Dr. Arthur is a pioneer in complex radial angioplasty and chronic coronary occlusion interventions. Author of 45+ scientific publications.',
    rating: 4.9,
    patients: 14200,
    experience: 22,
    availability: {
      days: ['Monday', 'Wednesday', 'Friday'],
      slots: ['09:00 AM', '10:30 AM', '11:00 AM', '02:00 PM', '03:30 PM']
    },
    education: 'MD - Johns Hopkins School of Medicine, FACC Fellowship',
    contactEmail: 'arthur.pendelton@lifecare.org'
  },
  {
    id: 'doc-sarah',
    name: 'Dr. Sarah Lin',
    role: 'Consultant Clinical Cardiologist',
    departmentId: 'dept-cardio',
    image: 'https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Sarah Lin is distinguished in non-invasive imaging, emphasizing echocardiograms, cardiac MRI, and early coronary artery plaque prevention strategies to combat familial cardiovascular disease.',
    rating: 4.8,
    patients: 9150,
    experience: 12,
    availability: {
      days: ['Tuesday', 'Thursday'],
      slots: ['09:30 AM', '10:00 AM', '11:30 AM', '01:30 PM', '04:00 PM']
    },
    education: 'MD - Stanford University School of Medicine, Board Certified in Cardiology',
    contactEmail: 'sarah.lin@lifecare.org'
  },
  {
    id: 'doc-helena',
    name: 'Dr. Helena Vance',
    role: 'Professor & Lead Neurologist',
    departmentId: 'dept-neuro',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Vance delivers unparalleled clinical proficiency in addressing tremors, movement imbalances, and complex micro-stroke recovery programs. She directs LifeCare Stroke & Seizure protocols.',
    rating: 4.9,
    patients: 11050,
    experience: 18,
    availability: {
      days: ['Monday', 'Tuesday', 'Thursday'],
      slots: ['10:00 AM', '11:00 AM', '01:00 PM', '02:30 PM', '04:30 PM']
    },
    education: 'MD, PhD - Harvard Medical School, Residency at Mayo Clinic',
    contactEmail: 'helena.vance@lifecare.org'
  },
  {
    id: 'doc-marcus',
    name: 'Dr. Marcus Patel',
    role: 'Associate Director of Pediatrics',
    departmentId: 'dept-peds',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Patel focuses heavily on asthma therapies, growth monitoring patterns, and positive, fear-free pediatric checkups, instilling reassurance and smile-filled confidence in young patients.',
    rating: 4.9,
    patients: 16500,
    experience: 15,
    availability: {
      days: ['Wednesday', 'Thursday', 'Friday'],
      slots: ['08:30 AM', '09:30 AM', '11:00 AM', '02:30 PM', '03:45 PM']
    },
    education: 'MD - University of California, San Francisco Medical School',
    contactEmail: 'marcus.patel@lifecare.org'
  },
  {
    id: 'doc-david',
    name: 'Dr. David Mercer',
    role: 'Senior Joint Replacement Specialist',
    departmentId: 'dept-ortho',
    image: 'https://images.unsplash.com/photo-1637059824899-a441006a6875?auto=format&fit=crop&q=80&w=400',
    bio: 'Representing peak orthotics and reconstructive surgery, Dr. Mercer has performed more than 2,000 successful hip and knee total replacement procedures using modern, minimally invasive robotic protocols.',
    rating: 4.9,
    patients: 12500,
    experience: 20,
    availability: {
      days: ['Monday', 'Wednesday', 'Thursday'],
      slots: ['09:00 AM', '10:30 AM', '11:30 AM', '02:00 PM', '03:00 PM']
    },
    education: 'MBBS - Oxford Medical School, Fellowship in Orthopedic Arthroplasty (Boston)',
    contactEmail: 'david.mercer@lifecare.org'
  },
  {
    id: 'doc-kimberly',
    name: 'Dr. Kimberly Shaw',
    role: 'Consultant Medical Oncologist',
    departmentId: 'dept-onco',
    image: 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?auto=format&fit=crop&q=80&w=400',
    bio: 'With extreme attention to scientific molecular mapping and patient support, Dr. Shaw is an expert in customized targeted immunotherapies and personalized clinical trials for solid tumors.',
    rating: 4.8,
    patients: 4300,
    experience: 14,
    availability: {
      days: ['Tuesday', 'Friday'],
      slots: ['10:00 AM', '11:30 AM', '01:00 PM', '03:30 PM', '04:15 PM']
    },
    education: 'MD - Yale School of Medicine, Clinical Fellowship in Oncology at Dana-Farber',
    contactEmail: 'kimberly.shaw@lifecare.org'
  },
  {
    id: 'doc-robert',
    name: 'Dr. Robert Cole',
    role: 'Senior Systemic Consultant / General Medicine',
    departmentId: 'dept-general',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Cole treats LifeCare as a holistic health family. He manages systemic conditions, long-term metabolic health programs (Diabetes Mellitus, Lipids, Thyroid), and complex multi-organ cases.',
    rating: 4.8,
    patients: 22000,
    experience: 25,
    availability: {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      slots: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM']
    },
    education: 'MD - Columbia College of Physicians and Surgeons',
    contactEmail: 'robert.cole@lifecare.org'
  },
  {
    id: 'doc-chloe',
    name: 'Dr. Chloe Bennett',
    role: 'Family Medicine Practitioner',
    departmentId: 'dept-general',
    image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Bennett focuses on primary wellness, preventive screenings, allergy profiles, travel immunology, and routine health checks. Believer in empathetic communication and empowering patients.',
    rating: 4.9,
    patients: 8800,
    experience: 10,
    availability: {
      days: ['Tuesday', 'Thursday'],
      slots: ['09:00 AM', '10:30 AM', '01:30 PM', '03:00 PM', '04:30 PM']
    },
    education: 'MD - University of Washington School of Medicine',
    contactEmail: 'chloe.bennett@lifecare.org'
  }
];

export const LAB_TESTS: LabTest[] = [
  {
    id: 'test-cbc',
    name: 'Complete Blood Count (CBC) with Differential',
    category: 'blood',
    description: 'A fundamental diagnostic profile evaluating red cells, white cells, hemoglobin levels, and platelets to evaluate anemic indicators, infection markers, or bone marrow responses.',
    price: 45,
    preparation: 'No absolute fasting required, but drinking water prior is highly advised for easy blood draw.',
    duration: '10 mins'
  },
  {
    id: 'test-lipid',
    name: 'Comprehensive Lipid Panel',
    category: 'blood',
    description: 'Measures total cholesterol, LDL ("bad" cholesterol), HDL ("good" cholesterol), and triglycerides to accurately calculate cardiovascular heart health profiles.',
    price: 65,
    preparation: 'Requires 10-12 hours of strict fasting. Water is permitted.',
    duration: '15 mins'
  },
  {
    id: 'test-mri',
    name: 'Multi-parametric Brain MRI',
    category: 'imaging',
    description: 'Uses strong diagnostic magnetic and radio-frequency resonance to produce highly detailed 3D slices of brain tissues. Essential for diagnosing neurology anomalies, micro-vessel blockages, and focal spots.',
    price: 450,
    preparation: 'Must remove all metallic elements, credit cards, or jewelry before entering. Notify team of pre-existing implants.',
    duration: '45 mins'
  },
  {
    id: 'test-ct-chest',
    name: 'High-Resolution Chest CT Scan (HRCT)',
    category: 'imaging',
    description: 'Low-dose computed tomography providing high-resolution lung scan slices to assess airways, interstitial markings, infectious consolidations, or vessel nodules.',
    price: 320,
    preparation: 'If contrast dye is required, fast for 4 hours prior. Kidney clearance indicators (creatinine status) must be verified.',
    duration: '20 mins'
  },
  {
    id: 'test-stress',
    name: 'Treadmill Cardiac Stress Test (TMT)',
    category: 'cardiac',
    description: 'Continuous 12-lead electrocardiograph tracking of your heart electrical responses while hiking/running on an adjustable treadmill gradient.',
    price: 155,
    preparation: 'Wear athletic running shoes and comfortable loose attire. Avoid consuming heavy food or caffeine 4 hours prior.',
    duration: '30 mins'
  },
  {
    id: 'test-allergy',
    name: 'Multi-Allergen IgE Screen (Screening 36+ Triggers)',
    category: 'blood',
    description: 'A screening tracking specific IgE antibodies in the blood stream against common environmental elements, danders, molds, pollens, and common foods.',
    price: 210,
    preparation: 'Avoid taking standard antihistamines (allergy medicines) for at least 72 hours before sample collection.',
    duration: '15 mins'
  },
  {
    id: 'test-dexa',
    name: 'DXA Bone Mineral Density Scan',
    category: 'imaging',
    description: 'Extremely low-emission dual x-ray absorptiometry measuring mineral densities in critical sections like lumbar spine, hip joint, or forearm to track osteoporosis signs.',
    price: 95,
    preparation: 'Avoid calcium supplements for 24 hours prior.',
    duration: '15 mins'
  }
];

export const DEFAULT_MEDICAL_RECORDS = (patientId: string): MedicalRecord[] => [
  {
    id: 'rec-001',
    patientId,
    date: '2026-04-10',
    type: 'Lab Report',
    title: 'Lipid and Glucose Metabolism Panel',
    doctorName: 'Dr. Robert Cole',
    departmentName: 'General Medicine',
    diagnosis: 'Mild Hyperlipidemia, Controlled fasting glucose.',
    notes: 'Total cholesterol is slightly elevated above standard benchmark levels. Patient advised to cut saturated fats, increase physical walks, and follow up in three months.',
    labResults: [
      { key: 'Total Cholesterol', value: '215 mg/dL', referenceRange: '100 - 200 mg/dL', status: 'high' },
      { key: 'HDL Cholesterol', value: '48 mg/dL', referenceRange: '> 40 mg/dL', status: 'normal' },
      { key: 'LDL Cholesterol', value: '135 mg/dL', referenceRange: '< 100 mg/dL', status: 'high' },
      { key: 'Triglycerides', value: '160 mg/dL', referenceRange: '< 150 mg/dL', status: 'high' },
      { key: 'Fasting Plasma Glucose', value: '98 mg/dL', referenceRange: '70 - 100 mg/dL', status: 'normal' }
    ]
  },
  {
    id: 'rec-002',
    patientId,
    date: '2026-03-22',
    type: 'Prescription',
    title: 'Seasonal Respiratory Therapy Care Plan',
    doctorName: 'Dr. Chloe Bennett',
    departmentName: 'General Medicine',
    diagnosis: 'Acute Allergic Rhinopharyngitis',
    notes: 'Allergy flare-up caused by high seasonal pollen index. Patient reports continuous dry throat and nasal irritation.',
    prescriptionItems: [
      { medication: 'Desloratadine 5mg', dosage: '1 tablet', frequency: 'Once daily (Nighttime)', duration: '14 Days' },
      { medication: 'Fluticasone Propionate Nasal Spray', dosage: '2 sprays per nostril', frequency: 'Twice daily', duration: '30 Days' },
      { medication: 'Warm Saline Gargle', dosage: '250ml water', frequency: 'Three times daily', duration: 'As needed' }
    ]
  },
  {
    id: 'rec-003',
    patientId,
    date: '2026-01-15',
    type: 'Clinical Notes',
    title: 'Annual Comprehensive Physical Assessment',
    doctorName: 'Dr. Arthur Pendelton',
    departmentName: 'Cardiology',
    diagnosis: 'Optimal Resting Cardiovascular Profile',
    notes: 'Heart rate patterns are consistent with healthy sinus rhythm. Resting BP reads 118/76 mmHg. Mild murmurs ruled out. Clear lung sounds. Advised continuation of aerobic health practices.'
  }
];

export const DEFAULT_MESSAGES = (patientId: string): ChatMessage[] => [
  {
    id: 'msg-001',
    patientId,
    doctorId: 'doc-robert',
    sender: 'doctor',
    content: 'Hello, I have updated your laboratory lipid results on your portal. While total LDL is slightly above 130, we can prioritize dietary changes like adding oatmeal, visual exercise, and reducing animal fats first before prescribing statins. How are you feeling?',
    timestamp: '2026-04-10T14:32:00Z',
    doctorName: 'Dr. Robert Cole'
  },
  {
    id: 'msg-002',
    patientId,
    doctorId: 'doc-robert',
    sender: 'patient',
    content: 'Thank you Dr. Cole. I have already substituted butter with olive oil and increased my evening walk duration. I will check back in 3 months!',
    timestamp: '2026-04-10T15:05:00Z',
    doctorName: 'Dr. Robert Cole'
  }
];
