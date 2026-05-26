import { ArrowRight, Clock, TrendingUp } from "lucide-react";

const topNews = [
  {
    image: "https://images.unsplash.com/photo-1597397776853-8948b717daec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80",
    title: "UAE Maintains Global Lead in Tax Efficiency for High-Net-Worth Individuals",
    time: "2h ago",
    tag: "SOVEREIGN UPDATE",
  },
  {
    title: "Portugal Golden Visa Reforms: What Investors Need to Know",
    time: "3h ago",
    tag: "GOLDEN VISA",
    thumb: "https://images.unsplash.com/photo-1643314464681-4f3063f97f63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100&q=80",
  },
  {
    title: "Switzerland Tightens Substance Rules for Holding Companies",
    time: "4h ago",
    tag: "REGULATION",
    thumb: "https://images.unsplash.com/photo-1668719770814-c54cff5e442b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100&q=80",
  },
  {
    title: "Singapore Enhances Family Office Incentives in 2026 Budget",
    time: "5h ago",
    tag: "FAMILY OFFICE",
    thumb: "https://images.unsplash.com/photo-1559329187-4755f3656a2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100&q=80",
  },
  {
    title: "Malta Residency Programme Sees Record Demand from EU Nationals",
    time: "6h ago",
    tag: "RESIDENCY",
    thumb: "https://images.unsplash.com/photo-1675194722358-4d36d837dfc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100&q=80",
  },
  {
    title: "OECD Pillar Two Rules Begin Reshaping Corporate Redomiciliation",
    time: "7h ago",
    tag: "CORPORATE",
    thumb: "https://images.unsplash.com/photo-1615136522013-f02b12245fa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100&q=80",
  },
];

const featuredInsight = {
  image: "https://images.unsplash.com/photo-1635268930842-860d6d355221?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600&q=80",
  tag: "THE BIG TAKE",
  title: "Beyond Rankings: Why Context Defines the Best Jurisdiction for You",
  excerpt: "A comprehensive look at why the highest-ranked jurisdiction may not be the right one for your specific circumstances, assets, and lifestyle goals.",
  author: "By Redomicile Research · 1h ago",
};

const opinions = [
  {
    name: "Veronica L.",
    role: "International Tax Advisor",
    title: "The Next Era of Global Mobility is Choice",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80&q=80",
  },
  {
    name: "Alexander M.",
    role: "Corporate Attorney",
    title: "Why Corporate Redomiciliation is Accelerating in 2026",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80&q=80",
  },
  {
    name: "Jonathan R.",
    role: "Wealth Strategist",
    title: "Wealth Protection in an Uncertain World",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80&q=80",
  },
];

const deskEditors = [
  {
    name: "Dame Eleanor Sinclair",
    role: "Editor-in-Chief",
    location: "London / Geneva",
    focus: "Geopolitical Risk & sovereign wealth",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80&q=80",
  },
  {
    name: "Marcus Vance",
    role: "Senior Tax Correspondent",
    location: "Singapore",
    focus: "FATF Substance & Double-Tax Treaties",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80&q=80",
  },
  {
    name: "Dr. Chloe Tremblay",
    role: "Global Mobility Director",
    location: "Zurich / Lisbon",
    focus: "Schengen Golden Visas & Citizen Allocations",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80&q=80",
  },
];

const trendingTopics = [
  { label: "Tax Residency", count: "2.4k" },
  { label: "Golden Visa", count: "1.9k" },
  { label: "Non-Dom Regimes", count: "1.6k" },
  { label: "CBI Programs", count: "1.2k" },
  { label: "Family Offices", count: "980" },
  { label: "Digital Nomad", count: "870" },
];

const editorPick = {
  label: "EDITOR'S PICK",
  title: "The Hidden Costs of Not Redomiciling",
  excerpt: "Most HNW individuals calculate what they'd save — few calculate what inaction costs.",
  author: "Elena K.",
  role: "Tax Policy Analyst",
  avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=80&q=80",
};

type ImpactLevel = "High Impact" | "Medium Impact" | "Critical Insight";

