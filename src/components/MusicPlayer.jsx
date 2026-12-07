import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';

const customAudioModules = import.meta.glob(
  '../assets/music/*.{mp3,wav,ogg,m4a,MP3,WAV,OGG,M4A}',
  { eager: true, import: 'default' }
);

const customAudioUrl = Object.values(customAudioModules)[0] || null;

// Gentle romantic chord arpeggio (Fmaj7 -> Cmaj7 -> Dm9 -> Bbmaj7)
const ROMANTIC_PROGRESSION = [
  [174.61, 220.0, 261.63, 329.63, 440.0, 329.63],
  [130.81, 196.0, 246.94, 329.63, 392.0, 329.63],
  [146.83, 220.0, 261.63, 329.63, 349.23, 261.63],
  [116.54, 174.61, 220.0, 293.66, 349.23, 220.0],
];

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const synthRef = useRef({
    ctx: null,
    timer: null,
    chordIndex: 0,
    noteIndex: 0,
  });

  const stopSynth = () => {
    if (synthRef.current.timer) {
      window.clearInterval(synthRef.current.timer);
      synthRef.current.timer = null;
    }
    if (synthRef.current.ctx && synthRef.current.ctx.state === 'running') {
      synthRef.current.ctx.suspend().catch(() => {});
    }
  };

  const playSoftNote = (ctx, freq) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1250, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.14, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.2);
    harmonic.stop(now + 2.2);
  };

  const startSynth = async () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!synthRef.current.ctx) {
      synthRef.current.ctx = new AudioContextClass();
    }
    const ctx = synthRef.current.ctx;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const triggerNext = () => {
      const chord = ROMANTIC_PROGRESSION[synthRef.current.chordIndex];
      const freq = chord[synthRef.current.noteIndex];
      playSoftNote(ctx, freq);

      synthRef.current.noteIndex += 1;
      if (synthRef.current.noteIndex >= chord.length) {
        synthRef.current.noteIndex = 0;
        synthRef.current.chordIndex =
          (synthRef.current.chordIndex + 1) % ROMANTIC_PROGRESSION.length;
      }
    };

    triggerNext();
    synthRef.current.timer = window.setInterval(triggerNext, 540);
  };

  useEffect(() => {
    return () => {
      stopSynth();
      if (synthRef.current.ctx) {
        synthRef.current.ctx.close().catch(() => {});
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleMusic = async () => {
    if (customAudioUrl && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
      return;
    }

    if (isPlaying) {
      stopSynth();
      setIsPlaying(false);
    } else {
      await startSynth();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {customAudioUrl && (
        <audio ref={audioRef} src={customAudioUrl} loop preload="none" />
      )}

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isPlaying}
        className="group flex items-center gap-2.5 rounded-full border border-[#B9A16A]/70 bg-[#203650]/92 backdrop-blur-md px-4 py-2.5 shadow-[0_12px_34px_rgba(0,0,0,0.45)] transition-all duration-300 hover:scale-[1.03] hover:border-[#D6B56D] hover:shadow-[0_12px_36px_rgba(214,181,109,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
      >
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full text-[#14263D] shadow-sm transition-colors ${
            isPlaying
              ? 'bg-gradient-to-br from-[#F8F3E9] to-[#D6B56D]'
              : 'bg-gradient-to-br from-[#EAD29A] to-[#D6B56D]'
          }`}
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
          )}
        </span>

        <div className="text-left pr-1">
          <p className="text-xs font-semibold text-[#F8F3E9] leading-tight flex items-center gap-1.5">
            <Music className="h-3 w-3 text-[#D6B56D]" />
            <span>{isPlaying ? 'Playing Melody' : 'Play Music'}</span>
          </p>
          <p className="text-[10px] text-[#DCD3C4]/80 leading-tight">
            {isPlaying ? 'Tap to pause' : 'Soft anniversary tune'}
          </p>
        </div>
      </button>
    </div>
  );
}
