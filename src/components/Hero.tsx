"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { useRestaurant } from "@/context/RestaurantContext";
import { useSlot } from "@/context/SiteContentContext";
import {
  Flame,
  Play,
  Star,
  Clock,
  Plus,
  Search,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

interface HeroSlide {
  id: string;
  eyebrow: string;
  headlineLine1: string;
  headlineAccent: string;
  subtitle: string;
  image: string;
  alt: string;
  dishId?: number | null;
}

export default function Hero() {
  const {
    addToCart,
    setIsVideoOpen,
    setSearchQuery,
    setIsMenuModalOpen,
    dishes,
  } = useRestaurant();

  const [localSearch, setLocalSearch] = useState("");
  const [activeSlide, setActiveSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const viewportRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef(0);

  const plate1 = useSlot("hero.plate1", {
    url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1800&q=85",
    alt: "Sizzling royal mutton karahi dish on dark dining table",
  });

  const plate2 = useSlot("hero.plate2", {
    url: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1800&q=85",
    alt: "Charcoal grilled seekh kabab and malai boti platter",
  });

  const plate3 = useSlot("hero.plate3", {
    url: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1800&q=85",
    alt: "Traditional Mutton Machli Karahi simmering in desi ghee",
  });

  const plate4 = useSlot("hero.plate4", {
    url: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1800&q=85",
    alt: "Aromatic Shinwari karahi served hot",
  });

  const slides: HeroSlide[] = [
    {
      id: "signature-craft",
      eyebrow: "Signature Craft",
      headlineLine1: "A Symphony of",
      headlineAccent: "Spice & Heritage.",
      subtitle:
        "Sizzling heavy-iron karahi crafted in pure desi ghee, vine-ripened tomatoes & live charcoal embers.",
      image: plate1.url,
      alt: plate1.alt,
      dishId: plate1.dishId,
    },
    {
      id: "live-charcoal",
      eyebrow: "Live Hardwood Embers",
      headlineLine1: "Forged Over",
      headlineAccent: "Live Charcoal.",
      subtitle:
        "Hand-minced beef seekh kebabs and smoky malai boti seared to perfection over glowing koyla.",
      image: plate2.url,
      alt: plate2.alt,
      dishId: plate2.dishId,
    },
    {
      id: "desi-ghee",
      eyebrow: "Heirloom Desi Ghee",
      headlineLine1: "The True Art of",
      headlineAccent: "Sizzling Karahi.",
      subtitle:
        "Freshly cooked Mutton, Desi Murgh, and Boneless Karahi with hand-roasted spices. Order before 7 PM for next-day delivery.",
      image: plate3.url,
      alt: plate3.alt,
      dishId: plate3.dishId,
    },
    {
      id: "shinwari-craft",
      eyebrow: "Peshawari Tradition",
      headlineLine1: "Velvet Malai &",
      headlineAccent: "Shinwari Craft.",
      subtitle:
        "Minimalist high-flame Shinwari wok sear paired with fresh tandoori roghni naan and mint raita.",
      image: plate4.url,
      alt: plate4.alt,
      dishId: plate4.dishId,
    },
  ];

  const currentSlide = slides[activeSlide] || slides[0];
  const linkedDish = currentSlide.dishId
    ? dishes.find((d) => d.id === currentSlide.dishId)
    : null;

  const slideCount = 4;

  const goToSlide = useCallback(
    (index: number) => {
      const target = (index + slideCount) % slideCount;
      if (target === activeSlide) return;
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveSlide(target);
        setIsTransitioning(false);
      }, 220);
    },
    [activeSlide]
  );

  // Auto-advance every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      goToSlide(activeSlide + 1);
    }, 7000);
    return () => clearInterval(timer);
  }, [activeSlide, goToSlide]);

  // Volumetric rising steam & warm embers on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const viewport = viewportRef.current;
    if (!canvas || !viewport) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const resizeCanvas = () => {
      const rect = viewport.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const steamPuffs = Array.from({ length: 18 }, (_, i) => ({
      x: width * (0.58 + (Math.random() - 0.5) * 0.22),
      y: height * (0.65 + Math.random() * 0.28),
      radius: 24 + Math.random() * 40,
      vy: 0.3 + Math.random() * 0.4,
      swayPhase: i * 0.85,
      swaySpeed: 0.008 + Math.random() * 0.008,
      alpha: 0.028 + Math.random() * 0.045,
      growth: 0.12 + Math.random() * 0.1,
    }));

    const embers = Array.from({ length: 14 }, () => ({
      x: width * (0.45 + Math.random() * 0.48),
      y: height * (0.5 + Math.random() * 0.5),
      size: 1 + Math.random() * 1.6,
      vy: 0.24 + Math.random() * 0.38,
      drift: (Math.random() - 0.5) * 0.35,
      alpha: 0.22 + Math.random() * 0.45,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of steamPuffs) {
        p.y -= p.vy;
        p.swayPhase += p.swaySpeed;
        p.x += Math.sin(p.swayPhase) * 0.5;
        p.radius += p.growth;

        const heightRatio = Math.max(
          0,
          Math.min(1, (p.y - height * 0.12) / (height * 0.65))
        );
        const currentAlpha = p.alpha * Math.sin(heightRatio * Math.PI);

        if (p.y < height * 0.08 || currentAlpha <= 0.001) {
          p.x = width * (0.58 + (Math.random() - 0.5) * 0.22);
          p.y = height * (0.74 + Math.random() * 0.18);
          p.radius = 22 + Math.random() * 32;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, p.radius);
        grad.addColorStop(0, `rgba(248, 246, 241, ${currentAlpha})`);
        grad.addColorStop(0.55, `rgba(229, 223, 211, ${currentAlpha * 0.45})`);
        grad.addColorStop(1, "rgba(229, 223, 211, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const e of embers) {
        e.y -= e.vy;
        e.x += e.drift;
        if (e.y < height * 0.15) {
          e.x = width * (0.45 + Math.random() * 0.48);
          e.y = height * (0.85 + Math.random() * 0.15);
        }
        ctx.fillStyle = `rgba(234, 177, 89, ${e.alpha})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleHeroSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSearchQuery(localSearch);
    scrollTo("interactive-menu");
  };

  return (
    <section
      id="hero"
      ref={viewportRef}
      onTouchStart={(e) => {
        touchStartXRef.current = e.changedTouches[0].screenX;
      }}
      onTouchEnd={(e) => {
        const diff = e.changedTouches[0].screenX - touchStartXRef.current;
        if (Math.abs(diff) > 45) {
          goToSlide(diff < 0 ? activeSlide + 1 : activeSlide - 1);
        }
      }}
      className="relative w-full rounded-4xl bg-charcoal-900 overflow-hidden shadow-card border border-sand-300/60 mb-6 sm:mb-8 min-h-[440px] sm:min-h-[470px] lg:h-[calc(100svh-150px)] lg:min-h-[440px] lg:max-h-[560px] flex flex-col justify-between"
    >
      {/* Layer 1: Full-Bleed Dynamic Culinary Backdrop */}
      <div
        className={`absolute inset-0 transition-all duration-700 ease-out ${
          isTransitioning ? "opacity-30 scale-105" : "opacity-100 scale-100"
        }`}
      >
        <Image
          src={currentSlide.image}
          alt={currentSlide.alt}
          fill
          priority
          unoptimized={currentSlide.image.includes("/api/media/")}
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-center"
        />
      </div>

      {/* Layer 2: Chiaroscuro Vignette + Terracotta/Saffron Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 72% 42%, rgba(217, 78, 52, 0.20) 0%, rgba(234, 177, 89, 0.08) 32%, transparent 60%), radial-gradient(circle at 24% 50%, rgba(22, 21, 20, 0.86) 0%, rgba(22, 21, 20, 0.56) 48%, rgba(22, 21, 20, 0.25) 85%), linear-gradient(180deg, rgba(22, 21, 20, 0.78) 0%, rgba(22, 21, 20, 0.25) 35%, rgba(22, 21, 20, 0.35) 70%, rgba(22, 21, 20, 0.90) 100%)",
        }}
      />

      {/* Layer 3: Canvas Volumetric Rising Steam & Embers */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />

      {/* Top Editorial Bar: Status Pill + Quick Search + Video Trigger */}
      <div className="relative z-20 px-5 sm:px-8 lg:px-10 pt-4 sm:pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="inline-flex items-center gap-2 bg-charcoal-800/80 backdrop-blur-md border border-saffron-400/30 w-fit px-3.5 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-terracotta-500 animate-ping" />
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-sand-50">
            🔥 From Pack to Plate – Just Heat &amp; Enjoy!
          </span>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <form
            onSubmit={handleHeroSearchSubmit}
            className="bg-sand-50/95 backdrop-blur-md rounded-full px-3.5 py-1.5 shadow-lg flex items-center gap-2 border border-sand-200 max-w-[230px] sm:max-w-[260px] w-full"
          >
            <Search className="w-3.5 h-3.5 text-charcoal-700 shrink-0" />
            <input
              type="text"
              placeholder="Search Karahi dishes..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="bg-transparent text-xs font-semibold text-charcoal-900 placeholder:text-charcoal-700/60 focus:outline-none w-full"
            />
            <button
              type="submit"
              aria-label="Search"
              className="w-5 h-5 rounded-full bg-charcoal-900 text-white flex items-center justify-center shrink-0 hover:bg-terracotta-500 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3 h-3" />
            </button>
          </form>

          <button
            type="button"
            onClick={() => setIsVideoOpen(true)}
            title="Watch Live Karahi Sizzle"
            aria-label="Watch Live Karahi Sizzle"
            className="w-9 h-9 rounded-full bg-charcoal-800/80 backdrop-blur-md border border-sand-200/25 hover:border-terracotta-500 hover:bg-terracotta-500 text-sand-50 flex items-center justify-center transition-all cursor-pointer shrink-0"
          >
            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
          </button>
        </div>
      </div>

      {/* Mid-Left Editorial Typography & CTAs */}
      <div className="relative z-20 px-5 sm:px-8 lg:px-10 py-4 sm:py-6 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div
          className={`max-w-xl transition-all duration-500 ease-out ${
            isTransitioning
              ? "opacity-0 translate-y-3"
              : "opacity-100 translate-y-0"
          }`}
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 mb-2">
            <span className="w-6 h-px bg-saffron-400" />
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-saffron-400">
              {currentSlide.eyebrow}
            </span>
          </div>

          {/* Serif + Display Headline */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.15rem] font-bold text-sand-50 leading-[1.06] tracking-tight drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]">
            {currentSlide.headlineLine1} <br />
            <span className="bg-gradient-to-r from-terracotta-400 via-terracotta-500 to-saffron-400 bg-clip-text text-transparent">
              {currentSlide.headlineAccent}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm md:text-[15px] text-sand-200/90 leading-relaxed max-w-md font-sans">
            {currentSlide.subtitle}
          </p>

          {/* Action Buttons */}
          <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => scrollTo("interactive-menu")}
              className="bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all shadow-glow flex items-center gap-2 cursor-pointer"
            >
              <span>Order Now</span>
              <Flame className="w-4 h-4 text-saffron-400" />
            </button>

            <button
              type="button"
              onClick={() => setIsMenuModalOpen(true)}
              className="bg-charcoal-800/70 hover:bg-charcoal-800 text-sand-50 border border-sand-200/25 hover:border-saffron-400/60 backdrop-blur-md font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all cursor-pointer"
            >
              View Menu
            </button>

            {linkedDish && (
              <button
                type="button"
                onClick={() =>
                  addToCart(
                    linkedDish.id,
                    linkedDish.name,
                    linkedDish.price,
                    currentSlide.image
                  )
                }
                className="bg-saffron-400 hover:bg-saffron-500 text-charcoal-900 font-extrabold text-xs px-4 py-3 rounded-full shadow-lg flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>
                  {linkedDish.name} • Rs. {linkedDish.price.toLocaleString()}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Bottom-Right Trust Badges */}
        <div className="flex flex-wrap items-center gap-4 text-[11px] sm:text-xs text-sand-200/85 bg-charcoal-900/65 backdrop-blur-md border border-sand-200/15 px-4 py-2.5 rounded-2xl w-fit">
          <div className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 fill-saffron-400 text-saffron-400" />
            <span>
              <strong className="text-sand-50">4.9/5</strong> (4.2k+ Desi Foodies)
            </span>
          </div>
          <span className="h-3.5 w-px bg-sand-200/20 hidden sm:inline-block" />
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-terracotta-400" />
            <span>
              <strong className="text-sand-50">Order Before 7 PM</strong> • Next-Day Delivery
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Center 4-Dot Slider Pagination */}
      <div className="relative z-20 pb-3.5 sm:pb-4 pt-1 px-6 flex items-center justify-center">
        <div
          role="tablist"
          aria-label="Culinary Showcase Slides"
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-charcoal-900/65 backdrop-blur-md border border-sand-200/15"
        >
          <button
            type="button"
            onClick={() => goToSlide(activeSlide - 1)}
            aria-label="Previous slide"
            className="text-sand-200/70 hover:text-sand-50 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeSlide
                  ? "w-5 h-2 bg-saffron-400 shadow-[0_0_10px_rgba(234,177,89,0.75)]"
                  : "w-2 h-2 bg-sand-200/40 hover:bg-sand-50/80"
              }`}
            />
          ))}

          <button
            type="button"
            onClick={() => goToSlide(activeSlide + 1)}
            aria-label="Next slide"
            className="text-sand-200/70 hover:text-sand-50 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
