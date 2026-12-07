import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import birthdayConfig from '../config/birthdayConfig';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-20 py-12 px-5 text-center bg-gradient-to-b from-[#1e0826] to-[#15051b] text-pink-100 border-t border-pink-400/20">
      <div className="max-w-3xl mx-auto flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 text-blush-300">
          <Heart className="w-4 h-4 fill-blush-400 text-blush-400 animate-pulse" />
          <span className="font-script text-2xl sm:text-3xl text-pink-100">
            {birthdayConfig.signature}
          </span>
          <Heart className="w-4 h-4 fill-blush-400 text-blush-400 animate-pulse" />
        </div>

        <p className="text-xs sm:text-sm text-pink-200/75">
          {birthdayConfig.websiteTitle} • Crafted specially for {birthdayConfig.girlfriendName}
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-pink-100 text-xs font-medium transition-colors cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          Back To Top
        </button>
      </div>
    </footer>
  );
}
