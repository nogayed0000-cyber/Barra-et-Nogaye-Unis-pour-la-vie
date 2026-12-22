import {useEffect, useState} from 'react';
import {getIdbKey, getMediaBlob, isIdbRef} from './mediaStorage';

export function useResolvedMedia(src: string | undefined): string {
  const [resolved, setResolved] = useState<string>(() => {
    if (!src || isIdbRef(src)) return '';
    return src;
  });

  useEffect(() => {
    if (!src) {
      setResolved('');
      return;
    }

    if (!isIdbRef(src)) {
      setResolved(src);
      return;
    }

    let cancelled = false;
    let objectUrl = '';

    getMediaBlob(getIdbKey(src))
      .then((blob) => {
        if (cancelled) return;
        if (!blob) {
          setResolved('');
          return;
        }
        objectUrl = URL.createObjectURL(blob);
        setResolved(objectUrl);
      })
      .catch(() => {
        if (!cancelled) setResolved('');
      });

    return () => {
      cancelled = true;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [src]);

  return resolved;
}
