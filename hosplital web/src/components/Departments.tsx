/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Heart, Activity, Baby, Shield, Users, Briefcase, Calendar, CheckCircle, Sparkles, MapPin, Stethoscope } from 'lucide-react';
import { DEPARTMENTS, DOCTORS } from '../data';
import { Department } from '../types';

interface DepartmentsProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  selectedDeptId: string | null;
  setSelectedDeptId: (id: string | null) => void;
}

const ICON_MAP: Record<string, any> = {
  Heart,
  Activity,
  Baby,
  Shield,
  Users,
  Briefcase
};

export default function Departments({
  currentTab,
  setCurrentTab,
  selectedDeptId,
  setSelectedDeptId
}: DepartmentsProps) {
  
  // Default to first department if none selected
  const activeDeptId = selectedDeptId || DEPARTMENTS[0].id;
  const activeDept = DEPARTMENTS.find(d => d.id === activeDeptId) || DEPARTMENTS[0];

  // Also query doctors belonging to this department
  const deptDoctors = DOCTORS.filter(doc => doc.departmentId === activeDept.id);

  const handleBookDept = () => {
    setSelectedDeptId(activeDept.id);
    setCurrentTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDept = (id: string) => {
    setSelectedDeptId(id);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  // Icon component
  const DeptIcon = ICON_MAP[activeDept.icon] || Heart;

  return (
    <div className="bg-slate-50/50 min-h-screen text-left py-12" id="departments-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title Section */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest font-mono">Precision Care Divisions</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-950 font-sans">
            Our Medical Specialized Departments
          </h1>
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
            At LifeCare Hospital, every medical department operates under high standards of medical competence, guided by senior clinical chairs and staffed by experienced nurse coordinators.
          </p>
        </div>

        {/* Dynamic Selector Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Department List Selectors */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-xs space-y-2">
              <span className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest font-mono px-3 mb-2">Select Specialty Wing</span>
              {DEPARTMENTS.map((dept) => {
                const IconComp = ICON_MAP[dept.icon] || Heart;
                const isSelected = dept.id === activeDept.id;
                return (
                  <button
                    key={dept.id}
                    id={`dept-btn-${dept.id}`}
                    onClick={() => setSelectedDeptId(dept.id)}
                    className={`flex items-center gap-4 w-full p-4 rounded-2xl text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/15 font-semibold'
                        : 'bg-transparent text-gray-700 hover:bg-slate-50 hover:text-gray-950 border border-transparent hover:border-gray-100'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl shrink-0 ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-600'
                    }`}>
                      <IconComp className="h-5 w-5 stroke-[2]" />
                    </div>
                    <div className="truncate">
                      <span className="block font-bold text-sm tracking-tight">{dept.name}</span>
                      <span className={`block text-[10px] uppercase font-semibold font-mono ${
                        isSelected ? 'text-emerald-100' : 'text-gray-400'
                      }`}>
                        Head: {dept.headOfDept.split(',')[0]}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Helper Widget */}
            <div className="bg-gradient-to-br from-emerald-950 to-teal-900 text-white p-6 rounded-3xl border border-emerald-800 shadow-md">
              <Sparkles className="h-6 w-6 text-emerald-400 mb-3" />
              <h4 className="font-bold text-sm tracking-tight">Need Direct Triage?</h4>
              <p className="text-xs text-emerald-200/80 leading-relaxed mt-2">
                If you are unsure which department deals with your clinical symptomatology, please write directly in the Patient Portal messaging or schedule a General Medicine checkup. 
              </p>
              <button
                onClick={() => {
                  setSelectedDeptId('dept-general');
                  setCurrentTab('booking');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="mt-4 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold py-2.5 px-4 rounded-xl transition cursor-pointer text-center block w-full"
              >
                Go to General Medicine
              </button>
            </div>
          </div>

          {/* Right Column: Active Department Rich Detail display */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
            {/* Banner Section */}
            <div className="relative h-64 sm:h-80 overflow-hidden">
              <img
                src={activeDept.bannerImage}
                alt={activeDept.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-slate-900/30 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="bg-emerald-500 p-2 rounded-xl text-white">
                      <DeptIcon className="h-5 w-5" />
                    </div>
                    <span className="text-xs uppercase font-extrabold tracking-widest font-mono text-emerald-300">LifeCare Healthcare Division</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-sans">
                    {activeDept.name} Department
                  </h2>
                </div>
              </div>
            </div>

            {/* Content Details Block */}
            <div className="p-6 sm:p-10 space-y-8">
              {/* Leader & Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-gray-100">
                <div className="md:col-span-2 space-y-2">
                  <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">Division Profile</span>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-sans font-medium">
                    {activeDept.description}
                  </p>
                </div>
                <div className="bg-slate-50 p-4.5 rounded-2xl border border-gray-100 flex flex-col justify-center text-left">
                  <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono mb-1">Director & Chair</span>
                  <span className="block font-bold text-sm text-gray-950 font-sans">{activeDept.headOfDept}</span>
                  <span className="block text-xs text-gray-400 mt-1">LifeCare Advisory Board Member</span>
                </div>
              </div>

              {/* Grid: Symptoms & Diagnostics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-3">
                {/* Symptoms block */}
                <div className="space-y-4">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-slate-800 font-mono flex items-center gap-2">
                    <span className="h-2 w-2 bg-rose-500 rounded-full inline-block"></span>
                    Symptomatology Treated
                  </h3>
                  <div className="bg-rose-50/20 p-5 rounded-2xl border border-rose-100/50">
                    <p className="text-xs text-rose-800 font-medium mb-3">If you represent or experience the following, book consultation:</p>
                    <ul className="space-y-2.5 text-xs text-gray-600">
                      {activeDept.symptomsTreated.map((sym, index) => (
                        <li key={index} className="flex gap-2.5 items-start">
                          <CheckCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                          <span>{sym}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Diagnostics Offering block */}
                <div className="space-y-4">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-slate-800 font-mono flex items-center gap-2">
                    <span className="h-2 w-2 bg-emerald-500 rounded-full inline-block"></span>
                    Specialized Diagnostics
                  </h3>
                  <div className="bg-emerald-50/20 p-5 rounded-2xl border border-emerald-100/50">
                    <p className="text-xs text-emerald-800 font-medium mb-3">Providing modern screening mechanisms in-facility:</p>
                    <ul className="space-y-2.5 text-xs text-gray-600">
                      {activeDept.diagnosticOffering.map((diag, index) => (
                        <li key={index} className="flex gap-2.5 items-start">
                          <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{diag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Treatments Panel */}
              <div className="space-y-4 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-gray-100">
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">Therapeutic Capabilities</span>
                <h3 className="font-bold text-lg text-gray-950 font-sans">Primary Medical Treatments & Interventions</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-xs">
                  {activeDept.treatments.map((treat, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-gray-100 shadow-2xs font-semibold text-gray-800">
                      <div className="h-1 text-emerald-500 font-extrabold flex items-center">✔</div>
                      <span>{treat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Department Doctors Listing */}
              <div className="space-y-4 pt-4">
                <div className="flex justify-between items-end">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-slate-800 font-mono">Department Practitioners</h3>
                  <span className="text-xs text-gray-400 font-mono">{deptDoctors.length} Active Specialists</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {deptDoctors.map((doc) => (
                    <div key={doc.id} className="bg-slate-50 p-4 rounded-2xl border border-gray-100 flex gap-4 items-center">
                      <div className="h-14 w-14 rounded-xl overflow-hidden shrink-0 bg-slate-200">
                        <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="truncate">
                        <span className="block font-bold text-sm text-gray-950 truncate">{doc.name}</span>
                        <span className="block text-xs text-gray-400 truncate">{doc.role}</span>
                        <span className="block text-[10px] text-emerald-600 font-semibold mt-1">⭐ {doc.rating} Rating</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Call To Action Button (Mandated by user: "each department should feature clear call-to-action buttons for patients") */}
              <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="text-left space-y-1">
                  <span className="text-xs font-semibold text-gray-400 block font-mono">Ready to schedule with this division?</span>
                  <span className="text-sm font-bold text-gray-950 block">In-person and Telehealth slots are currently open.</span>
                </div>
                <button
                  id={`cta-book-${activeDept.id}`}
                  onClick={handleBookDept}
                  className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white px-8 py-3.5 rounded-2xl font-semibold tracking-tight shadow-lg shadow-emerald-500/15 hover:shadow-xl hover:shadow-emerald-500/30 transition-all cursor-pointer w-full sm:w-auto text-sm"
                >
                  <Calendar className="h-5 w-5" />
                  <span>Book {activeDept.name} Consultation</span>
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
