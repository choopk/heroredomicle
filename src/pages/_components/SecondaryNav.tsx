import { ChevronDown, Radio, BarChart2, Globe, Wrench, BookOpen, Users, Scale, ShieldCheck, Library } from "lucide-react";
import { useState, useRef, useEffect } from "react";

type DropdownItem = { label: string; description?: string; badge?: string };

type DropdownSection = {
  heading?: string;
  items: DropdownItem[];
};

type NavItem = {
  label: string;
  icon?: React.ReactNode;
  hasDropdown?: boolean;
  sections?: DropdownSection[];
};

const navItems: NavItem[] = [
  {
    label: "Live Intelligence",
    icon: <Radio className="w-3 h-3 text-[#179FA5]" />,
    hasDropdown: true,
    sections: [
      {
        items: [
          { label: "Market Snapshot", description: "Real-time index movements & ticker" },
          { label: "Global Index Overview", description: "Live Redomicile Index positions", badge: "LIVE" },
          { label: "Intelligence Feed", description: "Real-time jurisdictional alerts" },
          { label: "Most Viewed Jurisdictions", description: "Where attention is flowing now" },
          { label: "Trending Topics", description: "What the market is talking about" },
        ],
      },
    ],
  },
  {
    label: "Rankings & Index",
    icon: <BarChart2 className="w-3 h-3 text-gray-400" />,
    hasDropdown: true,
    sections: [
      {
        heading: "Index",
        items: [
          { label: "Redomicile Index", description: "Full global ranking overview" },
          { label: "Annual Index", description: "Comprehensive yearly edition" },
          { label: "Quarterly Releases", description: "Updated rankings each quarter" },
        ],
      },
      {
        heading: "Pillar Rankings",
        items: [
          { label: "People", description: "Residency & citizenship programmes" },
          { label: "Tax Residency", description: "Effective tax burden by jurisdiction" },
          { label: "Company Structures", description: "Corporate formation & holding" },
          { label: "Business Operations", description: "Ease of doing business scores" },
          { label: "Wealth Structures", description: "Trusts, foundations & family offices" },
        ],
      },
    ],
  },
  {
    label: "Jurisdictions",
    icon: <Globe className="w-3 h-3 text-gray-400" />,
    hasDropdown: true,
    sections: [
      {
        heading: "Explore",
        items: [
          { label: "All Jurisdictions", description: "Browse 166+ country profiles" },
          { label: "Compare Jurisdictions", description: "Side-by-side analysis tool" },
          { label: "Popular Destinations", description: "Most researched this month" },
        ],
      },
      {
        heading: "By Region",
        items: [
          { label: "Caribbean", description: "CBI & tax-friendly islands" },
          { label: "Europe", description: "EU & non-dom regimes" },
          { label: "Middle East", description: "UAE, Qatar & GCC hubs" },
          { label: "Asia-Pacific", description: "Singapore, HK & beyond" },
          { label: "Americas", description: "Emerging relocation destinations" },
        ],
      },
    ],
  },
  {
    label: "Tools",
    icon: <Wrench className="w-3 h-3 text-gray-400" />,
    hasDropdown: true,
    sections: [
      {
        heading: "Decision Engine",
        items: [
          { label: "Decision Wizard", description: "Find your ideal jurisdiction in 7 steps", badge: "START HERE" },
          { label: "Compare Jurisdictions", description: "Side-by-side jurisdiction analysis" },
          { label: "Tax Residency Qualifier", description: "Check your residency status" },
        ],
      },
      {
        heading: "Calculators & Simulators",
        items: [
          { label: "Tax Calculator", description: "Model your effective tax rate" },
          { label: "Passport Power Calculator", description: "Compare global mobility scores" },
          { label: "Migration Quiz", description: "Match to the right programme", badge: "NEW" },
          { label: "Cross-Pillar Simulator", description: "See how decisions interact" },
          { label: "Timeline Visualiser", description: "Map your redomicile journey" },
        ],
      },
    ],
  },
  {
    label: "Insights",
    icon: <BookOpen className="w-3 h-3 text-gray-400" />,
    hasDropdown: true,
    sections: [
      {
        heading: "Content Hub",
        items: [
          { label: "Top Stories", description: "Today's most important analysis" },
          { label: "Featured Analysis", description: "Deep-dive reports & briefings" },
          { label: "Opinion", description: "Expert perspectives & commentary" },
          { label: "Intelligence Feed", description: "Chronological updates stream" },
        ],
      },
      {
        heading: "By Topic",
        items: [
          { label: "Programme Updates", description: "Golden visas, CBI & RBI changes" },
          { label: "Regulatory Changes", description: "Tax laws & policy shifts" },
          { label: "Intelligence Studies", description: "In-depth research briefings" },
        ],
      },
    ],
  },
  {
    label: "Advisors",
    icon: <Users className="w-3 h-3 text-gray-400" />,
    hasDropdown: true,
    sections: [
      {
        items: [
          { label: "Advisor Directory", description: "Browse verified specialists" },
          { label: "Find an Advisor", description: "Match to your profile & needs" },
          { label: "Request Consultation", description: "Get personalised guidance" },
          { label: "Advisor Profiles", description: "Credentials & track records" },
        ],
      },
    ],
  },
  {
    label: "Methodology",
    icon: <Scale className="w-3 h-3 text-gray-400" />,
    hasDropdown: true,
    sections: [
      {
        items: [
          { label: "How We Rank", description: "Our scoring & weighting system" },
          { label: "Data Sources", description: "Primary & secondary data providers" },
          { label: "Pillar Definitions", description: "What each pillar measures" },
          { label: "Independence Policy", description: "Editorial & commercial separation" },
        ],
      },
    ],
  },
  {
    label: "Governance",
    icon: <ShieldCheck className="w-3 h-3 text-gray-400" />,
    hasDropdown: true,
    sections: [
      {
        items: [
          { label: "Editorial Standards", description: "Our commitment to accuracy" },
          { label: "Advisory Board", description: "Independent oversight members" },
          { label: "Conflict of Interest Policy", description: "How we manage conflicts" },
          { label: "Corrections & Updates", description: "Our transparency log" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    icon: <Library className="w-3 h-3 text-gray-400" />,
    hasDropdown: true,
    sections: [
      {
        heading: "Learn",
        items: [
          { label: "Glossary", description: "Key terms defined plainly" },
          { label: "FAQ", description: "Common questions answered" },
          { label: "Newsletter Archive", description: "Past intelligence digests" },
        ],
      },
      {
        heading: "Legal",
        items: [
          { label: "Terms of Use", description: "Platform terms & conditions" },
          { label: "Privacy Policy", description: "How we handle your data" },
          { label: "Disclaimer", description: "Not financial or legal advice" },
        ],
      },
    ],
  },
];

function NavDropdown({ sections, onMouseEnter, onMouseLeave }: {
  sections: DropdownSection[];
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  const isWide = sections.length > 1;
  return (
    <div
      className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 rounded-xl border border-white/15 shadow-2xl z-[200] overflow-hidden ${isWide ? "w-[480px]" : "w-64"}`}
      style={{ backgroundColor: "#091929", boxShadow: "0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className={`p-3 ${isWide ? "grid grid-cols-2 gap-1" : ""}`}>
        {sections.map((section, si) => (
          <div key={si}>
            {section.heading && (
              <p className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#179FA5]/70 px-3 pt-2 pb-1">
                {section.heading}
              </p>
            )}
            {section.items.map((item, ii) => (
              <button
                key={ii}
                className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group flex items-start justify-between gap-2"
              >
                <div>
                  <div className="text-sm text-gray-300 font-medium group-hover:text-white transition-colors leading-snug">{item.label}</div>
                  {item.description && (
                    <div className="text-[11px] text-gray-500 group-hover:text-gray-300 mt-0.5 leading-snug transition-colors">{item.description}</div>
                  )}
                </div>
                {item.badge && (
                  <span className="text-[9px] font-bold tracking-wider px-1.5 py-0.5 rounded flex-shrink-0 mt-0.5"
                    style={{ background: "rgba(23,159,165,0.15)", color: "#179FA5", border: "1px solid rgba(23,159,165,0.3)" }}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SecondaryNav() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (i: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenIndex(i);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenIndex(null), 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <nav className="bg-[#0d2433] border-b border-white/10 text-white sticky top-16 z-40">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">
        <div className="flex items-center justify-center gap-0.5 h-10 text-sm min-w-max mx-auto">
          {navItems.map((item, i) => (
            <div
              key={i}
              className="relative"
              onMouseEnter={() => item.hasDropdown ? handleMouseEnter(i) : undefined}
              onMouseLeave={item.hasDropdown ? handleMouseLeave : undefined}
            >
              <button
                className={`flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded transition-colors cursor-pointer whitespace-nowrap text-xs md:text-sm ${
                  openIndex === i
                    ? "text-[#1bc8cf] bg-white/15 font-medium"
                    : "text-gray-400 hover:text-white hover:bg-white/15"
                }`}
              >
                {item.icon && item.icon}
                {item.label}
                {item.hasDropdown && (
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${openIndex === i ? "rotate-180" : ""}`}
                  />
                )}
              </button>
              {item.hasDropdown && item.sections && openIndex === i && (
                <NavDropdown
                  sections={item.sections}
                  onMouseEnter={() => handleMouseEnter(i)}
                  onMouseLeave={handleMouseLeave}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
