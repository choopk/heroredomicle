import { ArrowRight, CheckCircle, ShieldCheck } from "lucide-react";
import { useState } from "react";

const STRATEGIC_FOCUS_OPTIONS = [
  "Asset Redomicilation (Corporate)",
  "Alternative Citizenship / Golden Visas",
  "High-Substance Family Office Foundations",
  "Global Minimum Tax Shielding (Pillar Two)",
  "Personal Residency & Domicile Change",
  "Trust & Foundation Structuring",
];

const FEATURES = [
  "Uncapped Multi-Jurisdiction Comparisons",
  "Customized Cross-Border Tax Outcomes",
  "Sovereign Desktop Realtime Alert Matrix",
  "Direct Secure Encrypted Document Intake",
];

export default function UnlockBanner() {
  const [name, setName] = useState("");
  const [focus, setFocus] = useState(STRATEGIC_FOCUS_OPTIONS[0]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="relative overflow-hidden border-y border-white/10"
      style={{ background: "linear-gradient(135deg, #0a1e2c 0%, #0d2a3a 50%, #0a2020 100%)" }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[300px] rounded-full blur-[80px] opacity-20" style={{ backgroundColor: "#179FA5" }} />
      </div>

      <div className="relative max-w-[1440px] mx-auto px-4 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          {/* LEFT: copy */}
          <div>
            <div className="inline-flex items-center gap-2 border border-[#179FA5]/40 rounded-full px-3 py-1 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#179FA5]" />
              <span className="text-[#179FA5] text-xs font-semibold tracking-widest uppercase">Premium Access Pass</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white font-serif leading-tight mb-4">
              Unlock the Complete<br />
              <span style={{ color: "#179FA5" }}>Redomicile Experience</span>
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-md">
              Align your corporate assets and personal residency and estate structures with the absolute pinnacle of jurisdictional science. Get private alerts, customized model calculations, and exclusive access to sovereign desk briefings.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FEATURES.map((f, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#179FA5" }} />
                  {f}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: form */}
          <div
            className="rounded-xl border border-white/10 p-6 md:p-8"
            style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(10px)" }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-8 text-center gap-4">
                <CheckCircle className="w-12 h-12" style={{ color: "#179FA5" }} />
                <h3 className="text-white font-bold text-xl font-serif">Request Received</h3>
                <p className="text-gray-400 text-sm">Your advisor briefing request has been submitted. You will be contacted within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <p className="text-white font-bold text-sm tracking-widest uppercase mb-0.5">Request Sovereign Account Setup</p>
                  <p className="text-gray-500 text-xs tracking-widest uppercase">Confidential Advisory Portal</p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[#179FA5] text-xs font-semibold tracking-widest uppercase">Full Name / Entity</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sterling Capital Trust"
                    className="w-full rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:ring-1 focus:ring-[#179FA5]"
                    style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[#179FA5] text-xs font-semibold tracking-widest uppercase">Strategic Focus</label>
                  <select
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                    className="w-full rounded-lg px-4 py-3 text-sm text-white outline-none focus:ring-1 focus:ring-[#179FA5] cursor-pointer"
                    style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}
                  >
                    {STRATEGIC_FOCUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} style={{ background: "#0d2a3a" }}>{opt}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 text-white font-semibold py-3 rounded-lg text-sm cursor-pointer transition-opacity hover:opacity-90"
                  style={{ background: "linear-gradient(90deg, #07555a, #1bc8cf)" }}
                >
                  Initialize Advisor Briefing <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-1.5 text-gray-500 text-xs text-center">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  Secure transmission verified. We comply strictly with GDPR and SWIFT private communications.
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
