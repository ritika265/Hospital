/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, ShieldCheck, Award, Heart, Clipboard, Clock, PhoneCall, Smile, Calendar, Microscope, Layers, MonitorPlay, Film } from 'lucide-react';
import { DEPARTMENTS, DOCTORS } from '../data';

interface HomeProps {
  setCurrentTab: (tab: string) => void;
  setSelectedDeptId: (id: string | null) => void;
}

export default function Home({ setCurrentTab, setSelectedDeptId }: HomeProps) {
  const stats = [
    { value: '15,000+', label: 'Happy Patients Treated Annualy', icon: Smile, color: 'text-emerald-500 bg-emerald-50' },
    { value: '25+', label: 'Years of Clinical Excellence', icon: Award, color: 'text-blue-500 bg-blue-50' },
    { value: '99.4%', label: 'Positive Treatment Outcomes', icon: ShieldCheck, color: 'text-amber-500 bg-amber-50 font-mono' },
    { value: '24/7', label: 'Emergency Core Readiness', icon: Clock, color: 'text-red-500 bg-red-50' }
  ];

  const handleDeptClick = (deptId: string) => {
    setSelectedDeptId(deptId);
    setCurrentTab('departments');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-50/50 min-h-screen text-left" id="home-view">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-950 py-24 text-white">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f766e_1px,transparent_1px),linear-gradient(to_bottom,#0f766e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-15"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Premier HIPAA Compliant Global Healthcare Center</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight font-sans">
                Human Compassion Meets <span className="text-emerald-400">Advanced Medicine</span>
              </h1>
              <p className="text-lg text-emerald-100/80 leading-relaxed max-w-xl">
                LifeCare Hospital brings together world-renowned physicians, cutting-edge diagnostic technology, and a fully integrated, secure Patient Portal so you can manage your records, book testing, and message doctors easily.
              </p>

              {/* Core CTA Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  id="hero-book-apt"
                  onClick={() => {
                    setCurrentTab('booking');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white px-7 py-3.5 rounded-2xl text-base font-semibold tracking-tight shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 transition-all cursor-pointer"
                >
                  <Calendar className="h-5 w-5" />
                  Schedule Appointment
                </button>
                <button
                  id="hero-access-portal"
                  onClick={() => {
                    setCurrentTab('portal');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 active:bg-white/20 text-white border border-white/20 px-7 py-3.5 rounded-2xl text-base font-semibold tracking-tight transition-all cursor-pointer"
                >
                  <Clipboard className="h-5 w-5 text-emerald-400" />
                  Access Patient Portal
                </button>
              </div>

              {/* Micro badge check */}
              <div className="flex flex-wrap gap-4 pt-4 text-xs text-emerald-200/60">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full"></span>
                  <span>Instant Diagnostic Booking</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full"></span>
                  <span>Encrypted Patient Messaging</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full"></span>
                  <span>Real-time Lab Reports</span>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Column */}
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-md">
                {/* Floating card 1 */}
                <div className="absolute -left-6 top-8 z-10 bg-white text-gray-950 p-4 rounded-2xl shadow-xl border border-gray-100/50 flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s' }}>
                  <div className="bg-emerald-100 text-emerald-600 p-2.5 rounded-xl">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="text-left font-sans">
                    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Average Wait Time</span>
                    <span className="text-base font-extrabold text-gray-950 font-mono">under 12 minutes</span>
                  </div>
                </div>

                {/* Floating card 2 */}
                <div className="absolute -right-6 bottom-12 z-10 bg-white text-gray-950 p-4 rounded-2xl shadow-xl border border-gray-100/50 flex items-center gap-3 animate-bounce" style={{ animationDuration: '5s' }}>
                  <div className="bg-teal-100 text-teal-600 p-2.5 rounded-xl">
                    <Microscope className="h-5 w-5" />
                  </div>
                  <div className="text-left font-sans">
                    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Reports Ready</span>
                    <span className="text-base font-extrabold text-gray-950">Under 24 Hours</span>
                  </div>
                </div>

                {/* Main Image Banner with gradient borders */}
                <div className="p-3 bg-white/5 border border-white/10 rounded-3xl shadow-2xl backdrop-blur-md">
                  <div className="overflow-hidden rounded-2xl relative">
                    <img
                      src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600"
                      alt="Modern Digital Consultation"
                      className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-950/80 via-transparent to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hospital stats bar */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 p-4 rounded-2xl hover:bg-slate-50/50 transition-all">
                  <div className={`p-3 rounded-2xl shrink-0 ${stat.color}`}>
                    <Icon className="h-6 w-6 stroke-[2]" />
                  </div>
                  <div>
                    <span className="block text-3xl font-extrabold text-gray-950 tracking-tight">{stat.value}</span>
                    <span className="block text-xs font-medium text-gray-500 leading-tight mt-1">{stat.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Booking Services Quick Shortcut */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest font-mono">Streamlined Booking</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-950 font-sans">
            How Can We Assist You Today?
          </h2>
          <p className="text-sm text-gray-500">
            Select an action to schedule directly with our specialized divisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {/* Card 1: Physician Consult */}
          <div className="bg-white p-8 rounded-3xl shadow-xs border border-gray-100 hover:shadow-md transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-gray-950 font-sans">
                Book General & Specialist Doctors
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Coordinate real-time with leading experts in Cardiology, Oncology, Orthopedics, and and more. Choose in-person or telehealth slots.
              </p>
            </div>
            <button
              onClick={() => {
                setCurrentTab('booking');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-8 flex items-center justify-center gap-2 w-full border border-emerald-500 hover:bg-emerald-50 text-emerald-700 py-3 rounded-2xl text-sm font-semibold tracking-tight transition-all cursor-pointer"
            >
              <span>Schedule Booking Now</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Card 2: Lab & Diagnostic Imaging */}
          <div className="bg-white p-8 rounded-3xl shadow-xs border border-gray-100 hover:shadow-md transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="h-12 w-12 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center">
                <Microscope className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-gray-950 font-sans">
                Book Diagnostic & Lab Screenings
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Schedule Blood Tests, high resolution MRIs, ECGs, Chest CTs, or Allergy evaluations with home sample collection options.
              </p>
            </div>
            <button
              onClick={() => {
                setCurrentTab('testing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-8 flex items-center justify-center gap-2 w-full border border-teal-500 hover:bg-teal-50 text-teal-700 py-3 rounded-2xl text-sm font-semibold tracking-tight transition-all cursor-pointer"
            >
              <span>Browse Test Bookings</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Card 3: Patient Medical Records */}
          <div className="bg-white p-8 rounded-3xl shadow-xs border border-gray-100 hover:shadow-md transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-gray-950 font-sans">
                Access Medical Records & Messaging
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Securely sign in to view your diagnostic lab values, digital prescription lists, or send direct text messages to your consulting doctors.
              </p>
            </div>
            <button
              onClick={() => {
                setCurrentTab('portal');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-8 flex items-center justify-center gap-2 w-full border border-indigo-500 hover:bg-indigo-50 text-indigo-700 py-3 rounded-2xl text-sm font-semibold tracking-tight transition-all cursor-pointer"
            >
              <span>Access Patient Portal</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Clinical Departments */}
      <section className="bg-white py-20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="text-left space-y-3 max-w-xl">
              <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest font-mono">Specialized Core Units</span>
              <h2 className="text-3xl font-extrabold tracking-tight text-gray-950 font-sans">
                World-Class Clinical Specialties
              </h2>
              <p className="text-sm text-gray-500">
                Each of our departments features specialized outpatient facilities, advanced treatment technology, and senior doctors devoted to specific patient categories.
              </p>
            </div>
            <button
              onClick={() => {
                setCurrentTab('departments');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-700 transition"
            >
              <span>View All 6 Departments</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DEPARTMENTS.slice(0, 3).map((dept) => (
              <div
                key={dept.id}
                className="bg-slate-50 hover:bg-white border border-gray-100 hover:border-emerald-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition-all group duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={dept.bannerImage} alt={dept.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white text-left">
                    <span className="text-xs bg-emerald-500 text-white px-2.5 py-1 rounded-lg uppercase tracking-wide font-mono font-bold">
                      Unit Head: {dept.headOfDept.split(',')[0]}
                    </span>
                  </div>
                </div>
                <div className="p-6 text-left space-y-3">
                  <h3 className="text-xl font-bold tracking-tight text-gray-950">
                    {dept.name}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {dept.description}
                  </p>
                  <div className="border-t border-gray-100 pt-3.5 space-y-2">
                    <span className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest font-mono">Common Symptoms Treated:</span>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {dept.symptomsTreated.slice(0, 2).map((sym, index) => (
                        <li key={index} className="flex items-center gap-1.5 line-clamp-1">
                          <span className="h-1 w-1 bg-coral bg-emerald-500 rounded-full"></span>
                          <span>{sym}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2 items-center justify-between">
                    <button
                      onClick={() => handleDeptClick(dept.id)}
                      className="text-xs font-bold text-emerald-600 hover:text-emerald-700 transition cursor-pointer flex items-center gap-1"
                    >
                      <span>Explore Department Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Virtual Hospital Tour & Interactive Media Corridor */}
      <section className="py-20 bg-emerald-950 text-white overflow-hidden relative">
        {/* Decorative ambient background rings and grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#033f2f_1px,transparent_1px),linear-gradient(to_bottom,#033f2f_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30"></div>
        <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl"></div>
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual collage grid of actual photos */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 relative">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden h-40 border border-emerald-500/20 shadow-lg group">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400"
                  alt="Deluxe Room"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-56 border border-emerald-500/20 shadow-lg relative group">
                <img
                  src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=400"
                  alt="MRI Suite"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
                  <div className="h-11 w-11 rounded-full bg-white text-[#111] flex items-center justify-center shadow-md border hover:scale-110 transition cursor-pointer"
                       onClick={() => { setCurrentTab('media'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                    <MonitorPlay className="h-5 w-5 text-emerald-600 ml-0.5 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <div className="rounded-2xl overflow-hidden h-56 border border-emerald-500/20 shadow-lg group">
                <img
                  src="https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&q=80&w=400"
                  alt="Lab research"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-40 border border-emerald-500/20 shadow-lg group">
                <img
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400"
                  alt="Pediatric playroom"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Interactive features and CTA text descriptor on right */}
          <div className="lg:col-span-6 text-left space-y-6">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-emerald-400 font-mono">
              <Film className="h-3.5 w-3.5" />
              <span>Full Self-Guided Interactive Media Corridor</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans leading-tight">
              Tour Our JCI-Accredited Outpatient & Surgery Facilities
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/70 leading-relaxed">
              We understand that visiting a hospital can cause anxiety. To promote absolute transparency and peace of mind, we invite patients to virtually walk through our cardiac suites, pristine pathology labs, Level IV NICU units, and comfortable recovery lounges.
            </p>

            {/* Quick badges of available assets */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-y border-emerald-900/60 py-5 text-xs text-emerald-200">
              <div className="space-y-1">
                <span className="block font-mono text-base font-bold text-white">4 Videos</span>
                <span className="text-slate-400">Walkthrough tours</span>
              </div>
              <div className="space-y-1">
                <span className="block font-mono text-base font-bold text-white">8 Photos</span>
                <span className="text-slate-400">HD clinical spaces</span>
              </div>
              <div className="space-y-1">
                <span className="block font-mono text-base font-bold text-white">100% HIPAA</span>
                <span className="text-slate-400">Secured publication</span>
              </div>
            </div>

            {/* CTA routing button */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => {
                  setCurrentTab('media');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-semibold text-sm px-7 py-3.5 rounded-2xl transition cursor-pointer flex items-center gap-2 shadow-lg shadow-emerald-500/25"
              >
                <span>Launch Virtual Media & Tour Hub</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Meet our highly trusted top physicians */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="text-left space-y-3 max-w-xl">
            <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest font-mono">Clinical Team Standards</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-950 font-sans">
              Meet Our Senior Practitioners
            </h2>
            <p className="text-sm text-gray-500">
              Our clinical leaders hold research credits and teaching credentials from top global institutions, leading custom healthcare teams at LifeCare.
            </p>
          </div>
          <button
            onClick={() => {
              setCurrentTab('doctors');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-700 transition"
          >
            <span>See Active Practitioners list</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {DOCTORS.slice(0, 4).map((doc) => {
            const dept = DEPARTMENTS.find(d => d.id === doc.departmentId);
            return (
              <div key={doc.id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-md transition-all text-left">
                <div className="relative h-64 overflow-hidden bg-slate-50">
                  <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md border border-gray-100 text-slate-800 text-xs font-medium px-2.5 py-1 rounded-xl shadow-xs">
                    ⭐ {doc.rating}
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-emerald-500 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md font-mono">
                      {dept?.name}
                    </span>
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-gray-950 tracking-tight text-base font-sans">{doc.name}</h3>
                  <span className="block text-xs font-mono text-gray-400">{doc.role}</span>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed pt-1 border-t border-gray-50">
                    {doc.bio}
                  </p>
                  <button
                    onClick={() => {
                      setCurrentTab('booking');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full mt-4 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 text-xs font-semibold py-2.5 rounded-xl transition cursor-pointer text-center block"
                  >
                    Schedule Consultation
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Modern Informational Hero Section: Interactive Patient Portal Highlights */}
      <section className="bg-slate-900 text-white py-16 overflow-hidden relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#022c22_1px,transparent_1px),linear-gradient(to_bottom,#022c22_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-left space-y-6">
            <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest font-mono bg-emerald-950 border border-emerald-900 px-3.5 py-1 rounded-full">Secure Healthcare Access Anywhere</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans">
              Take Charge of Your Medical Profile with our Patient Portal
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              No more waiting on hold or tracking paper blood reports. Our secure patient portal is fully integrated into LifeCare, allowing patients to instantly access diagnostic reports, view active prescriptions, and check booking statuses.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="flex gap-3">
                <div className="h-10 w-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center border border-emerald-500/20 shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-sm font-semibold text-white">Full HIPAA Security</span>
                  <p className="text-xs text-slate-400 mt-1">Advanced cryptographic frameworks protect diagnostic and patient communication logs.</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="h-10 w-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center border border-emerald-500/20 shrink-0">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-sm font-semibold text-white">Direct Medical Help</span>
                  <p className="text-xs text-slate-400 mt-1">Converse directly with doctors online. Ideal for followups or medication queries.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => {
                  setCurrentTab('portal');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm px-6 py-3 rounded-xl transition cursor-pointer flex items-center gap-2 shadow-lg shadow-emerald-500/20"
              >
                <span>Access Dashboard Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-800 border border-slate-700/60 p-6 rounded-3xl relative">
            <h3 className="text-lg font-bold text-white tracking-tight border-b border-slate-700 pb-3 h-fit flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-emerald-500 rounded-full inline-block"></span>
              Demo Patient Account Credentials
            </h3>
            <p className="text-xs text-slate-400 mt-3 text-left">
              Try the patient portal using our pre-loaded test patient profile, perfect for exploring medical logs and secure messaging:
            </p>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2 mt-4 text-xs font-mono text-left">
              <div className="flex justify-between">
                <span className="text-slate-500">Demo Account:</span>
                <span className="text-emerald-400">sarah.parker@demo.com</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Access Password:</span>
                <span className="text-emerald-400">care2026</span>
              </div>
            </div>
            <div className="mt-5 text-[11px] text-emerald-400/80 bg-emerald-950/40 border border-emerald-900 rounded-xl p-3 text-center">
              🔐 Preloaded with 3 medical histories, 5 diagnostic panels, and direct correspondence strings.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
