"use client";

import { useState } from "react";

export default function WaitlistCTA() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const isValid = /\S+@\S+\.\S+/.test(trimmed);

    if (!isValid) {
      setError("Please enter a valid email.");
      return;
    }

    setError(null);
    // Placeholder for future analytics / waitlist integration
    // e.g., analytics.track("waitlist_join", { email: trimmed });
    setEmail("");
  };

  return (
    <section id="get-started" className="mx-auto max-w-7xl px-6 pb-24">
      <div className="rounded-3xl border border-white/50 bg-white/40 p-10 text-center backdrop-blur-md shadow-[inset_-4px_-4px_8px_rgba(255,255,255,0.9),inset_4px_4px_8px_rgba(0,0,0,0.05),0_8px_32px_rgba(0,0,0,0.04)]">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          Start Buying Stocks & Bonds for Your Kids
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-zinc-600">
          Open a custodial account and start investing in stocks and bonds for your child today.
        </p>
        <form
          className="mx-auto mt-8 flex max-w-md flex-col items-stretch gap-3 sm:flex-row"
          onSubmit={handleSubmit}
          aria-label="Join PennyWiseKids waitlist"
        >
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? "waitlist-error" : undefined}
            className="flex-1 rounded-2xl border border-white/60 bg-white/50 px-4 py-3 backdrop-blur-sm shadow-[inset_3px_3px_6px_rgba(0,0,0,0.05),inset_-3px_-3px_6px_rgba(255,255,255,0.9),0_2px_8px_rgba(0,0,0,0.02)] outline-none transition-all focus:shadow-[inset_3px_3px_6px_rgba(0,0,0,0.06),inset_-3px_-3px_6px_rgba(255,255,255,1),0_4px_12px_rgba(0,0,0,0.03)] focus:border-white/80"
          />
          <button
            type="submit"
            data-analytics-id="waitlist-submit"
            className="rounded-2xl bg-pink-500 px-5 py-3 text-white font-semibold shadow-lg transition-all hover:bg-pink-600 hover:scale-105 active:shadow-md"
          >
            Join the waitlist
          </button>
        </form>
        {error && (
          <p id="waitlist-error" className="mt-2 text-sm text-red-500">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}


