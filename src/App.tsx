import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroBackground from "./components/HeroBackground";
import ScrollToTop from "./components/ScrollToTop";
import MobileView from "./pages/MobileView";
import CarouselContent from "./pages/CarouselContent";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
        <HeroBackground />
        <div className="relative z-10 container mx-auto px-6 py-14 md:py-16">
          <Header />
          {/* Mobile social icons */}
          <MobileView />
        </div>
        {/* Smooth blend into the page body */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-blue-50 to-transparent"></div>
      </div>

      {/* Carousel Section */}
      <CarouselContent />

      {/* Footer */}
      <Footer />

      <ScrollToTop />
    </div>
  );
}

export default App;