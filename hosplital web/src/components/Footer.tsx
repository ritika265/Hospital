/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Phone, MapPin, Clock, ShieldCheck, Mail, ArrowRight } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const handleTabChange = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-400 border-t border-gray-800 font-sans" id="hospital-footer">
      {/* Upper Footer: Quick Action emergency bar */}
      <div className="border-b border-gray-800 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-red-500/10 text-red-500 p-2.5 rounded-xl border border-red-500/20">
                <Phone className="h-5 w-5 animate-pulse" />
              </div>
              <div className="text-left">
                <span className="block text-xs uppercase tracking-wider text-red-500 font-mono font-bold">24/7 Life Emergency Line</span>
                <span className="text-lg font-bold text-white font-mono">+1 (800) 555-0199</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleTabChange('booking')}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold tracking-tight transition-all cursor-pointer"
              >
                Schedule Consultation
              </button>
              <button
                onClick={() => handleTabChange('portal')}
                className="border border-gray-700 hover:border-gray-500 hover:bg-gray-800 text-white px-5 py-2.5 rounded-xl text-sm font-medium tracking-tight transition-all cursor-pointer"
              >
                Interactive Patient Portal
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
          {/* Col 1: Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-500/10 text-emerald-400 p-2 rounded-lg border border-emerald-500/20">
                <Heart className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white font-sans">
                LifeCare<span className="text-emerald-400">Hospital</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              LifeCare Hospital stands as a premier global healthcare institute dedicated to clinical excellence, compassionate patient care, and continuous therapeutic innovation.
            </p>
            <div className="flex items-center gap-2 text-xs bg-emerald-500/5 text-emerald-400 border border-emerald-500/10 px-3 py-2 rounded-xl w-fit">
              <ShieldCheck className="h-4 w-4" />
              <span>HIPAA Compliant & Secured</span>
            </div>
          </div>

          {/* Col 2: Services / Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-wider text-white uppercase font-mono">Our Specialties</h4>
            <ul className="space-y-2 text-sm">
              {['Cardiology', 'Neurology & Neurosurgery', 'Pediatrics', 'Orthopedics', 'Oncology', 'General Medicine'].map((tab) => (
                <li key={tab}>
                  <button
                    onClick={() => handleTabChange('departments')}
                    className="hover:text-white transition-colors flex items-center gap-1 group text-left cursor-pointer"
                  >
                    <ArrowRight className="h-3 w-3 text-emerald-500 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
                    <span>{tab} Services</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-wider text-white uppercase font-mono">Resources</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home Page Dashboard', tab: 'home' },
                { label: 'About LifeCare', tab: 'about' },
                { label: 'Meet Expert Doctors', tab: 'doctors' },
                { label: 'Lab & Diagnostic Booking', tab: 'testing' },
                { label: 'My Medical Records Portal', tab: 'portal' },
                { label: 'Encrypted Messaging', tab: 'portal' }
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleTabChange(item.tab)}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Reach Us */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-wider text-white uppercase font-mono">Our Location</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>100 Health Science Parkway, Sector 4, Bio-City, NY 10021</span>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>patientcare@lifecare.org</span>
              </li>
              <li className="flex gap-3">
                <Clock className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white">Outpatient Division:</span>
                  <span className="block text-xs text-gray-500">Mon - Sat: 08:00 AM - 08:00 PM</span>
                  <span className="block text-xs text-gray-500">Emergency Care: 24/7 Hours Active</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Lower copyright bar */}
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <div>
            &copy; {new Date().getFullYear()} LifeCare Hospital Healthcare Group. All rights reserved. Registered Provider ID: #LC-990-252.
          </div>
          <div className="flex gap-4">
            <span className="hover:text-gray-400">Terms of Service</span>
            <span className="hover:text-gray-400">Privacy Policy</span>
            <span className="hover:text-gray-400">Patient Bill of Rights</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
