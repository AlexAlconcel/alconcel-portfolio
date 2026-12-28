"use client";

import { useState, useEffect } from "react";

export function ProjectCarousel({ images, projectName }: { images: string[]; projectName: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  if (!images || images.length === 0) {
    return (
      <div style={{ 
        width: "100%", 
        aspectRatio: "16/9",
        borderRadius: "14px", 
        border: "1px solid var(--line)",
        background: "var(--tile)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--muted)",
        fontSize: "14px"
      }}>
        No screenshots available
      </div>
    );
  }

  const goToNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const goToPrevious = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
  };

  // Reset transition lock after animation completes
  useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 700); // Match animation duration
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  // Get previous and next indices for side images
  const getPrevIndex = () => (currentIndex - 1 + images.length) % images.length;
  const getNextIndex = () => (currentIndex + 1) % images.length;

  return (
    <div className="carousel-3d-container">
      {/* 3D Carousel View */}
      <div className="carousel-3d-stage">
        {/* Left side image (blurred) */}
        {images.length > 1 && (
          <div className="carousel-3d-side carousel-3d-left">
            <img
              src={images[getPrevIndex()]}
              alt=""
              className="carousel-3d-image-side"
            />
          </div>
        )}

        {/* Center main image */}
        <div className="carousel-3d-center">
          <img
            src={images[currentIndex]}
            alt={`${projectName} screenshot ${currentIndex + 1}`}
            className="carousel-3d-image-main"
          />
        </div>

        {/* Right side image (blurred) */}
        {images.length > 1 && (
          <div className="carousel-3d-side carousel-3d-right">
            <img
              src={images[getNextIndex()]}
              alt=""
              className="carousel-3d-image-side"
            />
          </div>
        )}

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              className="carousel-3d-btn carousel-3d-btn-prev"
              onClick={goToPrevious}
              aria-label="Previous image"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 16L6 10L12 4" />
              </svg>
            </button>
            <button
              className="carousel-3d-btn carousel-3d-btn-next"
              onClick={goToNext}
              aria-label="Next image"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 4L14 10L8 16" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Dot Navigation */}
      {images.length > 1 && (
        <div className="carousel-3d-dots">
          {images.map((_, index) => (
            <button
              key={index}
              className={`carousel-3d-dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
