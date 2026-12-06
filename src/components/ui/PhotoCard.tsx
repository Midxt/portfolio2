import type { PortfolioPhoto } from '../../data/photos';
import { cn } from '../../lib/utils';

interface PhotoCardProps {
  photo: PortfolioPhoto;
  className?: string;
  priority?: boolean;
}

export function PhotoCard({ photo, className, priority = false }: PhotoCardProps) {
  return (
    <figure className={cn('photo-card surface-card', className)}>
      <div className="photo-card__media">
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
      <figcaption className="photo-card__caption">
        <span className="photo-card__title">{photo.title}</span>
        {photo.description ? <p>{photo.description}</p> : null}
      </figcaption>
    </figure>
  );
}
