/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, Heart, User, LogOut, Calendar, Home as HomeIcon } from 'lucide-react';
import { PatientUser } from '../types';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  currentUser: PatientUser | null;
  onLogout: () => void;
}

export default function Navbar({ currentTab, setCurrentTab, currentUser, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'About Us', value: 'about' },
    { label: 'Departments', value: 'departments' },
    { label: 'Our Doctors', value: 'doctors' },
    { label: 'Diagnostic Testing', value: 'testing' },
    { label: 'Media & Tour', value: 'media' },
  ];

  const handleTabChange = (tab: string) => {
    setCurrentTab(tab);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs" id="hospital-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleTabChange('home')}
              className="flex items-center gap-2 text-left focus:outline-hidden group"
              id="logo-button"
            >
              <div className="bg-emerald-500 text-white p-2.5 rounded-xl shadow-md shadow-emerald-500/20 group-hover:bg-emerald-600 transition-all">
                <Heart className="h-6 w-6 stroke-[2.5]" />
              </div>
              <div>
                <span className="block text-xl font-bold tracking-tight text-gray-950 font-sans">
                  LifeCare<span className="text-emerald-500">Hospital</span>
                </span>
                <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-400">
                  Patient First Care
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.value}
                id={`nav-${item.value}`}
                onClick={() => handleTabChange(item.value)}
                className={`px-4 py-2 rounded-xl text-sm font-medium tracking-tight transition-all duration-200 cursor-pointer ${
                  currentTab === item.value
                    ? 'text-emerald-600 bg-emerald-50/70 font-semibold'
                    : 'text-gray-600 hover:text-gray-950 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Booking & Portal Selectors */}
          <div className="hidden md:flex items-center gap-3">
            <button
              id="cta-book-appointment"
              onClick={() => handleTabChange('booking')}
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium tracking-tight shadow-md shadow-emerald-500/15 hover:shadow-lg hover:shadow-emerald-500/25 transition-all cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              Book Appointment
            </button>

            {currentUser ? (
              <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
                <button
                  id="portal-profile-btn"
                  onClick={() => handleTabChange('portal')}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold tracking-tight cursor-pointer border ${
                    currentTab === 'portal'
                      ? 'bg-amber-50 border-amber-200 text-amber-700'
                      : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  Portal: {currentUser.name.split(' ')[0]}
                </button>
                <button
                  id="logout-btn"
                  onClick={onLogout}
                  title="Logout from Patient Portal"
                  className="p-2.5 rounded-xl border border-gray-200 text-gray-500 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                id="portal-login-btn"
                onClick={() => handleTabChange('portal')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium tracking-tight border transition-all cursor-pointer ${
                  currentTab === 'portal'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700 font-semibold'
                    : 'border-gray-200 hover:border-gray-400 hover:bg-gray-50 text-gray-700'
                }`}
              >
                <User className="h-4 w-4" />
                Patient Portal
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden gap-2">
            <button
              onClick={() => handleTabChange('booking')}
              className="p-2.5 bg-emerald-500 text-white rounded-xl shadow-md"
              title="Book Appointment"
            >
              <Calendar className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-500 hover:text-gray-950 hover:bg-gray-50 rounded-xl border border-gray-100"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white/98 backdrop-blur-xl animate-fadeIn">
          <div className="px-2 pt-3 pb-6 space-y-1.5 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleTabChange(item.value)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium tracking-tight cursor-pointer ${
                  currentTab === item.value
                    ? 'text-emerald-600 bg-emerald-50 font-semibold'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 mt-4 border-t border-gray-100 px-4 space-y-3">
              <button
                onClick={() => handleTabChange('booking')}
                className="flex items-center justify-center gap-2 w-full bg-emerald-500 text-white py-3 px-4 rounded-xl text-base font-semibold tracking-tight shadow-md"
              >
                <Calendar className="h-5 w-5" />
                Book Appointment
              </button>
              {currentUser ? (
                <div className="space-y-2">
                  <button
                    onClick={() => handleTabChange('portal')}
                    className="flex items-center justify-center gap-2 w-full border border-amber-200 bg-amber-50 text-amber-800 py-3 px-4 rounded-xl text-base font-semibold tracking-tight"
                  >
                    <User className="h-5 w-5 text-amber-600" />
                    Patient Portal ({currentUser.name})
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 w-full border border-red-100 bg-red-50 text-red-700 py-3 px-4 rounded-xl text-base font-semibold tracking-tight"
                  >
                    <LogOut className="h-5 w-5" />
                    Sign Out of Portal
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleTabChange('portal')}
                  className="flex items-center justify-center gap-2 w-full border border-gray-200 text-gray-700 py-3 px-4 rounded-xl text-base font-medium tracking-tight hover:bg-gray-50"
                >
                  <User className="h-5 w-5 text-gray-400" />
                  Access Patient Portal
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
