export default function AboutUs() {
  const teamValues = [
    {
      icon: "🎯",
      title: "Our Mission",
      desc: "To make financial literacy fun and accessible for kids, empowering the next generation with money-smart skills.",
    },
    {
      icon: "💡",
      title: "Our Vision",
      desc: "Every child grows up understanding money, investing, and making smart financial decisions.",
    },
    {
      icon: "❤️",
      title: "Our Values",
      desc: "Education, safety, fun, and family-first approach guide everything we do.",
    },
  ];

  const stats = [
    { number: "10K+", label: "Kids Learning" },
    { number: "5K+", label: "Happy Families" },
    { number: "50+", label: "Fun Courses" },
    { number: "100%", label: "Parent Approved" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mx-auto max-w-4xl text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight text-[#3B82F6] md:text-4xl mb-4">
          About PennyWiseKids
        </h2>
        <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
          We're on a mission to make money education fun, safe, and engaging for kids and parents alike.
        </p>
      </div>

      {/* Story */}
      <div className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-zinc-900 mb-4">Our Story</h3>
            <p className="text-zinc-600 mb-4 leading-relaxed">
              PennyWiseKids was born from a simple observation: kids learn best when they're having fun. 
              We noticed that traditional financial education was either too boring for kids or too complex 
              for parents to teach.
            </p>
            <p className="text-zinc-600 mb-4 leading-relaxed">
              So we created a platform that combines real investing with gamified learning. Kids get to 
              explore companies they love, learn through interactive lessons, and watch their investments 
              grow—all while parents maintain full control.
            </p>
            <p className="text-zinc-600 leading-relaxed">
              Today, thousands of families trust PennyWiseKids to help their children build money-smart 
              habits that will last a lifetime.
            </p>
          </div>
          <div className="relative">
            <div className="rounded-3xl border border-blue-200/50 bg-gradient-to-br from-blue-50 to-blue-100 p-8 backdrop-blur-md shadow-[inset_-4px_-4px_8px_rgba(255,255,255,0.9),inset_4px_4px_8px_rgba(59,130,246,0.1),0_8px_32px_rgba(59,130,246,0.15)]">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-white/60 bg-white/60 p-6 text-center backdrop-blur-sm shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.9),inset_2px_2px_4px_rgba(59,130,246,0.08)]"
                  >
                    <div className="text-3xl font-bold text-[#3B82F6] mb-1">{stat.number}</div>
                    <div className="text-xs text-zinc-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {teamValues.map((value, index) => (
          <div
            key={index}
            className="rounded-3xl border border-blue-200/50 bg-white/60 p-8 backdrop-blur-md shadow-[inset_-3px_-3px_6px_rgba(255,255,255,0.9),inset_3px_3px_6px_rgba(59,130,246,0.08),0_4px_16px_rgba(59,130,246,0.1)] transition-all hover:shadow-[inset_-3px_-3px_6px_rgba(255,255,255,1),inset_3px_3px_6px_rgba(59,130,246,0.12),0_8px_24px_rgba(59,130,246,0.15)] hover:scale-105"
          >
            <div className="text-5xl mb-4">{value.icon}</div>
            <h3 className="text-xl font-bold text-[#3B82F6] mb-3">{value.title}</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">{value.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

