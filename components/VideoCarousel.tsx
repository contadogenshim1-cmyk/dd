import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Maximize2 } from 'lucide-react';
import { DEMO_VIDEOS } from '../constants';
import { useTranslation } from 'react-i18next';

export const VideoCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const currentVideo = DEMO_VIDEOS[currentIndex];
  const { t } = useTranslation();

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % DEMO_VIDEOS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + DEMO_VIDEOS.length) % DEMO_VIDEOS.length);
  };

  // Auto-play next video when current ends
  const handleVideoEnd = () => {
    handleNext();
  };

  // Reset video play state when index changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      if (isPlaying) videoRef.current.play().catch(() => {
        // Handle browser autoplay policy
        setIsPlaying(false);
      });
    }
  }, [currentIndex]);

  return (
    <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-12">
      {/* Main Video Container Frame */}
      <div className="relative aspect-video bg-black/80 border-2 border-neutral-800 rounded-sm overflow-hidden group shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        
        {/* Decorative HUD Elements */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-metal-red z-20" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-metal-red z-20" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-metal-red z-20" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-metal-red z-20" />
        
        {/* Video Player */}
        <video
          ref={videoRef}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
          src={currentVideo.url}
          muted // Muted by default for autoplay policy
          playsInline
          autoPlay
          onEnded={handleVideoEnd}
        />

        {/* Scanline Effect Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%] pointer-events-none" />

        {/* Video Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6 z-20 flex justify-between items-end">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 bg-metal-red rounded-full animate-pulse" />
              <span className="text-metal-red text-xs font-bold tracking-widest uppercase">Live Feed</span>
            </div>
            <h3 className="text-xl font-bold mb-2">{t(currentVideo.title)}</h3>
            <p className="mb-4 text-neutral-400">{t(currentVideo.description)}</p>
          </div>
          
          <div className="flex gap-1">
            {DEMO_VIDEOS.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-1 w-8 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-metal-red' : 'bg-neutral-800'}`} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Controls - Side */}
      <button 
        onClick={handlePrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 p-2 text-neutral-500 hover:text-metal-red transition-colors z-30 group"
      >
        <ChevronLeft className="w-10 h-10 drop-shadow-[0_2px_4px_rgba(0,0,0,1)] transform group-hover:-translate-x-1 transition-transform" />
      </button>

      <button 
        onClick={handleNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-neutral-500 hover:text-metal-red transition-colors z-30 group"
      >
        <ChevronRight className="w-10 h-10 drop-shadow-[0_2px_4px_rgba(0,0,0,1)] transform group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Status Bar */}
      <div className="flex justify-between items-center mt-4 px-2 text-xs font-mono text-neutral-600 uppercase tracking-widest">
        <span>System: Online</span>
        <span>Sequence: {String(currentIndex + 1).padStart(2, '0')} / {String(DEMO_VIDEOS.length).padStart(2, '0')}</span>
      </div>
    </div>
  );
};