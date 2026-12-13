import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CategoriesSection } from './components/CategoriesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { GuidesSection } from './components/GuidesSection';
import { CoverageSection } from './components/CoverageSection';
import { FaqSection } from './components/FaqSection';
import { CtaSection, Footer } from './components/CtaAndFooter';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#0B2545]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0B2545] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <CategoriesSection />
        <HowItWorksSection />
        <GuidesSection />
        <CoverageSection />
        <FaqSection />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}
