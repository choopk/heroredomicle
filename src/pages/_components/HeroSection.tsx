import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative h-[480px] md:h-[580px] overflow-hidden">
      {/* Background image - luxury patio with coastal city at golden hour */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url("https://hercules-cdn.com/file_rmTgJ0uEizDCatjB3SEu4ZCH")`
        }} />
      
      {/* Left overlay for text legibility, right side stays bright */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1820]/85 via-[#0a1820]/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1820]/20 via-transparent to-transparent" />

      <div className="relative max-w-[1440px] mx-auto px-4 md:px-6 h-full flex items-center">
        <div className="max-w-lg">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-2 font-serif">
            Global jurisdictional
            <br />
            intelligence.
          </h1>
          <p className="text-2xl md:text-4xl font-bold mb-5 font-serif italic text-[#01c9db]">
            Real-world impact.
          </p>
          <p className="text-gray-200 text-sm md:text-base leading-relaxed mb-8 max-w-sm">
            Actionable data and independent analysis to help you design a better life, protect what matters, and create a legacy that lasts.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              className="flex items-center gap-2 text-white font-medium px-5 py-2.5 rounded cursor-pointer text-sm transition-opacity hover:opacity-90"
              style={{ background: "linear-gradient(90deg, #07555a, #1bc8cf)" }}>
              
              Explore the Index <ArrowRight className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 border border-white/50 hover:border-white hover:bg-white/10 text-white font-medium px-5 py-2.5 rounded cursor-pointer text-sm transition-all backdrop-blur-sm">
              Compare Jurisdictions
            </button>
          </div>
        </div>
      </div>
    </section>);

}