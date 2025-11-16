"use client";

import { useState } from "react";

export default function KidsGameSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const gameFeatures = [
    {
      title: "Learn & Earn",
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="45" fill="#3B82F6" opacity="0.2"/>
          <path d="M30 50 L45 65 L70 35" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="50" cy="50" r="8" fill="#3B82F6"/>
          <text x="50" y="80" fontSize="12" fill="#3B82F6" textAnchor="middle" fontWeight="bold">✓</text>
        </svg>
      ),
      desc: "Complete lessons and earn rewards!",
      color: "#EC4899",
    },
    {
      title: "Save & Grow",
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="30" y="25" width="40" height="50" rx="5" fill="#3B82F6" opacity="0.2"/>
          <rect x="35" y="30" width="30" height="40" rx="3" fill="#3B82F6"/>
          <path d="M50 20 L50 30" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round"/>
          <circle cx="50" cy="15" r="5" fill="#3B82F6"/>
          <text x="50" y="85" fontSize="10" fill="#3B82F6" textAnchor="middle" fontWeight="bold">💰</text>
        </svg>
      ),
      desc: "Watch your savings grow over time!",
      color: "#EC4899",
    },
    {
      title: "Invest & Learn",
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 70 L35 50 L50 60 L65 40 L80 55" stroke="#3B82F6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          <circle cx="35" cy="50" r="4" fill="#3B82F6"/>
          <circle cx="50" cy="60" r="4" fill="#3B82F6"/>
          <circle cx="65" cy="40" r="4" fill="#3B82F6"/>
          <circle cx="80" cy="55" r="4" fill="#3B82F6"/>
          <text x="50" y="90" fontSize="10" fill="#3B82F6" textAnchor="middle" fontWeight="bold">📈</text>
        </svg>
      ),
      desc: "Invest in companies you love!",
      color: "#EC4899",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 bg-gradient-to-b from-white to-pink-50/30">
      <div className="mx-auto max-w-4xl text-center mb-16">
        <div className="inline-flex items-center gap-2 mb-6">
          <svg className="w-8 h-8" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="40" fill="#3B82F6" opacity="0.1"/>
            <circle cx="50" cy="50" r="30" fill="#3B82F6" opacity="0.2"/>
            <circle cx="50" cy="50" r="20" fill="#3B82F6"/>
            <text x="50" y="60" fontSize="24" fill="white" textAnchor="middle" fontWeight="bold">🎮</text>
          </svg>
          <h2 className="text-3xl font-bold tracking-tight text-pink-600 md:text-4xl">
            Custodial Investing for Kids
          </h2>
        </div>
        <p className="mt-4 text-lg text-zinc-600 max-w-2xl mx-auto">
          Buy stocks and bonds for your kids through custodial accounts. Kids learn about investing while you maintain control.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {gameFeatures.map((feature, index) => (
          <div
            key={index}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
            className="relative rounded-3xl border border-blue-200/50 bg-white/60 p-8 backdrop-blur-md shadow-[inset_-3px_-3px_6px_rgba(255,255,255,0.9),inset_3px_3px_6px_rgba(59,130,246,0.08),0_4px_16px_rgba(59,130,246,0.08)] transition-all duration-300 hover:shadow-[inset_-3px_-3px_6px_rgba(255,255,255,1),inset_3px_3px_6px_rgba(59,130,246,0.12),0_8px_24px_rgba(59,130,246,0.15)] hover:scale-105"
          >
            <div className="flex flex-col items-center text-center">
              <div className={`mb-4 transition-transform duration-300 ${hoveredCard === index ? 'scale-110 rotate-6' : ''}`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-[#3B82F6] mb-2">{feature.title}</h3>
              <p className="text-sm text-zinc-600">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Fun Interactive SVG Illustration */}
      <div className="relative mx-auto max-w-3xl">
        <div className="rounded-3xl border border-blue-200/50 bg-white/50 p-8 backdrop-blur-md shadow-[inset_-4px_-4px_8px_rgba(255,255,255,0.9),inset_4px_4px_8px_rgba(59,130,246,0.08),0_8px_32px_rgba(59,130,246,0.1)]">
          <svg className="w-full h-auto" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background elements */}
            <circle cx="100" cy="100" r="60" fill="#3B82F6" opacity="0.1"/>
            <circle cx="700" cy="300" r="80" fill="#3B82F6" opacity="0.1"/>
            <circle cx="400" cy="50" r="40" fill="#3B82F6" opacity="0.15"/>

            {/* Kid character */}
            <g transform="translate(200, 150)">
              {/* Head */}
              <circle cx="0" cy="0" r="40" fill="#3B82F6" opacity="0.2"/>
              <circle cx="0" cy="0" r="35" fill="#FFE5B4"/>
              <circle cx="-10" cy="-5" r="5" fill="#3B82F6"/>
              <circle cx="10" cy="-5" r="5" fill="#3B82F6"/>
              <ellipse cx="0" cy="5" rx="8" ry="6" fill="#3B82F6" opacity="0.3"/>
              
              {/* Body */}
              <rect x="-25" y="35" width="50" height="60" rx="10" fill="#3B82F6"/>
              <rect x="-20" y="40" width="40" height="50" rx="8" fill="#60A5FA"/>
              
              {/* Arms */}
              <ellipse cx="-35" cy="50" rx="8" ry="25" fill="#3B82F6"/>
              <ellipse cx="35" cy="50" rx="8" ry="25" fill="#3B82F6"/>
              
              {/* Legs */}
              <rect x="-20" y="95" width="15" height="40" rx="5" fill="#3B82F6"/>
              <rect x="5" y="95" width="15" height="40" rx="5" fill="#3B82F6"/>
            </g>

            {/* Piggy bank */}
            <g transform="translate(500, 200)">
              <ellipse cx="0" cy="0" rx="50" ry="60" fill="#3B82F6" opacity="0.2"/>
              <ellipse cx="0" cy="0" rx="45" ry="55" fill="#60A5FA"/>
              <circle cx="0" cy="-40" r="25" fill="#3B82F6"/>
              <rect x="-5" y="-65" width="10" height="15" rx="2" fill="#3B82F6"/>
              <rect x="-20" y="50" width="40" height="10" rx="5" fill="#3B82F6"/>
              <text x="0" y="10" fontSize="24" fill="white" textAnchor="middle" fontWeight="bold">💰</text>
            </g>

            {/* Coins flying */}
            <g>
              <circle cx="350" cy="100" r="15" fill="#3B82F6" opacity="0.6">
                <animate attributeName="cy" values="100;80;100" dur="2s" repeatCount="indefinite"/>
              </circle>
              <text x="350" y="105" fontSize="16" fill="white" textAnchor="middle">$</text>
              
              <circle cx="450" cy="120" r="12" fill="#60A5FA" opacity="0.6">
                <animate attributeName="cy" values="120;100;120" dur="2.5s" repeatCount="indefinite"/>
              </circle>
              <text x="450" y="125" fontSize="14" fill="white" textAnchor="middle">$</text>
              
              <circle cx="550" cy="90" r="10" fill="#93C5FD" opacity="0.6">
                <animate attributeName="cy" values="90;70;90" dur="1.8s" repeatCount="indefinite"/>
              </circle>
              <text x="550" y="95" fontSize="12" fill="white" textAnchor="middle">$</text>
            </g>

            {/* Stars for fun */}
            <g>
              <path d="M150 250 L155 265 L170 265 L158 275 L163 290 L150 280 L137 290 L142 275 L130 265 L145 265 Z" fill="#3B82F6" opacity="0.4">
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2s" repeatCount="indefinite"/>
              </path>
              <path d="M650 150 L653 160 L663 160 L655 168 L658 178 L650 170 L642 178 L645 168 L637 160 L647 160 Z" fill="#60A5FA" opacity="0.5">
                <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite"/>
              </path>
              <path d="M300 320 L302 328 L310 328 L304 334 L306 342 L300 336 L294 342 L296 334 L290 328 L298 328 Z" fill="#93C5FD" opacity="0.4">
                <animate attributeName="opacity" values="0.4;0.7;0.4" dur="2.2s" repeatCount="indefinite"/>
              </path>
            </g>

            {/* Path/road */}
            <path d="M100 350 Q400 300 700 350" stroke="#3B82F6" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.3"/>
            <path d="M100 350 Q400 300 700 350" stroke="#60A5FA" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" strokeDasharray="10,5">
              <animate attributeName="stroke-dashoffset" values="0;15" dur="1s" repeatCount="indefinite"/>
            </path>
          </svg>
        </div>
      </div>

      {/* Fun stats */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
        {[
          { label: "Fun Lessons", value: "50+", icon: "📚" },
          { label: "Kids Learning", value: "1000+", icon: "👶" },
          { label: "Happy Parents", value: "500+", icon: "😊" },
          { label: "Stars Earned", value: "10K+", icon: "⭐" },
        ].map((stat, index) => (
          <div
            key={index}
            className="rounded-2xl border border-blue-200/50 bg-white/60 p-6 text-center backdrop-blur-sm shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.9),inset_2px_2px_4px_rgba(59,130,246,0.06),0_2px_8px_rgba(59,130,246,0.08)]"
          >
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-[#3B82F6] mb-1">{stat.value}</div>
            <div className="text-xs text-zinc-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

