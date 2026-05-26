import TopBar from "./_components/TopBar.tsx";
import SecondaryNav from "./_components/SecondaryNav.tsx";
import MarketTicker from "./_components/MarketTicker.tsx";
import HeroSection from "./_components/HeroSection.tsx";
import IndexCards from "./_components/IndexCards.tsx";
import NewsInsightOpinion from "./_components/NewsInsightOpinion.tsx";
import JurisdictionComparison from "./_components/JurisdictionComparison.tsx";
import ToolsCalculators from "./_components/ToolsCalculators.tsx";
import BottomGrid from "./_components/BottomGrid.tsx";
import UnlockBanner from "./_components/UnlockBanner.tsx";
import Footer from "./_components/Footer.tsx";

export default function Index() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <TopBar />
      <SecondaryNav />
      <MarketTicker />
      <HeroSection />
      <IndexCards />
      <NewsInsightOpinion />
      <JurisdictionComparison />
      <ToolsCalculators />
      <BottomGrid />
      <UnlockBanner />
      <Footer />
    </div>
  );
}
