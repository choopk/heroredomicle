import { ArrowRight, Check } from "lucide-react";

const jurisdictions = [
  { name: "Singapore", flag: "🇸🇬", redomicile: 79.3, tax: 86.2, mobility: 81.1, biz: 84.0, wealth: 72.8 },
  { name: "Switzerland", flag: "🇨🇭", redomicile: 82.4, tax: 76.5, mobility: 70.2, biz: 65.1, wealth: 92.6 },
  { name: "United Arab Emirates", flag: "🇦🇪", redomicile: 78.3, tax: 86.1, mobility: 80.0, biz: 82.6, wealth: 70.3 },
  { name: "Australia", flag: "🇦🇺", redomicile: 73.1, tax: 71.6, mobility: 75.0, biz: 76.2, wealth: 69.4 },
];

const mostViewed = [
  { rank: "01", name: "Switzerland", flag: "🇨🇭", score: 82.4 },
  { rank: "02", name: "Singapore", flag: "🇸🇬", score: 79.3 },
  { rank: "03", name: "United Arab Emirates", flag: "🇦🇪", score: 78.3 },
  { rank: "04", name: "Australia", flag: "🇦🇺", score: 73.1 },
  { rank: "05", name: "Portugal", flag: "🇵🇹", score: 72.0 },
];

export default function JurisdictionComparison() {
  return (
    <div className="border-y border-border py-8" style={{ backgroundColor: "oklch(0.16 0.025 240)" }}>
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {/* Jurisdiction Comparison */}
          <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border">
              <h2 className="font-bold text-base text-foreground">Jurisdiction Comparison</h2>
              <button className="flex items-center gap-1 text-[#2a9d8f] text-xs hover:underline cursor-pointer">
                View tool <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="flex-1">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border" style={{ backgroundColor: "oklch(0.2 0.025 238)" }}>
                    <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground">Jurisdiction</th>
                    <th className="text-right px-2 py-2.5 font-semibold text-muted-foreground">Rmdc.</th>
                    <th className="text-right px-2 py-2.5 font-semibold text-muted-foreground">Tax</th>
                    <th className="text-right px-2 py-2.5 font-semibold text-muted-foreground">Mob.</th>
                    <th className="text-right px-2 py-2.5 font-semibold text-muted-foreground">Biz</th>
                    <th className="text-right px-4 py-2.5 font-semibold text-muted-foreground">Wlth.</th>
                  </tr>
                </thead>
                <tbody>
                  {jurisdictions.map((j, i) => (
                    <tr key={i} className="border-b border-border hover:bg-white/5 cursor-pointer transition-colors">
                      <td className="px-4 py-2.5 flex items-center gap-2">
                        <span>{j.flag}</span>
                        <span className="font-medium text-foreground truncate max-w-[90px]">{j.name}</span>
                      </td>
                      <td className="text-right px-2 py-2.5 font-semibold text-[#2a9d8f]">{j.redomicile}</td>
                      <td className="text-right px-2 py-2.5 text-muted-foreground">{j.tax}</td>
                      <td className="text-right px-2 py-2.5 text-muted-foreground">{j.mobility}</td>
                      <td className="text-right px-2 py-2.5 text-muted-foreground">{j.biz}</td>
                      <td className="text-right px-4 py-2.5 text-muted-foreground">{j.wealth}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="px-4 py-3 flex items-center justify-between border-t border-border">
                <span className="text-xs text-muted-foreground">Compare up to 4 jurisdictions side by side</span>
                <button className="flex items-center gap-1 text-[#2a9d8f] text-xs hover:underline cursor-pointer">
                  Start Comparing <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Redomicile Index 2026 */}
          <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border">
              <h2 className="font-bold text-base text-foreground">Redomicile Index 2026</h2>
              <button className="flex items-center gap-1 text-[#2a9d8f] text-xs hover:underline cursor-pointer">
                View index <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="p-5 flex gap-5 flex-1">
              {/* Book cover */}
              <div className="w-28 flex-shrink-0 rounded-lg border border-white/20 flex flex-col items-center justify-center p-3"
                style={{ background: "linear-gradient(180deg, #1a3a52, #0d2433)" }}>
                <div className="w-10 h-10 mb-2 relative">
                  <div className="absolute inset-0 bg-[#2a9d8f]/20 rounded-full animate-pulse" />
                  <div className="absolute inset-2 bg-[#2a9d8f]/40 rounded-full" />
                  <div className="absolute inset-4 bg-[#2a9d8f] rounded-full" />
                </div>
                <div className="text-white text-[9px] font-bold text-center tracking-wider leading-tight">
                  REDOMICILE<br />ANNUAL INDEX<br />2026
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-muted-foreground text-xs mb-3 leading-relaxed">
                    The definitive annual ranking of jurisdictions across five interconnected pillars.
                  </p>
                  <ul className="space-y-1.5 mb-4">
                    {["Independent", "Transparent", "Data-driven", "OECD-aligned"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-foreground text-xs">
                        <Check className="w-3 h-3 text-[#2a9d8f] flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <button className="flex items-center gap-1 text-[#2a9d8f] text-xs hover:underline cursor-pointer">
                  Download Report <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Most Viewed Jurisdictions */}
          <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col md:col-span-2 xl:col-span-1">
            <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border">
              <h2 className="font-bold text-base text-foreground">Most Viewed Jurisdictions</h2>
              <button className="flex items-center gap-1 text-[#2a9d8f] text-xs hover:underline cursor-pointer">
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="flex-1">
              {mostViewed.map((j, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 px-5 py-3.5 border-b border-border last:border-0 hover:bg-white/5 cursor-pointer transition-colors"
                >
                  <span className="text-muted-foreground text-sm font-mono w-6 flex-shrink-0">{j.rank}</span>
                  <span className="text-xl flex-shrink-0">{j.flag}</span>
                  <span className="flex-1 text-sm font-medium text-foreground">{j.name}</span>
                  <span className="font-bold text-sm text-[#2a9d8f]">{j.score}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
