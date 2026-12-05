'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const slides = [
  { image: '/processing-plant.jpg', description: 'Casings being processed by skilled workers' },
  { image: '/production-hall.jpg', description: 'Shaheen Enterprises production hall' },
  { image: '/packed-casings-crate.png', description: 'Carefully packed natural casings' },
  { image: '/cleaning-casings.png', description: 'Natural casings prepared for processing' },
  { image: '/casings-ring.png', description: 'Close-up of a natural casing' }
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  const showSlide = (index: number) => {
    setActiveSlide((index + slides.length) % slides.length);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gray-900">
      {slides.map((slide, index) => (
        <div
          key={slide.image}
          aria-hidden="true"
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 motion-reduce:transition-none ${
            index === activeSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('${slide.image}')`
          }}
        />
      ))}

      <div className="absolute top-6 right-6 z-10 flex gap-3" aria-label="Certifications">
        <div className="flex items-center gap-2 rounded-lg bg-white/95 p-2 shadow-lg">
          <img src="/iso-seal.png" alt="ISO certified" className="h-10 w-10 object-contain" />
          <span className="text-xs font-semibold text-gray-800">ISO<br />Certified</span>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-white/95 p-2 shadow-lg">
          <img src="/halal-seal.png" alt="Halal certified" className="h-10 w-10 object-contain" />
          <span className="text-xs font-semibold text-gray-800">Halal<br />Certified</span>
        </div>
      </div>

      <div className="relative container mx-auto px-6 py-24">
        <div className="flex items-center">
          <div className="max-w-3xl text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Premium Natural Casings Since 1983
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              ISO 9001-2008 Certified supplier of high-quality natural casings to Europe, Japan, USA, Romania, and Egypt.
              Trusted by the world's leading food manufacturers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products" className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer text-center">
                View Products
              </Link>
              <Link href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors whitespace-nowrap cursor-pointer text-center">
                Get Quote
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-2" aria-label="Hero image controls">
              <button
                type="button"
                aria-label="Show previous image"
                onClick={() => showSlide(activeSlide - 1)}
                className="w-10 h-10 rounded-full border border-white/70 text-white hover:bg-white/20 transition-colors"
              >
                <i className="ri-arrow-left-s-line text-2xl"></i>
              </button>
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  aria-label={`Show image ${index + 1}: ${slide.description}`}
                  aria-current={index === activeSlide ? 'true' : undefined}
                  onClick={() => showSlide(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeSlide ? 'w-7 bg-white' : 'w-2.5 bg-white/60 hover:bg-white'
                  }`}
                />
              ))}
              <button
                type="button"
                aria-label={isPaused ? 'Play image slideshow' : 'Pause image slideshow'}
                onClick={() => setIsPaused((paused) => !paused)}
                className="w-10 h-10 rounded-full border border-white/70 text-white hover:bg-white/20 transition-colors"
              >
                <i className={isPaused ? 'ri-play-fill text-xl' : 'ri-pause-fill text-xl'}></i>
              </button>
              <button
                type="button"
                aria-label="Show next image"
                onClick={() => showSlide(activeSlide + 1)}
                className="w-10 h-10 rounded-full border border-white/70 text-white hover:bg-white/20 transition-colors"
              >
                <i className="ri-arrow-right-s-line text-2xl"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
