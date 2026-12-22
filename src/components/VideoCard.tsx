import { useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { CoupleVideo } from '../data/wedding';

interface VideoCardProps {
  video: CoupleVideo;
  className?: string;
  onSoundEnable?: () => void;
}

export function VideoCard({ video, className = '', onSoundEnable }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      onSoundEnable?.();
      if (el.paused) {
        void el.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.requestFullscreen) {
      void el.requestFullscreen().catch(() => {});
    }
  };

  if (failed) {
    return (
      <div
        className={`flex aspect-[9/16] w-full flex-col items-center justify-center bg-[#4D0C1D] p-6 text-center text-white ${className}`}
      >
        <p className="font-editorial text-2xl">{video.title}</p>
        <p className="mt-1 text-xs text-[#E5C982]">Vidéo indisponible</p>
      </div>
    );
  }

  return (
    <div className={`relative aspect-[9/16] w-full overflow-hidden bg-[#22060D] ${className}`}>
      <video
        ref={videoRef}
        src={video.src}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setFailed(true)}
        onClick={togglePlay}
        aria-label={video.alt}
        className="h-full w-full cursor-pointer object-cover"
      />

      {/* Subtle bottom scrim solely for legible controls */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#22060D]/80 via-[#22060D]/30 to-transparent"
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C59D4B]/55 bg-[#22060D]/75 text-white backdrop-blur-sm transition-colors duration-200 hover:border-[#E5C982] hover:bg-[#6A1228]"
            aria-label={isPlaying ? `Mettre en pause ${video.title}` : `Lire ${video.title}`}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
          </button>

          {video.hasAudio && (
            <button
              type="button"
              onClick={toggleMute}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C59D4B]/55 bg-[#22060D]/75 text-white backdrop-blur-sm transition-colors duration-200 hover:border-[#E5C982] hover:bg-[#6A1228]"
              aria-label={isMuted ? `Activer le son de ${video.title}` : `Couper le son de ${video.title}`}
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-[#E5C982]" />}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleFullscreen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C59D4B]/45 bg-[#22060D]/75 text-white backdrop-blur-sm transition-colors duration-200 hover:border-[#E5C982] hover:bg-[#6A1228]"
          aria-label={`Agrandir ${video.title} en plein écran`}
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
