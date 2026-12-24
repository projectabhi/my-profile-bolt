import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code,
  Mail,
  User,
} from "lucide-react";
import {
  lazy,
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

const AboutMe = lazy(() => import("./AboutMe"));
const Skills = lazy(() => import("./Skills"));
const Projects = lazy(() => import("./Projects"));
const Contact = lazy(() => import("./Contact"));

interface CarouselSlide {
  id: string;
  title: string;
  icon: React.ElementType;
  content: React.ReactNode;
}

const CarouselContent = memo(() => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);

  const slides: CarouselSlide[] = [
    { id: "about", title: "About Me", icon: User, content: <AboutMe /> },
    { id: "skills", title: "Skills & Expertise", icon: Code, content: <Skills /> },
    {
      id: "projects",
      title: "Featured Projects",
      icon: Briefcase,
      content: <Projects />,
    },
    { id: "contact", title: "Get In Touch", icon: Mail, content: <Contact /> },
  ];

  const nextSlide = useCallback(
    () => setCurrentSlide((prev) => (prev + 1) % slides.length),
    [slides.length]
  );
  const prevSlide = useCallback(
    () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length),
    [slides.length]
  );
  const goToSlide = useCallback(
    (index: number) => setCurrentSlide(index),
    []
  );

  // Honour reduced-motion: don't auto-rotate.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsAutoPlaying(false);
    }
  }, []);

  // Pause auto-play when the browser tab is hidden.
  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || !tabVisible) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, tabVisible, nextSlide]);

  // Keyboard navigation (ignored while typing in a field).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.tagName === "SELECT" ||
          t.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowRight") nextSlide();
      else if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextSlide, prevSlide]);

  // Keep the sliding tab indicator aligned with the active tab.
  useEffect(() => {
    const measure = () => {
      const el = tabsRef.current[currentSlide];
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [currentSlide]);

  // Touch swipe support
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <div className="container mx-auto px-6 py-0">
      <div
        className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        {/* Navigation Tabs */}
        <div
          className="relative flex border-b border-gray-200 bg-gray-50"
          role="tablist"
          aria-label="Portfolio sections"
        >
          {slides.map((slide, index) => {
            const Icon = slide.icon;
            const active = currentSlide === index;
            return (
              <button
                key={slide.id}
                ref={(el) => {
                  tabsRef.current[index] = el;
                }}
                onClick={() => goToSlide(index)}
                role="tab"
                aria-selected={active}
                className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 font-medium transition-colors duration-200 ${
                  active
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-blue-600 hover:bg-white"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden sm:inline">{slide.title}</span>
              </button>
            );
          })}
          {/* Sliding active indicator */}
          <div
            className="absolute bottom-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ease-out"
            style={{ left: indicator.left, width: indicator.width }}
          />
        </div>

        {/* Carousel Content */}
        <div
          className="relative min-h-[600px] overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out h-full"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="w-full flex-shrink-0 p-8 md:p-12"
                role="tabpanel"
              >
                <div className="h-full flex items-center justify-center">
                  {slide.content}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            aria-label="Previous section"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 hover:shadow-xl hover:scale-110 transition-all duration-200 z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next section"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 hover:shadow-xl hover:scale-110 transition-all duration-200 z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center space-x-2 p-6 bg-gray-50">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(index)}
              aria-label={`Go to ${slide.title}`}
              className={`h-3 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "w-8 bg-gradient-to-r from-blue-500 to-purple-500"
                  : "w-3 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
});
export default CarouselContent;