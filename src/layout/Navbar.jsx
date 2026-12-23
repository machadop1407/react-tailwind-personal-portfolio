import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
];

const sectionIds = [...navLinks.map((link) => link.href.slice(1)), "contact"];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  const toggleRef = useRef(null);
  const progressRef = useRef(null);
  const linkRefs = useRef(new Map());
  const activeSectionRef = useRef(null);

  const activeLinkId = navLinks.some(
    (link) => link.href.slice(1) === activeSection
  )
    ? activeSection
    : null;
  const showIndicator = activeLinkId !== null && indicator.width > 0;
  const isHeaderSolid = isScrolled || isMobileMenuOpen;

  // Scroll state, reading progress and active-section tracking in one
  // requestAnimationFrame-throttled, passive scroll listener.
  useEffect(() => {
    const sections = sectionIds
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((section) => section.el);

    let frameId = 0;

    const update = () => {
      frameId = 0;
      const scrollY = window.scrollY;

      setIsScrolled(scrollY > 24);

      const marker = window.innerHeight * 0.4;
      let currentSection = null;
      for (const section of sections) {
        if (section.el.getBoundingClientRect().top <= marker) {
          currentSection = section.id;
        }
      }
      if (activeSectionRef.current !== currentSection) {
        activeSectionRef.current = currentSection;
        setActiveSection(currentSection);
      }

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollable > 0 ? Math.min(Math.max(scrollY / scrollable, 0), 1) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const requestUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  // Measure the active desktop link so the pill indicator can slide to it.
  useLayoutEffect(() => {
    let cancelled = false;

    const measure = () => {
      if (cancelled || !activeLinkId) return;
      const el = linkRefs.current.get(activeLinkId);
      if (!el) return;

      setIndicator((prev) =>
        prev.left === el.offsetLeft && prev.width === el.offsetWidth
          ? prev
          : { left: el.offsetLeft, width: el.offsetWidth }
      );
    };

    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", measure);
    };
  }, [activeLinkId]);

  // Lock page scroll while the mobile menu is open.
  useLayoutEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  // Close the mobile menu with Escape and restore focus to the toggle.
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  // Reset the mobile menu when resizing up to the desktop breakpoint.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const handleChange = (event) => {
      if (event.matches) setIsMobileMenuOpen(false);
    };

    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleBackdropClick = () => {
    setIsMobileMenuOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          isHeaderSolid
            ? "border-border/60 bg-surface/80 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="container mx-auto flex h-16 items-center justify-between px-6 md:grid md:h-20 md:grid-cols-[1fr_auto_1fr]"
        >
          {/* Logo */}
          <a
            href="#top"
            aria-label="Chandan — back to top"
            className={`group inline-flex items-center gap-2.5 justify-self-start rounded-full ${focusRing}`}
          >
            <span
              aria-hidden="true"
              className="relative grid h-9 w-9 place-items-center rounded-xl bg-primary/10 ring-1 ring-primary/30 transition-colors duration-300 group-hover:bg-primary/15 group-hover:ring-primary/50"
            >
              <span className="font-serif text-lg italic leading-none text-primary">
                C
              </span>
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
            </span>
            <span className="text-lg font-bold tracking-tight text-foreground">
              CHANDAN<span className="text-primary">.</span>
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden justify-self-center md:block">
            <div className="glass relative flex items-center rounded-full p-1.5 shadow-[0_8px_28px_-18px_rgba(0,0,0,0.9)]">
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-1.5 left-0 top-1.5 rounded-full bg-primary/10 shadow-[0_0_20px_-6px_rgba(32,178,166,0.55)] ring-1 ring-primary/25 transition-[transform,width,opacity] duration-300 ease-out motion-reduce:transition-none ${
                  showIndicator ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  width: indicator.width,
                  transform: `translateX(${indicator.left}px)`,
                }}
              />
              <ul className="relative z-10 flex items-center gap-0.5">
                {navLinks.map((link) => {
                  const id = link.href.slice(1);
                  const isActive = activeSection === id;

                  return (
                    <li key={link.href}>
                      <a
                        ref={(el) => {
                          if (el) linkRefs.current.set(id, el);
                          else linkRefs.current.delete(id);
                        }}
                        href={link.href}
                        aria-current={isActive ? "location" : undefined}
                        className={`block rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 lg:px-4 ${focusRing} ${
                          isActive
                            ? "text-foreground"
                            : "text-foreground/65 hover:bg-foreground/5 hover:text-foreground"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            aria-current={activeSection === "contact" ? "location" : undefined}
            className={`group hidden items-center justify-center gap-1.5 justify-self-end rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-200 hover:bg-primary/90 hover:shadow-primary/40 active:scale-[0.97] md:inline-flex ${focusRing} ${
              activeSection === "contact"
                ? "ring-2 ring-primary/50 ring-offset-2 ring-offset-background"
                : ""
            }`}
          >
            Contact Me
            <ArrowUpRight
              size={16}
              strokeWidth={2.25}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          {/* Mobile menu toggle */}
          <button
            ref={toggleRef}
            type="button"
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className={`-mr-1 inline-flex size-11 items-center justify-center rounded-full border border-border/70 bg-surface/60 text-foreground backdrop-blur-md transition-[background-color,border-color,transform] duration-200 hover:border-primary/40 hover:bg-surface active:scale-95 md:hidden ${focusRing}`}
          >
            {isMobileMenuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Scroll progress */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-px inset-x-0 h-0.5 overflow-hidden transition-opacity duration-300 ${
            isScrolled ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-primary/50 via-primary to-primary/60"
          />
        </div>
      </header>

      {/* Mobile navigation */}
      <div
        id="mobile-menu"
        inert={!isMobileMenuOpen}
        className={`fixed inset-0 top-16 z-40 transition-[opacity,visibility] duration-200 ease-out motion-reduce:transition-none md:hidden ${
          isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div
          aria-hidden="true"
          onClick={handleBackdropClick}
          className="absolute inset-0 bg-background/75 backdrop-blur-sm"
        />
        <div className="relative mx-auto w-full max-w-md px-4 pt-4">
          <nav
            aria-label="Mobile"
            className={`glass-strong max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-2xl p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-none ${
              isMobileMenuOpen
                ? "translate-y-0 scale-100 opacity-100"
                : "-translate-y-2 scale-[0.98] opacity-0"
            }`}
          >
            <p className="px-3 pb-1 pt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Navigation
            </p>
            <ul className="flex flex-col gap-1">
              {navLinks.map((link, index) => {
                const id = link.href.slice(1);
                const isActive = activeSection === id;

                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={closeMobileMenu}
                      aria-current={isActive ? "location" : undefined}
                      className={`group flex min-h-12 items-center justify-between gap-4 rounded-xl px-3 py-3 text-base font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        isActive
                          ? "bg-primary/10 text-foreground ring-1 ring-primary/25"
                          : "text-foreground/75 hover:bg-foreground/5 hover:text-foreground"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className={`font-mono text-[11px] tracking-wider ${
                            isActive ? "text-primary" : "text-muted-foreground"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {link.label}
                      </span>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${
                          isActive
                            ? "text-primary"
                            : "text-muted-foreground group-hover:translate-x-0.5 group-hover:text-primary"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="my-2.5 h-px bg-border/70" aria-hidden="true" />
            <a
              href="#contact"
              onClick={closeMobileMenu}
              aria-current={
                activeSection === "contact" ? "location" : undefined
              }
              className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-200 hover:bg-primary/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              Contact Me
              <ArrowUpRight
                size={16}
                strokeWidth={2.25}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </nav>
        </div>
      </div>
    </>
  );
};
