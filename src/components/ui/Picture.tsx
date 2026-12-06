import { useState } from 'react'
import { imageManifest } from '../../data/imageManifest'

type PictureProps = {
  /** Public path of the source photograph, e.g. `/images/collection/x.webp`. */
  src: string
  alt: string
  sizes?: string
  /** Above-the-fold photography: eager, high priority, never lazy. */
  priority?: boolean
  /** Applied to the wrapper (aspect ratio, borders, sizing). */
  className?: string
  /** Extra classes for the rendered image. */
  imageClassName?: string
  /** object-position for a derived crop. */
  position?: string
  /** Extra zoom inside the frame for a derived crop. */
  scale?: number
}

/**
 * Responsive product photography: AVIF + WebP srcsets from the generated
 * manifest, a tiny inline blur while the real file loads, async decoding and
 * lazy loading everywhere except the main product image.
 *
 * Pieces with a single source photograph build their Dial/Case/Detail views by
 * changing `position` and `scale`, so no duplicate crops are shipped.
 */
export function Picture({
  src,
  alt,
  sizes = '100vw',
  priority = false,
  className = '',
  imageClassName = '',
  position = '50% 50%',
  scale = 1,
}: PictureProps) {
  const meta = imageManifest[src]
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  const loaded = loadedSrc === src

  const webpSrcSet = meta?.webp.map((variant) => `${variant.src} ${variant.width}w`).join(', ')
  const avifSrcSet = meta?.avif.map((variant) => `${variant.src} ${variant.width}w`).join(', ')
  const fallback = meta?.webp.at(-1)?.src ?? src

  return (
    <span className={`relative isolate block overflow-hidden bg-surface-card ${className}`}>
      {meta && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 scale-110 bg-cover bg-center blur-xl transition-opacity duration-700 motion-reduce:transition-none ${
            loaded ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ backgroundImage: `url("${meta.blur}")` }}
        />
      )}

      <picture className="relative block h-full w-full">
        {avifSrcSet && <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />}
        {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
        <img
          src={fallback}
          srcSet={webpSrcSet}
          sizes={sizes}
          alt={alt}
          width={meta?.width}
          height={meta?.height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          draggable={false}
          onLoad={() => setLoadedSrc(src)}
          onError={() => setLoadedSrc(src)}
          style={{
            objectPosition: position,
            transform: scale === 1 ? undefined : `scale(${scale})`,
          }}
          className={`h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imageClassName}`}
        />
      </picture>
    </span>
  )
}
