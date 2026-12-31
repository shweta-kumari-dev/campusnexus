import { ThemeProvider } from "./hooks/useTheme";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import PageLoader from "./components/ui/PageLoader";
import Hero from "./components/sections/Hero";
import Stats from "./components/sections/Stats";
import ProductOverview from "./components/sections/ProductOverview";
import Modules from "./components/sections/Modules";
import Screenshots from "./components/sections/Screenshots";
import Workflow from "./components/sections/Workflow";
import Architecture from "./components/sections/Architecture";
import Security from "./components/sections/Security";
import CaseStudy from "./components/sections/CaseStudy";
import Timeline from "./components/sections/Timeline";
import Technology from "./components/sections/Technology";
import Differentiators from "./components/sections/Differentiators";
import Testimonials from "./components/sections/Testimonials";
import FAQ from "./components/sections/FAQ";
import Contact from "./components/sections/Contact";

export default function App() {
  return (
    <ThemeProvider>
      <PageLoader />
      <div className="relative min-h-screen overflow-x-hidden bg-paper-100 dark:bg-ink-900">
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <ProductOverview />
          <Modules />
          <Screenshots />
          <Workflow />
          <Architecture />
          <Security />
          <CaseStudy />
          <Timeline />
          <Technology />
          <Differentiators />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
