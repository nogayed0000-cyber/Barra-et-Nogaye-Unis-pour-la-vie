import { useState } from 'react';
import { CouplePhoto } from '../data/wedding';

interface PhotoFrameProps {
  photo: CouplePhoto;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  label?: string;
}

export function PhotoFrame({
  photo,
  className = '',
  imgClassName = '',
  priority = false,
  label = 'Barra & Nogaye',
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF7F5] to-[#F1EAE1] p-6 text-center ${className}`}
        role="img"
        aria-label={photo.alt}
      >
        <span className="font-editorial text-2xl text-[#4D0C1D]/80">{label}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F4EFEA] ${className}`}>
      <img
        src={photo.src}
        alt={photo.alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setFailed(true)}
        style={{ objectPosition: photo.objectPosition }}
        className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${photo.scaleClass ?? ''} ${imgClassName}`}
      />
    </div>
  );
}
