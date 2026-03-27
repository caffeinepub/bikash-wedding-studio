import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import {
  Award,
  BookImage,
  Camera,
  ChevronDown,
  Crown,
  Film,
  Heart,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Star,
  Users,
  Wind,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

const LOGO_SRC =
  "/assets/uploads/gemini_generated_image_ndpdj3ndpdj3ndpd-019d2f73-f80c-7063-9919-189622c79fba-2.png";
const HERO_SRC =
  "/assets/uploads/gemini_generated_image_6h2xg76h2xg76h2x-019d2f73-f7fe-70cb-ad8b-c741889136ba-1.png";

// ─── Scroll-reveal wrapper ────────────────────────────────────────────────────
function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Star Rating ──────────────────────────────────────────────────────────────
function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-1 mb-3">
      {Array.from({ length: count }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static star list
        <Star key={i} className="w-4 h-4 fill-current text-gold" />
      ))}
    </div>
  );
}

// ─── Section Heading ──────────────────────────────────────────────────────────
function SectionHeading({
  label,
  title,
  subtitle,
}: {
  label?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-14">
      {label && (
        <p className="text-gold text-xs font-semibold tracking-[0.3em] uppercase mb-3">
          {label}
        </p>
      )}
      <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-5 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-3 mt-6">
        <div className="h-px w-12 bg-gold opacity-60" />
        <div className="w-2 h-2 rounded-full bg-gold" />
        <div className="h-px w-12 bg-gold opacity-60" />
      </div>
    </div>
  );
}

