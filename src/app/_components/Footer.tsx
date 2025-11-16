import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-4 border-pink-400 bg-pink-500 py-12 text-center">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-40 h-40 rounded-full bg-white/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full bg-white/20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full bg-white/15 blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-center gap-6">
          {/* Logo and brand */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/90 backdrop-blur-sm shadow-[0_4px_12px_rgba(0,0,0,0.15)] flex items-center justify-center">
              <span className="text-2xl">💰</span>
            </div>
            <span className="text-2xl font-bold text-white drop-shadow-lg">PennyWiseKids</span>
          </div>
          
          {/* Navigation links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link 
              href="#learn-more" 
              className="px-4 py-2 rounded-xl bg-white/20 backdrop-blur-sm text-white font-medium hover:bg-white/30 transition-all hover:scale-105 shadow-[0_2px_8px_rgba(236,72,153,0.2)]"
            >
              Learn
            </Link>
            <Link 
              href="#get-started" 
              className="px-4 py-2 rounded-xl bg-white/20 backdrop-blur-sm text-white font-medium hover:bg-white/30 transition-all hover:scale-105 shadow-[0_2px_8px_rgba(236,72,153,0.2)]"
            >
              Get started
            </Link>
            <a
              href="https://pennywisekids.com"
              className="px-4 py-2 rounded-xl bg-white/20 backdrop-blur-sm text-white font-medium hover:bg-white/30 transition-all hover:scale-105 shadow-[0_2px_8px_rgba(236,72,153,0.2)]"
            >
              pennywisekids.com
            </a>
          </div>
          
          {/* Copyright */}
          <p className="text-white/90 text-sm font-medium">
            © {new Date().getFullYear()} PennyWiseKids — Making money fun for kids!
          </p>
        </div>
      </div>
    </footer>
  );
}


