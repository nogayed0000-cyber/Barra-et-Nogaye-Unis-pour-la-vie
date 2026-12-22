import {useEffect, useState} from 'react';
import {Image as ImageIcon} from 'lucide-react';
import {useResolvedMedia} from '../lib/useResolvedMedia';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({src, alt, className = '', fallbackLabel}: SafeImageProps) {
  const resolvedSrc = useResolvedMedia(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (!resolvedSrc || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-linen text-muted px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="w-6 h-6 stroke-[1.25] opacity-60" aria-hidden="true" />
        <span className="font-display italic text-lg text-ink/70">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
