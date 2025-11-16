"use client";

import { useState } from "react";

export default function SignInSection() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-md mx-auto">
        <div className="rounded-3xl border border-pink-200/50 bg-white/60 p-8 backdrop-blur-md shadow-[inset_-4px_-4px_8px_rgba(255,255,255,0.9),inset_4px_4px_8px_rgba(236,72,153,0.08),0_8px_32px_rgba(236,72,153,0.15)]">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-pink-500 mb-4 shadow-lg">
              <span className="text-3xl">💰</span>
            </div>
            <h2 className="text-2xl font-bold text-pink-600 mb-2">
              {isSignUp ? "Create Account" : "Welcome Back!"}
            </h2>
            <p className="text-sm text-zinc-600">
              {isSignUp
                ? "Start your family's financial education journey"
                : "Sign in to continue learning"}
            </p>
          </div>

          {/* Toggle */}
          <div className="flex gap-2 mb-6 p-1 rounded-xl bg-pink-50 border border-pink-200/50">
            <button
              onClick={() => setIsSignUp(false)}
              className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
                !isSignUp
                  ? "bg-pink-500 text-white shadow-md"
                  : "text-zinc-600 hover:text-pink-500"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsSignUp(true)}
              className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
                isSignUp
                  ? "bg-pink-500 text-white shadow-md"
                  : "text-zinc-600 hover:text-pink-500"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // Handle form submission
            }}
            className="space-y-4"
          >
            {isSignUp && (
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Parent Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-pink-200/50 bg-white/80 px-4 py-3 backdrop-blur-sm shadow-[inset_2px_2px_4px_rgba(0,0,0,0.05),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] outline-none focus:border-pink-400 focus:shadow-[inset_2px_2px_4px_rgba(236,72,153,0.1),inset_-2px_-2px_4px_rgba(255,255,255,1)] transition-all"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full rounded-xl border border-blue-200/50 bg-white/80 px-4 py-3 backdrop-blur-sm shadow-[inset_2px_2px_4px_rgba(0,0,0,0.05),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] outline-none focus:border-[#3B82F6] focus:shadow-[inset_2px_2px_4px_rgba(59,130,246,0.1),inset_-2px_-2px_4px_rgba(255,255,255,1)] transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-blue-200/50 bg-white/80 px-4 py-3 backdrop-blur-sm shadow-[inset_2px_2px_4px_rgba(0,0,0,0.05),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] outline-none focus:border-[#3B82F6] focus:shadow-[inset_2px_2px_4px_rgba(59,130,246,0.1),inset_-2px_-2px_4px_rgba(255,255,255,1)] transition-all"
                required
              />
            </div>

            {!isSignUp && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-zinc-600">
                  <input type="checkbox" className="rounded" />
                  Remember me
                </label>
                <a href="#" className="text-pink-500 hover:underline">
                  Forgot password?
                </a>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-pink-500 text-white font-semibold shadow-lg hover:bg-pink-600 hover:scale-105 transition-all"
            >
              {isSignUp ? "Create Account" : "Sign In"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-blue-200/50" />
            <span className="text-xs text-zinc-500">OR</span>
            <div className="flex-1 h-px bg-blue-200/50" />
          </div>

          {/* Social Sign In */}
          <div className="space-y-3">
            <button className="w-full py-3 rounded-xl border border-pink-200/50 bg-white/60 backdrop-blur-sm text-zinc-700 font-semibold hover:bg-white/80 transition-all shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.9),inset_2px_2px_4px_rgba(236,72,153,0.05)]">
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </span>
            </button>
            <button className="w-full py-3 rounded-xl border border-pink-200/50 bg-white/60 backdrop-blur-sm text-zinc-700 font-semibold hover:bg-white/80 transition-all shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.9),inset_2px_2px_4px_rgba(236,72,153,0.05)]">
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                Continue with GitHub
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

