import type { Watch, WatchView } from '../../data/watches'
import { Picture } from '../ui/Picture'
import { WatchStudy } from './WatchStudy'

type WatchViewMediaProps = {
  watch: Watch
  view: WatchView
  sizes?: string
  priority?: boolean
  /** Applied to the wrapper, exactly as Picture uses it (aspect ratio, border). */
  className?: string
  /** Extra classes for the photograph; ignored by vector studies. */
  imageClassName?: string
  /** Inside a labelled button the artwork is redundant to the accessible name. */
  decorative?: boolean
}

/**
 * Renders one gallery view: a photograph for the full frame, a vector study
 * for the macro views. Both fill the same wrapper, so the rail, carousel and
 * lightbox can treat them identically.
 */
export function WatchViewMedia({
  watch,
  view,
  sizes = '100vw',
  priority = false,
  className = '',
  imageClassName = '',
  decorative = false,
}: WatchViewMediaProps) {
  if (view.study) {
    return (
      <WatchStudy
        watch={watch}
        study={view.study}
        alt={view.alt}
        className={className}
        decorative={decorative}
      />
    )
  }

  return (
    <Picture
      src={view.src}
      alt={decorative ? '' : view.alt}
      sizes={sizes}
      priority={priority}
      className={className}
      imageClassName={imageClassName}
      position={view.position}
      scale={view.scale}
    />
  )
}
