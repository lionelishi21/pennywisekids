import Image from "next/image";

const features = [
  {
    title: "Custodial Accounts",
    desc: "Open custodial accounts in your name. Buy stocks and bonds for your kids while maintaining full control. Kids learn about investing safely.",
    icon: "/globe.svg",
  },
  {
    title: "Buy Stocks & Bonds",
    desc: "Purchase real stocks and bonds for your child's portfolio. Choose from thousands of companies and government bonds.",
    icon: "/window.svg",
  },
  {
    title: "Kids Learn Ownership",
    desc: "Kids see their portfolio, learn about the companies they own, and understand how stocks and bonds work.",
    icon: "/file.svg",
  },
];

export default function FeaturesSection() {
  return (
    <section id="learn-more" className="mx-auto max-w-7xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-pink-600 md:text-4xl">
          Custodial Investing for Kids
        </h2>
        <p className="mt-3 text-zinc-600">
          Buy stocks and bonds for your kids through custodial accounts. You control the investments, kids learn about ownership and investing.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-3xl border border-pink-200/50 bg-white/60 p-6 backdrop-blur-md shadow-[inset_-3px_-3px_6px_rgba(255,255,255,0.9),inset_3px_3px_6px_rgba(236,72,153,0.1),0_4px_16px_rgba(236,72,153,0.1)] transition-all hover:shadow-[inset_-3px_-3px_6px_rgba(255,255,255,1),inset_3px_3px_6px_rgba(236,72,153,0.15),0_6px_20px_rgba(236,72,153,0.15)] hover:border-purple-200/50"
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-pink-200/60 bg-pink-100 backdrop-blur-sm shadow-[inset_2px_2px_4px_rgba(236,72,153,0.1),inset_-2px_-2px_4px_rgba(255,255,255,0.9)]">
              <Image src={feature.icon} alt="" width={24} height={24} />
            </div>
            <h3 className="text-lg font-semibold text-zinc-900">{feature.title}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