const briefings: { tag: string; impact: ImpactLevel; title: string; excerpt: string; date: string; readTime: string }[] = [
  {
    tag: "GOLDEN VISAS",
    impact: "High Impact",
    title: "Caribbean Tier-1 Citizenship Pricing Restructuring",
    excerpt: "Antigua, Dominica, and Grenada have completed their harmonized price floors to solid thresholds of $200k, altering calculations for global family offices...",
    date: "May 2026",
    readTime: "4 min read",
  },
  {
    tag: "WEALTH PROTECTION",
    impact: "Medium Impact",
    title: "Family Office Hubs: Cost Comparison of SG vs. ADGM",
    excerpt: "A cold-start cost modeling analysis of setting up single-family offices in Singapore (Section 13U) versus Abu Dhabi Global Market (ADGM) foundation...",
    date: "April 2026",
    readTime: "6 min read",
  },
  {
    tag: "TAX REGULATION",
    impact: "Critical Insight",
    title: "Exit-Tax Threats: Tracking Global Departure Policies",
    excerpt: "As G7 jurisdictions explore retroactive capital-gains taxes on departure, we analyze compliant pre-departure trusts to safely shield relocations.",
    date: "March 2026",
    readTime: "5 min read",
  },
];

const impactColors: Record<ImpactLevel, string> = {
  "High Impact": "text-[#179FA5]",
  "Medium Impact": "text-[#179FA5]",
  "Critical Insight": "text-[#e07b54]",
};

