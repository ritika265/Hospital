/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Heart, Award, Users, BookOpen, Stethoscope, ChevronRight } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      title: 'Clinical Excellence & Safety',
      description: 'We continuously invest in certified high-precision diagnostic and surgical robotics to ensure patient risk is minimized and recovery times are optimized.',
      icon: Stethoscope,
      accent: 'text-emerald-600 bg-emerald-50'
    },
    {
      title: 'Empathetic Patient Care',
      description: 'We treat people, not just diseases. Our patient-centered approach provides comfortable, spacious rooms, family-friendly spaces, and transparent guidance.',
      icon: Heart,
      accent: 'text-rose-600 bg-rose-50'
    },
    {
      title: 'Academic Research & Innovation',
      description: 'LifeCare serves as a key clinical training and research hub partner, participating directly in international molecular trials and wellness researches.',
      icon: BookOpen,
      accent: 'text-indigo-600 bg-indigo-50'
    },
    {
      title: 'Secure Account Coordination',
      description: 'We lead in medical confidentiality compliance. Our systems are fully HIPAA-certified, providing instantaneous secure data lines via the patient portal.',
      icon: ShieldCheck,
      accent: 'text-teal-600 bg-teal-50'
    }
  ];

  const milestones = [
    { year: '2001', title: 'The Foundation', description: 'Established as LifeCare Cardiothoracic Center with 50 inpatient beds.' },
    { year: '2008', title: 'Full Spectrum Expansion', description: 'Opened dedicated Neurology, Pediatrics, Orthopedics, and Oncology wings.' },
    { year: '2015', title: 'Robotics Integration', description: 'Acquired robotic joint replacement and high-precision stereotactic radiology rigs.' },
    { year: '2022', title: 'Level IV NICU & Global Accreditation', description: 'Certified as Level IV Neonatal Intensive Care Unit and achieved formal JCI credentials.' },
    { year: '2026', title: 'Integrated Patient Portal Ecosystem', description: 'Launched encrypted digital records, online message boards, and in-home testing workflows.' }
  ];

  return (
    <div className="bg-slate-50/50 min-h-screen text-left py-12" id="about-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Breadcrumb / Summary */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest font-mono">Our Narrative</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-950 font-sans">
            Serving Our Community with Scientific Rigor and Deep Care
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed">
            Founded with simple vision to deliver world-standard healthcare locally, LifeCare Hospital has matured from a focused cardiac center into a multi-disciplinary network, providing outstanding therapeutic support for millions of families.
          </p>
        </div>

        {/* Feature grid with custom blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-gray-950">
              Our Vision & Ethical Commitment
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              We operate under simple standard: clinical excellence should never feel sterile or unreachable. Every doctor, laboratory assistant, and nurse at LifeCare Hospital is trained to prioritize patient comfort, answer queries clearly, and make healthcare coordination clean and seamless.
            </p>
            
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-2xl border border-gray-100 flex items-start gap-4">
                <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl shrink-0 mt-1">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-950">Joint Commission International (JCI) Accredited</h4>
                  <p className="text-xs text-gray-500 mt-1">Awarded the gold standard seal for clinical quality and patient-safety metrics.</p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-100 flex items-start gap-4">
                <div className="bg-teal-50 text-teal-600 p-2.5 rounded-xl shrink-0 mt-1">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-950">100% HIPAA Secured Patient Communications</h4>
                  <p className="text-xs text-gray-500 mt-1">Ensuring patient laboratory records, test logs, and advisor texts remain protected.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="p-3 bg-white border border-gray-100 rounded-3xl shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                alt="Hospital Care Area"
                className="w-full h-[380px] object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        {/* Mission Pillars */}
        <div className="space-y-8 bg-white p-10 rounded-3xl border border-gray-100">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h2 className="text-2xl font-extrabold text-gray-950">Core Pillars of LifeCare</h2>
            <p className="text-xs text-gray-500">The concepts that guide our medical decisions daily</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pil, index) => {
              const Icon = pil.icon;
              return (
                <div key={index} className="space-y-3 p-2 text-left">
                  <div className={`p-3 rounded-2xl w-fit ${pil.accent}`}>
                    <Icon className="h-6 w-6 stroke-[2]" />
                  </div>
                  <h3 className="font-bold text-sm text-gray-950 tracking-tight">{pil.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{pil.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline Milestone Block */}
        <div className="space-y-8">
          <div className="text-left space-y-3">
            <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest font-mono">Our History</span>
            <h2 className="text-2xl font-extrabold tracking-tight text-gray-950">Progress Over The Years</h2>
            <p className="text-sm text-gray-500">How we developed into an elite healthcare partner</p>
          </div>

          <div className="relative border-l border-emerald-200 pl-6 ml-4 space-y-12">
            {milestones.map((m, index) => (
              <div key={index} className="relative">
                {/* Bullet node */}
                <div className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 ring-4 ring-emerald-50 shadow-sm"></div>
                
                <div className="bg-white p-6 rounded-2xl border border-gray-200/65 shadow-xs max-w-2xl">
                  <span className="inline-block text-xs font-extrabold font-mono text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md mb-2">
                    {m.year}
                  </span>
                  <h3 className="font-bold text-base text-gray-950 tracking-tight">{m.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
