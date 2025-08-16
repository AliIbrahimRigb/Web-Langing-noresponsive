// src/components/Features.jsx
export default function Features() {
  const items = [
    {
      title: "Free to set up",
      desc:
        "Taking products from initial concept through user research, co-creation, and rapid prototyping.",
      iconBg: "from-amber-300/40 to-amber-200/20",
      Icon: GridIcon,
    },
    {
      title: "Automatically updates",
      desc:
        "Always up to date with automated releases, no downtime and zero hassle for your team.",
      iconBg: "from-cyan-300/40 to-cyan-200/20",
      Icon: UpdateIcon,
    },
    {
      title: "Plan Your Business",
      desc:
        "Clear roadmaps and milestones to align teams and move faster with confidence.",
      iconBg: "from-violet-300/40 to-violet-200/20",
      Icon: FlagIcon,
    },
  ];

  return (
    <section className="py-14">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ title, desc, iconBg, Icon }, i) => (
            <div
              key={i}
              className="rounded-2xl border border-black/5 bg-white/90 backdrop-blur
                         shadow-sm hover:shadow-lg transition-all duration-300
                         p-6"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-full bg-gradient-to-br ${iconBg}
                            ring-8 ring-white/70 flex items-center justify-center mb-4`}
              >
                <Icon className="w-7 h-7 opacity-90" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                {title}
              </h3>

              {/* Description */}
              <p className="text-slate-500 leading-relaxed mb-5">
                {desc}
              </p>

              {/* Learn more */}
              <button
                className="text-emerald-500 font-medium hover:text-emerald-600
                           transition-colors"
              >
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------- SVG Icons (inline) --------- */
function GridIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z" />
    </svg>
  );
}
function UpdateIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 6V3l-4 4 4 4V8c2.76 0 5 2.24 5 5a5 5 0 1 1-5-5z" />
    </svg>
  );
}
function FlagIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M4 3h2v18H4V3zm3 0h10l-2 4 2 4H7V3z" />
    </svg>
  );
}