export default function NewsInsightOpinion() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-8">
      {/* 3-column layout: Top News | Featured Insight + Briefings | Opinion */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-start">

        {/* Top News */}
        <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border">
            <h2 className="font-bold text-base text-foreground">Top News</h2>
            <button className="flex items-center gap-1 text-[#2a9d8f] text-xs hover:underline cursor-pointer">
              View all <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="p-5 flex flex-col gap-4">
            {/* Big story */}
            <div className="cursor-pointer group">
              <div className="h-44 overflow-hidden rounded-lg mb-3">
                <img
                  src={topNews[0].image}
                  alt={topNews[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="inline-block text-[10px] font-bold tracking-widest text-[#2a9d8f] border border-[#2a9d8f]/40 rounded px-2 py-0.5 mb-2">
                {topNews[0].tag}
              </span>
              <h3 className="font-bold text-sm text-foreground leading-snug group-hover:text-[#2a9d8f] transition-colors">
                {topNews[0].title}
              </h3>
              <div className="flex items-center gap-1 text-muted-foreground text-xs mt-1">
                <Clock className="w-3 h-3" /> {topNews[0].time}
              </div>
            </div>
            {/* Smaller stories */}
            <div className="space-y-3">
              {topNews.slice(1).map((news, i) => (
                <div key={i} className="flex items-start gap-3 border-t border-border pt-3 cursor-pointer group">
                  {news.thumb && (
                    <div className="w-14 h-10 flex-shrink-0 rounded overflow-hidden">
                      <img src={news.thumb} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <span className="inline-block text-[9px] font-bold tracking-widest text-[#2a9d8f] border border-[#2a9d8f]/30 rounded px-1.5 py-0.5 mb-1">
                      {news.tag}
                    </span>
                    <p className="text-xs text-foreground leading-snug group-hover:text-[#2a9d8f] transition-colors">
                      {news.title}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap flex items-center gap-1 flex-shrink-0">
                    <Clock className="w-3 h-3" /> {news.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Insight + Intelligence Studies & Briefings stacked */}
        <div className="flex flex-col gap-5">
          {/* Featured Insight */}
          <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border">
              <h2 className="font-bold text-base text-foreground">Featured Insight</h2>
              <button className="flex items-center gap-1 text-[#2a9d8f] text-xs hover:underline cursor-pointer">
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="p-5 flex flex-col gap-4">
              <div className="cursor-pointer group">
                <div className="h-48 overflow-hidden rounded-lg mb-4">
                  <img
                    src={featuredInsight.image}
                    alt={featuredInsight.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="text-[#2a9d8f] text-xs font-semibold tracking-wider uppercase mb-2">
                  {featuredInsight.tag}
                </div>
                <h3 className="font-bold text-lg text-foreground leading-snug mb-2 group-hover:text-[#2a9d8f] transition-colors font-serif">
                  {featuredInsight.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed mb-3">{featuredInsight.excerpt}</p>
                <p className="text-muted-foreground text-xs">{featuredInsight.author}</p>
              </div>
            </div>
          </div>

          {/* Intelligence Studies & Briefings */}
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-border">
              <span className="w-2 h-2 rounded-full bg-[#2a9d8f] flex-shrink-0" />
              <h2 className="text-xs font-bold tracking-[0.18em] uppercase text-foreground">Intelligence Studies &amp; Briefings</h2>
              <div className="flex-1" />
              <button className="flex items-center gap-1 text-[#2a9d8f] text-xs hover:underline cursor-pointer flex-shrink-0">
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="p-5 flex flex-col gap-2">
              {briefings.map((b, i) => (
                <div
                  key={i}
                  className="border border-border rounded-lg px-4 py-3 flex flex-col gap-1.5 cursor-pointer group hover:border-[#2a9d8f]/40 transition-colors"
                  style={{ backgroundColor: "oklch(0.16 0.025 240 / 60%)" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-widest text-[#2a9d8f] border border-[#2a9d8f]/40 rounded px-2 py-0.5">
                      {b.tag}
                    </span>
                    <span className={`text-xs font-semibold font-mono ${impactColors[b.impact]}`}>
                      {b.impact}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-foreground leading-snug group-hover:text-[#2a9d8f] transition-colors">
                    {b.title}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                    <span>{b.date}</span>
                    <span>{b.readTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Opinion */}
        <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col md:col-span-2 xl:col-span-1">
          <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border">
            <h2 className="font-bold text-base text-foreground">Opinion</h2>
            <button className="flex items-center gap-1 text-[#2a9d8f] text-xs hover:underline cursor-pointer">
              View all <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Opinion items */}
          <div className="px-5">
            {opinions.map((op, i) => (
              <div key={i} className="flex items-start gap-4 py-4 border-b border-border cursor-pointer group">
                <img
                  src={op.avatar}
                  alt={op.name}
                  className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="font-semibold text-sm text-foreground leading-snug mb-1 group-hover:text-[#2a9d8f] transition-colors">
                    {op.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    By {op.name} · <span className="text-[11px]">{op.role}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Editor's Pick */}
          <div className="mx-5 my-4 rounded-lg border border-[#2a9d8f]/25 p-4 cursor-pointer group hover:border-[#2a9d8f]/50 transition-colors" style={{ backgroundColor: "oklch(0.16 0.03 196 / 40%)" }}>
            <div className="text-[#2a9d8f] text-[10px] font-bold tracking-widest uppercase mb-2">{editorPick.label}</div>
            <h4 className="font-bold text-sm text-foreground leading-snug mb-1.5 group-hover:text-[#2a9d8f] transition-colors font-serif">
              {editorPick.title}
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3 italic">
              "{editorPick.excerpt}"
            </p>
            <div className="flex items-center gap-2">
              <img src={editorPick.avatar} alt={editorPick.author} className="w-6 h-6 rounded-full object-cover" />
              <span className="text-xs text-muted-foreground">{editorPick.author} · {editorPick.role}</span>
            </div>
          </div>

          {/* Desk Editors & Leads */}
          <div className="mx-5 mb-4 rounded-lg border border-border overflow-hidden" style={{ backgroundColor: "oklch(0.16 0.025 240 / 60%)" }}>
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
              <span className="w-2 h-2 rounded-full bg-[#179FA5] flex-shrink-0" />
              <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-foreground">Redomicile Desk Editors &amp; Leads</span>
            </div>
            <div className="divide-y divide-border">
              {deskEditors.map((ed, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3 cursor-pointer group hover:bg-white/5 transition-colors">
                  <img src={ed.avatar} alt={ed.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0 grayscale group-hover:grayscale-0 transition-all" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground font-mono leading-tight">{ed.name}</p>
                    <p className="text-[11px] text-muted-foreground font-mono">{ed.role}</p>
                    <p className="text-[10px] text-muted-foreground/70 italic truncate">Focus: {ed.focus}</p>
                  </div>
                  <span className="text-[10px] text-[#179FA5] border border-[#179FA5]/30 rounded px-2 py-0.5 whitespace-nowrap flex-shrink-0 font-mono">
                    {ed.location}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Topics */}
          <div className="px-5 pb-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-3.5 h-3.5 text-[#2a9d8f]" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Trending Topics</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {trendingTopics.map((topic, i) => (
                <button
                  key={i}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-border text-xs text-muted-foreground hover:border-[#2a9d8f]/50 hover:text-[#2a9d8f] transition-colors cursor-pointer"
                  style={{ backgroundColor: "oklch(0.2 0.02 238)" }}
                >
                  {topic.label}
                  <span className="text-[10px] opacity-60">{topic.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
