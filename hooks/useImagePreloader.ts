'use client';

import { useState, useEffect } from 'react';

export function useImagePreloader(imageUrls: string[]) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (imageUrls.length === 0) {
      setIsLoaded(true);
      return;
    }

    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const handleImageLoad = (img: HTMLImageElement, index: number) => {
      loadedImages[index] = img;
      loadedCount++;
      const currentProgress = Math.round((loadedCount / imageUrls.length) * 100);
      setProgress(currentProgress);

      if (loadedCount === imageUrls.length) {
        setImages(loadedImages);
        setIsLoaded(true);
      }
    };

    imageUrls.forEach((url, index) => {
      const img = new Image();
      img.src = url;
      // Opt-in to high-performance GPU decoding profiles
      img.decode()
        .then(() => handleImageLoad(img, index))
        .catch(() => {
          // Fallback loading behavior if browser doesn't support async decode
          img.onload = () => handleImageLoad(img, index);
          img.onerror = () => {
            console.error(`Failed to preload image: ${url}`);
            // Count as loaded to prevent loading screen hang
            handleImageLoad(img, index);
          };
        });
    });
  }, [imageUrls]);

  return { images, progress, isLoaded };
}
