import { ArrowRight, Compass, Calculator, Globe, BarChart2, Layers } from "lucide-react";

const tools = [
  {
    icon: Compass,
    title: "Decision Wizard",
    description: "Answer 7 questions. Get your optimal jurisdiction, ranked and explained.",
    cta: "Start Wizard",
    accent: "#179FA5",
    badge: "Most Popular",
  },
  {
    icon: Calculator,
    title: "Tax Calculator",
    description: "Model your effective tax rate across 60+ jurisdictions in real time.",
    cta: "Calculate Now",
    accent: "#179FA5",
    badge: null,
  },
  {
    icon: Globe,
    title: "Passport Power",
    description: "Compare visa-free access and global mobility rankings side by side.",
    cta: "Compare",
    accent: "#179FA5",
    badge: null,
  },
  {
    icon: BarChart2,
    title: "Migration Quiz",
    description: "Discover which investment migration programme fits your profile.",
    cta: "Take Quiz",
    accent: "#179FA5",
    badge: "New",
  },
  {
    icon: Layers,
    title: "Cross-Pillar Simulator",
    description: "See how tax, residency, and citizenship decisions interact over time.",
    cta: "Simulate",
    accent: "#179FA5",
    badge: null,
  },
];

export default function ToolsCalculators() {
  return (
    <div
      className="py-10"
      style={{ background: "linear-gradient(180deg, oklch(0.14 0.025 240) 0%, oklch(0.12 0.03 220) 100%)" }}
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-[#179FA5] text-xs font-bold tracking-[0.2em] uppercase mb-1">Interactive Tools</p>
            <h2 className="font-bold text-xl text-foreground font-serif">Tools &amp; Calculators</h2>
          </div>
          <button className="flex items-center gap-1.5 text-[#179FA5] text-xs hover:underline cursor-pointer font-medium">
            Explore all tools <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Tool cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
          {tools.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <div
                key={i}
                className="relative group cursor-pointer rounded-xl p-5 flex flex-col gap-4 border border-white/8 hover:border-[#179FA5]/50 transition-all duration-300 hover:shadow-[0_0_24px_0px_rgba(23,159,165,0.15)] overflow-hidden"
                style={{ background: "oklch(0.16 0.03 230 / 80%)" }}
              >
                {/* Subtle background glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ background: "radial-gradient(ellipse at top left, rgba(23,159,165,0.08) 0%, transparent 70%)" }}
                />

                {/* Badge */}
                {tool.badge && (
                  <span className="absolute top-4 right-4 text-[9px] font-bold tracking-widest px-2 py-0.5 rounded-full"
                    style={{ background: "rgba(23,159,165,0.2)", color: "#179FA5", border: "1px solid rgba(23,159,165,0.4)" }}>
                    {tool.badge}
                  </span>
                )}

                {/* Icon */}
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, rgba(23,159,165,0.2), rgba(23,159,165,0.08))", border: "1px solid rgba(23,159,165,0.3)" }}>
                  <Icon className="w-5 h-5 text-[#179FA5]" />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="font-bold text-sm text-foreground leading-snug group-hover:text-[#179FA5] transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed flex-1">{tool.description}</p>
                </div>

                {/* CTA */}
                <button className="flex items-center gap-1.5 text-xs font-semibold text-[#179FA5] hover:gap-2.5 transition-all cursor-pointer">
                  {tool.cta} <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
