export default function EducationSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">Learning by doing, safely.</h2>
          <p className="mt-3 text-zinc-600">
            Kids explore companies they recognize, practice saving for goals, and see how investing works
            over time. You set the rules, approvals, and funding.
          </p>
          <ul className="mt-6 space-y-3 text-zinc-700">
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.4)]" />
              Bite‑size lessons with quick check‑ins so concepts stick.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.4)]" />
              Clear goals for saving, giving, and investing together.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.4)]" />
              Parent approvals on every real‑money move.
            </li>
          </ul>
        </div>
        <div className="order-1 md:order-2">
          <div className="rounded-3xl border border-white/50 bg-white/30 p-6 backdrop-blur-xl shadow-[inset_-4px_-4px_8px_rgba(255,255,255,0.8),inset_4px_4px_8px_rgba(0,0,0,0.05),0_8px_32px_rgba(0,0,0,0.04)]">
            <div className="aspect-[4/3] w-full rounded-2xl border border-white/40 bg-white/50 backdrop-blur-md shadow-[inset_-3px_-3px_6px_rgba(255,255,255,0.9),inset_3px_3px_6px_rgba(0,0,0,0.04),0_4px_16px_rgba(0,0,0,0.03)]" />
          </div>
        </div>
      </div>
    </section>
  );
}


