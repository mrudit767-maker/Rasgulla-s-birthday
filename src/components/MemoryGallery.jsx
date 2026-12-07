import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Heart,
  ImagePlus,
  X,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Play,
  Film,
} from 'lucide-react';
import birthdayConfig from '../config/birthdayConfig';

const STORAGE_KEY = 'rasgulla_gallery_photos_v2';

const isVideoMedia = (item) => {
  if (!item) return false;
  if (item.type === 'video') return true;
  const src = item.src || '';
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src) || src.startsWith('data:video/');
};

export default function MemoryGallery() {
  const [photos, setPhotos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return birthdayConfig.galleryImages;
  });

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCaption, setNewCaption] = useState('');
  const [newMediaData, setNewMediaData] = useState('');
  const [newMediaType, setNewMediaType] = useState('image');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(photos));
    } catch {
      // ignore storage quota errors
    }
  }, [photos]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, photos.length]);

  const handleReplaceMedia = (id, file) => {
    if (!file) return;
    const isVid = file.type.startsWith('video/');
    const reader = new FileReader();
    reader.onload = () => {
      setPhotos((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, src: reader.result, type: isVid ? 'video' : 'image' }
            : item
        )
      );
    };
    reader.readAsDataURL(file);
  };

  const handleNewMediaFile = (file) => {
    if (!file) return;
    const isVid = file.type.startsWith('video/');
    const reader = new FileReader();
    reader.onload = () => {
      setNewMediaData(reader.result);
      setNewMediaType(isVid ? 'video' : 'image');
    };
    reader.readAsDataURL(file);
  };

  const handleAddMediaSubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim() && !newMediaData) return;
    const created = {
      id: `gal-${Date.now()}`,
      type: newMediaType,
      src: newMediaData,
      title: newTitle.trim() || 'Our Sweet Moment',
      caption: newCaption.trim() || 'A special memory made together ❤️',
      date: `${newMediaType === 'video' ? 'Video' : 'Memory'} #${photos.length + 1}`,
      accent: 'from-blush-200 via-pink-100 to-lavender-100',
    };
    setPhotos((prev) => [...prev, created]);
    setNewTitle('');
    setNewCaption('');
    setNewMediaData('');
    setNewMediaType('image');
    setIsAdding(false);
  };

  const handleResetGallery = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPhotos(birthdayConfig.galleryImages);
  };

  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-6xl mx-auto z-20">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="text-center max-w-2xl mx-auto mb-12"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blush-100 text-blush-600 text-xs font-semibold tracking-widest uppercase mb-4">
          <Camera className="w-3.5 h-3.5" />
          Captured Moments
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-rose-950 mb-4">
          {birthdayConfig.captions.galleryHeading}
        </h2>
        <p className="text-sm sm:text-base text-rose-900/75 leading-relaxed">
          {birthdayConfig.captions.gallerySubheading}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setIsAdding((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blush-500 to-pink-500 text-white text-sm font-medium shadow-romantic hover:shadow-glow transition-all cursor-pointer"
          >
            <ImagePlus className="w-4 h-4" />
            {isAdding ? 'Close Uploader' : 'Add Photo / Video'}
          </button>
          <button
            type="button"
            onClick={handleResetGallery}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full glass-card text-rose-700 text-xs sm:text-sm font-medium hover:bg-white transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restore Default Memories
          </button>
        </div>
      </motion.div>

      {/* Add Photo / Video Form */}
      <AnimatePresence>
        {isAdding && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAddMediaSubmit}
            className="max-w-xl mx-auto mb-12 overflow-hidden"
          >
            <div className="glass-card rounded-3xl p-6 shadow-romantic space-y-4">
              <h3 className="font-display text-xl font-semibold text-rose-900">
                Upload a Photo or Video of You &amp; {birthdayConfig.girlfriendName}
              </h3>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-rose-700 mb-1.5">
                  Choose Photo or Video
                </label>
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) => handleNewMediaFile(e.target.files?.[0])}
                  className="block w-full text-sm text-rose-800 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blush-100 file:text-blush-700 hover:file:bg-blush-200 cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-rose-700 mb-1.5">
                  Title
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Our Sweetest Moment"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-blush-200 text-sm focus:outline-none focus:ring-2 focus:ring-blush-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-rose-700 mb-1.5">
                  Personal Caption
                </label>
                <textarea
                  rows={2}
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  placeholder="Write a sweet memory behind this moment..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-blush-200 text-sm focus:outline-none focus:ring-2 focus:ring-blush-400"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 rounded-full text-sm text-rose-700 hover:bg-blush-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-blush-500 text-white text-sm font-semibold hover:bg-blush-600 transition-colors"
                >
                  Save To Gallery ❤️
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {photos.map((photo, index) => {
          const isVideo = isVideoMedia(photo);

          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              className="group glass-card rounded-3xl p-3.5 shadow-soft hover:shadow-romantic transition-all duration-300 flex flex-col"
            >
              {/* Media Frame (3:4 portrait aspect matches 1080x1920 cleanly) */}
              <div
                onClick={() => setLightboxIndex(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setLightboxIndex(index);
                }}
                className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-blush-400 bg-blush-100"
              >
                {photo.src ? (
                  isVideo ? (
                    <>
                      <video
                        src={photo.src}
                        muted
                        loop
                        autoPlay
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950/65 text-white text-[11px] font-semibold backdrop-blur-md">
                        <Film className="w-3 h-3 text-blush-300" />
                        Video
                      </span>
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-12 h-12 rounded-full bg-white/80 text-blush-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </div>
                      </div>
                    </>
                  ) : (
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  )
                ) : (
                  <div
                    className={`w-full h-full bg-gradient-to-br ${photo.accent || 'from-blush-200 via-pink-100 to-lavender-100'} flex flex-col items-center justify-center p-6 text-center relative`}
                  >
                    <div className="w-14 h-14 rounded-full bg-white/75 backdrop-blur-sm flex items-center justify-center shadow-sm mb-3">
                      <Heart className="w-7 h-7 text-blush-500 fill-blush-400/30" />
                    </div>
                    <p className="font-display font-semibold text-rose-900 text-base">
                      {photo.date || `Photo ${index + 1}`}
                    </p>
                    <Sparkles className="w-4 h-4 text-blush-400 absolute top-4 right-4 opacity-70" />
                  </div>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-950/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                  <span className="text-white text-xs font-medium bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                    {isVideo ? 'Watch With Sound' : 'View Fullscreen'}
                  </span>
                </div>
              </div>

              {/* Caption & Upload control */}
              <div className="pt-4 pb-2 px-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-display text-lg font-semibold text-rose-950">
                      {photo.title}
                    </h3>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-blush-500 shrink-0">
                      {photo.date}
                    </span>
                  </div>
                  <p className="text-sm text-rose-900/75 leading-relaxed">{photo.caption}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-blush-100 flex items-center justify-between">
                  <label className="inline-flex items-center gap-1.5 text-xs font-medium text-blush-600 hover:text-blush-700 cursor-pointer">
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>{photo.src ? 'Replace' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*,video/*"
                      className="hidden"
                      onChange={(e) => handleReplaceMedia(photo.id, e.target.files?.[0])}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="text-xs font-medium text-rose-500 hover:text-rose-700 cursor-pointer"
                  >
                    {isVideo ? 'Play ✨' : 'Open ✨'}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-rose-950/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer z-10"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);
                  }}
                  className="absolute left-3 sm:left-6 p-3 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer z-10"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev + 1) % photos.length);
                  }}
                  className="absolute right-3 sm:right-6 p-3 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer z-10"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <motion.div
              key={activePhoto.id}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="w-full max-h-[68vh] bg-rose-950 flex items-center justify-center overflow-hidden">
                {activePhoto.src ? (
                  isVideoMedia(activePhoto) ? (
                    <video
                      src={activePhoto.src}
                      controls
                      autoPlay
                      playsInline
                      className="max-h-[68vh] w-auto mx-auto"
                    />
                  ) : (
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.title}
                      className="max-h-[68vh] w-auto mx-auto object-contain"
                    />
                  )
                ) : (
                  <div className="w-full h-72 bg-gradient-to-br from-blush-200 to-lavender-100 flex flex-col items-center justify-center p-8 text-center">
                    <Heart className="w-16 h-16 text-blush-500 fill-blush-400/30 mb-4" />
                    <p className="font-display text-2xl font-semibold text-rose-950">
                      {activePhoto.title}
                    </p>
                  </div>
                )}
              </div>
              <div className="p-5 sm:p-7 bg-white">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-rose-950">
                    {activePhoto.title}
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-widest text-blush-500 shrink-0">
                    {lightboxIndex + 1} / {photos.length}
                  </span>
                </div>
                <p className="text-rose-900/80 text-sm sm:text-base leading-relaxed">
                  {activePhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
