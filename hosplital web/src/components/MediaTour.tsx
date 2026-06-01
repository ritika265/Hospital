/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Play, Film, Image as ImageIcon, Search, Crosshair, Sparkles, X, ChevronLeft, ChevronRight, Eye, MonitorPlay, HeartHandshake, MapPin, CheckCircle } from 'lucide-react';

interface PhotoItem {
  id: string;
  title: string;
  category: 'facilities' | 'equipment' | 'care' | 'general';
  imageUrl: string;
  location: string;
  description: string;
}

interface VideoItem {
  id: string;
  title: string;
  category: 'tour' | 'advice' | 'guides';
  videoUrl: string;
  thumbnailUrl: string;
  speaker: string;
  duration: string;
  description: string;
  tags: string[];
}

export default function MediaTour() {
  const [activeMediaTab, setActiveMediaTab] = useState<'all' | 'video' | 'photo'>('all');
  const [photoFilter, setPhotoFilter] = useState<'all' | 'facilities' | 'equipment' | 'care'>('all');
  const [videoFilter, setVideoFilter] = useState<'all' | 'tour' | 'advice' | 'guides'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected Photo for Lightbox
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);
  const [photoIndex, setPhotoIndex] = useState<number>(0);

  // Active Video in the Cinema Main Player
  const [currentVideo, setCurrentVideo] = useState<VideoItem>({
    id: 'vid-tour-1',
    title: 'LifeCare Outpatient Center Drone & Walkthrough Tour',
    category: 'tour',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-ventilation-system-in-a-modern-hospital-41723-large.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
    speaker: 'Dr. Arthur Pendelton',
    duration: '2:45',
    description: 'A comprehensive virtual, first-person walkthrough showing our spacious patient waiting lounges, emergency helipad coordinates, Level IV NICU wings, and primary care counseling rooms.',
    tags: ['Virtual Tour', 'Facilities', 'Outpatient LifeCare'],
  });

  const videos: VideoItem[] = [
    {
      id: 'vid-tour-1',
      title: 'LifeCare Outpatient Center Drone & Walkthrough Tour',
      category: 'tour',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-ventilation-system-in-a-modern-hospital-41723-large.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
      speaker: 'Dr. Arthur Pendelton',
      duration: '2:45',
      description: 'A comprehensive virtual, first-person walkthrough showing our spacious patient waiting lounges, emergency helipad coordinates, Level IV NICU wings, and primary care counseling rooms.',
      tags: ['Virtual Tour', 'Facilities', 'Outpatient LifeCare'],
    },
    {
      id: 'vid-consult-2',
      title: 'Compassionate Diagnostic Communication & What To Expect',
      category: 'advice',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-doctor-explaining-something-to-a-patient-41716-large.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600',
      speaker: 'Dr. Chloe Bennett',
      duration: '3:12',
      description: 'Understanding outpatient general medicine appointments. Learn how our physicians partner with patients to demystify complex lab results, dietary profiles, and lifestyle wellness formulas.',
      tags: ['Patient Care', 'Advice', 'Walkthrough'],
    },
    {
      id: 'vid-research-3',
      title: 'LifeCare Molecular Labs & Blood Testing Standards',
      category: 'guides',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-medical-research-in-a-laboratory-41712-large.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&q=80&w=600',
      speaker: 'Dr. Helena Vance',
      duration: '4:05',
      description: 'Go inside our state-of-the-art pathology laboratories to see how complete blood counts and molecular genetic sequencing is accelerated with maximum precision and HIPAA compliance.',
      tags: ['Laboratory', 'Tech', 'Research'],
    },
    {
      id: 'vid-surgery-4',
      title: 'Robotic-Assisted Joint & O.R. Surgery Infrastructure',
      category: 'tour',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-surgeons-performing-an-operation-in-a-theater-41722-large.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=600',
      speaker: 'Dr. David Mercer',
      duration: '5:20',
      description: 'Detailed showcase of robot-assisted orthopedic joint replacements. See how cutting-edge technology allows surgeons to carry out minimally invasive procedures with micron accuracy.',
      tags: ['Operating Room', 'Robotics', 'Orthopedics'],
    }
  ];

  const photos: PhotoItem[] = [
    {
      id: 'p-1',
      title: 'Cardiovascular Imaging Suite',
      category: 'equipment',
      imageUrl: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&q=80&w=800',
      location: 'Cardiology Center, 2nd Floor',
      description: 'High-speed diagnostic coronary scanners representing the gold standard in electrocardiograph and echocardiogram mapping.'
    },
    {
      id: 'p-2',
      title: 'Spacious Deluxe Patient Sanctuary',
      category: 'facilities',
      imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800',
      location: 'Inpatient Recovery, East Wing',
      description: 'Warmly insulated recovery lounges featuring adjustable premium safety beds, integrated dietary notification portals, and private guest spaces.'
    },
    {
      id: 'p-3',
      title: 'Pediatric Rehabilitation & Play Zone',
      category: 'facilities',
      imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
      location: 'Pediatrics Division, 1st Floor',
      description: 'A sensory-rich, colorful, fear-free playroom designed to comfort younger pediatric patients undergoing therapy reviews.'
    },
    {
      id: 'p-4',
      title: 'Therapeutic Patient Dialog Log',
      category: 'care',
      imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
      location: 'Outpatient Triage Department',
      description: 'Our certified consultants taking continuous notes, explaining symptoms visually with clear models to establish absolute client peace of mind.'
    },
    {
      id: 'p-5',
      title: 'High-Resolution Diagnostic MRI Lounge',
      category: 'equipment',
      imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800',
      location: 'Neurology Imaging Core, Ground Floor',
      description: 'Advanced MRI scanner delivering 3D vascular slices without radiation. Equipped with soothing audio panels for ultimate patient serenity.'
    },
    {
      id: 'p-6',
      title: 'Pathology Diagnostics Laboratory',
      category: 'equipment',
      imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800',
      location: 'Central Pathology Laboratory',
      description: 'Highly clinical testing platform processing blood lipid panels and systemic hormonal screen indicators in under 2 hours.'
    },
    {
      id: 'p-7',
      title: 'Neonatal Level IV Care Incubators',
      category: 'facilities',
      imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1ea0dc7a63?auto=format&fit=crop&q=80&w=800',
      location: 'NICU Critical Care Unit',
      description: 'Atmosphere-controlled micro-incubators designed to foster high-stability vital growth tracking for premature infants.'
    },
    {
      id: 'p-8',
      title: 'Physician Conference & Diagnostic Coordination',
      category: 'care',
      imageUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=800',
      location: 'Main Medical Council Boardroom',
      description: 'Senior clinical department heads collaborating weekly on complex diagnostic tumor reviews and cardiovascular therapy operations.'
    }
  ];

  // Filtered lists
  const filteredVideos = videos.filter(v => {
    const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          v.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = videoFilter === 'all' || v.category === videoFilter;
    return matchesSearch && matchesCategory;
  });

  const filteredPhotos = photos.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = photoFilter === 'all' || p.category === photoFilter;
    return matchesSearch && matchesCategory;
  });

  const launchPhotoLightbox = (photo: PhotoItem) => {
    const currentIdx = photos.findIndex(p => p.id === photo.id);
    setSelectedPhoto(photo);
    setPhotoIndex(currentIdx);
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIdx = (photoIndex - 1 + photos.length) % photos.length;
    setSelectedPhoto(photos[nextIdx]);
    setPhotoIndex(nextIdx);
  };

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIdx = (photoIndex + 1) % photos.length;
    setSelectedPhoto(photos[nextIdx]);
    setPhotoIndex(nextIdx);
  };

  return (
    <div className="bg-slate-50/50 min-h-screen text-left py-12" id="media-tour-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 animate-fadeIn">
        
        {/* Page title and intro header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest font-mono block">LifeCare Virtual Hub</span>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-950 font-sans">
              Hospital Media Gallery & Video Tours
            </h1>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed font-sans">
              Dive into first-class virtual facility tours and medical videos. Browse our authentic high-resolution hospital clinical photos, pathology research labs, comfort patient sanctuary spaces, and advanced diagnostic equipment.
            </p>
          </div>
          
          {/* Universal Search bar for gallery items */}
          <div className="relative w-full md:w-80 shrink-0">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4.5 w-4.5" />
            </div>
            <input
              type="text"
              placeholder="Search photos & video clips..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-slate-800 border border-gray-200 pl-11 pr-4 py-3 text-xs rounded-xl focus:border-emerald-500 focus:outline-hidden"
              id="media-gallery-search"
            />
          </div>
        </div>

        {/* Navigation Selector Bar between photos, videos and all media */}
        <div className="flex border-b border-gray-100 pb-3 gap-3">
          <button
            onClick={() => { setActiveMediaTab('all'); }}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider font-sans transition-all cursor-pointer ${
              activeMediaTab === 'all'
                ? 'bg-emerald-500 text-white shadow-xs'
                : 'bg-white border text-gray-500 hover:text-gray-950 hover:bg-slate-50'
            }`}
          >
            All Media ({videos.length + photos.length})
          </button>
          <button
            onClick={() => { setActiveMediaTab('video'); }}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider font-sans transition-all cursor-pointer flex items-center gap-2 ${
              activeMediaTab === 'video'
                ? 'bg-emerald-500 text-white shadow-xs'
                : 'bg-white border text-gray-500 hover:text-gray-950 hover:bg-slate-50'
            }`}
          >
            <Film className="h-4 w-4" />
            Video Channels ({videos.length})
          </button>
          <button
            onClick={() => { setActiveMediaTab('photo'); }}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider font-sans transition-all cursor-pointer flex items-center gap-2 ${
              activeMediaTab === 'photo'
                ? 'bg-emerald-500 text-white shadow-xs'
                : 'bg-white border text-gray-500 hover:text-gray-950 hover:bg-slate-50'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            Photo Gallery ({photos.length})
          </button>
        </div>

        {/* ======================================= */}
        {/* 1. CINEMA VIDEO HUB EXPERIENCE          */}
        {/* ======================================= */}
        {(activeMediaTab === 'all' || activeMediaTab === 'video') && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-l-4 border-emerald-500 pl-3">
              <h2 className="text-2xl font-extrabold text-gray-950 tracking-tight font-sans">
                Active Diagnostic & Virtual Tour Broadcast
              </h2>
              {/* Micro badge of verification */}
              <div className="hidden sm:flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 text-emerald-800 text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-lg">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                <span>HIPAA Secured Hospital Media Channel</span>
              </div>
            </div>

            {/* Video Category filter */}
            <div className="flex flex-wrap gap-2">
              {[
                { value: 'all', label: 'All Videos' },
                { value: 'tour', label: 'Facility Tours 🏥' },
                { value: 'advice', label: 'Clinical Advice & Triage 📋' },
                { value: 'guides', label: 'Laboratory Diagnostics 🔬' }
              ].map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setVideoFilter(cat.value as any)}
                  className={`px-3.5 py-1.5 text-xs rounded-lg transition-all font-medium cursor-pointer ${
                    videoFilter === cat.value
                      ? 'bg-slate-900 text-white font-bold'
                      : 'bg-white border hover:bg-slate-50 text-slate-500'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Core Split Screen: Cinematic player / Sidebar Selector */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
              
              {/* Cinema Left Screen Column */}
              <div className="lg:col-span-8 p-4 sm:p-6 flex flex-col justify-between space-y-4">
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-inner group">
                  {/* HTML5 Direct MP4 Video Player */}
                  <video
                    id="lifecare-cinema-frame"
                    key={currentVideo.videoUrl}
                    src={currentVideo.videoUrl}
                    poster={currentVideo.thumbnailUrl}
                    controls
                    autoPlay={false}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-700 font-mono text-[10px] font-bold text-emerald-400">
                    🔴 Broadcasting: {currentVideo.category.toUpperCase()} UNIT
                  </div>
                </div>

                {/* Video text descriptors */}
                <div className="space-y-3 text-left pt-2">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2.5 py-1 rounded-md font-mono">
                      {currentVideo.speaker} (Consulting Chief)
                    </span>
                    <span className="text-slate-500 text-xs font-mono">• Duration: {currentVideo.duration} mins</span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {currentVideo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-3xl">
                    {currentVideo.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {currentVideo.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-2.5 py-1 rounded-md">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar Checklist Selection Column */}
              <div className="lg:col-span-4 bg-slate-900/40 border-t lg:border-t-0 lg:border-l border-slate-800 p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="block text-[10px] font-extrabold text-slate-400 font-mono uppercase tracking-widest pl-1">
                    Playlists ({filteredVideos.length} Available)
                  </span>
                  
                  <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1">
                    {filteredVideos.map((vid) => {
                      const isActive = vid.id === currentVideo.id;
                      return (
                        <button
                          key={vid.id}
                          onClick={() => {
                            setCurrentVideo(vid);
                            const videoElement = document.getElementById('lifecare-cinema-frame') as HTMLVideoElement;
                            if (videoElement) {
                              videoElement.load();
                            }
                          }}
                          className={`w-full p-3 rounded-2xl flex gap-3 text-left transition-all border outline-hidden ${
                            isActive
                              ? 'bg-slate-850 border-emerald-500 text-white shadow-lg'
                              : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          <div className="relative h-14 w-18 shrink-0 bg-slate-950 rounded-lg overflow-hidden border border-slate-800">
                            <img src={vid.thumbnailUrl} alt="" className="h-full w-full object-cover" />
                            <div className="absolute inset-0 bg-slate-900/30 flex items-center justify-center">
                              <Play className={`h-4 w-4 ${isActive ? 'text-emerald-400' : 'text-white'}`} fill="currentColor" />
                            </div>
                            <span className="absolute bottom-1 right-1 bg-black/80 px-1 rounded font-mono text-[8px] text-white font-semibold">
                              {vid.duration}
                            </span>
                          </div>
                          
                          <div className="space-y-1 overflow-hidden">
                            <span className="block text-[11px] font-extrabold text-emerald-400 tracking-wide font-mono uppercase">
                              {vid.category}
                            </span>
                            <span className="block text-xs font-bold leading-snug tracking-tight truncate">
                              {vid.title}
                            </span>
                            <span className="block text-[10px] text-slate-500 truncate">
                              Advisor: {vid.speaker.split(' ').slice(1).join(' ')}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                    
                    {filteredVideos.length === 0 && (
                      <div className="text-center py-12 text-xs text-slate-500">
                        No broadcast clips match your filters.
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-slate-900 p-4.5 border border-slate-850 rounded-2xl text-[11px] text-slate-400 space-y-2 mt-6">
                  <span className="block font-bold text-white uppercase tracking-wider font-mono text-[9px] text-emerald-400">
                    💡 Clinical Guidance Note
                  </span>
                  <p className="leading-relaxed">
                    LifeCare Outpatient and surgical videos are verified by our core Hospital Ethics Committee for patient educational workflows. Direct download is restricted under HIPAA protocols.
                  </p>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* 2. ADVANCED PHOTO LIGHTBOX GALLERY     */}
        {/* ======================================= */}
        {(activeMediaTab === 'all' || activeMediaTab === 'photo') && (
          <div className="space-y-6 pt-6">
            <div className="border-l-4 border-teal-500 pl-3 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="text-left space-y-1">
                <h2 className="text-2xl font-extrabold text-gray-950 tracking-tight font-sans">
                  Clinical Facility Photobook
                </h2>
                <p className="text-xs text-gray-500">Authentic photographic captures representing LifeCare daily outpatient operations.</p>
              </div>
              
              {/* Photo categories filter list */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  { value: 'all', label: 'All Photos' },
                  { value: 'facilities', label: 'Wellness Areas' },
                  { value: 'equipment', label: 'Core Diagnostics' },
                  { value: 'care', label: 'Patient Support' }
                ].map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setPhotoFilter(cat.value as any)}
                    className={`px-3 py-1 bg-white text-slate-600 border rounded-lg text-xs font-medium hover:bg-slate-50 transition-all cursor-pointer ${
                      photoFilter === cat.value ? 'border-teal-500 text-teal-700 bg-teal-50/40 font-bold' : ''
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid layout of photo cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredPhotos.map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => launchPhotoLightbox(photo)}
                  className="bg-white rounded-3xl border border-gray-150 overflow-hidden shadow-2xs hover:shadow-md cursor-pointer group transition-all duration-300"
                >
                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4 bg-black/10">
                      <span className="text-white text-xs font-semibold flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg">
                        <Eye className="h-3.5 w-3.5 text-teal-400" />
                        <span>Inspect HD View</span>
                      </span>
                    </div>
                    <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-[#111] text-[9px] uppercase font-extrabold px-2.5 py-1 rounded-lg shadow-2xs border">
                      {photo.category}
                    </span>
                  </div>
                  <div className="p-4 text-left space-y-1">
                    <h3 className="font-bold text-sm text-gray-950 truncate">{photo.title}</h3>
                    <div className="flex items-center gap-1 text-[10px] text-gray-400 font-medium">
                      <MapPin className="h-3 w-3 shrink-0 text-emerald-500" />
                      <span className="truncate">{photo.location}</span>
                    </div>
                  </div>
                </div>
              ))}

              {filteredPhotos.length === 0 && (
                <div className="col-span-full bg-white border rounded-3xl p-16 text-center text-slate-400 text-xs">
                  No photographic assets matches the current filter keywords.
                </div>
              )}
            </div>
          </div>
        )}

      </div>

      {/* ======================================= */}
      {/* 3. LIGHTBOX MODAL DIALOG CONTAINER      */}
      {/* ======================================= */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
          id="photo-lightbox-modal"
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-3.5 rounded-full border border-white/20 transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Core dialog block */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col md:flex-row bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative"
          >
            {/* Image on left/top */}
            <div className="relative flex-1 bg-slate-950 flex items-center justify-center">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.title}
                className="max-h-[70vh] object-contain w-full"
                referrerPolicy="no-referrer"
              />
              
              {/* Left arrow navigator */}
              <button
                onClick={handlePrevPhoto}
                className="absolute left-4 bg-black/60 hover:bg-black/80 text-white border border-slate-800 p-3 rounded-full transition-all cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Right arrow navigator */}
              <button
                onClick={handleNextPhoto}
                className="absolute right-4 bg-black/60 hover:bg-black/80 text-white border border-slate-800 p-3 rounded-full transition-all cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Meta tags descriptions on right */}
            <div className="md:w-80 bg-slate-900 p-6 flex flex-col justify-between text-left space-y-6">
              <div className="space-y-4">
                <span className="text-[9px] uppercase font-bold tracking-widest font-mono text-teal-400 bg-teal-950 border border-teal-900 px-2.5 py-1 rounded-md block w-fit">
                  {selectedPhoto.category.toUpperCase()} DIVISION
                </span>
                <h3 className="text-lg font-bold text-white leading-normal tracking-tight">
                  {selectedPhoto.title}
                </h3>
                <div className="space-y-2 border-y border-slate-800 py-3 text-xs leading-normal">
                  <div className="flex gap-1.5 text-slate-300">
                    <MapPin className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{selectedPhoto.location}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {selectedPhoto.description}
                </p>
              </div>

              <div className="space-y-2 pb-2">
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="w-full bg-slate-800 hover:bg-slate-750 text-white text-xs font-semibold py-2.5 rounded-xl border border-slate-700 transition cursor-pointer text-center"
                >
                  Return to Photobook
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
