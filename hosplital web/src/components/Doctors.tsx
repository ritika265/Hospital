/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Filter, Calendar, Award, Star, Mail, Check, MessageSquare } from 'lucide-react';
import { DEPARTMENTS, DOCTORS } from '../data';
import { Doctor } from '../types';

interface DoctorsProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  setSelectedDoctorId: (id: string | null) => void;
  setSelectedDeptId: (id: string | null) => void;
}

export default function Doctors({
  currentTab,
  setCurrentTab,
  setSelectedDoctorId,
  setSelectedDeptId
}: DoctorsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDeptId, setFilterDeptId] = useState('all');

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.education.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = filterDeptId === 'all' || doc.departmentId === filterDeptId;
    return matchesSearch && matchesDept;
  });

  const handleBookDoctor = (doc: Doctor) => {
    setSelectedDoctorId(doc.id);
    setSelectedDeptId(doc.departmentId);
    setCurrentTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMessageDoctor = (doc: Doctor) => {
    setSelectedDoctorId(doc.id);
    setCurrentTab('portal'); // Take to portal for secure messaging!
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-50/50 min-h-screen text-left py-12" id="doctors-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Block */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest font-mono">Expert Medical Staff</span>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-950 font-sans">
            Our Senior Medical Practitioners
          </h1>
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
            Every clinical specialist at LifeCare Hospital brings extensive experience and recognized qualifications. Filter by department or search by keyword to locate the ideal physician for your needs.
          </p>
        </div>

        {/* Search and Filters Controller */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search bar */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search physicians by name, role, or qualification..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 pr-4 py-3 bg-slate-50 rounded-2xl w-full border border-gray-100 focus:outline-hidden focus:border-emerald-500 focus:bg-white text-sm"
              id="doctor-search-input"
            />
          </div>

          {/* Department Filter Pills */}
          <div className="flex flex-wrap gap-2 items-center justify-start w-full md:w-auto">
            <div className="flex gap-1 bg-slate-50 p-1 rounded-2xl border border-gray-100">
              <button
                onClick={() => setFilterDeptId('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  filterDeptId === 'all'
                    ? 'bg-emerald-500 text-white shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                All Specialists
              </button>
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setFilterDeptId(dept.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    filterDeptId === dept.id
                      ? 'bg-emerald-500 text-white shadow-xs'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {dept.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doc) => {
              const dept = DEPARTMENTS.find((d) => d.id === doc.departmentId);
              return (
                <div
                  key={doc.id}
                  id={`doctor-card-${doc.id}`}
                  className="bg-white rounded-3xl border border-gray-150 shadow-2xs hover:shadow-lg hover:border-gray-200 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  {/* Avatar / Core stats view */}
                  <div>
                    <div className="relative h-64 bg-slate-100 overflow-hidden">
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-full h-full object-cover object-top"
                      />
                      {/* Gradient cover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent"></div>
                      
                      {/* Department pill */}
                      <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5 items-center">
                        <span className="bg-emerald-500 text-white text-[10px] uppercase font-mono font-extrabold tracking-wider px-2.5 py-1 rounded-lg">
                          {dept?.name}
                        </span>
                        <span className="bg-white/95 backdrop-blur-md text-[#1c1c1c] text-[10px] font-bold px-2 py-1 rounded-lg shadow-2xs flex items-center gap-1 font-mono">
                          ⭐ {doc.rating} Rating
                        </span>
                      </div>

                      {/* Years Exp badge */}
                      <div className="absolute top-4 right-4 bg-slate-900/40 text-emerald-300 text-[10px] font-mono leading-none border border-emerald-400/20 px-3 py-1.5 rounded-full font-bold uppercase backdrop-blur-md">
                        {doc.experience} Yrs Experience
                      </div>
                    </div>

                    {/* Bio details */}
                    <div className="p-6 text-left space-y-4">
                      <div className="space-y-1">
                        <h3 className="text-xl font-bold tracking-tight text-gray-950 font-sans">
                          {doc.name}
                        </h3>
                        <span className="block text-xs font-mono font-bold text-emerald-600">
                          {doc.role}
                        </span>
                      </div>

                      <p className="text-xs text-gray-500 leading-relaxed font-sans mt-2">
                        {doc.bio}
                      </p>

                      <div className="pt-3 border-t border-gray-50 space-y-2.5 text-xs">
                        <div className="flex items-start gap-2.5">
                          <Award className="h-4 w-4 text-[#bf9b30] shrink-0 mt-0.5" />
                          <div>
                            <span className="block text-slate-400 font-mono text-[9px] uppercase font-bold">Credential Board</span>
                            <span className="block font-medium text-gray-800">{doc.education}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <Calendar className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <div>
                            <span className="block text-slate-400 font-mono text-[9px] uppercase font-bold">Active Attendance Days</span>
                            <span className="block text-gray-700 font-semibold">{doc.availability.days.join(', ')}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="p-6 border-t border-gray-100 flex flex-col gap-2">
                    <button
                      onClick={() => handleBookDoctor(doc)}
                      className="w-full bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white py-3 rounded-xl text-xs font-bold font-sans tracking-tight shadow-md shadow-emerald-500/10 hover:shadow-lg transition-all cursor-pointer text-center block"
                    >
                      Book In-Unit Checkup
                    </button>
                    <button
                      onClick={() => handleMessageDoctor(doc)}
                      className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-center flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>Encrypted Portal Query</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-16 border border-gray-100 text-center max-w-md mx-auto space-y-4">
            <span className="text-3xl">🔎</span>
            <h3 className="text-lg font-bold text-gray-950 font-sans">No Practitioners Located</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              We couldn't locate any matching specialists under "{searchTerm}". Please check your query or choose "All Specialists".
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setFilterDeptId('all');
              }}
              className="bg-emerald-500 text-white rounded-xl text-xs font-semibold px-5 py-2.5 mt-2 cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
