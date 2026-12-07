import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX, Upload } from 'lucide-react';
import birthdayConfig from '../config/birthdayConfig';
import { melodyEngine } from '../utils/romanticAudio';

export default function MusicPlayer({ shouldAutoStart }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(birthdayConfig.backgroundMusic.defaultVolume ?? 0.45);
  const [isMuted, setIsMuted] = useState(false);
  const [audioSrc, setAudioSrc] = useState(birthdayConfig.backgroundMusic.src);
  const [trackName, setTrackName] = useState(birthdayConfig.backgroundMusic.title);
  const [useFallbackSynth, setUseFallbackSynth] = useState(false);

  // Sync volume & mute to both HTMLAudioElement and Web Audio synth fallback
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
      audioRef.current.muted = isMuted;
    }
    melodyEngine.setVolume(volume);
    melodyEngine.setMuted(isMuted);
  }, [volume, isMuted]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      melodyEngine.pause();
    };
  }, []);

  const startPlayback = async () => {
    const el = audioRef.current;
    if (el && !useFallbackSynth) {
      try {
        await el.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fallback to built-in gentle romantic melody if local MP3 file is not placed yet
        setUseFallbackSynth(true);
      }
    }
    melodyEngine.start();
    setIsPlaying(true);
  };

  const pausePlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    melodyEngine.pause();
    setIsPlaying(false);
  };

  // Start only after explicit user interaction (clicking Open Your Surprise)
  useEffect(() => {
    if (shouldAutoStart && !isPlaying) {
      startPlayback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldAutoStart]);

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  };

  const handleLocalFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    melodyEngine.pause();
    setUseFallbackSynth(false);
    setAudioSrc(objectUrl);
    setTrackName(file.name.replace(/\.[^/.]+$/, ''));

    setTimeout(async () => {
      if (audioRef.current) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
    }, 80);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="fixed bottom-4 right-4 z-40 max-w-[92vw]"
    >
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        onError={() => {
          setUseFallbackSynth(true);
          if (isPlaying) {
            melodyEngine.start();
          }
        }}
      />

      <div className="glass-card rounded-full px-3.5 py-2 sm:px-4 sm:py-2.5 shadow-romantic flex items-center gap-2.5 sm:gap-3">
        {/* Play / Pause */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          className="w-9 h-9 rounded-full bg-gradient-to-br from-blush-500 to-pink-500 text-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer shrink-0"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        {/* Track Label */}
        <div className="hidden xs:flex sm:flex flex-col min-w-[100px] max-w-[140px]">
          <span className="text-xs font-semibold text-rose-950 truncate flex items-center gap-1">
            <Music className={`w-3 h-3 text-blush-500 shrink-0 ${isPlaying ? 'animate-bounce' : ''}`} />
            {trackName}
          </span>
          <span className="text-[10px] text-rose-700/75 truncate">
            {useFallbackSynth ? 'Romantic Music Box' : birthdayConfig.backgroundMusic.artist}
          </span>
        </div>

        {/* Mute Button */}
        <button
          type="button"
          onClick={() => setIsMuted((m) => !m)}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          className="p-1.5 rounded-full text-rose-700 hover:bg-blush-100 transition-colors cursor-pointer"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className="w-4 h-4" />
          )}
        </button>

        {/* Volume Control */}
        <input
          type="range"
          min="0"
          max="1"
          step="0.02"
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            const next = parseFloat(e.target.value);
            setVolume(next);
            if (next > 0 && isMuted) setIsMuted(false);
          }}
          aria-label="Music volume"
          className="w-16 sm:w-20 accent-blush-500 cursor-pointer"
        />

        {/* Local Audio Upload */}
        <label
          title="Load a local audio file (.mp3 / .wav)"
          className="p-1.5 rounded-full text-rose-700 hover:bg-blush-100 transition-colors cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          <input
            type="file"
            accept="audio/*"
            onChange={handleLocalFileChange}
            className="hidden"
          />
        </label>
      </div>
    </motion.div>
  );
}
