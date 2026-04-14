'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useScroll, useTransform, useMotionValueEvent, useSpring, motion } from 'framer-motion';

export const MatchaCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const totalFrames = 180;

  const { scrollYProgress } = useScroll();
  
  // Smooth the scroll progress to remove "jittery" or "blurry" jumps
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Map smooth progress to frame index
  const frameIndex = useTransform(smoothProgress, [0, 1], [1, totalFrames]);
  
  // Fade out the canvas near the end of the scroll (e.g., from 0.9 to 0.95 progress)
  const canvasOpacity = useTransform(smoothProgress, [0.85, 0.95], [1, 0]);

  useEffect(() => {
    const preloadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      const promises = [];

      for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        const frameNum = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${frameNum}.jpg`;
        
        const promise = new Promise((resolve) => {
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
        });
        
        promises.push(promise);
        loadedImages.push(img);
      }

      await Promise.all(promises);
      setImages(loadedImages.filter(img => img !== null) as HTMLImageElement[]);
      setLoaded(true);
    };

    preloadImages();
  }, []);

  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;
    
    const context = canvas.getContext('2d');
    if (!context) return;

    const imgIndex = Math.floor(index) - 1;
    const safeIndex = Math.min(Math.max(imgIndex, 0), images.length - 1);
    const img = images[safeIndex];

    if (img && img.complete) {
      const dpr = window.devicePixelRatio || 1;
      const logicalWidth = canvas.width / dpr;
      const logicalHeight = canvas.height / dpr;

      // Set high-quality smoothing
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';

      // Clear canvas (use logical dimensions)
      context.clearRect(0, 0, logicalWidth, logicalHeight);
      
      // Calculate scaling to cover while preserving aspect ratio
      const imgRatio = img.width / img.height;
      const canvasRatio = logicalWidth / logicalHeight;
      
      let drawWidth, drawHeight, offsetX, offsetY;
      
      if (imgRatio > canvasRatio) {
        drawHeight = logicalHeight;
        drawWidth = logicalHeight * imgRatio;
        offsetX = (logicalWidth - drawWidth) / 2;
        offsetY = 0;
      } else {
        drawWidth = logicalWidth;
        drawHeight = logicalWidth / imgRatio;
        offsetX = 0;
        offsetY = (logicalHeight - drawHeight) / 2;
      }

      context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }
  }, [images]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    renderFrame(latest);
  });

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = window.devicePixelRatio || 1;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        
        const context = canvas.getContext('2d', { alpha: false });
        if (context) {
          context.imageSmoothingEnabled = true;
          context.imageSmoothingQuality = 'high';
          context.scale(dpr, dpr);
        }
        
        renderFrame(frameIndex.get());
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, [loaded, images, renderFrame, frameIndex]);

  return (
    <motion.div 
      className="fixed inset-0 w-full h-screen z-0 overflow-hidden bg-black"
      style={{ opacity: canvasOpacity }}
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full object-cover"
        style={{ filter: 'contrast(1.05) brightness(1.1) saturate(1.1)' }}
      />
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-2 border-white/10 border-t-white rounded-full animate-spin" />
            <p className="text-white/40 text-xs font-light tracking-[0.3em] uppercase">
              Enhancing Assets
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
};
