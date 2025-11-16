"use client";

import { useState } from "react";

export default function MobileAppShowcase() {
  const [activeFeature, setActiveFeature] = useState(0);

  const appFeatures = [
    {
      title: "Kid Dashboard",
      desc: "Colorful, easy-to-understand dashboard showing savings, investments, and progress.",
      screenshot: "📱",
      color: "#3B82F6",
    },
    {
      title: "Interactive Lessons",
      desc: "Fun, bite-sized lessons with quizzes, badges, and rewards to keep kids engaged.",
      screenshot: "🎓",
      color: "#60A5FA",
    },
    {
      title: "Parent Controls",
      desc: "Easy approval system for parents to review and approve investment requests.",
      screenshot: "👨‍👩‍👧",
      color: "#93C5FD",
    },
    {
      title: "Goal Tracking",
      desc: "Set savings goals and watch progress grow with fun visualizations.",
      screenshot: "🎯",
      color: "#3B82F6",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mx-auto max-w-4xl text-center mb-16">
        <div className="inline-flex items-center gap-2 mb-6">
          <svg className="w-8 h-8" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="15" width="60" height="90" rx="8" fill="#3B82F6" opacity="0.2"/>
            <rect x="25" y="20" width="50" height="80" rx="6" fill="#3B82F6"/>
            <circle cx="50" cy="30" r="8" fill="white" opacity="0.3"/>
            <rect x="30" y="45" width="40" height="6" rx="3" fill="white" opacity="0.5"/>
            <rect x="30" y="55" width="30" height="6" rx="3" fill="white" opacity="0.5"/>
          </svg>
          <h2 className="text-3xl font-bold tracking-tight text-[#3B82F6] md:text-4xl">
            Download Our Mobile App
          </h2>
        </div>
        <p className="mt-4 text-lg text-zinc-600 max-w-2xl mx-auto">
          Take PennyWiseKids with you! Our mobile app makes learning and investing fun on the go.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Phone Mockup */}
        <div className="relative flex justify-center">
          <div className="relative w-64 h-[500px]">
            {/* Phone Frame */}
            <div className="absolute inset-0 rounded-[3rem] border-8 border-zinc-800 bg-zinc-900 shadow-2xl">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-900 rounded-b-2xl" />
              
              {/* Screen */}
              <div className="absolute inset-x-2 top-10 bottom-2 rounded-3xl bg-gradient-to-br from-blue-100 to-blue-200 overflow-hidden">
                <div className="h-full p-6 flex flex-col">
                  {/* Status Bar */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-semibold text-zinc-700">9:41</span>
                    <div className="flex gap-1">
                      <div className="w-1 h-1 rounded-full bg-zinc-700" />
                      <div className="w-1 h-1 rounded-full bg-zinc-700" />
                      <div className="w-1 h-1 rounded-full bg-zinc-700" />
                    </div>
                  </div>
                  
                  {/* App Content */}
                  <div className="flex-1 rounded-2xl bg-white/90 backdrop-blur-sm p-4 shadow-lg">
                    <div className="text-center mb-4">
                      <div className="text-4xl mb-2">{appFeatures[activeFeature].screenshot}</div>
                      <h3 className="text-lg font-bold text-[#3B82F6]">{appFeatures[activeFeature].title}</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-blue-200 rounded-full" />
                      <div className="h-2 bg-blue-300 rounded-full w-3/4" />
                      <div className="h-2 bg-blue-200 rounded-full w-1/2" />
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <div className="h-16 bg-blue-100 rounded-lg" />
                      <div className="h-16 bg-blue-200 rounded-lg" />
                    </div>
                  </div>
                  
                  {/* Bottom Navigation */}
                  <div className="mt-4 flex justify-around bg-white/80 backdrop-blur-sm rounded-2xl p-3">
                    {["🏠", "📚", "💰", "👤"].map((icon, i) => (
                      <button key={i} className="text-xl">{icon}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features List */}
        <div className="space-y-4">
          {appFeatures.map((feature, index) => (
            <button
              key={index}
              onClick={() => setActiveFeature(index)}
              className={`w-full text-left rounded-2xl border-2 p-6 transition-all ${
                activeFeature === index
                  ? "border-[#3B82F6] bg-blue-50 shadow-lg scale-105"
                  : "border-white/50 bg-white/40 backdrop-blur-md hover:border-blue-200"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`text-4xl ${activeFeature === index ? "scale-110" : ""} transition-transform`}>
                  {feature.screenshot}
                </div>
                <div className="flex-1">
                  <h3 className={`text-xl font-bold mb-2 ${activeFeature === index ? "text-[#3B82F6]" : "text-zinc-900"}`}>
                    {feature.title}
                  </h3>
                  <p className="text-sm text-zinc-600">{feature.desc}</p>
                </div>
                {activeFeature === index && (
                  <div className="text-[#3B82F6] text-xl">✓</div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* App Store Buttons */}
      <div className="mt-12 flex flex-wrap justify-center gap-4">
        <button className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-black text-white font-semibold shadow-lg hover:scale-105 transition-transform">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C1.79 15.25 12.57 3.99 17.05 8.68c.45.45.83 1.12 1.25 1.86-.37.17-.71.31-1.01.46-1.78.79-2.95 1.31-3.7 2.18-.28.33-.5.72-.67 1.15-.09.25-.18.5-.25.75-.22.8-.13 1.54.19 2.22.33.69.9 1.24 1.64 1.56z"/>
          </svg>
          <div className="text-left">
            <div className="text-xs">Download on the</div>
            <div className="text-lg">App Store</div>
          </div>
        </button>
        <button className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-black text-white font-semibold shadow-lg hover:scale-105 transition-transform">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
          </svg>
          <div className="text-left">
            <div className="text-xs">GET IT ON</div>
            <div className="text-lg">Google Play</div>
          </div>
        </button>
      </div>
    </section>
  );
}

