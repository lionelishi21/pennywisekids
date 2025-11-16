import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-blue-100/30 to-blue-50">
      <div className="absolute inset-0 -z-10">
        {/* Animated gradients */}
        <div className="pointer-events-none absolute left-[-20%] top-[-10%] h-[40rem] w-[40rem] rounded-full bg-[#3B82F6] opacity-20 blur-3xl animate-pulse" />
        <div className="pointer-events-none absolute right-[-10%] top-[10%] h-[30rem] w-[30rem] rounded-full bg-[#60A5FA] opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="pointer-events-none absolute bottom-[-10%] right-[-20%] h-[36rem] w-[36rem] rounded-full bg-[#93C5FD] opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Decorative shapes */}
        <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-[#3B82F6] opacity-10 blur-2xl" />
        <div className="absolute bottom-20 left-20 w-40 h-40 rounded-full bg-[#60A5FA] opacity-10 blur-2xl" />
      </div>
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-24 md:pb-32 md:pt-32">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/40 px-4 py-1.5 text-sm text-zinc-700 backdrop-blur-md shadow-[inset_2px_2px_4px_rgba(255,255,255,0.8),inset_-2px_-2px_4px_rgba(0,0,0,0.05),0_2px_8px_rgba(0,0,0,0.03)]">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
              Money skills for kids, peace of mind for parents
            </div>
            <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-zinc-900 md:text-6xl">
              Raise a money‑smart kid, one lesson at a time
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-7 text-zinc-600">
              PennyWiseKids helps you invest for your child while they learn the basics of saving,
              stocks, and long‑term thinking in a safe, guided space.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#get-started"
                className="rounded-2xl bg-[#3B82F6] px-6 py-3 text-white font-semibold shadow-[inset_-2px_-2px_4px_rgba(59,130,246,0.4),inset_2px_2px_4px_rgba(255,255,255,0.2),0_4px_12px_rgba(59,130,246,0.3)] transition-all hover:shadow-[inset_-2px_-2px_4px_rgba(59,130,246,0.3),inset_2px_2px_4px_rgba(255,255,255,0.3),0_6px_16px_rgba(59,130,246,0.4)] hover:bg-[#2563EB] active:shadow-[inset_2px_2px_4px_rgba(59,130,246,0.4),inset_-2px_-2px_4px_rgba(255,255,255,0.2)]"
              >
                Get early access
              </Link>
              <Link
                href="#learn-more"
                className="rounded-2xl border border-[#3B82F6]/40 bg-white/70 px-6 py-3 text-[#3B82F6] font-semibold backdrop-blur-md shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.9),inset_2px_2px_4px_rgba(59,130,246,0.1),0_2px_8px_rgba(59,130,246,0.15)] transition-all hover:shadow-[inset_-2px_-2px_4px_rgba(255,255,255,1),inset_2px_2px_4px_rgba(59,130,246,0.15),0_4px_12px_rgba(59,130,246,0.2)] hover:bg-white/90 active:shadow-[inset_2px_2px_4px_rgba(59,130,246,0.2),inset_-2px_-2px_4px_rgba(255,255,255,0.8)]"
              >
                How it works
              </Link>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 text-center text-sm text-zinc-600">
              <div className="rounded-2xl border border-white/50 bg-white/40 p-4 backdrop-blur-md shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.9),inset_2px_2px_6px_rgba(0,0,0,0.05),0_2px_8px_rgba(0,0,0,0.02)]">
                Ages 6+
              </div>
              <div className="rounded-2xl border border-white/50 bg-white/40 p-4 backdrop-blur-md shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.9),inset_2px_2px_6px_rgba(0,0,0,0.05),0_2px_8px_rgba(0,0,0,0.02)]">
                Custodial accounts
              </div>
              <div className="rounded-2xl border border-white/50 bg-white/40 p-4 backdrop-blur-md shadow-[inset_-2px_-2px_6px_rgba(255,255,255,0.9),inset_2px_2px_6px_rgba(0,0,0,0.05),0_2px_8px_rgba(0,0,0,0.02)]">
                Bite‑size lessons
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative mx-auto w-full max-w-md rounded-3xl border border-white/50 bg-white/30 p-6 backdrop-blur-xl shadow-[inset_-4px_-4px_8px_rgba(255,255,255,0.8),inset_4px_4px_8px_rgba(0,0,0,0.05),0_8px_32px_rgba(0,0,0,0.04)]">
              <div className="rounded-2xl border border-white/40 bg-white/50 p-6 backdrop-blur-md shadow-[inset_-3px_-3px_6px_rgba(255,255,255,0.9),inset_3px_3px_6px_rgba(0,0,0,0.04),0_4px_16px_rgba(0,0,0,0.03)]">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl border border-white/60 bg-white/60 backdrop-blur-sm shadow-[inset_2px_2px_4px_rgba(0,0,0,0.06),inset_-2px_-2px_4px_rgba(255,255,255,0.9)]" />
                    <div>
                      <p className="text-sm font-medium text-zinc-900">Kid Portfolio</p>
                      <p className="text-xs text-zinc-500">Demo View</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-emerald-200/50 bg-emerald-50/60 backdrop-blur-sm px-3 py-1 text-xs text-emerald-700 shadow-[inset_-1px_-1px_2px_rgba(255,255,255,0.8),inset_1px_1px_2px_rgba(16,185,129,0.1)]">
                    Balanced
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-white/50 bg-white/60 p-4 text-center backdrop-blur-sm shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.9),inset_2px_2px_4px_rgba(0,0,0,0.04),0_2px_6px_rgba(0,0,0,0.02)]">
                    <p className="text-xs text-zinc-500">Savings</p>
                    <p className="mt-1 text-lg font-semibold text-zinc-900">$120</p>
                  </div>
                  <div className="rounded-xl border border-white/50 bg-white/60 p-4 text-center backdrop-blur-sm shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.9),inset_2px_2px_4px_rgba(0,0,0,0.04),0_2px_6px_rgba(0,0,0,0.02)]">
                    <p className="text-xs text-zinc-500">Invested</p>
                    <p className="mt-1 text-lg font-semibold text-zinc-900">$540</p>
                  </div>
                  <div className="rounded-xl border border-white/50 bg-white/60 p-4 text-center backdrop-blur-sm shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.9),inset_2px_2px_4px_rgba(0,0,0,0.04),0_2px_6px_rgba(0,0,0,0.02)]">
                    <p className="text-xs text-zinc-500">Gains</p>
                    <p className="mt-1 text-lg font-semibold text-emerald-600">+7.4%</p>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-white/50 bg-white/60 p-4 backdrop-blur-sm shadow-[inset_-2px_-2px_4px_rgba(255,255,255,0.9),inset_2px_2px_4px_rgba(0,0,0,0.04),0_2px_6px_rgba(0,0,0,0.02)]">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-zinc-900">Recent Lessons</p>
                    <Link href="#learn-more" className="text-sm text-zinc-600 hover:text-zinc-800 transition-colors">
                      View all
                    </Link>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-600">
                    <li className="flex items-center justify-between">
                      What is a Stock?
                      <span className="rounded-full border border-white/60 bg-white/70 px-2 py-0.5 text-xs backdrop-blur-sm shadow-[inset_-1px_-1px_2px_rgba(255,255,255,0.9),inset_1px_1px_2px_rgba(0,0,0,0.03)]">5 min</span>
                    </li>
                    <li className="flex items-center justify-between">
                      Saving vs. Investing
                      <span className="rounded-full border border-white/60 bg-white/70 px-2 py-0.5 text-xs backdrop-blur-sm shadow-[inset_-1px_-1px_2px_rgba(255,255,255,0.9),inset_1px_1px_2px_rgba(0,0,0,0.03)]">4 min</span>
                    </li>
                    <li className="flex items-center justify-between">
                      Diversification
                      <span className="rounded-full border border-white/60 bg-white/70 px-2 py-0.5 text-xs backdrop-blur-sm shadow-[inset_-1px_-1px_2px_rgba(255,255,255,0.9),inset_1px_1px_2px_rgba(0,0,0,0.03)]">6 min</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


