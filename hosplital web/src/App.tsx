/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Departments from './components/Departments';
import Doctors from './components/Doctors';
import TestingBooking from './components/TestingBooking';
import AppointmentBooking from './components/AppointmentBooking';
import PatientPortal from './components/PatientPortal';
import MediaTour from './components/MediaTour';
import Footer from './components/Footer';
import { PatientUser } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [selectedDeptId, setSelectedDeptId] = useState<string | null>(null);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<PatientUser | null>(null);

  // Restore active login session on page boot
  useEffect(() => {
    try {
      const activeUser = localStorage.getItem('lifecare_active_user');
      if (activeUser) {
        setCurrentUser(JSON.parse(activeUser));
      }
    } catch (err) {
      console.error('Failed to parse active user session', err);
    }
  }, []);

  const handleLogin = (user: PatientUser) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('lifecare_active_user', JSON.stringify(user));
    } catch (err) {
      console.error('Failed to preserve user session', err);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('lifecare_active_user');
    } catch (err) {
      console.error('Failed to remove user session', err);
    }
    // Pull back to home portal dashboard login
    setCurrentTab('portal');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white" id="lifecare-root-container">
      {/* Universal Secured Service Status Banner */}
      <div className="bg-emerald-600 text-white py-2 px-4 text-center text-xs font-medium font-sans flex items-center justify-center gap-2" id="emergancy-marquee-bar">
        <span className="inline-block h-2 w-2 rounded-full bg-white animate-pulse"></span>
        <span>LifeCare Outpatient Division and emergency facilities are under active diagnostic parameters. Emergency call lines: +1 (800) 555-0199</span>
      </div>

      {/* Main Header navigation */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main tab panel layout */}
      <main className="flex-grow animate-fadeIn" key={currentTab} id="main-content-panels">
        {currentTab === 'home' && (
          <Home
            setCurrentTab={setCurrentTab}
            setSelectedDeptId={setSelectedDeptId}
          />
        )}

        {currentTab === 'about' && <About />}

        {currentTab === 'departments' && (
          <Departments
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            selectedDeptId={selectedDeptId}
            setSelectedDeptId={setSelectedDeptId}
          />
        )}

        {currentTab === 'doctors' && (
          <Doctors
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            setSelectedDoctorId={setSelectedDoctorId}
            setSelectedDeptId={setSelectedDeptId}
          />
        )}

        {currentTab === 'testing' && (
          <TestingBooking
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            currentUser={currentUser}
          />
        )}

        {currentTab === 'booking' && (
          <AppointmentBooking
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            selectedDeptId={selectedDeptId}
            setSelectedDeptId={setSelectedDeptId}
            selectedDoctorId={selectedDoctorId}
            setSelectedDoctorId={setSelectedDoctorId}
            currentUser={currentUser}
          />
        )}

        {currentTab === 'media' && <MediaTour />}

        {currentTab === 'portal' && (
          <PatientPortal
            currentUser={currentUser}
            onLogin={handleLogin}
            onLogout={handleLogout}
          />
        )}
      </main>

      {/* Hospital Footer */}
      <Footer setCurrentTab={setCurrentTab} />
    </div>
  );
}
