import { TrendingUp, TrendingDown, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const tickers = [
  { label: "Redomicile Index", value: "783.2", change: "+1.24%", up: true },
  { label: "Tax Efficiency", value: "812.6", change: "+0.88%", up: true },
  { label: "Mobility Index", value: "770.3", change: "+1.10%", up: true },
  { label: "Business Environment", value: "756.4", change: "+0.72%", up: true },
  { label: "Wealth Protection", value: "801.7", change: "+0.90%", up: true },
  { label: "Livability", value: "746.1", change: "-0.17%", up: false },
  { label: "Redomicile Index", value: "783.2", change: "+1.24%", up: true },
  { label: "Tax Efficiency", value: "812.6", change: "+0.88%", up: true },
  { label: "Mobility Index", value: "770.3", change: "+1.10%", up: true },
  { label: "Business Environment", value: "756.4", change: "+0.72%", up: true },
  { label: "Wealth Protection", value: "801.7", change: "+0.90%", up: true },
  { label: "Livability", value: "746.1", change: "-0.17%", up: false },
];

function TickerItem({ label, value, change, up }: { label: string; value: string; change: string; up: boolean }) {
  return (
    <div className="flex items-center gap-2 whitespace-nowrap text-sm px-6">
      <span className="text-gray-400">{label}</span>
      <span className="font-semibold text-white">{value}</span>
      <span className={`flex items-center gap-0.5 text-xs font-medium ${up ? "text-[#2a9d8f]" : "text-red-400"}`}>
        {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {change}
      </span>
      <span className="text-white/20 ml-2">|</span>
    </div>
  );
}

export default function MarketTicker() {
  return (
    <div className="bg-[#0a1e2c] text-white py-2 border-b border-white/10 overflow-hidden">
      <div className="flex items-center">
        {/* Scrolling ticker */}
        <div className="flex-1 overflow-hidden relative">
          {/* Left fade */}
          <div className="absolute left-0 top-0 bottom-0 w-8 z-10 bg-gradient-to-r from-[#0a1e2c] to-transparent pointer-events-none" />
          {/* Right fade */}
          <div className="absolute right-0 top-0 bottom-0 w-8 z-10 bg-gradient-to-l from-[#0a1e2c] to-transparent pointer-events-none" />
          <motion.div
            className="flex"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {tickers.map((t, i) => (
              <TickerItem key={i} {...t} />
            ))}
          </motion.div>
        </div>
        {/* View all markets - fixed right */}
        <button className="flex-shrink-0 flex items-center gap-1 text-[#2a9d8f] text-sm hover:text-[#21867a] cursor-pointer whitespace-nowrap px-4 border-l border-white/10">
          View all markets <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
