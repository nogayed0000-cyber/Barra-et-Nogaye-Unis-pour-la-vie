import {useState} from 'react';
import {Play, Upload} from 'lucide-react';
import type {VideoConfig} from '../types/wedding';
import {extractVideoEmbed} from '../lib/defaults';
import {useResolvedMedia} from '../lib/useResolvedMedia';
import {SafeImage} from './SafeImage';

interface VideoSectionProps {
  video: VideoConfig;
  storyTitle: string;
  storyText: string;
  onOpenVideoEditor: () => void;
}

export function VideoSection({
  video,
  storyTitle,
  storyText,
  onOpenVideoEditor,
}: VideoSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const resolvedBlobUrl = useResolvedMedia(
    video.mode === 'idb' && video.idbKey ? `idb:${video.idbKey}` : ''
  );

  const embedInfo = video.mode === 'url' ? extractVideoEmbed(video.url) : null;
  const hasPlayableVideo =
    (video.mode === 'idb' && Boolean(resolvedBlobUrl)) ||
    (video.mode === 'url' && Boolean(embedInfo));

  return (
    <section id="video" className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10">
        <div className="lg:col-span-7">
          <p className="text-xs text-muted mb-3">01. La vidéo</p>
          <h2 className="font-display text-3xl md:text-5xl font-normal text-ink leading-[1.1]">
            {storyTitle}
          </h2>
        </div>
        <div className="lg:col-span-5 lg:text-right">
          <p className="text-sm md:text-[15px] leading-relaxed text-muted max-w-md lg:ml-auto">
            {storyText}
          </p>
        </div>
      </div>

      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-ink">
        {isPlaying && hasPlayableVideo ? (
          video.mode === 'idb' && resolvedBlobUrl ? (
            <video
              src={resolvedBlobUrl}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain bg-ink"
            />
          ) : embedInfo?.kind === 'iframe' ? (
            <iframe
              src={embedInfo.src}
              title={video.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : embedInfo?.kind === 'video' ? (
            <video
              src={embedInfo.src}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain bg-ink"
            />
          ) : null
        ) : (
          <>
            <SafeImage
              src={video.posterSrc}
              alt={video.title}
              className="w-full h-full object-cover"
              fallbackLabel={video.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />

            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              {hasPlayableVideo ? (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label={`Lire ${video.title}`}
                  className="group flex flex-col items-center gap-4 text-white focus-visible:outline-white cursor-pointer"
                >
                  <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/95 text-ink flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-6 h-6 ml-0.5 fill-current" aria-hidden="true" />
                  </span>
                  <span className="font-display italic text-2xl md:text-3xl tracking-tight">
                    Regarder le film
                  </span>
                </button>
              ) : (
                <div className="flex flex-col items-center gap-4 text-white max-w-md">
                  <p className="font-display italic text-2xl md:text-4xl leading-snug">
                    {video.title}
                  </p>
                  <button
                    type="button"
                    onClick={onOpenVideoEditor}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-white text-ink rounded-md hover:bg-paper transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    Ajouter votre vidéo
                  </button>
                </div>
              )}
            </div>

            <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/90">
              <span>{video.caption}</span>
              <button
                type="button"
                onClick={onOpenVideoEditor}
                className="underline underline-offset-4 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {hasPlayableVideo ? 'Remplacer la vidéo' : 'Importer un fichier ou un lien'}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
