import React, { useState, useCallback } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number | string;
  height?: number | string;
  loading?: 'lazy' | 'eager';
  onLoad?: () => void;
  onError?: () => void;
  placeholder?: string;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  width,
  height,
  loading = 'lazy',
  onLoad,
  onError,
  placeholder = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMUYyOTM3Ii8+CjxwYXRoIGQ9Ik0yMDAgMTUwTDI0MCAyMTBIMTYwTDIwMCAxNTBaIiBmaWxsPSIjNDc0Rjc0Ii8+CjxjaXJjbGUgY3g9IjE3MCIgY3k9IjEwMCIgcj0iMjAiIGZpbGw9IiM2MzY2RjEiLz4KPC9zdmc+'
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [imageSrc, setImageSrc] = useState(placeholder);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    onLoad?.();
  }, [onLoad]);

  const handleError = useCallback(() => {
    setHasError(true);
    setImageSrc(placeholder);
    onError?.();
  }, [onError, placeholder]);

  const handleImageIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
    const [entry] = entries;
    if (entry.isIntersecting && imageSrc === placeholder) {
      setImageSrc(src);
    }
  }, [src, imageSrc, placeholder]);

  // Intersection Observer for lazy loading
  React.useEffect(() => {
    if (loading === 'lazy') {
      const imageRef = document.querySelector(`img[data-src="${src}"]`);
      if (imageRef) {
        const observer = new IntersectionObserver(handleImageIntersection, {
          threshold: 0.1,
          rootMargin: '50px'
        });
        observer.observe(imageRef);
        return () => observer.disconnect();
      }
    } else {
      setImageSrc(src);
    }
  }, [src, loading, handleImageIntersection]);

  return (
    <img
      src={imageSrc}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      data-src={loading === 'lazy' ? src : undefined}
      className={`transition-opacity duration-300 ${
        isLoaded ? 'opacity-100' : 'opacity-70'
      } ${hasError ? 'filter grayscale' : ''} ${className}`}
      onLoad={handleLoad}
      onError={handleError}
      decoding="async"
      style={{
        aspectRatio: width && height ? `${width}/${height}` : undefined,
      }}
    />
  );
};

export default OptimizedImage;
