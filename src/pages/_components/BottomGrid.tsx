import { ArrowRight, ChevronLeft, ChevronRight, Clock } from "lucide-react";

const intelligenceUpdates = [
  { title: "New: Cyprus Introduces 17-Year Non-Dom Regime", time: "1h ago" },
  { title: "Malta Expands Nominee Director Requirements", time: "2h ago" },
  { title: "Caribbean Citizenship Program Updates – May 2026", time: "3h ago" },
  { title: "Thailand LTR Visa: New Rules and Benefits", time: "4h ago" },
  { title: "Ireland Non-Dom Regime to End in 2025", time: "5h ago" },
];

export default function BottomGrid() {
  return (
    <div className="border-t border-border py-8" style={{ backgroundColor: "oklch(0.16 0.025 240)" }}>
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {/* From the Intelligence Engine */}
          <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border">
              <h2 className="font-bold text-base text-foreground">From the Intelligence Engine</h2>
              <button className="flex items-center gap-1 text-[#2a9d8f] text-xs hover:underline cursor-pointer">
                View all updates <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="flex-1">
              {intelligenceUpdates.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start justify-between gap-3 px-5 py-3.5 border-b border-border last:border-0 hover:bg-white/5 cursor-pointer group transition-colors"
                >
                  <p className="text-sm text-foreground leading-snug group-hover:text-[#2a9d8f] transition-colors flex-1">
                    {item.title}
                  </p>
                  <span className="text-xs text-muted-foreground whitespace-nowrap flex items-center gap-1 flex-shrink-0">
                    <Clock className="w-3 h-3" /> {item.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Trusted by a Global Community */}
          <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col">
            <div className="px-5 pt-5 pb-4 border-b border-border">
              <h2 className="font-bold text-base text-foreground">Trusted by a Global Community</h2>
            </div>
            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <div className="text-4xl text-[#2a9d8f] font-serif mb-3">{'"'}</div>
                <p className="text-sm text-foreground italic leading-relaxed mb-4">
                  Redomicile.com has become an essential part of our due diligence process. The depth of analysis across 166+ jurisdictions is unmatched.
                </p>
                <div>
                  <p className="font-semibold text-sm text-foreground">Alexander M.</p>
                  <p className="text-xs text-muted-foreground">Family Office Director</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-5">
                <button className="p-1.5 rounded border border-border hover:border-[#2a9d8f] cursor-pointer transition-colors">
                  <ChevronLeft className="w-4 h-4 text-muted-foreground" />
                </button>
                <div className="flex gap-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === 0 ? "bg-[#2a9d8f]" : "bg-border"}`} />
                  ))}
                </div>
                <button className="p-1.5 rounded border border-border hover:border-[#2a9d8f] cursor-pointer transition-colors">
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col md:col-span-2 xl:col-span-1">
            <div className="px-5 pt-5 pb-4 border-b border-border">
              <h2 className="font-bold text-base text-foreground">Stay ahead with jurisdictional intelligence</h2>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                Get weekly updates on rankings, regulatory changes, and opportunities that matter.
              </p>
              <div className="flex gap-2 mb-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 text-sm border border-border rounded-lg px-3 py-2 bg-background focus:outline-none focus:ring-1 focus:ring-[#2a9d8f] focus:border-[#2a9d8f] text-foreground placeholder:text-muted-foreground"
                />
                <button
                  className="text-white text-sm font-medium px-4 py-2 rounded-lg cursor-pointer transition-opacity hover:opacity-90 whitespace-nowrap"
                  style={{ background: "linear-gradient(90deg, #07555a, #1bc8cf)" }}
                >
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-muted-foreground">
                No spam, unsubscribe anytime. By subscribing you agree to our Privacy Policy.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
