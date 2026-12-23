import { Button } from "@/components/Button";
import {
  ArrowRight,
  ChevronDown,
  Download,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "Prisma",
  "Supabase",
  "Redis",
  "LangChain",
  "LangGraph",
  "RAG",
  "AI Agents",
  "MCP",
  "Vector Databases",
  "Docker",
  "Git",
  "GitHub",
  "Vercel",
];

const socialLinks = [
  { label: "GitHub", href: "#", icon: Github },
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "Twitter", href: "#", icon: Twitter },
];

// Deterministic decorative dots: generated once at module load so they stay
// stable across renders and reloads (no Math.random during render).
const createDriftDots = (count) => {
  let seed = 2027;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  return Array.from({ length: count }, (_, index) => ({
    left: `${(random() * 100).toFixed(2)}%`,
    top: `${(random() * 100).toFixed(2)}%`,
    duration: `${(15 + random() * 20).toFixed(1)}s`,
    delay: `${(random() * 5).toFixed(1)}s`,
    desktopOnly: index >= 18,
  }));
};

const driftDots = createDriftDots(30);

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const Hero = () => {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-dvh items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/hero-bg.jpg"
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Decorative dots */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {driftDots.map((dot, index) => (
          <span
            key={index}
            className={`drift-dot absolute h-1.5 w-1.5 rounded-full bg-primary opacity-60 ${
              dot.desktopOnly ? "hidden sm:block" : ""
            }`}
            style={{
              left: dot.left,
              top: dot.top,
              "--drift-duration": dot.duration,
              "--drift-delay": dot.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 pb-16 pt-28 md:pb-20 md:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-primary sm:px-4 sm:py-2 sm:text-sm">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 animate-pulse rounded-full bg-primary"
                />
                Software Engineer • React Specialist
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-5">
              <h1
                id="hero-heading"
                className="text-balance text-4xl font-bold leading-[1.1] tracking-tight animate-fade-in animation-delay-100 sm:text-5xl md:text-6xl lg:text-7xl lg:leading-[1.05]"
              >
                Crafting <span className="text-primary glow-text">digital</span>{" "}
                experiences with{" "}
                <span className="font-serif font-normal italic text-white">
                  precision.
                </span>
              </h1>
              <p className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground animate-fade-in animation-delay-200 sm:text-lg">
                Hi, I'm Chandan — a Full-Stack & AI Developer crafting modern web experiences and intelligent AI-powered applications.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 animate-fade-in animation-delay-300 sm:gap-4">
              <Button href="#contact" size="lg">
                Contact Me
                <ArrowRight
                  aria-hidden="true"
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Button>
              <AnimatedBorderButton href="/resume.pdf" download>
                <Download aria-hidden="true" className="h-5 w-5" />
                Download CV
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 animate-fade-in animation-delay-400">
              <span
                id="hero-social-label"
                className="text-sm text-muted-foreground"
              >
                Follow me:
              </span>
              <ul
                aria-labelledby="hero-social-label"
                className="flex items-center gap-2.5"
              >
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      className={`glass inline-flex size-11 items-center justify-center rounded-full text-foreground/80 transition-colors duration-200 hover:bg-primary/10 hover:text-primary ${focusRing}`}
                    >
                      <social.icon aria-hidden="true" className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="relative animate-fade-in animation-delay-300">
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse"
              />
              <div className="glass relative rounded-3xl p-2 glow-border">
                <img
                  src="/chandan pic.jpg"
                  alt="Pedro Machado"
                  width={512}
                  height={640}
                  fetchPriority="high"
                  decoding="async"
                  draggable={false}
                  className="aspect-[4/5] w-full rounded-2xl object-cover"
                />

                {/* Floating Badge */}
                <div className="glass absolute -bottom-4 -right-4 rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 animate-pulse rounded-full bg-green-500"
                    />
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
                {/* Stats Badge */}
                <div className="glass absolute -top-4 -left-4 rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">5+</div>
                  <div className="text-xs text-muted-foreground">
                    Years Exp.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-16 animate-fade-in animation-delay-600 sm:mt-20">
          <p className="mb-6 text-center text-sm text-muted-foreground">
            Technologies I work with
          </p>
          <div className="group relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-background to-transparent sm:w-32"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-background to-transparent sm:w-32"
            />
            <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  aria-hidden={copy === 1 ? "true" : undefined}
                  className={
                    copy === 0
                      ? "flex shrink-0 items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"
                      : "flex shrink-0 items-center motion-reduce:hidden"
                  }
                >
                  {skills.map((skill) => (
                    <li key={skill} className="shrink-0 px-5 py-4 sm:px-8">
                      <span className="text-lg font-semibold text-muted-foreground/60 transition-colors hover:text-foreground sm:text-xl">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Cue */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-fade-in animation-delay-800 md:block">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className={`group flex flex-col items-center gap-1.5 rounded-full px-3 py-2 text-muted-foreground transition-colors hover:text-primary ${focusRing}`}
        >
          <span
            aria-hidden="true"
            className="text-[11px] uppercase tracking-[0.2em]"
          >
            Scroll
          </span>
          <ChevronDown
            aria-hidden="true"
            className="h-5 w-5 animate-bounce"
          />
        </a>
      </div>
    </section>
  );
};
