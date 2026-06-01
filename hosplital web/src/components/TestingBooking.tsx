/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Microscope, Clock, ShieldCheck, Mail, MapPin, Calendar, Heart, FileText, CheckCircle, AlertCircle, Home as HomeIcon, Building } from 'lucide-react';
import { LAB_TESTS } from '../data';
import { LabTest, TestBooking, PatientUser } from '../types';

interface TestingBookingProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  currentUser: PatientUser | null;
}

export default function TestingBooking({ currentTab, setCurrentTab, currentUser }: TestingBookingProps) {
  // Step model: 'browse' | 'details' | 'success'
  const [selectedTest, setSelectedTest] = useState<LabTest | null>(null);
  const [bookingMode, setBookingMode] = useState<'clinic' | 'home'>('clinic');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [patientName, setPatientName] = useState(currentUser?.name || '');
  const [patientEmail, setPatientEmail] = useState(currentUser?.email || '');
  const [patientPhone, setPatientPhone] = useState(currentUser?.phone || '');
  const [homeAddress, setHomeAddress] = useState(currentUser?.address || '');
  const [testNotes, setTestNotes] = useState('');
  
  const [activeStep, setActiveStep] = useState<'selection' | 'details' | 'confirm'>('selection');
  const [bookedReceipt, setBookedReceipt] = useState<TestBooking | null>(null);
  
  const [errorMsg, setErrorMsg] = useState('');

  const handleSelectTest = (test: LabTest) => {
    setSelectedTest(test);
    setActiveStep('details');
    // Pre-populate if current user
    if (currentUser) {
      setPatientName(currentUser.name);
      setPatientEmail(currentUser.email);
      setPatientPhone(currentUser.phone);
      if (currentUser.address) setHomeAddress(currentUser.address);
    }
  };

  const timeSlots = [
    '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const handleTriggerBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!selectedTest) return;
    if (!scheduledDate) {
      setErrorMsg('Please select a valid date for testing.');
      return;
    }
    if (!scheduledTime) {
      setErrorMsg('Please select an active hourly time slot.');
      return;
    }
    if (!patientName.trim()) {
      setErrorMsg('Please write the patient’s full legal name.');
      return;
    }
    if (!patientEmail.trim() || !patientEmail.includes('@')) {
      setErrorMsg('Please provide a valid contact email address.');
      return;
    }
    if (bookingMode === 'home' && !homeAddress.trim()) {
      setErrorMsg('Please write your home coordinates for specimen home extraction.');
      return;
    }

    // Book
    const receipt: TestBooking = {
      id: `tst-rec-${Math.floor(1000 + Math.random() * 9000)}`,
      patientId: currentUser?.id || 'guest-patient',
      patientName,
      patientEmail,
      patientPhone,
      testId: selectedTest.id,
      testName: selectedTest.name,
      date: scheduledDate,
      time: scheduledTime,
      mode: bookingMode,
      homeAddress: bookingMode === 'home' ? homeAddress : undefined,
      status: 'scheduled',
      createdAt: new Date().toISOString().split('T')[0]
    };

    // Save index in localStorage for user integration
    try {
      const storedBookings = JSON.parse(localStorage.getItem('lifecare_test_bookings') || '[]');
      storedBookings.push(receipt);
      localStorage.setItem('lifecare_test_bookings', JSON.stringify(storedBookings));
    } catch (err) {
      console.error('Local Storage error', err);
    }

    setBookedReceipt(receipt);
    setActiveStep('confirm');
  };

  return (
    <div className="bg-slate-50/50 min-h-screen text-left py-12" id="testing-booking-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Title */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs font-extrabold text-teal-600 uppercase tracking-widest font-mono">Modern Diagnostics Unit</span>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-950 font-sans">
            Diagnostic & Laboratory Testing Scheduling
          </h1>
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed font-sans">
            LifeCare delivers precise pathological analyses and non-invasive high density radiography imaging. Complete your booking, configure home specimen collection, and download your results securely directly inside the patient portal within 12-24 hours.
          </p>
        </div>

        {/* Step Visual indicator */}
        <div className="flex items-center gap-4 max-w-xl bg-white p-3.5 rounded-2xl border border-gray-100 shadow-3xs font-medium text-xs text-gray-400">
          <span className={`${activeStep === 'selection' ? 'text-teal-600 font-bold' : 'text-gray-400'}`}>1. Select Diagnosis Test</span>
          <span className="text-gray-300">/</span>
          <span className={`${activeStep === 'details' ? 'text-teal-600 font-bold' : 'text-gray-400'}`}>2. Schedule Details</span>
          <span className="text-gray-300">/</span>
          <span className={`${activeStep === 'confirm' ? 'text-teal-600 font-bold' : 'text-gray-400'}`}>3. Confirmation Receipt</span>
        </div>

        {activeStep === 'selection' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {LAB_TESTS.map((test) => (
                <div
                  key={test.id}
                  id={`test-opt-${test.id}`}
                  className="bg-white border border-gray-150 rounded-3xl p-6.5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="inline-block text-[10px] font-bold tracking-wider uppercase bg-teal-50 text-teal-700 px-2.5 py-1 rounded-lg font-mono">
                        {test.category}
                      </span>
                      <span className="text-xl font-black text-gray-950 font-mono">
                        ${test.price}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-gray-950 tracking-tight font-sans">
                      {test.name}
                    </h3>

                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                      {test.description}
                    </p>

                    <div className="pt-3 border-t border-gray-50 space-y-2 text-xs">
                      <div className="flex items-center gap-2 text-gray-500">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span>Duration: {test.duration}</span>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl border border-gray-100 text-[11px] text-gray-500 leading-snug">
                        <span className="font-bold text-gray-800 font-sans block mb-0.5">Preparation Instructions:</span>
                        {test.preparation}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleSelectTest(test)}
                    className="w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-2xl text-xs transition cursor-pointer text-center block shadow-xs"
                  >
                    Select Test & Schedule
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeStep === 'details' && selectedTest && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-w-5xl mx-auto">
            {/* Form Column */}
            <form onSubmit={handleTriggerBooking} className="p-6 sm:p-10 lg:col-span-7 space-y-6 text-left">
              <h2 className="text-2xl font-extrabold tracking-tight text-gray-950 font-sans">
                Testing Logistics & Identity
              </h2>

              {errorMsg && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl flex items-start gap-2.5 text-xs text-red-800">
                  <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Mode Selection */}
              <div className="space-y-3">
                <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">1. Extraction Location Option</span>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setBookingMode('clinic')}
                    className={`p-4 rounded-2xl border text-left flex gap-3 items-center cursor-pointer transition ${
                      bookingMode === 'clinic'
                        ? 'border-teal-500 bg-teal-50/50 text-teal-900 font-semibold'
                        : 'border-gray-200 hover:border-gray-300 text-gray-600 bg-white'
                    }`}
                  >
                    <Building className="h-5 w-5 text-teal-600 shrink-0" />
                    <div>
                      <span className="block text-xs">In-Clinic Analysis</span>
                      <span className="block text-[9px] text-gray-400">At Science Parkway Center</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setBookingMode('home')}
                    className={`p-4 rounded-2xl border text-left flex gap-3 items-center cursor-pointer transition ${
                      bookingMode === 'home'
                        ? 'border-teal-500 bg-teal-50/50 text-teal-900 font-semibold'
                        : 'border-gray-200 hover:border-gray-300 text-gray-600 bg-white'
                    }`}
                  >
                    <HomeIcon className="h-5 w-5 text-teal-600 shrink-0" />
                    <div>
                      <span className="block text-xs">Home specimen extraction</span>
                      <span className="block text-[9px] text-gray-400">Certified Nurse dispatch</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">2. Selection Date</label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="w-full text-slate-800 bg-slate-50 border border-gray-150 rounded-xl p-3 text-xs"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">3. Select Active Hour Slot</label>
                  <select
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full text-slate-800 bg-slate-50 border border-gray-150 rounded-xl p-3 text-xs"
                    required
                  >
                    <option value="">-- Choose Slot --</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Patient Profile */}
              <div className="space-y-4 pt-2">
                <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">4. Patient Demographics</span>
                
                <div className="space-y-2">
                  <label className="block text-xs text-slate-500 font-medium">Patient Legal Name</label>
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
                    <label className="block text-xs text-slate-500 font-medium">Contact Email</label>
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
                    <label className="block text-xs text-slate-500 font-medium">Contact Phone</label>
                    <input
                      type="tel"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="w-full bg-slate-50 border border-gray-150 rounded-xl p-3 text-xs"
                      required
                    />
                  </div>
                </div>

                {bookingMode === 'home' && (
                  <div className="space-y-2">
                    <label className="block text-xs text-rose-500 font-medium">Specimen Extraction Home Coordinates *</label>
                    <textarea
                      rows={2}
                      value={homeAddress}
                      onChange={(e) => setHomeAddress(e.target.value)}
                      placeholder="Write your complete street line, flat number, city, zip code..."
                      className="w-full bg-slate-50 border border-red-200 focus:border-teal-500 rounded-xl p-3 text-xs"
                      required
                    ></textarea>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="block text-xs text-slate-500 font-medium">Clinical Notes (Optional)</label>
                  <textarea
                    rows={2}
                    value={testNotes}
                    onChange={(e) => setTestNotes(e.target.value)}
                    placeholder="Provide details about symptoms, referring doctor, or pre-existing clinical inquiries..."
                    className="w-full bg-slate-50 border border-gray-150 rounded-xl p-3 text-xs"
                  ></textarea>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-6 border-t border-gray-100 flex gap-4">
                <button
                  type="button"
                  onClick={() => setActiveStep('selection')}
                  className="px-6 py-3 border border-gray-200 rounded-xl text-xs font-semibold hover:bg-slate-50 text-gray-600 transition cursor-pointer"
                >
                  Back to Selection
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs py-3 rounded-xl transition cursor-pointer text-center"
                >
                  Submit Testing Booking Receipt
                </button>
              </div>
            </form>

            {/* Test detail card summary Panel */}
            <div className="lg:col-span-5 bg-slate-50 p-6 sm:p-10 border-l border-gray-150 flex flex-col justify-between text-left">
              <div className="space-y-6">
                <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Summary Checklist</span>
                
                <div className="space-y-3">
                  <span className="block text-[11px] font-bold text-teal-600 uppercase font-mono">{selectedTest.category} Unit</span>
                  <h3 className="font-extrabold text-xl text-gray-950 leading-tight font-sans">
                    {selectedTest.name}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans">
                    {selectedTest.description}
                  </p>
                </div>

                <div className="space-y-4 border-t border-gray-200 pt-6">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Scheduled Price:</span>
                    <span className="font-black text-gray-950 font-mono text-base">${selectedTest.price}</span>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Operation Duration:</span>
                    <span className="font-semibold text-gray-800">{selectedTest.duration}</span>
                  </div>

                  <div className="bg-white border p-4 rounded-xl space-y-1.5 text-xs text-gray-500">
                    <span className="font-bold text-amber-800 block text-[11px] font-sans">🚨 Care Preparation:</span>
                    <p className="text-[11px] leading-relaxed">{selectedTest.preparation}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-gray-200 pt-6 text-[10px] text-gray-400 space-y-2 leading-relaxed">
                <div className="flex gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>Laboratories are fully CAPS & HIPAA authorized. Results are finalized via senior pathological sign-off.</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeStep === 'confirm' && bookedReceipt && (
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg text-center max-w-lg mx-auto space-y-6">
            <div className="h-14 w-14 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-teal-100 shadow-xs">
              <CheckCircle className="h-7 w-7" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-teal-600 uppercase tracking-widest font-mono">Schedule Completed Successfully</span>
              <h2 className="text-2xl font-black text-gray-950 tracking-tight font-sans">
                Laboratory Diagnostic Scheduled
              </h2>
              <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
                Your reservation under receipt ID <span className="font-mono bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded font-bold">{bookedReceipt.id}</span> is logged in LifeCare database. 
              </p>
            </div>

            {/* Print details */}
            <div className="bg-slate-50 border p-5 rounded-2xl text-left space-y-3 text-xs">
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-400">Diagnostic Requested:</span>
                <span className="font-bold text-gray-950 max-w-[200px] text-right truncate" title={bookedReceipt.testName}>{bookedReceipt.testName}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-400">Patient:</span>
                <span className="font-semibold text-gray-900">{bookedReceipt.patientName}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-400">Date & Time:</span>
                <span className="font-semibold text-gray-900">{bookedReceipt.date} at {bookedReceipt.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Extraction Workflow:</span>
                <span className="font-bold uppercase text-teal-600 font-mono">
                  {bookedReceipt.mode === 'home' ? 'Home spec collection dispatch' : 'In-Clinic extraction'}
                </span>
              </div>
            </div>

            {/* Portal Sync Advice */}
            <div className="bg-teal-50/50 border border-teal-100 text-teal-800 p-4 rounded-xl text-center text-xs">
              💡 **Sync Completed**: This reservation is added to your secure LifeCare Patient Portal under "Test Bookings". Make sure to review preparation guides and download completed blood analyses.
            </div>

            {/* CTA action */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  setSelectedTest(null);
                  setBookedReceipt(null);
                  setActiveStep('selection');
                }}
                className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold py-3 px-4 rounded-xl text-xs text-center border cursor-pointer"
              >
                Schedule Another Test
              </button>
              <button
                onClick={() => {
                  setCurrentTab('portal');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl text-xs text-center cursor-pointer shadow-md"
              >
                Go to Patient Portal
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