// ─── Social icon button ───────────────────────────────────────────────────────
function SocialBtn({
  href,
  label,
  ocid,
  children,
  size = "md",
}: {
  href: string;
  label: string;
  ocid: string;
  children: React.ReactNode;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "w-9 h-9" : "w-10 h-10";
  return (
    <a
      data-ocid={ocid}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${dim} rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold text-foreground/60 transition-all`}
    >
      {children}
    </a>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { actor } = useActor();
  const inquiryMutation = useMutation({
    mutationFn: () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitInquiry(
        formData.name,
        formData.email,
        formData.phone,
        formData.message,
      );
    },
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Message sent! We'll get back to you soon.");
    },
    onError: () => {
      toast.error("Something went wrong. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    inquiryMutation.mutate();
  };

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  const services = [
    {
      icon: Camera,
      title: "Wedding Photography",
      desc: "Every smile, every tear, every stolen glance — captured in stunning high-definition photographs that tell the full story of your most beautiful day.",
    },
    {
      icon: Film,
      title: "4K Cinematic Videography",
      desc: "Experience your wedding reimagined as a cinematic film. Our 4K videography brings every moment to life with Hollywood-level production quality.",
    },
    {
      icon: Heart,
      title: "Pre-Wedding Shoot",
      desc: "Fall in love with your love story all over again. Our pre-wedding shoots capture the anticipation, the romance, and the magic before the big day arrives.",
    },
    {
      icon: Sparkles,
      title: "Engagement Shoot",
      desc: "Celebrate your commitment with a stunning engagement shoot. From intimate indoor sessions to breathtaking outdoor locations across Nepal.",
    },
    {
      icon: Wind,
      title: "Drone Videography",
      desc: "Soar above the ordinary. Our drone videography reveals the grandeur of your venue and the epic beauty of Nepal's landscapes from breathtaking aerial perspectives.",
    },
    {
      icon: BookImage,
      title: "Photo Album Design",
      desc: "Your memories deserve to live in a masterpiece. Our premium handcrafted photo albums are designed with artistic elegance to be treasured for a lifetime.",
    },
  ];

  const whyUs = [
    {
      icon: Award,
      title: "10+ Years Experience",
      desc: "A decade of crafting visual stories across Nepal's most stunning landscapes.",
    },
    {
      icon: Film,
      title: "Cinematic Creativity",
      desc: "Every shot is composed like a film frame — intentional, emotive, and unforgettable.",
    },
    {
      icon: Crown,
      title: "Premium Quality",
      desc: "4K video, HD photography, and professional post-production that exceeds expectations.",
    },
    {
      icon: Users,
      title: "Your Story, Our Art",
      desc: "We listen deeply to your vision and translate it into a visual masterpiece uniquely yours.",
    },
  ];

  const testimonials = [
    {
      name: "Priya & Arjun Sharma",
      initials: "PA",
      quote:
        "Bikash Wedding Studio made our dream wedding come alive on screen. The cinematic film they created left our entire family in tears of joy. Absolutely worth every rupee!",
    },
    {
      name: "Sita & Rohan Thapa",
      initials: "SR",
      quote:
        "The pre-wedding shoot was magical! They captured our chemistry so naturally. We felt completely comfortable and the results were breathtaking.",
    },
    {
      name: "Anita & Suresh Karki",
      initials: "AS",
      quote:
        "Professional, creative, and genuinely passionate about their work. The drone shots of our outdoor ceremony were absolutely stunning. Highly recommended!",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster />

      {/* ── NAVBAR ─────────────────────────────────────────────────────── */}
      <header
        data-ocid="nav.panel"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[oklch(0.18_0.006_250/0.97)] backdrop-blur-md shadow-lg shadow-black/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#home">
            <img
              src={LOGO_SRC}
              alt="Bikash Wedding Studio"
              className="h-12 w-auto object-contain"
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.label}
                data-ocid={`nav.${l.label.toLowerCase()}.link`}
                href={l.href}
                className="text-xs font-semibold uppercase tracking-widest text-foreground/80 hover:text-gold transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
            <a
              data-ocid="nav.book_now.button"
              href="#contact"
              className="px-5 py-2 rounded-sm bg-gold text-[oklch(0.17_0.005_250)] text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              Book Now
            </a>
          </nav>

          {/* Mobile menu toggle */}
          <button
            data-ocid="nav.menu.toggle"
            type="button"
            className="md:hidden text-foreground"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden bg-[oklch(0.18_0.006_250)] border-t border-border"
            >
              <div className="px-6 py-4 flex flex-col gap-4">
                {navLinks.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-sm font-semibold uppercase tracking-widest text-foreground/80 hover:text-gold transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-center px-5 py-2 rounded-sm bg-gold text-[oklch(0.17_0.005_250)] text-xs font-bold uppercase tracking-widest"
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={HERO_SRC}
            alt="Bikash photographing a Nepali wedding ceremony"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.10_0.004_250/0.92)] via-[oklch(0.10_0.004_250/0.65)] to-[oklch(0.10_0.004_250/0.30)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-gold text-xs font-semibold tracking-[0.35em] uppercase mb-6"
            >
              Every Frame Tells Your Forever Story
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-display text-5xl md:text-7xl font-bold text-foreground leading-tight mb-4"
            >
              Capturing Your
              <br />
              <span className="text-gold italic">Eternal Love</span>
              <br />
              Stories
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xs tracking-[0.3em] uppercase text-foreground/60 mb-6 font-semibold"
            >
              Cinema | Photography | Nepal
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-foreground/75 text-base md:text-lg leading-relaxed mb-10"
            >
              At Bikash Wedding Studio, we don't just capture moments — we
              immortalize emotions. Every glance, every tear of joy, every
              heartbeat of your special day, preserved in breathtaking 4K
              cinematic artistry.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <a
                data-ocid="hero.book_now.button"
                href="#contact"
                className="px-8 py-3 rounded-sm bg-gold text-[oklch(0.17_0.005_250)] text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-all hover:shadow-[0_0_30px_oklch(0.72_0.12_75/0.4)] active:scale-95"
              >
                Book Now
              </a>
              <a
                data-ocid="hero.view_work.button"
                href="#services"
                className="px-8 py-3 rounded-sm border border-foreground/40 text-foreground text-sm font-bold uppercase tracking-widest hover:border-gold hover:text-gold transition-all active:scale-95"
              >
                View Our Work
              </a>
            </motion.div>
          </div>
        </div>

        {/* Highlight bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="absolute bottom-0 left-0 right-0 bg-[oklch(0.14_0.005_250/0.85)] backdrop-blur-sm border-t border-[oklch(0.72_0.12_75/0.25)]"
        >
          <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-border">
            {[
              "4K Cinematic Video",
              "HD Photography",
              "Professional Team",
              "Drone Shots",
            ].map((item) => (
              <div key={item} className="text-center py-2 md:py-0 px-4">
                <p className="text-gold text-xs font-bold tracking-widest uppercase">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-20 right-8 hidden md:flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-widest uppercase text-foreground/40 rotate-90 mb-4">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 1.5,
            }}
          >
            <ChevronDown className="w-5 h-5 text-gold" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── ABOUT ──────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-32 bg-[oklch(0.15_0.005_250)]">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <SectionHeading label="Who We Are" title="Our Story" />
          </FadeIn>

          {/* 3-col layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-20">
            <FadeIn delay={0.1}>
              <div className="overflow-hidden rounded-sm">
                <img
                  src="/assets/generated/prewedding-shoot.dim_800x600.jpg"
                  alt="Pre-wedding romantic shoot in Nepal"
                  className="w-full h-80 md:h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.25}>
              <div className="text-center md:px-4">
                <p className="text-foreground/80 leading-relaxed mb-6 text-sm md:text-base">
                  Born from a deep passion for love and storytelling, Bikash
                  Wedding Studio has been Nepal's most trusted wedding
                  photography and videography studio. Founded by Bikash, a
                  visionary filmmaker and photographer, our studio was built on
                  a single belief — that every love story deserves to be told
                  beautifully.
                </p>
                <div className="space-y-5">
                  <div className="border border-[oklch(0.72_0.12_75/0.3)] rounded-sm p-4">
                    <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
                      Our Mission
                    </p>
                    <p className="text-foreground/70 text-sm leading-relaxed">
                      To create timeless visual stories that couples will
                      treasure for generations, capturing the raw emotion,
                      cultural richness, and breathtaking beauty of every
                      wedding.
                    </p>
                  </div>
                  <div className="border border-[oklch(0.72_0.12_75/0.3)] rounded-sm p-4">
                    <p className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
                      Our Vision
                    </p>
                    <p className="text-foreground/70 text-sm leading-relaxed">
                      To be Nepal's leading wedding media studio, setting the
                      standard for cinematic excellence and heartfelt
                      storytelling.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.4}>
              <div className="overflow-hidden rounded-sm">
                <img
                  src="/assets/generated/drone-wedding.dim_800x600.jpg"
                  alt="Aerial drone view of wedding ceremony in Nepal"
                  className="w-full h-80 md:h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </FadeIn>
          </div>

          {/* Why choose us */}
          <FadeIn>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-center text-foreground mb-10">
              Why Choose <span className="text-gold italic">Us</span>
            </h3>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div
                  data-ocid={`about.why_us.item.${i + 1}`}
                  className="bg-card p-6 rounded-sm border border-border hover:border-[oklch(0.72_0.12_75/0.5)] transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-[oklch(0.72_0.12_75/0.1)] flex items-center justify-center mb-4 group-hover:bg-[oklch(0.72_0.12_75/0.2)] transition-colors">
                    <item.icon className="w-5 h-5 text-gold" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2 text-sm">
                    {item.title}
                  </h4>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ───────────────────────────────────────────────────── */}
      <section id="services" className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <SectionHeading
              label="What We Offer"
              title="Our Services"
              subtitle="From intimate ceremonies to grand celebrations, we craft every visual story with cinematic precision and heartfelt artistry."
            />
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <FadeIn key={service.title} delay={(i % 3) * 0.12}>
                <div
                  data-ocid={`services.item.${i + 1}`}
                  className="group relative bg-[oklch(0.93_0.02_75)] rounded-sm overflow-hidden hover:shadow-[0_8px_40px_oklch(0.72_0.12_75/0.15)] transition-all duration-300"
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="p-7">
                    <div className="w-14 h-14 rounded-full bg-[oklch(0.17_0.005_250/0.08)] flex items-center justify-center mb-5 group-hover:bg-[oklch(0.17_0.005_250/0.12)] transition-colors">
                      <service.icon className="w-6 h-6 text-[oklch(0.17_0.005_250)]" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[oklch(0.17_0.005_250)] mb-3">
                      {service.title}
                    </h3>
                    <p className="text-[oklch(0.35_0.005_250)] text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ───────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[oklch(0.15_0.005_250)]">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <SectionHeading
              label="Love Stories Told"
              title="What Couples Say"
              subtitle="Real stories from couples whose most precious memories we had the honor of preserving."
            />
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.15}>
                <div
                  data-ocid={`testimonials.item.${i + 1}`}
                  className="bg-card border border-border rounded-sm p-7 flex flex-col hover:border-[oklch(0.72_0.12_75/0.4)] transition-all"
                >
                  <StarRating />
                  <blockquote className="text-foreground/75 text-sm leading-relaxed italic flex-1 mb-6">
                    "{t.quote}"
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[oklch(0.72_0.12_75/0.2)] flex items-center justify-center">
                      <span className="text-gold text-xs font-bold">
                        {t.initials}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Happy Couple, Nepal
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <SectionHeading
              label="Get In Touch"
              title="Let's Begin Your Forever Story"
              subtitle="Every great love story begins with a single conversation. Reach out to us and let's create something beautiful together."
            />
          </FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Info panel */}
            <FadeIn delay={0.1}>
              <div className="space-y-8">
                <div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                    Find Us in <span className="text-gold italic">Nepal</span>
                  </h3>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[oklch(0.72_0.12_75/0.1)] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4 text-gold" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">
                          Location
                        </p>
                        <p className="text-foreground">Kathmandu, Nepal</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[oklch(0.72_0.12_75/0.1)] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Phone className="w-4 h-4 text-gold" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">
                          Phone
                        </p>
                        <p className="text-foreground">+977-9824722108</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[oklch(0.72_0.12_75/0.1)] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Mail className="w-4 h-4 text-gold" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">
                          Email
                        </p>
                        <p className="text-foreground">pkarn375@gmail.com</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-8">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-4">
                    Follow Our Journey
                  </p>
                  <div className="flex gap-4">
                    <SocialBtn
                      href="https://facebook.com"
                      label="Facebook"
                      ocid="contact.facebook.link"
                    >
                      <SiFacebook className="w-4 h-4" />
                    </SocialBtn>
                    <SocialBtn
                      href="https://instagram.com"
                      label="Instagram"
                      ocid="contact.instagram.link"
                    >
                      <SiInstagram className="w-4 h-4" />
                    </SocialBtn>
                    <SocialBtn
                      href="https://youtube.com"
                      label="YouTube"
                      ocid="contact.youtube.link"
                    >
                      <SiYoutube className="w-4 h-4" />
                    </SocialBtn>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Contact Form */}
            <FadeIn delay={0.25}>
              {submitted ? (
                <motion.div
                  data-ocid="contact.success_state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-card border border-[oklch(0.72_0.12_75/0.4)] rounded-sm p-10 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[oklch(0.72_0.12_75/0.15)] flex items-center justify-center mx-auto mb-5">
                    <Heart className="w-7 h-7 text-gold fill-current" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Thank you for reaching out. We'll get back to you within 24
                    hours to begin planning your forever story.
                  </p>
                </motion.div>
              ) : (
                <form
                  data-ocid="contact.modal"
                  onSubmit={handleSubmit}
                  className="bg-card border border-border rounded-sm p-8 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="text-xs font-semibold uppercase tracking-widest text-muted-foreground block mb-2"
                      >
                        Name *
                      </label>
                      <Input
                        id="contact-name"
                        data-ocid="contact.name.input"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, name: e.target.value }))
                        }
                        className="bg-background border-border text-foreground placeholder:text-muted-foreground/50"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-semibold uppercase tracking-widest text-muted-foreground block mb-2"
                      >
                        Email *
                      </label>
                      <Input
                        id="contact-email"
                        data-ocid="contact.email.input"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, email: e.target.value }))
                        }
                        className="bg-background border-border text-foreground placeholder:text-muted-foreground/50"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="text-xs font-semibold uppercase tracking-widest text-muted-foreground block mb-2"
                    >
                      Phone
                    </label>
                    <Input
                      id="contact-phone"
                      data-ocid="contact.phone.input"
                      placeholder="+977-9824722108"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground/50"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-semibold uppercase tracking-widest text-muted-foreground block mb-2"
                    >
                      Message *
                    </label>
                    <Textarea
                      id="contact-message"
                      data-ocid="contact.message.textarea"
                      placeholder="Tell us about your wedding date, venue, and vision..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          message: e.target.value,
                        }))
                      }
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground/50 resize-none"
                      required
                    />
                  </div>
                  <Button
                    data-ocid="contact.submit_button"
                    type="submit"
                    disabled={inquiryMutation.isPending}
                    className="w-full bg-gold text-[oklch(0.17_0.005_250)] font-bold uppercase tracking-widest text-sm rounded-sm hover:opacity-90 transition-all h-12"
                  >
                    {inquiryMutation.isPending ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            repeat: Number.POSITIVE_INFINITY,
                            duration: 1,
                            ease: "linear",
                          }}
                          className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
                        />
                        Sending...
                      </span>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>
              )}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer className="bg-[oklch(0.13_0.005_250)] border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <img
                src={LOGO_SRC}
                alt="Bikash Wedding Studio"
                className="h-14 w-auto object-contain mb-4"
              />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5 max-w-xs">
              Every Frame Tells Your Forever Story. Nepal's premier wedding
              photography and cinematic videography studio.
            </p>
            <div className="flex gap-3">
              <SocialBtn
                href="https://facebook.com"
                label="Facebook"
                ocid="footer.facebook.link"
                size="sm"
              >
                <SiFacebook className="w-3.5 h-3.5" />
              </SocialBtn>
              <SocialBtn
                href="https://instagram.com"
                label="Instagram"
                ocid="footer.instagram.link"
                size="sm"
              >
                <SiInstagram className="w-3.5 h-3.5" />
              </SocialBtn>
              <SocialBtn
                href="https://youtube.com"
                label="YouTube"
                ocid="footer.youtube.link"
                size="sm"
              >
                <SiYoutube className="w-3.5 h-3.5" />
              </SocialBtn>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-5">
              Quick Links
            </p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a
                    data-ocid={`footer.${l.label.toLowerCase()}.link`}
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-gold transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-5">
              Contact
            </p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                Kathmandu, Nepal
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                +977-9824722108
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span className="break-all">pkarn375@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Bikash Wedding Studio. All Rights
              Reserved. Crafted with ❤️ in Nepal
            </p>
            <p className="text-xs text-muted-foreground">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
