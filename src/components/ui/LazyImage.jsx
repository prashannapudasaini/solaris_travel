import { useState } from 'react';

/**
 * Image wrapper with solid dominant-color placeholder and explicit aspect ratio to prevent layout shift.
 */
export default function LazyImage({
  src,
  alt,
  placeholderColor = '#DCE7F0',
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  priority = false,
  width = 960,
  height = 600,
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${aspectClass} ${className}`}
      style={{ backgroundColor: placeholderColor }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
