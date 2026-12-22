import {Plus} from 'lucide-react';
import type {GalleryPhoto} from '../types/wedding';
import {SafeImage} from './SafeImage';

interface GallerySectionProps {
  photos: GalleryPhoto[];
  onSelectPhoto: (index: number) => void;
  onOpenPhotosEditor: () => void;
}

export function GallerySection({
  photos,
  onSelectPhoto,
  onOpenPhotosEditor,
}: GallerySectionProps) {
  return (
    <section id="galerie" className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <p className="text-xs text-muted mb-3">03. Galerie des mariés</p>
          <h2 className="font-display text-3xl md:text-5xl font-normal text-ink leading-[1.1]">
            Quelques instants choisis
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenPhotosEditor}
          className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 text-sm text-ink border border-hairline bg-surface rounded-md hover:border-ink/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Ajouter des photos
        </button>
      </div>

      {photos.length === 0 ? (
        <div className="border border-dashed border-hairline rounded-lg py-16 px-6 text-center bg-surface">
          <p className="font-display italic text-2xl text-ink mb-2">
            Aucune photo pour le moment
          </p>
          <p className="text-sm text-muted mb-6">
            Importez vos photos de couple pour composer la galerie.
          </p>
          <button
            type="button"
            onClick={onOpenPhotosEditor}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-olive text-paper rounded-md hover:bg-olive-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Importer des photos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {photos.map((photo, index) => {
            const isHeroTile = index === 0;
            const isWideTile = index === 3 || (photos.length === 2 && index === 1);
            const colSpan = isHeroTile
              ? 'md:col-span-7 md:row-span-2'
              : isWideTile
              ? 'md:col-span-12'
              : 'md:col-span-5';
            const aspectClass = isHeroTile
              ? 'aspect-[4/5] md:aspect-auto md:h-full md:min-h-[520px]'
              : isWideTile
              ? 'aspect-[16/9]'
              : 'aspect-[4/3]';

            return (
              <figure key={photo.id} className={`${colSpan} group`}>
                <button
                  type="button"
                  onClick={() => onSelectPhoto(index)}
                  aria-label={`Agrandir : ${photo.caption || `Photo ${index + 1}`}`}
                  className="block w-full overflow-hidden rounded-lg bg-linen text-left focus-visible:outline-olive cursor-pointer"
                >
                  <div className={`overflow-hidden ${aspectClass}`}>
                    <SafeImage
                      src={photo.src}
                      alt={photo.caption || `Photo des mariés ${index + 1}`}
                      className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      fallbackLabel={photo.caption}
                    />
                  </div>
                </button>
                {photo.caption && (
                  <figcaption className="mt-2.5 flex items-center justify-between gap-4 text-xs text-muted">
                    <span>{photo.caption}</span>
                    <span className="tabular-nums opacity-70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      )}
    </section>
  );
}
