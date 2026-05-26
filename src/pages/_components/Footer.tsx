const footerLinks = {
  Platform: ["Overview", "How It Works", "Who It's For", "Pricing"],
  "Rankings & Index": ["Redomicile Index", "Pillars", "Jurisdictions", "Annual Index"],
  Insights: ["Articles", "Reports", "Thought Leadership", "Newsletter"],
  Tools: ["All Tools", "Comparisons", "Calculators", "Explorer (AI)"],
  Resources: ["Glossary", "Methodology", "Data Sources", "FAQ"],
  Company: ["About Us", "Careers", "Press", "Contact Us"],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "#0a1e2c", color: "white" }}>
      {/* Main footer */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 md:col-span-4 xl:col-span-1">
            <img
              src="https://hercules-cdn.com/file_k1jx7U6boby5m5UqSb72k6M7"
              alt="Redomicile.com"
              className="h-8 w-auto object-contain mb-3"
            />
            <p className="text-gray-400 text-xs leading-relaxed mb-4 max-w-[220px]">
              Global jurisdictional intelligence for those who design a better life.
            </p>
            <div className="flex items-center gap-3">
              {["in", "𝕏", "YT"].map((s, i) => (
                <button
                  key={i}
                  className="w-7 h-7 rounded border border-white/20 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-colors cursor-pointer text-xs"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300 mb-3">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <button className="text-gray-400 hover:text-white text-xs cursor-pointer transition-colors text-left">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-500 text-xs">
            © {year} Redomicile.com. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["Terms of Use", "Privacy Policy", "Cookie Policy", "Disclaimer"].map((item) => (
              <button key={item} className="text-gray-500 hover:text-gray-300 text-xs cursor-pointer transition-colors">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
