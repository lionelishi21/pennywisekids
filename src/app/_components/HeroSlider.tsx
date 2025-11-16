"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const slides = [
  {
    title: "Custodial Investing Made Simple",
    subtitle: "Parents buy stocks and bonds for kids",
    description: "Open a custodial account in your name, invest in stocks and bonds, while kids learn about ownership and investing.",
    cta: "Get Started",
    bgColor: "bg-pink-400",
    emoji: "👨‍👩‍👧",
  },
  {
    title: "Buy Stocks & Bonds Together",
    subtitle: "Kids learn while you invest",
    description: "Purchase real stocks and bonds for your child. They see their portfolio grow and learn valuable money skills.",
    cta: "Start Investing",
    bgColor: "bg-purple-400",
    emoji: "📊",
  },
  {
    title: "Safe Custodial Accounts",
    subtitle: "You control, kids learn",
    description: "All investments are held in custodial accounts under your name. Kids get to learn and explore safely.",
    cta: "Learn More",
    bgColor: "bg-yellow-400",
    emoji: "🔒",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50 to-yellow-50 min-h-[600px] flex items-center">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-40 h-40 rounded-full bg-pink-300/30 blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-purple-300/30 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-40 h-40 rounded-full bg-yellow-300/30 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-20 w-full">
        {/* Slider Container */}
        <div className="relative h-[500px] overflow-hidden rounded-3xl">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 translate-x-0"
                  : index < currentSlide
                  ? "opacity-0 -translate-x-full"
                  : "opacity-0 translate-x-full"
              }`}
            >
              <div className={`h-full ${slide.bgColor} rounded-3xl p-12 flex flex-col justify-center items-center text-center text-white shadow-2xl`}>
                <div className="text-8xl mb-6 animate-bounce">{slide.emoji}</div>
                <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                  {slide.title}
                </h1>
                <h2 className="text-2xl md:text-3xl font-semibold mb-6 opacity-90">
                  {slide.subtitle}
                </h2>
                <p className="text-lg md:text-xl mb-8 max-w-2xl opacity-90">
                  {slide.description}
                </p>
                <Link
                  href="#get-started"
                  className="px-8 py-4 rounded-2xl bg-white text-pink-600 font-bold text-lg shadow-xl hover:scale-110 transition-transform hover:shadow-2xl"
                >
                  {slide.cta} →
                </Link>
              </div>
            </div>
          ))}

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all z-10"
            aria-label="Previous slide"
          >
            <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all z-10"
            aria-label="Next slide"
          >
            <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? "bg-white w-8 scale-110"
                    : "bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

