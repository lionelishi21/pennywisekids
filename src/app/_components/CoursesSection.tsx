"use client";

import { useState } from "react";

export default function CoursesSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Courses", icon: "📚" },
    { id: "basics", name: "Basics", icon: "🔰" },
    { id: "investing", name: "Investing", icon: "📈" },
    { id: "saving", name: "Saving", icon: "💰" },
  ];

  const courses = [
    {
      id: 1,
      title: "What is Money?",
      category: "basics",
      duration: "5 min",
      level: "Beginner",
      icon: "💵",
      desc: "Learn the basics of what money is and how it works.",
      color: "#3B82F6",
    },
    {
      id: 2,
      title: "Saving vs. Spending",
      category: "saving",
      duration: "6 min",
      level: "Beginner",
      icon: "🐷",
      desc: "Understand the difference between saving and spending money.",
      color: "#60A5FA",
    },
    {
      id: 3,
      title: "What is a Stock?",
      category: "investing",
      duration: "8 min",
      level: "Intermediate",
      icon: "📊",
      desc: "Discover what stocks are and how they work.",
      color: "#93C5FD",
    },
    {
      id: 4,
      title: "Setting Goals",
      category: "saving",
      duration: "7 min",
      level: "Beginner",
      icon: "🎯",
      desc: "Learn how to set and achieve savings goals.",
      color: "#3B82F6",
    },
    {
      id: 5,
      title: "Diversification",
      category: "investing",
      duration: "10 min",
      level: "Advanced",
      icon: "🌐",
      desc: "Learn why it's important to diversify your investments.",
      color: "#60A5FA",
    },
    {
      id: 6,
      title: "Compound Interest",
      category: "investing",
      duration: "9 min",
      level: "Intermediate",
      icon: "⚡",
      desc: "Understand how your money can grow over time.",
      color: "#93C5FD",
    },
  ];

  const filteredCourses =
    selectedCategory === "all"
      ? courses
      : courses.filter((course) => course.category === selectedCategory);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mx-auto max-w-4xl text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-pink-600 md:text-4xl mb-4">
          Learn About Stocks & Bonds
        </h2>
        <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
          Interactive lessons teaching kids about stocks, bonds, and custodial investing.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-2xl font-semibold transition-all ${
                  selectedCategory === category.id
                    ? "bg-pink-500 text-white shadow-lg scale-105"
                    : "bg-white/60 text-zinc-700 border border-pink-200/50 backdrop-blur-md hover:bg-white/80"
                }`}
          >
            <span className="mr-2">{category.icon}</span>
            {category.name}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="group rounded-3xl border border-blue-200/50 bg-white/60 p-6 backdrop-blur-md shadow-[inset_-3px_-3px_6px_rgba(255,255,255,0.9),inset_3px_3px_6px_rgba(59,130,246,0.08),0_4px_16px_rgba(59,130,246,0.1)] transition-all hover:shadow-[inset_-3px_-3px_6px_rgba(255,255,255,1),inset_3px_3px_6px_rgba(59,130,246,0.12),0_8px_24px_rgba(59,130,246,0.15)] hover:scale-105 cursor-pointer"
          >
            <div className="flex items-start gap-4 mb-4">
              <div
                className="text-4xl p-3 rounded-2xl bg-blue-50 shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.9),inset_2px_2px_4px_rgba(59,130,246,0.1)]"
                style={{ backgroundColor: `${course.color}20` }}
              >
                {course.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-zinc-900 mb-1">{course.title}</h3>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs px-2 py-1 rounded-full bg-pink-100 text-pink-600 font-medium">
                    {course.level}
                  </span>
                  <span className="text-xs text-zinc-500">⏱ {course.duration}</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-zinc-600 mb-4">{course.desc}</p>
            <button className="w-full px-4 py-2 rounded-xl bg-pink-500 text-white font-semibold hover:bg-pink-600 hover:scale-105 transition-all shadow-lg">
              Start Learning →
            </button>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-12 text-center">
        <p className="text-zinc-600 mb-4">Want to see all courses?</p>
        <button className="px-8 py-3 rounded-2xl bg-white/70 border-2 border-pink-400 text-pink-600 font-semibold hover:bg-pink-500 hover:text-white transition-all shadow-lg">
          View All Courses
        </button>
      </div>
    </section>
  );
}

