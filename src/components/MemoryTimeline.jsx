import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
  ImagePlus,
  CalendarHeart,
  Check,
  X,
} from 'lucide-react';
import birthdayConfig from '../config/birthdayConfig';

const STORAGE_KEY = 'rasgulla_memories_timeline_v2';

const isVideoEntry = (mem) => {
  if (!mem) return false;
  if (mem.mediaType === 'video') return true;
  const src = mem.image || '';
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src) || src.startsWith('data:video/');
};

export default function MemoryTimeline() {
  const [memories, setMemories] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return birthdayConfig.memories;
  });

  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({
    date: '',
    title: '',
    caption: '',
    image: '',
    mediaType: 'image',
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMemory, setNewMemory] = useState({
    date: '',
    title: '',
    caption: '',
    image: '',
    mediaType: 'image',
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
    } catch {
      // ignore storage errors
    }
  }, [memories]);

  const handleFileUpload = (file, onLoad) => {
    if (!file) return;
    const isVid = file.type.startsWith('video/');
    const reader = new FileReader();
    reader.onload = () => onLoad(reader.result, isVid ? 'video' : 'image');
    reader.readAsDataURL(file);
  };

  const startEdit = (mem) => {
    setEditingId(mem.id);
    setEditDraft({
      date: mem.date || '',
      title: mem.title || '',
      caption: mem.caption || '',
      image: mem.image || '',
      mediaType: mem.mediaType || (isVideoEntry(mem) ? 'video' : 'image'),
    });
  };

  const saveEdit = (id) => {
    setMemories((prev) => prev.map((m) => (m.id === id ? { ...m, ...editDraft } : m)));
    setEditingId(null);
  };

  const deleteMemory = (id) => {
    setMemories((prev) => prev.filter((m) => m.id !== id));
  };

  const handleAddMemory = (e) => {
    e.preventDefault();
    if (!newMemory.title.trim()) return;
    const created = {
      id: `mem-${Date.now()}`,
      date: newMemory.date.trim() || `Chapter ${String(memories.length + 1).padStart(2, '0')}`,
      title: newMemory.title.trim(),
      caption: newMemory.caption.trim() || 'A beautiful memory with you ❤️',
      image: newMemory.image,
      mediaType: newMemory.mediaType,
    };
    setMemories((prev) => [...prev, created]);
    setNewMemory({ date: '', title: '', caption: '', image: '', mediaType: 'image' });
    setShowAddForm(false);
  };

  const resetMemories = () => {
    localStorage.removeItem(STORAGE_KEY);
    setMemories(birthdayConfig.memories);
    setEditingId(null);
  };

  return (
    <section id="timeline" className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-5xl mx-auto z-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lavender-100 text-purple-700 text-xs font-semibold tracking-widest uppercase mb-4">
          <CalendarHeart className="w-3.5 h-3.5" />
          Our Story
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-rose-950 mb-4">
          {birthdayConfig.captions.timelineHeading}
        </h2>
        <p className="text-sm sm:text-base text-rose-900/75 leading-relaxed">
          {birthdayConfig.captions.timelineSubheading}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blush-500 to-lavender-400 text-white text-sm font-medium shadow-romantic hover:shadow-glow transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {showAddForm ? 'Close Form' : 'Add Memory'}
          </button>
          <button
            type="button"
            onClick={resetMemories}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full glass-card text-rose-700 text-xs sm:text-sm font-medium hover:bg-white transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Timeline
          </button>
        </div>
      </motion.div>

      {/* Add New Memory Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAddMemory}
            className="max-w-xl mx-auto mb-14 overflow-hidden"
          >
            <div className="glass-card rounded-3xl p-6 shadow-romantic space-y-4">
              <h3 className="font-display text-xl font-semibold text-rose-950">
                Add a Special Memory
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={newMemory.date}
                  onChange={(e) => setNewMemory({ ...newMemory, date: e.target.value })}
                  placeholder="Date / Chapter (e.g. Oct 14)"
                  className="px-4 py-2.5 rounded-xl bg-white/90 border border-blush-200 text-sm focus:outline-none focus:ring-2 focus:ring-blush-400"
                />
                <input
                  type="text"
                  required
                  value={newMemory.title}
                  onChange={(e) => setNewMemory({ ...newMemory, title: e.target.value })}
                  placeholder="Memory title *"
                  className="px-4 py-2.5 rounded-xl bg-white/90 border border-blush-200 text-sm focus:outline-none focus:ring-2 focus:ring-blush-400"
                />
              </div>
              <textarea
                rows={3}
                value={newMemory.caption}
                onChange={(e) => setNewMemory({ ...newMemory, caption: e.target.value })}
                placeholder="Write what made this moment unforgettable..."
                className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-blush-200 text-sm focus:outline-none focus:ring-2 focus:ring-blush-400"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-blush-600 cursor-pointer">
                  <ImagePlus className="w-4 h-4" />
                  <span>{newMemory.image ? 'Media Selected ✓' : 'Attach Photo / Video'}</span>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileUpload(e.target.files?.[0], (data, type) =>
                        setNewMemory({ ...newMemory, image: data, mediaType: type })
                      )
                    }
                  />
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 rounded-full text-sm text-rose-700 hover:bg-blush-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-blush-500 text-white text-sm font-semibold hover:bg-blush-600"
                  >
                    Add Memory ❤️
                  </button>
                </div>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Vertical Cinematic Timeline */}
      <div className="relative">
        <div
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-blush-300 via-lavender-300 to-blush-300"
          aria-hidden="true"
        />

        <div className="space-y-10 md:space-y-14">
          {memories.map((mem, idx) => {
            const isLeft = idx % 2 === 0;
            const isEditing = editingId === mem.id;
            const activeSrc = isEditing ? editDraft.image : mem.image;
            const activeIsVideo = isEditing
              ? isVideoEntry(editDraft)
              : isVideoEntry(mem);

            return (
              <motion.div
                key={mem.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.65 }}
                className={`relative flex flex-col md:flex-row items-center ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-blush-500 to-pink-500 text-white items-center justify-center shadow-glow z-10 border-2 border-white">
                  <Heart className="w-4 h-4 fill-white" />
                </div>

                <div className={`w-full md:w-[46%] ${isLeft ? 'md:pr-4' : 'md:pl-4'}`}>
                  <div className="glass-card rounded-3xl p-5 sm:p-6 shadow-soft hover:shadow-romantic transition-all">
                    {/* Media Frame */}
                    <div className="relative aspect-[3/4] max-h-[400px] w-full rounded-2xl overflow-hidden mb-4 bg-gradient-to-br from-blush-100 via-pink-50 to-lavender-100">
                      {activeSrc ? (
                        activeIsVideo ? (
                          <video
                            src={activeSrc}
                            controls
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <img
                            src={activeSrc}
                            alt={mem.title}
                            className="w-full h-full object-cover object-center"
                          />
                        )
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-center p-4">
                          <Heart className="w-8 h-8 text-blush-400 fill-blush-300/40 mb-2" />
                          <span className="text-xs font-medium text-rose-700/75">
                            Add a photo or video for &ldquo;{mem.title}&rdquo;
                          </span>
                        </div>
                      )}
                    </div>

                    {isEditing ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={editDraft.date}
                          onChange={(e) => setEditDraft({ ...editDraft, date: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-blush-200 text-xs font-semibold"
                          placeholder="Chapter / Date"
                        />
                        <input
                          type="text"
                          value={editDraft.title}
                          onChange={(e) => setEditDraft({ ...editDraft, title: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-blush-200 text-sm font-semibold"
                          placeholder="Title"
                        />
                        <textarea
                          rows={3}
                          value={editDraft.caption}
                          onChange={(e) => setEditDraft({ ...editDraft, caption: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-blush-200 text-sm"
                          placeholder="Caption"
                        />
                        <div className="flex items-center justify-between pt-1">
                          <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-blush-600 cursor-pointer">
                            <ImagePlus className="w-3.5 h-3.5" />
                            <span>Change Photo / Video</span>
                            <input
                              type="file"
                              accept="image/*,video/*"
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(e.target.files?.[0], (data, type) =>
                                  setEditDraft({ ...editDraft, image: data, mediaType: type })
                                )
                              }
                            />
                          </label>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="p-2 rounded-full bg-rose-100 text-rose-700 hover:bg-rose-200"
                              aria-label="Cancel edit"
                            >
                              <X className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => saveEdit(mem.id)}
                              className="p-2 rounded-full bg-blush-500 text-white hover:bg-blush-600"
                              aria-label="Save edit"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-bold uppercase tracking-widest text-blush-500">
                            {mem.date}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => startEdit(mem)}
                              className="p-1.5 rounded-full text-rose-500 hover:bg-blush-100 transition-colors cursor-pointer"
                              aria-label={`Edit ${mem.title}`}
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            {memories.length > 1 && (
                              <button
                                type="button"
                                onClick={() => deleteMemory(mem.id)}
                                className="p-1.5 rounded-full text-rose-400 hover:bg-rose-100 hover:text-rose-600 transition-colors cursor-pointer"
                                aria-label={`Delete ${mem.title}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-rose-950 mb-2">
                          {mem.title}
                        </h3>
                        <p className="text-sm sm:text-base text-rose-900/75 leading-relaxed">
                          {mem.caption}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
