import { TrendingUp, TrendingDown, ArrowRight } from "lucide-react";

const indices = [
  { label: "REDOMICILE INDEX", value: "783.2", change: "+6.4", pct: "+1.24%", up: true },
  { label: "TAX EFFICIENCY", value: "812.6", change: "+7.8", pct: "+0.98%", up: true },
  { label: "MOBILITY INDEX", value: "770.3", change: "+4.8", pct: "+1.06%", up: true },
  { label: "BUSINESS ENVIRONMENT", value: "756.4", change: "+8.4", pct: "+0.72%", up: true },
  { label: "WEALTH PROTECTION", value: "801.7", change: "+7.2", pct: "+0.90%", up: true },
  { label: "LIVABILITY", value: "746.1", change: "-1.3", pct: "-0.17%", up: false },
];

// Mini sparkline mock SVG
function Sparkline({ up }: { up: boolean }) {
  const color = up ? "#2a9d8f" : "#ef4444";
  return (
    <svg viewBox="0 0 80 30" className="w-16 h-6" fill="none">
      <polyline
        points={up ? "0,25 15,20 30,22 45,10 60,14 80,5" : "0,5 15,10 30,8 45,20 60,16 80,25"}
        stroke={color}
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

export default function IndexCards() {
  return (
    <div className="bg-[#0d2433] border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 py-4">
        <div className="flex items-stretch gap-0 divide-x divide-white/10">
          {indices.map((idx, i) => (
            <div key={i} className="flex-1 px-4 py-2">
              <div className="text-[10px] font-semibold text-gray-400 tracking-wider mb-0.5 uppercase leading-tight">
                {idx.label}
              </div>
              <div className="text-white text-lg font-bold mb-0.5">{idx.value}</div>
              <div className={`flex items-center gap-1 text-xs font-medium mb-2 ${idx.up ? "text-[#2a9d8f]" : "text-red-400"}`}>
                {idx.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {idx.change} &nbsp; {idx.pct}
              </div>
              <Sparkline up={idx.up} />
            </div>
          ))}
          {/* Market Snapshot */}
          <div className="px-4 py-2 min-w-[120px] flex flex-col justify-between">
            <div className="text-[10px] font-semibold text-gray-400 tracking-wider mb-2 uppercase">Market Snapshot</div>
            <button className="mt-auto flex items-center gap-1 text-[#2a9d8f] text-xs hover:text-white cursor-pointer transition-colors">
              View all <ArrowRight className="w-3 h-3" />
            </button>
            <div className="text-[9px] text-gray-500 mt-1">
              All prices as of 10:30 AM UTC
              <br />
              Data provided by Redomicile Intelligence®
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
