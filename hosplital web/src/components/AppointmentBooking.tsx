/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect } from 'react';
import { Calendar, Clock, AlertCircle, CheckCircle, Info, Stethoscope, ChevronRight, User, ShieldCheck, Printer, FileDown, Heart, Sparkles, MonitorPlay, QrCode } from 'lucide-react';
import { DEPARTMENTS, DOCTORS } from '../data';
import { Doctor, Appointment, PatientUser } from '../types';

interface AppointmentBookingProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  selectedDeptId: string | null;
  setSelectedDeptId: (id: string | null) => void;
  selectedDoctorId: string | null;
  setSelectedDoctorId: (id: string | null) => void;
  currentUser: PatientUser | null;
}

export default function AppointmentBooking({
  currentTab,
  setCurrentTab,
  selectedDeptId,
  setSelectedDeptId,
  selectedDoctorId,
  setSelectedDoctorId,
  currentUser
}: AppointmentBookingProps) {

  const [deptId, setDeptId] = useState(selectedDeptId || '');
  const [doctorId, setDoctorId] = useState(selectedDoctorId || '');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  
  const [patientName, setPatientName] = useState(currentUser?.name || '');
  const [patientEmail, setPatientEmail] = useState(currentUser?.email || '');
  const [patientPhone, setPatientPhone] = useState(currentUser?.phone || '');
  const [patientDob, setPatientDob] = useState(currentUser?.dob || '');
  const [patientGender, setPatientGender] = useState(currentUser?.gender || 'Male');
  const [insuranceProvider, setInsuranceProvider] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [notes, setNotes] = useState('');
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Appointment | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [dayWarning, setDayWarning] = useState('');

  // Handle department state propagation
  useEffect(() => {
    if (selectedDeptId) {
      setDeptId(selectedDeptId);
    }
  }, [selectedDeptId]);

  // Handle doctor state propagation
  useEffect(() => {
    if (selectedDoctorId) {
      setDoctorId(selectedDoctorId);
      const doc = DOCTORS.find(d => d.id === selectedDoctorId);
      if (doc) {
        setDeptId(doc.departmentId);
      }
    }
  }, [selectedDoctorId]);

  // Reset doctor selection when department changes, unless the chosen doctor is in the newly selected department
  const handleDeptSelect = (selectedId: string) => {
    setDeptId(selectedId);
    setSelectedDeptId(selectedId);
    
    const currDoctor = DOCTORS.find(d => d.id === doctorId);
    if (!currDoctor || currDoctor.departmentId !== selectedId) {
      setDoctorId('');
      setSelectedDoctorId(null);
    }
  };

  const handleDoctorSelect = (docId: string) => {
    setDoctorId(docId);
    setSelectedDoctorId(docId);
    const doc = DOCTORS.find(d => d.id === docId);
    if (doc) {
      setDeptId(doc.departmentId);
      setSelectedDeptId(doc.departmentId);
    }
  };

  // Filter doctors based on currently selected department
  const availableDoctors = deptId
    ? DOCTORS.filter((doc) => doc.departmentId === deptId)
    : DOCTORS;

  const currentDoctorObj = DOCTORS.find((d) => d.id === doctorId);

  // Validate the day of week based on doctor availability
  useEffect(() => {
    if (!appointmentDate || !currentDoctorObj) {
      setDayWarning('');
      return;
    }

    const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const selectedDateObj = new Date(appointmentDate);
    const dayName = weekdays[selectedDateObj.getUTCDay()];

    const isAvailable = currentDoctorObj.availability.days.some(
      (day) => day.toLowerCase() === dayName.toLowerCase()
    );

    if (!isAvailable) {
      setDayWarning(
        `Note: ${currentDoctorObj.name} is usually scheduled for ${currentDoctorObj.availability.days.join(', ')}. Selecting ${dayName} might require a medical reschedule.`
      );
    } else {
      setDayWarning('');
    }
  }, [appointmentDate, doctorId]);

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!deptId) {
      setErrorMsg('Please select a healthcare department division.');
      return;
    }
    if (!doctorId) {
      setErrorMsg('Please select a dedicated consulting specialist.');
      return;
    }
    if (!appointmentDate) {
      setErrorMsg('Please select an appointment calendar date.');
      return;
    }
    if (!appointmentTime) {
      setErrorMsg('Please select an active clinical consultation hour.');
      return;
    }
    if (!patientName.trim()) {
      setErrorMsg('Please write the patient’s full registration name.');
      return;
    }
    if (!patientEmail.trim() || !patientEmail.includes('@')) {
      setErrorMsg('Please write a valid patient contact email.');
      return;
    }
    if (!symptoms.trim()) {
      setErrorMsg('Please describe current symptoms to assist in triage.');
      return;
    }

    const activeDept = DEPARTMENTS.find(d => d.id === deptId);
    const activeDoc = DOCTORS.find(d => d.id === doctorId);

    const booking: Appointment = {
      id: `apt-rec-${Math.floor(1000 + Math.random() * 9000)}`,
      patientId: currentUser?.id || 'guest-patient',
      patientName,
      patientEmail,
      patientPhone,
      doctorId,
      doctorName: activeDoc?.name || 'Assigned Specialist',
      departmentId: deptId,
      departmentName: activeDept?.name || 'General Outpatient',
      date: appointmentDate,
      time: appointmentTime,
      symptoms,
      notes,
      insuranceProvider: insuranceProvider || undefined,
      status: 'confirmed', // confirmed inside browser storage sandbox
      createdAt: new Date().toISOString().split('T')[0]
    };

    // Save in storage
    try {
      const storedApts = JSON.parse(localStorage.getItem('lifecare_appointments') || '[]');
      storedApts.push(booking);
      localStorage.setItem('lifecare_appointments', JSON.stringify(storedApts));
    } catch (err) {
      console.error('Local Storage error', err);
    }

    setConfirmedBooking(booking);
    setIsSuccess(true);
  };

  return (
    <div className="bg-slate-50/50 min-h-screen text-left py-12" id="booking-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Title section */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest font-mono">Real-Time Scheduler</span>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-950 font-sans">
            Clinic Outpatient Appointment Booking
          </h1>
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed font-sans">
            Book an in-person diagnostic evaluation or online telehealth consult. Select your preferred clinical department below to filter available expert specialists and coordinate suitable dates.
          </p>
        </div>

        {!isSuccess ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Column */}
            <form onSubmit={handleScheduleSubmit} className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-2xs space-y-8">
              
              {errorMsg && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl flex gap-3 text-red-800 text-xs">
                  <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* 1. Medical Selections */}
              <div className="space-y-4">
                <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">1. Consultation Information</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Dept Select */}
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-500 font-semibold font-sans">Specialty Division</label>
                    <select
                      value={deptId}
                      onChange={(e) => handleDeptSelect(e.target.value)}
                      className="w-full bg-slate-50 text-slate-800 border border-gray-150 rounded-xl p-3 text-xs focus:bg-white focus:border-emerald-500 focus:outline-hidden"
                      id="booking-dept-select"
                      required
                    >
                      <option value="">-- Select Specialty --</option>
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.id}>{dept.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Doctor Select */}
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-500 font-semibold font-sans">Expert Physician</label>
                    <select
                      value={doctorId}
                      onChange={(e) => handleDoctorSelect(e.target.value)}
                      className="w-full bg-slate-50 text-slate-800 border border-gray-150 rounded-xl p-3 text-xs focus:bg-white focus:border-emerald-500 focus:outline-hidden"
                      id="booking-doctor-select"
                      required
                    >
                      <option value="">-- Choose Specialist --</option>
                      {availableDoctors.map((doc) => (
                        <option key={doc.id} value={doc.id}>{doc.name} ({doc.role.split(' ')[0]})</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Selected Doctor Micro detail panel */}
                {currentDoctorObj && (
                  <div className="bg-emerald-50/40 p-4.5 rounded-2xl border border-emerald-100/50 flex gap-4 items-center">
                    <img
                      src={currentDoctorObj.image}
                      alt={currentDoctorObj.name}
                      className="h-14 w-14 rounded-xl object-cover object-top shrink-0 bg-slate-100"
                    />
                    <div className="text-left">
                      <span className="block font-bold text-sm text-gray-950">{currentDoctorObj.name}</span>
                      <span className="block text-xs text-gray-500 font-medium">{currentDoctorObj.role}</span>
                      <span className="block text-[10px] text-emerald-700 font-semibold mt-1">
                        📅 Usually active: {currentDoctorObj.availability.days.join(', ')}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Schedule Coordination */}
              <div className="space-y-4">
                <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">2. Schedule Details</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Appointment Date */}
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-500 font-semibold">Appointment Date</label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      className="w-full text-slate-800 bg-slate-50 border border-gray-150 rounded-xl p-3 text-xs"
                      required
                    />
                  </div>

                  {/* Appointment Time slots */}
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-500 font-semibold">Active Hour Slots</label>
                    <select
                      value={appointmentTime}
                      onChange={(e) => setAppointmentTime(e.target.value)}
                      className="w-full text-slate-800 bg-slate-50 border border-gray-150 rounded-xl p-3 text-xs"
                      required
                    >
                      <option value="">-- Choose Hour --</option>
                      {currentDoctorObj?.availability.slots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      )) || (
                        <>
                          <option value="09:00 AM">09:00 AM</option>
                          <option value="10:30 AM">10:30 AM</option>
                          <option value="11:00 AM">11:00 AM</option>
                          <option value="02:00 PM">02:00 PM</option>
                          <option value="03:30 PM">03:30 PM</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                {/* Day Validation warning feedback block */}
                {dayWarning && (
                  <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-xl flex gap-3 text-amber-900 text-xs leading-relaxed">
                    <Info className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{dayWarning}</span>
                  </div>
                )}
              </div>

              {/* 3. Patient Demographics & Registration */}
              <div className="space-y-4">
                <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">3. Patient Registration Profile</span>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-500 font-medium">Patient Legal Name *</label>
                    <input
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="e.g. Sarah Parker"
                      className="w-full bg-slate-50 border border-gray-150 rounded-xl p-3 text-xs"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-xs text-slate-500 font-medium">Patient Email Address *</label>
                      <input
                        type="email"
                        value={patientEmail}
                        onChange={(e) => setPatientEmail(e.target.value)}
                        placeholder="sarah@corp.com"
                        className="w-full bg-slate-50 border border-gray-150 rounded-xl p-3 text-xs"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs text-slate-500 font-medium">Patient Phone Contact</label>
                      <input
                        type="tel"
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        placeholder="+1 (555) 555-1212"
                        className="w-full bg-slate-50 border border-gray-150 rounded-xl p-3 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-xs text-slate-500 font-medium">Birth Date</label>
                      <input
                        type="date"
                        value={patientDob}
                        onChange={(e) => setPatientDob(e.target.value)}
                        className="w-full bg-slate-50 border border-gray-150 rounded-xl p-3 text-xs"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs text-slate-500 font-medium">Primary Insurane Provider (Optional)</label>
                      <input
                        type="text"
                        value={insuranceProvider}
                        onChange={(e) => setInsuranceProvider(e.target.value)}
                        placeholder="e.g. BlueCross Shield"
                        className="w-full bg-slate-50 border border-gray-150 rounded-xl p-3 text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs text-slate-500 font-semibold text-rose-600">Symptom Summary Description *</label>
                    <textarea
                      rows={3}
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      placeholder="Please describe physical indicators experiencing. E.g. persistent tight tightness, seasonal flu signs..."
                      className="w-full bg-slate-50 border border-rose-200 focus:border-emerald-500 focus:bg-white rounded-xl p-4 text-xs"
                      required
                    ></textarea>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs text-slate-500 font-medium font-sans">Previous History / Additional Notes</label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="List medication allergies, referencing clinicians, or general comments..."
                      className="w-full bg-slate-50 border border-gray-150 rounded-xl p-4 text-xs"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Submit panel */}
              <div className="pt-6 border-t border-gray-100">
                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-2xl text-sm transition-all shadow-md shadow-emerald-500/10 hover:shadow-lg hover:shadow-emerald-500/20 cursor-pointer"
                  id="submit-booking-form-btn"
                >
                  Confirm and Book Appointment
                </button>
              </div>

            </form>

            {/* Side column: Informational guidelines */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Doctor selected profile summaries */}
              <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 text-left space-y-4">
                <h3 className="font-bold text-sm uppercase tracking-wider text-emerald-400 font-mono">Hospital Booking Policy</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  Appointments booked through the portal are parsed into outpatient active scheduling databases immediately.
                </p>
                <div className="space-y-3.5 text-xs">
                  <div className="flex gap-3 items-start">
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Free rescheduling up to 4 hours prior.</span>
                  </div>
                  <div className="flex gap-3 items-start">
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Co-payments are calculated depending on insurance cards recorded.</span>
                  </div>
                  <div className="flex gap-3 items-start">
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Bring any historic health records or scan printouts, or refer them to your portal.</span>
                  </div>
                </div>
              </div>

              {/* Demo Account quick insert helpers if user wants quick autofills */}
              <div className="bg-white border rounded-3xl p-6 text-left space-y-4">
                <h4 className="font-extrabold text-[#111] text-xs font-mono uppercase tracking-wider">Demo Quick Autofill</h4>
                <p className="text-xs text-gray-500 leading-normal">
                  Are you checking the portal flow? Pre-load default patient demo data to fill coordinates instantly-
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPatientName('Sarah Parker');
                    setPatientEmail('sarah.parker@demo.com');
                    setPatientPhone('+1 (555) 880-9900');
                    setPatientDob('1988-11-20');
                    setPatientGender('Female');
                    setInsuranceProvider('Aetna Silver Preferred');
                    setSymptoms('Experiencing mild lipid review followups.');
                  }}
                  className="w-full bg-slate-50 hover:bg-emerald-50 text-slate-800 text-xs font-semibold py-2 rounded-xl transition border text-center block cursor-pointer"
                >
                  Autofill with Demo Profile Info
                </button>
              </div>

            </div>

          </div>
        ) : (
          /* SUCCESS receipt */
          confirmedBooking && (() => {
            // Dynamic Preparation hints depending on selected specialty department
            const getPrepAdvice = (deptName: string) => {
              const name = deptName.toLowerCase();
              if (name.includes('cardio')) {
                return [
                  'Avoid heavy foods or sugary drinks at least 3 hours before stress checkups.',
                  'Arrive in loose athletic clothing and running shoes for treadmill ECG walks.',
                  'Carry a detailed record or list of current diabetic or lipid medications.'
                ];
              } else if (name.includes('neuro')) {
                return [
                  'Provide details of past headache cycles, sensory issues, or focal seizures.',
                  'Bring printed files of earlier EEG graphs or head MRI scans if done elsewhere.',
                  'Arrive with clean hair without sprays or oils if an scalp-EEG is ordered.'
                ];
              } else if (name.includes('peds') || name.includes('pediatrics')) {
                return [
                  'Bring your child’s vaccination tracker card for immediate digital input.',
                  'Pack comfortable diapers, formula, or preferred toys to comfort toddler anxiety.',
                  'Arrive 15 minutes early so we can track growth, weight and height measurements.'
                ];
              } else if (name.includes('ortho')) {
                return [
                  'Wear loose shorts or wide-legged trousers for quick knee or joint access.',
                  'Bring printed bone density scan ratings or joint aspirate summaries.',
                  'Notify our physical therapy lead of physical support aids used (crutches, braces).'
                ];
              } else if (name.includes('onco')) {
                return [
                  'Prepare a written journal tracking daily fatigue levels and sleep indices.',
                  'Bring complete chemical pathology reports from last clinical sessions.',
                  'Make a log of questions regarding current molecular trials or dosage cycles.'
                ];
              } else {
                return [
                  'Fast for 10-12 hours prior if your consultation includes blood cholesterol panels.',
                  'Drink ample plain water to stay well-hydrated for easy blood draws.',
                  'Ensure previous prescription lists are available in your portal dashboard.'
                ];
              }
            };

            const selectedDept = DEPARTMENTS.find(d => d.id === deptId);
            const prepAdvice = getPrepAdvice(selectedDept?.name || 'General Medicine');

            return (
              <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start animate-fadeIn" id="success-confirmation-grid">
                
                {/* Left Column: Official Gatepass & Thank You Letter */}
                <div className="md:col-span-7 space-y-6">
                  
                  {/* Thank You Card */}
                  <div className="bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm text-left relative overflow-hidden">
                    {/* Corner decorative checkmark watermark */}
                    <div className="absolute right-0 top-0 opacity-5 -mr-10 -mt-10 overflow-hidden transform rotate-12">
                      <Heart className="h-56 w-56 text-emerald-500 scale-125" />
                    </div>

                    <div className="flex gap-4 items-start relative z-10">
                      <div className="h-12 w-12 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center border shrink-0">
                        <CheckCircle className="h-6 w-6" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-emerald-600 font-mono uppercase tracking-widest block">Booking Securely Registered</span>
                        <h2 className="text-2xl font-extrabold text-gray-950 tracking-tight font-sans">
                          Appointment Confirmed
                        </h2>
                      </div>
                    </div>

                    {/* Official Personalized Thank you Note */}
                    <div className="border-t pt-4 space-y-3 relative z-10 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                      <p className="font-semibold text-gray-900">
                        Dear {confirmedBooking.patientName},
                      </p>
                      <p>
                        Thank you for trusting LifeCare Hospital for your clinical healthcare coordination. We have reserved your appointment slot on our outpatient calendars. 
                      </p>
                      <p>
                        Our senior physicians study your diagnostic symptoms in advance to guide a smooth, deeply professional consultation. Your medical coordinates have been safely synced to your personal patient portal account.
                      </p>
                      <div className="pt-2 text-xs text-slate-400 font-medium italic flex items-center gap-2">
                        <span>— LifeCare Outpatient Management Team & {confirmedBooking.doctorName}</span>
                      </div>
                    </div>

                    {/* Highly Aesthetic SECURE GATEPASS Ticket Slip */}
                    <div className="bg-slate-50 border border-dashed border-gray-300 rounded-2xl p-5 sm:p-6 space-y-4 relative z-10">
                      <div className="flex justify-between items-center pb-3 border-b border-dashed border-gray-200">
                        <div className="flex items-center gap-1.5 text-gray-950 uppercase font-mono text-[10px] font-bold">
                          <QrCode className="h-4 w-4 text-emerald-500 shrink-0" />
                          <span>OUTPATIENT SECURITY SLIP</span>
                        </div>
                        <span className="font-mono text-[10px] font-extrabold text-slate-800 bg-white border border-gray-150 px-2 py-0.5 rounded shadow-2xs">
                          ID: {confirmedBooking.id}
                        </span>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Consultant:</span>
                          <span className="font-bold text-gray-950">{confirmedBooking.doctorName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Division:</span>
                          <span className="font-semibold text-slate-800">{confirmedBooking.departmentName} Specialty</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Date & Slot Hour:</span>
                          <span className="font-bold text-emerald-700 font-mono bg-emerald-50/50 border border-emerald-100/50 px-2 py-0.5 rounded">
                            {confirmedBooking.date} / {confirmedBooking.time}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Patient Registrant:</span>
                          <span className="font-semibold text-gray-900">{confirmedBooking.patientName}</span>
                        </div>
                      </div>

                      {/* Monospace Code Barcode Decor */}
                      <div className="border-t border-dashed border-gray-200 pt-4 text-center space-y-1.5">
                        <div className="font-mono text-[#111] text-[13px] tracking-[6px] select-none font-bold leading-none">
                          ||| | ||| || |||| | | || ||| || ||| |
                        </div>
                        <span className="block text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                          * HIPAA GATEPASS ACCESS ID CODE {confirmedBooking.id} *
                        </span>
                      </div>
                    </div>

                    {/* Gatepass action tools */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        onClick={() => {
                          window.print();
                        }}
                        className="flex-1 bg-white hover:bg-slate-50 text-slate-800 border border-gray-250 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
                      >
                        <Printer className="h-4 w-4 text-slate-500" />
                        <span>Print Outpatient Pass</span>
                      </button>
                      <button
                        onClick={() => {
                          // Simple mock download trigger
                          alert(`Gatepass slip saved as PDF receipt in downloads. File: LifeCare_Gatepass_${confirmedBooking.id}.pdf`);
                        }}
                        className="flex-1 bg-white hover:bg-slate-50 text-slate-800 border border-gray-250 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
                      >
                        <FileDown className="h-4 w-4 text-slate-500" />
                        <span>Save PDF Slip</span>
                      </button>
                    </div>

                  </div>

                  {/* Navigator switcher block back or forward */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setIsSuccess(false);
                        setConfirmedBooking(null);
                        setSymptoms('');
                        setNotes('');
                      }}
                      className="flex-1 bg-white border border-gray-200 hover:bg-slate-50 text-slate-700 py-3.5 rounded-2xl font-bold text-xs cursor-pointer text-center transition shadow-2xs"
                    >
                      Schedule Another Booking slot
                    </button>
                    <button
                      onClick={() => {
                        setCurrentTab('portal');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 rounded-2xl font-bold text-xs cursor-pointer text-center shadow-md shadow-emerald-500/10 transition"
                    >
                      Go to Patient Portal Dashboard
                    </button>
                  </div>

                </div>

                {/* Right Column: Pre-visit Triage Advice & Clinic Tour Promotion */}
                <div className="md:col-span-5 space-y-6">
                  
                  {/* Dynamic Preparing checklist */}
                  <div className="bg-white border border-gray-150 p-6 rounded-3xl text-left space-y-4 shadow-2xs">
                    <div className="flex items-center gap-2 text-rose-600">
                      <Sparkles className="h-4.5 w-4.5 shrink-0" />
                      <h4 className="font-extrabold text-xs font-mono uppercase tracking-wider text-[#111]">
                        Pre-Visit Clinical Preparation
                      </h4>
                    </div>

                    <p className="text-xs text-gray-500 leading-normal">
                      Please follow these specific guidelines prior to arriving at our <strong>{selectedDept?.name} division</strong> to ensure high-accuracy diagnostic testing.
                    </p>

                    <div className="space-y-3 pt-1">
                      {prepAdvice.map((advice, i) => (
                        <div key={i} className="flex gap-2.5 items-start text-xs text-slate-755 leading-relaxed">
                          <span className="h-5 w-5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold font-mono">
                            {i + 1}
                          </span>
                          <span>{advice}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-amber-50/60 text-amber-900 border border-amber-100/60 p-4 rounded-xl text-[11px] leading-relaxed">
                      💡 <strong>Identification Alert</strong>: Please bring a valid photo identification card (e.g. driver’s license or passport) and your primary insurance health cover card.
                    </div>
                  </div>

                  {/* Facility Virtual tour & Photos promo section! */}
                  <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-950 text-white p-6 rounded-3xl text-left space-y-4 relative overflow-hidden shadow-md">
                    {/* Simple graphics */}
                    <div className="absolute right-0 bottom-0 opacity-10">
                      <MonitorPlay className="h-32 w-32 translate-x-4 translate-y-4" />
                    </div>

                    <div className="space-y-1 sm:space-y-2 relative z-10">
                      <span className="text-[9px] font-bold tracking-widest text-emerald-400 font-mono uppercase block">Virtual Orientation</span>
                      <h4 className="font-extrabold text-base tracking-tight text-white font-sans">
                        See LifeCare Facilities on Video & Photos!
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Want to familiarize yourself with our state-of-the-art diagnostic imaging, pediatric zones, or operating theatres before you walk in? Browse our premium virtual video broadcasts right now.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setCurrentTab('media');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white text-xs font-bold py-3 px-4 rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20 relative z-10"
                    >
                      <MonitorPlay className="h-4.5 w-4.5 shrink-0" />
                      <span>Watch Tour Videos & Gallery Rooms</span>
                    </button>
                  </div>

                </div>

              </div>
            );
          })()
        )}

      </div>
    </div>
  );
}
