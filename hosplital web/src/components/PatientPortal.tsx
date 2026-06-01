/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Lock, Mail, Eye, EyeOff, User, Calendar, Microscope, ShieldCheck, MailOpen, FileText, Send, Download,
  Trash2, Plus, AlertCircle, RefreshCw, MessageSquare, Briefcase, Activity, CheckCircle, Info
} from 'lucide-react';
import { PatientUser, MedicalRecord, ChatMessage, Appointment, TestBooking } from '../types';
import { DEFAULT_MEDICAL_RECORDS, DEFAULT_MESSAGES, DOCTORS, DEPARTMENTS } from '../data';

interface PatientPortalProps {
  currentUser: PatientUser | null;
  onLogin: (user: PatientUser) => void;
  onLogout: () => void;
}

export default function PatientPortal({ currentUser, onLogin, onLogout }: PatientPortalProps) {
  // Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  // Register Fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regDob, setRegDob] = useState('');
  const [regGender, setRegGender] = useState('Male');
  const [regBlood, setRegBlood] = useState('O+');

  // Sub Tab Navigation inside logged-in Portal
  const [activeSubTab, setActiveSubTab] = useState<'dashboard' | 'records' | 'messaging' | 'bookings'>('dashboard');

  // Interactive Patient Data
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [patientAppointments, setPatientAppointments] = useState<Appointment[]>([]);
  const [patientTestBookings, setPatientTestBookings] = useState<TestBooking[]>([]);

  // Messaging Selection State
  const [selectedChatDocId, setSelectedChatDocId] = useState('');
  const [typedMessage, setTypedMessage] = useState('');
  const [isDoctorTyping, setIsDoctorTyping] = useState(false);
  
  // Custom interactive record builder (users can log custom symptom checkers or records)
  const [showCustomRecordModal, setShowCustomRecordModal] = useState(false);
  const [customSym, setCustomSym] = useState('');
  
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Sync state with LocalStorage and default data
  useEffect(() => {
    if (!currentUser) return;

    // 1. Recover Appointments
    const storedApts = JSON.parse(localStorage.getItem('lifecare_appointments') || '[]');
    const userApts = storedApts.filter((apt: Appointment) => apt.patientId === currentUser.id);
    setPatientAppointments(userApts);

    // 2. Recover Laboratory test bookings
    const storedTests = JSON.parse(localStorage.getItem('lifecare_test_bookings') || '[]');
    const userTests = storedTests.filter((test: TestBooking) => test.patientId === currentUser.id);
    setPatientTestBookings(userTests);

    // 3. Recover or Initialize Medical Records
    const storedRecords = localStorage.getItem(`lifecare_records_${currentUser.id}`);
    if (storedRecords) {
      setMedicalRecords(JSON.parse(storedRecords));
    } else {
      const defaults = DEFAULT_MEDICAL_RECORDS(currentUser.id);
      setMedicalRecords(defaults);
      localStorage.setItem(`lifecare_records_${currentUser.id}`, JSON.stringify(defaults));
    }

    // 4. Recover or Initialize Messages
    const storedMessages = localStorage.getItem(`lifecare_messages_${currentUser.id}`);
    if (storedMessages) {
      setChatMessages(JSON.parse(storedMessages));
    } else {
      const messageDefaults = DEFAULT_MESSAGES(currentUser.id);
      setChatMessages(messageDefaults);
      localStorage.setItem(`lifecare_messages_${currentUser.id}`, JSON.stringify(messageDefaults));
    }

    // Default to first doctor for chat if none selected
    if (DOCTORS.length > 0) {
      setSelectedChatDocId(DOCTORS[0].id);
    }
  }, [currentUser]);

  // Scroll chat to bottom of the messaging thread
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isDoctorTyping]);

  // Handle Demo Quick Access
  const handleDemoLogin = () => {
    setAuthError('');
    const demoPatient: PatientUser = {
      id: 'patient-demo-sarah',
      name: 'Sarah Parker',
      email: 'sarah.parker@demo.com',
      phone: '+1 (555) 880-9900',
      dob: '1988-11-20',
      gender: 'Female',
      bloodGroup: 'O+',
      address: '742 Evergreen Terrace, Bio-City, NY 10021',
      insuranceId: 'AET-SILVER-9908'
    };
    onLogin(demoPatient);
  };

  const handleCredentialLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (email === 'sarah.parker@demo.com' && password === 'care2026') {
      handleDemoLogin();
      return;
    }

    // Attempt custom credentials
    const storedUsers: PatientUser[] = JSON.parse(localStorage.getItem('lifecare_registered_patients') || '[]');
    const matched = storedUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (matched) {
      onLogin(matched);
    } else {
      setAuthError('No matching patient credentials found. Please use the demo login or register an account.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!regName.trim() || !regEmail.trim()) {
      setAuthError('Please fill in legal name and email address.');
      return;
    }

    const newPatient: PatientUser = {
      id: `patient-usr-${Math.floor(1000 + Math.random() * 9000)}`,
      name: regName,
      email: regEmail,
      phone: regPhone,
      dob: regDob,
      gender: regGender,
      bloodGroup: regBlood,
      insuranceId: `INS-${Math.floor(100000 + Math.random() * 899000)}`
    };

    try {
      const storedUsers: PatientUser[] = JSON.parse(localStorage.getItem('lifecare_registered_patients') || '[]');
      storedUsers.push(newPatient);
      localStorage.setItem('lifecare_registered_patients', JSON.stringify(storedUsers));
    } catch (err) {
      console.error(err);
    }

    onLogin(newPatient);
  };

  // Chat message sending and responsive mock doctor trigger
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim() || !currentUser || !selectedChatDocId) return;

    const targetDoc = DOCTORS.find(d => d.id === selectedChatDocId);
    if (!targetDoc) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      patientId: currentUser.id,
      doctorId: selectedChatDocId,
      sender: 'patient',
      content: typedMessage.trim(),
      timestamp: new Date().toISOString(),
      doctorName: targetDoc.name
    };

    const updatedMessages = [...chatMessages, newMsg];
    setChatMessages(updatedMessages);
    localStorage.setItem(`lifecare_messages_${currentUser.id}`, JSON.stringify(updatedMessages));
    setTypedMessage('');

    // Trigger Doctor typing simulation and automated follow-up
    setIsDoctorTyping(true);

    setTimeout(() => {
      if (!currentUser) return;
      
      const docResponses = [
        `Hello ${currentUser.name.split(' ')[0]}. Thank you for checking in. I have checked your electronic health profile. Everything looks stable, but let's monitor your blood parameters in our next routine lab check. Keep up your active walking schedule!`,
        `Good day. Yes, your seasonal fluticasone nasal spray acts as a powerful barrier. If you experience dry sinus symptoms, please continue warm gargles and reduce outdoor dust exposures during high pollen counts.`,
        `Thank you for messaging me. I will be on hospital rounds shortly. I have noted down these details in your record sheet. Does Tuesday morning at 10 AM fit for a fast follow-up call if needed?`,
        `Hello! Yes, your lipid profile looks significantly better than last autumn's. Your commitment to diet modification is clearly yielding results. I do not see a current need for statin therapy. We will follow up next quarter!`
      ];

      const chosenResponse = docResponses[Math.floor(Math.random() * docResponses.length)];

      const doctorReply: ChatMessage = {
        id: `msg-rep-${Date.now()}`,
        patientId: currentUser.id,
        doctorId: selectedChatDocId,
        sender: 'doctor',
        content: chosenResponse,
        timestamp: new Date().toISOString(),
        doctorName: targetDoc.name
      };

      const finalMessages = [...updatedMessages, doctorReply];
      setChatMessages(finalMessages);
      localStorage.setItem(`lifecare_messages_${currentUser.id}`, JSON.stringify(finalMessages));
      setIsDoctorTyping(false);
    }, 2000);
  };

  // Cancel Appointment
  const handleCancelAppointment = (id: string) => {
    if (!currentUser) return;
    const confirmed = window.confirm('Are you sure you want to cancel this outpatient consultation appointment?');
    if (!confirmed) return;

    try {
      const storedApts = JSON.parse(localStorage.getItem('lifecare_appointments') || '[]');
      const filtered = storedApts.filter((apt: Appointment) => apt.id !== id);
      localStorage.setItem('lifecare_appointments', JSON.stringify(filtered));

      // Update state
      const userApts = filtered.filter((apt: Appointment) => apt.patientId === currentUser.id);
      setPatientAppointments(userApts);
    } catch (err) {
      console.error(err);
    }
  };

  // Cancel Diagnostic Lab Test
  const handleCancelTestBooking = (id: string) => {
    if (!currentUser) return;
    const confirmed = window.confirm('Are you sure you want to cancel this diagnostic laboratoy reservation?');
    if (!confirmed) return;

    try {
      const storedTests = JSON.parse(localStorage.getItem('lifecare_test_bookings') || '[]');
      const filtered = storedTests.filter((test: TestBooking) => test.id !== id);
      localStorage.setItem('lifecare_test_bookings', JSON.stringify(filtered));

      const userTests = filtered.filter((test: TestBooking) => test.patientId === currentUser.id);
      setPatientTestBookings(userTests);
    } catch (err) {
      console.error(err);
    }
  };

  // Simulated Report Download Trigger
  const handleTriggerPrint = (rec: MedicalRecord) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please enable pop-ups to view printable report.');
      return;
    }

    const resultsHtml = rec.labResults?.map(res => `
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 10px; font-weight: bold; font-size: 13px;">${res.key}</td>
        <td style="padding: 10px; font-size: 13px;">${res.value}</td>
        <td style="padding: 10px; font-size: 13px; color: #64748b;">${res.referenceRange}</td>
        <td style="padding: 10px; font-size: 12px; font-weight: bold; text-transform: uppercase;">
          <span style="color: ${res.status === 'normal' ? '#10b981' : '#ef4444'};">${res.status}</span>
        </td>
      </tr>
    `).join('') || '';

    const prescriptionHtml = rec.prescriptionItems?.map(item => `
      <div style="border-left: 3px solid #10b981; padding-left: 10px; margin-bottom: 10px;">
        <div style="font-weight: bold; font-size: 13px;">${item.medication}</div>
        <div style="font-size: 11px; color: #64748b;">Dosage: ${item.dosage} | Frequency: ${item.frequency} | Duration: ${item.duration}</div>
      </div>
    `).join('') || '';

    printWindow.document.write(`
      <html>
        <head>
          <title>LifeCare Hospital Medical Record Profile</title>
          <style>
            body { font-family: sans-serif; color: #1e293b; padding: 40px; }
            .header { display: flex; justify-content: space-between; border-bottom: 2px solid #10b981; padding-bottom: 20px; margin-bottom: 25px; }
            .meta-grid { display: grid; grid-template-cols: 1fr 1fr; gap: 20px; background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 25px; font-size: 12px; }
            .box { border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin-bottom: 25px; }
            h2 { font-size: 16px; margin-top: 0; color: #022c22; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <h1 style="margin: 0; font-size: 24px; color: #10b981;">LifeCare Hospital</h1>
              <span style="font-size: 10px; letter-spacing: 1px; text-transform: uppercase; color: #64748b;">Diagnostic Records Systems</span>
            </div>
            <div style="text-align: right; font-size: 11px; color: #64748b;">
              <div>Document ID: #LC-REC-${rec.id}</div>
              <div>Generated: ${new Date().toISOString().split('T')[0]}</div>
            </div>
          </div>

          <div class="meta-grid">
            <div>
              <div><strong>Patient Legal Profile:</strong> ${currentUser?.name}</div>
              <div><strong>DOB:</strong> ${currentUser?.dob} | <strong>Gender:</strong> ${currentUser?.gender}</div>
              <div><strong>Primary Insurance Code:</strong> ${currentUser?.insuranceId || 'Aetna Gold Preferred'}</div>
            </div>
            <div style="text-align: right;">
              <div><strong>Supervising Clinician:</strong> ${rec.doctorName}</div>
              <div><strong>Specialty Unit:</strong> ${rec.departmentName} Specialty</div>
              <div><strong>Record Type:</strong> ${rec.type} | <strong>Date Issued:</strong> ${rec.date}</div>
            </div>
          </div>

          <div class="box">
            <h2>Clinical Diagnosis and Summary</h2>
            <div style="font-size: 13px; font-weight: bold; color: #0f766e;">${rec.diagnosis}</div>
            <p style="font-size: 12px; line-height: 1.5; color: #334155; margin-top: 8px;">${rec.notes}</p>
          </div>

          ${resultsHtml ? `
            <div class="box">
              <h2>Diagnostic Lab Profiles</h2>
              <table style="width: 100%; border-collapse: collapse; text-align: left;">
                <thead>
                  <tr style="background: #f1f5f9; font-size: 11px;">
                    <th style="padding: 10px;">Biomarker Marker</th>
                    <th style="padding: 10px;">Patient Value</th>
                    <th style="padding: 10px;">Reference Ranges</th>
                    <th style="padding: 10px;">Status</th>
                  </tr>
                </thead>
                <tbody>${resultsHtml}</tbody>
              </table>
            </div>
          ` : ''}

          ${prescriptionHtml ? `
            <div class="box">
              <h2>Active Pharmaceutical Prescriptions</h2>
              <div>${prescriptionHtml}</div>
            </div>
          ` : ''}

          <div style="text-align: center; margin-top: 50px; font-size: 10px; color: #94a3b8; border-t: 1px solid #e2e8f0; padding-top: 15px;">
            LifeCare Hospital • 100 Health Science Parkway, Sector 4, Bio-City, NY 10021 • HIPAA Secure Documentation Signatures
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  // Render NOT Logan screen
  if (!currentUser) {
    return (
      <div className="bg-slate-50/50 min-h-screen text-left py-16 flex items-center justify-center font-sans" id="portal-login-view">
        <div className="max-w-md w-full mx-auto px-4">
          
          <div className="bg-white p-8 rounded-3xl border border-gray-150 shadow-lg space-y-6">
            {/* Logo */}
            <div className="text-center space-y-2">
              <div className="mx-auto h-12 w-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-md">
                <Lock className="h-6 w-6 stroke-[2]" />
              </div>
              <h2 className="text-2xl font-black text-gray-950 tracking-tight">LifeCare Patient Portal</h2>
              <p className="text-xs text-gray-500">Sign in to check records, book lab diagnostics, and message doctors.</p>
            </div>

            {authError && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl text-red-800 text-xs flex gap-2.5">
                <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            {!isRegistering ? (
              /* LOGIN form */
              <form onSubmit={handleCredentialLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-500">Registered Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="patient@lifecare.org"
                      className="pl-10 pr-4 py-3 bg-slate-50 border rounded-xl w-full text-xs text-slate-800 focus:bg-white"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-semibold text-gray-500">Portal Password</label>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="px-4 py-3 bg-slate-50 border rounded-xl w-full text-xs text-slate-800 focus:bg-white"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600 text-xs"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 rounded-xl text-xs font-bold transition cursor-pointer shadow-xs"
                >
                  Secure Sign In
                </button>
              </form>
            ) : (
              /* REGISTRATION form */
              <form onSubmit={handleRegisterSubmit} className="space-y-3">
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-gray-400">Legal Name</label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="e.g. Sarah Parker"
                    className="w-full bg-slate-50 border rounded-xl p-3 text-xs focus:bg-white text-slate-800"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-gray-400">Contact Email</label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="sarah@corp.com"
                    className="w-full bg-slate-50 border rounded-xl p-3 text-xs focus:bg-white text-slate-800"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase font-bold text-gray-400">Phone Code</label>
                    <input
                      type="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="w-full bg-slate-50 border rounded-xl p-3 text-xs focus:bg-white text-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase font-bold text-gray-400">Birth Date</label>
                    <input
                      type="date"
                      value={regDob}
                      onChange={(e) => setRegDob(e.target.value)}
                      className="w-full bg-slate-50 border rounded-xl p-3 text-xs text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase font-bold text-gray-400">Biological Gender</label>
                    <select
                      value={regGender}
                      onChange={(e) => setRegGender(e.target.value)}
                      className="w-full bg-slate-50 border rounded-xl p-3 text-xs text-slate-800"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase font-bold text-gray-400">Blood Type</label>
                    <select
                      value={regBlood}
                      onChange={(e) => setRegBlood(e.target.value)}
                      className="w-full bg-slate-50 border rounded-xl p-3 text-xs text-slate-800"
                    >
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl text-xs mt-3 cursor-pointer"
                >
                  Create Portal Account
                </button>
              </form>
            )}

            {/* Selector to switch signup/login */}
            <div className="text-center pt-2 text-xs">
              {!isRegistering ? (
                <button
                  onClick={() => setIsRegistering(true)}
                  className="text-emerald-600 hover:underline font-semibold cursor-pointer"
                >
                  First-time patient? Create an account
                </button>
              ) : (
                <button
                  onClick={() => setIsRegistering(false)}
                  className="text-emerald-600 hover:underline font-semibold cursor-pointer"
                >
                  Already registered? Sign In
                </button>
              )}
            </div>

            {/* Quick Demo Assist Panel (Highly interactive) */}
            <div className="border-t border-gray-100 pt-5 space-y-3.5 text-left bg-slate-50/50 p-4 rounded-2xl">
              <div className="flex gap-2 items-center text-xs font-bold text-gray-500 uppercase tracking-widest font-mono">
                <Info className="h-4 w-4 text-emerald-500" />
                <span>Portal Developer Sandbox</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-normal">
                Skip registration! One-Click login fills a pre-loaded account complete with realistic historic lipid blood profiles, prescriptions, and message lines with Dr. Robert Cole.
              </p>
              <button
                type="button"
                id="portal-quick-demo-btn"
                onClick={handleDemoLogin}
                className="w-full flex justify-center items-center gap-2 bg-emerald-50 text-emerald-700 py-3 rounded-xl text-xs font-bold hover:bg-emerald-100 border border-emerald-200 transition cursor-pointer"
              >
                ⚡ Access Sarah Parker (Demo Profile)
              </button>
            </div>

          </div>

        </div>
      </div>
    );
  }

  // Active Authenticated Portal View
  return (
    <div className="min-h-screen bg-slate-50/50 font-sans text-left flex flex-col md:flex-row" id="portal-authenticated-view">
      
      {/* Side Portal Nav Rail */}
      <div className="w-full md:w-64 bg-white border-r border-gray-200/80 p-6 shrink-0 flex flex-col justify-between">
        
        <div className="space-y-8">
          {/* Patient Card summary */}
          <div className="bg-slate-50 border p-4.5 rounded-2xl space-y-1 text-left relative overflow-hidden">
            <div className="absolute right-0 top-0 h-10 w-10 bg-emerald-500/5 text-emerald-500 rotate-12 transform pointer-events-none">
              <User className="h-full w-full opacity-10" />
            </div>
            <div className="flex items-center gap-2 mb-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-500"></div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">Portal Logged-in</span>
            </div>
            <span className="block font-sans font-bold text-gray-950 text-sm truncate">{currentUser.name}</span>
            <span className="block text-[11px] text-gray-400 font-mono truncate">{currentUser.email}</span>
            
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-150 text-[10px] text-slate-500 font-mono">
              <div>
                <span className="block text-gray-400">DOB:</span>
                <span className="font-bold text-slate-700">{currentUser.dob || '1988-11-23'}</span>
              </div>
              <div className="text-right">
                <span className="block text-gray-400">Blood Gp:</span>
                <span className="font-bold text-slate-700">{currentUser.bloodGroup || 'O+'}</span>
              </div>
            </div>
          </div>

          {/* Sub Tab Buttons */}
          <div className="space-y-1">
            <button
              onClick={() => setActiveSubTab('dashboard')}
              className={`flex items-center gap-3 w-full px-4.5 py-3 rounded-xl text-xs font-semibold tracking-tight transition cursor-pointer ${
                activeSubTab === 'dashboard'
                  ? 'bg-emerald-500 text-white shadow-xs font-bold'
                  : 'text-gray-600 hover:bg-slate-50 hover:text-gray-900 font-medium'
              }`}
            >
              <Activity className="h-4 w-4" />
              <span>Patient Dashboard</span>
            </button>

            <button
               onClick={() => setActiveSubTab('records')}
              className={`flex items-center gap-3 w-full px-4.5 py-3 rounded-xl text-xs font-semibold tracking-tight transition cursor-pointer ${
                activeSubTab === 'records'
                  ? 'bg-emerald-500 text-white shadow-xs font-bold'
                  : 'text-gray-600 hover:bg-slate-50 hover:text-gray-900 font-medium'
              }`}
            >
              <FileText className="h-4 w-4" />
              <span>Medical Records Lab</span>
            </button>

            <button
               onClick={() => setActiveSubTab('messaging')}
              className={`flex items-center gap-3 w-full px-4.5 py-3 rounded-xl text-xs font-semibold tracking-tight transition cursor-pointer ${
                activeSubTab === 'messaging'
                  ? 'bg-emerald-500 text-white shadow-xs font-bold'
                  : 'text-gray-600 hover:bg-slate-50 hover:text-gray-900 font-medium'
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              <span>Secure Messaging</span>
              {chatMessages.length > 0 && (
                <span className="ml-auto bg-amber-400 text-gray-950 font-bold h-4 px-1.5 text-[9px] rounded-full flex items-center justify-center font-mono">
                  {chatMessages.filter(m => m.sender === 'doctor').length}
                </span>
              )}
            </button>

            <button
               onClick={() => setActiveSubTab('bookings')}
              className={`flex items-center gap-3 w-full px-4.5 py-3 rounded-xl text-xs font-semibold tracking-tight transition cursor-pointer ${
                activeSubTab === 'bookings'
                  ? 'bg-emerald-500 text-white shadow-xs font-bold'
                  : 'text-gray-600 hover:bg-slate-50 hover:text-gray-900 font-medium'
              }`}
            >
              <Calendar className="h-4 w-4" />
              <span>My Active Bookings</span>
              {(patientAppointments.length + patientTestBookings.length) > 0 && (
                <span className="ml-auto bg-slate-100 text-gray-700 h-4 w-4 text-[9px] rounded-full flex items-center justify-center font-mono font-bold">
                  {patientAppointments.length + patientTestBookings.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Logout bottom */}
        <div className="pt-4 border-t border-gray-150">
          <button
            onClick={onLogout}
            className="flex items-center justify-center gap-2.5 w-full bg-slate-50 hover:bg-red-50 text-slate-700 hover:text-red-700 p-3 rounded-xl text-xs font-bold transition cursor-pointer"
          >
            Sign Out of Portal
          </button>
        </div>

      </div>

      {/* Main Panel Content Area */}
      <div className="flex-1 p-6 md:p-10 space-y-8 overflow-y-auto max-h-[85vh]">
        
        {/* SubTab 1: Dashboard Home */}
        {activeSubTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Header greeting */}
            <div className="space-y-1 text-left">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Welcome Back, Sarah</span>
              <h1 className="text-3xl font-black text-gray-950 tracking-tight font-sans">Patient Profile Dashboard</h1>
              <p className="text-xs text-gray-500">Secure clinical summary profile last synced: Just now</p>
            </div>

            {/* Quick overview grid info card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Box 1: Upcoming Appointments */}
              <div className="bg-white p-6 border rounded-3xl space-y-4 shadow-3xs text-left">
                <span className="block text-[10px] font-bold text-[#1a1a1a] uppercase tracking-widest font-mono">Consultation Calendar</span>
                <h3 className="font-extrabold text-[#111] text-base">Outpatient Appointments</h3>
                {patientAppointments.length > 0 ? (
                  <div className="space-y-3">
                    {patientAppointments.slice(0, 2).map(apt => (
                      <div key={apt.id} className="p-3 bg-slate-50 rounded-2xl border text-xs relative">
                        <span className="font-bold text-gray-950 block">{apt.doctorName}</span>
                        <span className="text-teal-600 block text-[11px] font-semibold mt-0.5">{apt.departmentName} Specialty</span>
                        <span className="block text-[10px] text-gray-400 font-mono mt-1">📅 {apt.date} at {apt.time}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-slate-50/50 p-4 rounded-2xl text-center text-xs text-gray-400 border border-dashed">
                    No active consulting slots scheduled.
                  </div>
                )}
              </div>

              {/* Box 2: Diagnostic test bookings */}
              <div className="bg-white p-6 border rounded-3xl space-y-4 shadow-3xs text-left">
                <span className="block text-[10px] font-bold text-[#1a1a1a] uppercase tracking-widest font-mono">Diagnostics</span>
                <h3 className="font-extrabold text-[#111] text-base">Specimen Lab Bookings</h3>
                {patientTestBookings.length > 0 ? (
                  <div className="space-y-3">
                    {patientTestBookings.slice(0, 2).map(test => (
                      <div key={test.id} className="p-3 bg-slate-50 rounded-2xl border text-xs">
                        <span className="font-bold text-gray-950 block truncate" title={test.testName}>{test.testName}</span>
                        <span className="text-indigo-600 block text-[11px] font-semibold mt-0.5">{test.mode === 'home' ? '🏠 Home spec dispatch' : '🔬 In-Clinic appointment'}</span>
                        <span className="block text-[10px] text-gray-400 font-mono mt-1">📅 {test.date} at {test.time}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-slate-50/50 p-4 rounded-2xl text-center text-xs text-gray-400 border border-dashed">
                    No laboratory screening scheduled.
                  </div>
                )}
              </div>

              {/* Box 3: Quick Records Overview summary */}
              <div className="bg-white p-6 border rounded-3xl space-y-4 shadow-3xs text-left">
                <span className="block text-[10px] font-bold text-[#1a1a1a] uppercase tracking-widest font-mono">Medical Records Archive</span>
                <h3 className="font-extrabold text-[#111] text-base">Electronic Health Histories</h3>
                <div className="space-y-2.5 text-xs">
                  {medicalRecords.slice(0, 2).map((rec) => (
                    <div key={rec.id} className="flex justify-between items-center bg-slate-50/50 border p-2.5 rounded-xl">
                      <div className="truncate">
                        <span className="font-bold block truncate text-slate-800 text-[11px]">{rec.title}</span>
                        <span className="text-[10px] text-gray-400 block font-mono">{rec.date} • {rec.type}</span>
                      </div>
                      <button
                        onClick={() => setActiveSubTab('records')}
                        className="text-[10px] font-bold text-emerald-600 hover:underline shrink-0"
                      >
                        Launch
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => setActiveSubTab('records')}
                    className="w-full text-center block text-[11px] font-bold text-emerald-600 hover:underline pt-1"
                  >
                    Manage records list ({medicalRecords.length})
                  </button>
                </div>
              </div>

            </div>

            {/* Direct clinician communication Quick Banner */}
            {chatMessages.length > 0 && (
              <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 flex flex-col md:flex-row items-center justify-between text-white gap-6">
                <div className="flex gap-4 items-start text-left">
                  <div className="h-10 w-10 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-xl flex items-center justify-center shrink-0">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white">Direct secure correspondence is logged</h4>
                    <p className="text-xs text-slate-400 mt-1">Yesterday you conversed with Dr. Robert Cole about cholesterol counts. Access messaging to follow up.</p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveSubTab('messaging')}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs py-2.5 px-5 rounded-xl cursor-pointer transition shrink-0 whitespace-nowrap"
                >
                  Converse with Dr. Robert Cole
                </button>
              </div>
            )}
          </div>
        )}

        {/* SubTab 2: Medical Records Archive */}
        {activeSubTab === 'records' && (
          <div className="space-y-8 text-left">
            <div className="space-y-1">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Electronic Health Archives</span>
              <h1 className="text-3xl font-black text-gray-950 font-sans tracking-tight">Clinical Records Lab</h1>
              <p className="text-xs text-gray-500">HIPAA compliant patient registry tracking official diagnostics, medical plans, and pharmacy prescriptions.</p>
            </div>

            {/* Custom record submission simulation */}
            <div className="bg-emerald-50/20 p-5 rounded-3xl border border-emerald-100/40 flex justify-between items-center">
              <div className="text-left space-y-1 max-w-xl">
                <h4 className="font-bold text-sm text-gray-950">Add Personal Symptom Notes</h4>
                <p className="text-xs text-slate-500">Log a local wellness symptom report to save alongside laboratory logs for doctor review.</p>
              </div>
              <button
                onClick={() => setShowCustomRecordModal(true)}
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl cursor-pointer"
              >
                Create Symptom Record
              </button>
            </div>

            {/* Custom record builder pop-up */}
            {showCustomRecordModal && (
              <div className="bg-white border rounded-3xl p-6 space-y-4 max-w-md">
                <h4 className="font-bold text-sm text-gray-950 border-b pb-2">Log Symptom Log</h4>
                <textarea
                  rows={3}
                  value={customSym}
                  onChange={(e) => setCustomSym(e.target.value)}
                  placeholder="Record symptoms experiences (e.g. slight throat inflammation, morning fatigue)..."
                  className="w-full bg-slate-50 border p-3 rounded-xl text-xs text-slate-800"
                ></textarea>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      if (!customSym.trim()) return;
                      const customRec: MedicalRecord = {
                        id: `usr-rec-${Math.floor(Math.random() * 900)}`,
                        patientId: currentUser.id,
                        date: new Date().toISOString().split('T')[0],
                        type: 'Clinical Notes',
                        title: 'User-Logged Symptom Tracker',
                        doctorName: 'Self Record',
                        departmentName: 'General Family Medicine',
                        diagnosis: 'Unsupervised Triage Log',
                        notes: customSym.trim()
                      };
                      const finalRecs = [customRec, ...medicalRecords];
                      setMedicalRecords(finalRecs);
                      localStorage.setItem(`lifecare_records_${currentUser.id}`, JSON.stringify(finalRecs));
                      setCustomSym('');
                      setShowCustomRecordModal(false);
                    }}
                    className="bg-emerald-500 text-white font-bold text-xs py-2 px-3 rounded-lg flex-1 cursor-pointer"
                  >
                    Save Log
                  </button>
                  <button
                    onClick={() => {
                      setCustomSym('');
                      setShowCustomRecordModal(false);
                    }}
                    className="bg-slate-100 text-gray-700 font-semibold text-xs py-2 px-3 rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Records List Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {medicalRecords.map((rec) => (
                <div
                  key={rec.id}
                  id={`rec-item-${rec.id}`}
                  className="bg-white rounded-3xl border border-gray-150 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div className="p-6 text-left space-y-4">
                    {/* Upper label type info */}
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <span className="inline-block text-[10px] font-bold font-mono tracking-wider uppercase bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg">
                          {rec.type}
                        </span>
                        <span className="block text-[10px] text-gray-400 font-mono mt-1">📅 Issued: {rec.date}</span>
                      </div>

                      <button
                        onClick={() => handleTriggerPrint(rec)}
                        title="Download official PDF report copy"
                        className="p-2 bg-slate-50 hover:bg-emerald-50 text-gray-500 hover:text-emerald-700 rounded-xl transition border cursor-pointer flex items-center gap-1 text-[11px] font-bold"
                      >
                        <Download className="h-4 w-4" />
                        <span>Print Report</span>
                      </button>
                    </div>

                    {/* Title Issue */}
                    <div className="space-y-1.5">
                      <h3 className="font-extrabold text-base text-gray-950 font-sans leading-snug">
                        {rec.title}
                      </h3>
                      <div className="text-[11px] text-slate-500 font-medium">
                        Consulting Supervisor: <span className="font-bold text-gray-800">{rec.doctorName}</span> • Unit: {rec.departmentName}
                      </div>
                    </div>

                    {/* Primary Diagnosis */}
                    <div className="pt-3 border-t border-gray-100 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono block">Clinical Indicator:</span>
                      <span className="block font-bold text-xs text-rose-800 bg-rose-50/30 px-3 py-1.5 rounded-lg border border-rose-100/10 font-sans">
                        {rec.diagnosis}
                      </span>
                    </div>

                    {/* notes description */}
                    <p className="text-xs text-gray-500 leading-normal">
                      {rec.notes}
                    </p>

                    {/* Lab indicators panel */}
                    {rec.labResults && rec.labResults.length > 0 && (
                      <div className="space-y-2 bg-slate-50 p-4.5 rounded-2xl border text-xs">
                        <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono mb-2">Registered Biomarkers</span>
                        
                        <div className="space-y-2 max-h-[140px] overflow-auto">
                          {rec.labResults.map((itm, idx) => (
                            <div key={idx} className="flex justify-between items-center text-[11px] pb-1.5 border-b border-gray-200/50 last:border-none">
                              <span className="font-semibold text-gray-700">{itm.key}</span>
                              <div className="flex gap-2 items-center">
                                <span className="font-mono text-gray-950 font-bold">{itm.value}</span>
                                <span className={`font-mono text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${
                                  itm.status === 'normal' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                                }`}>
                                  {itm.status}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Pharmacy Prescription lines */}
                    {rec.prescriptionItems && rec.prescriptionItems.length > 0 && (
                      <div className="space-y-2.5 bg-emerald-50/10 p-4.5 rounded-2xl border border-emerald-100/50 text-xs">
                        <span className="block text-[10px] font-bold text-emerald-700 uppercase tracking-widest font-mono">Pharmaceutical Dispatch Plan</span>
                        
                        <ul className="space-y-2 text-[11px] text-gray-600">
                          {rec.prescriptionItems.map((pr, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <div className="h-1 text-emerald-500 font-extrabold flex items-center mt-1">✔</div>
                              <div>
                                <span className="font-bold text-gray-950 block">{pr.medication}</span>
                                <span className="block text-gray-400 font-mono text-[10px] mt-0.5">Dosage: {pr.dosage} • Frequency: {pr.frequency} ({pr.duration})</span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SubTab 3: Encrypted Secure Messaging */}
        {activeSubTab === 'messaging' && (
          <div className="space-y-8 text-left">
            <div className="space-y-1">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Secure Telehealth correspondence</span>
              <h1 className="text-3xl font-black text-gray-950 font-sans tracking-tight">Portal Secure Messages</h1>
              <p className="text-xs text-gray-500">Fully encrypted messaging console coordinates directly with clinic supervisor physicians. HIPAA compliant transmission channels.</p>
            </div>

            <div className="bg-white rounded-3xl border border-gray-150 shadow-2xs overflow-hidden grid grid-cols-1 md:grid-cols-12 h-[500px]">
              
              {/* Doctor Picker sidebar */}
              <div className="md:col-span-4 border-r border-gray-150 p-4 space-y-3 bg-slate-50 overflow-y-auto">
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono px-2 mb-2">My consulting doctors</span>
                
                {DOCTORS.map((doc) => {
                  const dept = DEPARTMENTS.find(d => d.id === doc.departmentId);
                  const isSelected = doc.id === selectedChatDocId;
                  
                  return (
                    <button
                      key={doc.id}
                      onClick={() => setSelectedChatDocId(doc.id)}
                      className={`flex items-center gap-3 w-full p-2.5 rounded-xl text-left transition cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-500 text-white shadow-md'
                          : 'bg-transparent text-gray-700 hover:bg-white border border-transparent'
                      }`}
                    >
                      <img src={doc.image} alt={doc.name} className="h-10 w-10 rounded-lg object-contain bg-slate-200" />
                      <div className="truncate text-xs">
                        <span className={`block font-bold truncate ${isSelected ? 'text-white' : 'text-gray-950'}`}>{doc.name}</span>
                        <span className={`block text-[10px] truncate ${isSelected ? 'text-emerald-100 font-semibold' : 'text-gray-400'}`}>{doc.role}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Chat Canvas Area */}
              <div className="md:col-span-8 flex flex-col justify-between h-full bg-white relative">
                
                {/* Chat Header details */}
                <div className="p-4 border-b border-gray-150 flex items-center justify-between bg-slate-50">
                  {selectedChatDocId ? (
                    (() => {
                      const activeChatDoc = DOCTORS.find(d => d.id === selectedChatDocId);
                      return (
                        <div className="flex items-center gap-3">
                          <img src={activeChatDoc?.image} alt={activeChatDoc?.name} className="h-8 w-8 rounded-lg object-contain bg-slate-200" />
                          <div className="text-left">
                            <span className="block font-bold text-sm text-gray-950">{activeChatDoc?.name}</span>
                            <span className="block text-[10px] text-gray-500 font-semibold">Active supervising physician</span>
                          </div>
                        </div>
                      );
                    })()
                  ) : (
                    <span className="text-xs text-gray-400">Select consultation doctor</span>
                  )}
                  
                  <div className="flex gap-2 items-center text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-xl">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></div>
                    <span>Secure Line Active</span>
                  </div>
                </div>

                {/* Messages Feed */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[340px]">
                  {chatMessages.filter(m => m.doctorId === selectedChatDocId).length > 0 ? (
                    chatMessages
                      .filter(m => m.doctorId === selectedChatDocId)
                      .map((msg) => {
                        const isDoctor = msg.sender === 'doctor';
                        return (
                          <div key={msg.id} className={`flex flex-col max-w-[75%] ${isDoctor ? 'mr-auto items-start' : 'ml-auto items-end'}`}>
                            <span className="text-[9px] text-gray-400 font-mono mb-0.5">{isDoctor ? msg.doctorName : 'Me'}</span>
                            
                            <div className={`p-3.5 rounded-2xl text-xs leading-relaxed text-left ${
                              isDoctor
                                ? 'bg-slate-100 text-gray-800'
                                : 'bg-emerald-500 text-white shadow-xs shadow-emerald-500/10'
                            }`}>
                              {msg.content}
                            </div>
                          </div>
                        );
                      })
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center p-8 space-y-3.5 text-center text-gray-400">
                      <span className="text-2xl font-mono">🔐</span>
                      <h4 className="font-bold text-sm text-slate-800">Secure Consultation Vault</h4>
                      <p className="text-[11px] leading-relaxed text-gray-500 max-w-sm">No messages exchanged yet under this specific channel. Type your clinical notes below. Under active sandbox, a doctor replies immediately.</p>
                    </div>
                  )}

                  {isDoctorTyping && (
                    <div className="mr-auto flex gap-2 items-center text-xs text-gray-400 bg-slate-50 px-3 py-1.5 rounded-xl border max-w-fit">
                      <div className="flex gap-1">
                        <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                        <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                        <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                      </div>
                      <span>Physician typing guidance...</span>
                    </div>
                  )}

                  <div ref={chatBottomRef} />
                </div>

                {/* Input text compose */}
                <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-150 bg-slate-50 flex gap-2">
                  <input
                    type="text"
                    value={typedMessage}
                    onChange={(e) => setTypedMessage(e.target.value)}
                    placeholder="Enter message for consulting clinician (e.g. cholesterol check schedules)..."
                    className="flex-1 bg-white border px-4 py-3 rounded-xl text-xs text-slate-800 focus:outline-hidden"
                  />
                  <button
                    type="submit"
                    className="p-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl cursor-pointer shadow-md shadow-emerald-500/10 transition"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>

              </div>

            </div>
          </div>
        )}

        {/* SubTab 4: My Active Bookings Cancellation controls */}
        {activeSubTab === 'bookings' && (
          <div className="space-y-10 text-left">
            <div className="space-y-1">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Active Consultation Registry</span>
              <h1 className="text-3xl font-black text-gray-950 font-sans tracking-tight">Active Reservations Workspace</h1>
              <p className="text-xs text-gray-500">Track and manage upcoming outpatient consultations or pathological laboratory samplings.</p>
            </div>

            {/* Appointment Section */}
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-gray-900 border-b pb-2 font-sans flex items-center gap-2">
                <Calendar className="h-5 w-5 text-emerald-500" />
                Specialist Consultation Calendar
              </h2>

              {patientAppointments.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {patientAppointments.map((apt) => (
                    <div key={apt.id} className="bg-white p-6 border rounded-3xl space-y-4 shadow-3xs flex flex-col justify-between">
                      <div className="space-y-3.5">
                        <div className="flex justify-between items-start">
                          <span className="inline-block text-[10px] font-bold font-mono tracking-wider uppercase bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg">
                            Active Consultation
                          </span>
                          <span className="text-slate-400 font-mono text-[10px] font-bold">Ref: {apt.id}</span>
                        </div>

                        <div>
                          <h3 className="font-extrabold text-[#111] text-base">{apt.doctorName}</h3>
                          <span className="text-xs text-gray-400 font-semibold">{apt.departmentName} Department</span>
                        </div>

                        <div className="pt-2 border-t text-xs text-gray-500 space-y-1 bg-slate-50/50 p-3 rounded-xl font-medium">
                          <div>📅 Date: <span className="text-gray-950 font-bold">{apt.date}</span></div>
                          <div>🕒 Hourly Slot: <span className="text-gray-950 font-bold">{apt.time}</span></div>
                          <div className="truncate">📋 Symptoms: <span className="text-gray-950 font-bold max-w-[200px] truncate">{apt.symptoms}</span></div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleCancelAppointment(apt.id)}
                        className="mt-6 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-700 py-3 rounded-2xl text-xs font-bold border border-red-100 transition cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span>Cancel Outpatient Consultation</span>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-12 border text-center text-gray-400 space-y-3">
                  <span className="text-3xl block">📋</span>
                  <h4 className="font-bold text-[#111] text-sm">No Appointments Logged</h4>
                  <p className="text-xs text-gray-400">You don't have any specialist clinic appointments scheduled at LifeCare Hospital.</p>
                </div>
              )}
            </div>

            {/* Laboratories Section */}
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-gray-900 border-b pb-2 font-sans flex items-center gap-2">
                <Microscope className="h-5 w-5 text-teal-500" />
                Specimen extraction & Laboratory Booking
              </h2>

              {patientTestBookings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {patientTestBookings.map((test) => (
                    <div key={test.id} className="bg-white p-6 border rounded-3xl space-y-4 shadow-3xs flex flex-col justify-between">
                      <div className="space-y-3.5">
                        <div className="flex justify-between items-start">
                          <span className="inline-block text-[10px] font-bold font-mono tracking-wider uppercase bg-teal-50 text-teal-800 px-2.5 py-1 rounded-lg">
                            Laboratory test
                          </span>
                          <span className="text-slate-400 font-mono text-[10px] font-bold">Ref: {test.id}</span>
                        </div>

                        <div>
                          <h3 className="font-extrabold text-gray-950 text-base">{test.testName}</h3>
                          <span className="text-xs uppercase font-mono text-teal-600 font-extrabold">
                            {test.mode === 'home' ? '🏠 Specimen Home collection' : '🔬 In-Clinic extraction'}
                          </span>
                        </div>

                        <div className="pt-2 border-t text-xs text-gray-500 space-y-1 bg-slate-50/50 p-3 rounded-xl font-medium">
                          <div>📅 Date: <span className="text-gray-950 font-bold">{test.date}</span></div>
                          <div>🕒 Hourly Slot: <span className="text-gray-950 font-bold">{test.time}</span></div>
                          {test.homeAddress && (
                            <div className="truncate">🏠 Home coordinate: <span className="text-gray-950 font-bold truncate max-w-[200px] inline-block">{test.homeAddress}</span></div>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => handleCancelTestBooking(test.id)}
                        className="mt-6 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-700 py-3 rounded-2xl text-xs font-bold border border-red-100 transition cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span>Cancel Laboratory Appointment</span>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-12 border text-center text-gray-400 space-y-3">
                  <span className="text-3xl block">🔬</span>
                  <h4 className="font-bold text-[#111] text-sm">No Laboratory Registrations</h4>
                  <p className="text-xs text-gray-400 font-medium">You don't have any upcoming diagnostic or imaging tests scheduled at LifeCare Hospital.</p>
                </div>
              )}
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
