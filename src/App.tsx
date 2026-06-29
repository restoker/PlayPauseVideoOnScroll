import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { ReactLenis } from 'lenis/react';
import { RepeatTextScrollFx } from "./utils/repeatTextScrollFx";
import heroVisual from "./assets/hero_temporal_motion.png";

gsap.registerPlugin(ScrollTrigger);

const videosList = [
  {
    src: "https://osmo.b-cdn.net/resource-media/play-pause-resource-RostislavUzunov.mp4",
    label: "01",
    title: "Motion",
    sub: "Kinetic tension",
  },
  {
    src: "https://osmo.b-cdn.net/resource-media/play-pause-resource-RostislavUzunov.mp4",
    label: "02",
    title: "Rhythm",
    sub: "Temporal flow",
  },
  {
    src: "https://osmo.b-cdn.net/resource-media/play-pause-resource-RostislavUzunov.mp4",
    label: "03",
    title: "Space",
    sub: "Spatial depth",
  },
  {
    src: "https://osmo.b-cdn.net/resource-media/play-pause-resource-RostislavUzunov.mp4",
    label: "04",
    title: "Form",
    sub: "Pure geometry",
  },
  {
    src: "https://osmo.b-cdn.net/resource-media/play-pause-resource-RostislavUzunov.mp4",
    label: "05",
    title: "Light",
    sub: "Luminous craft",
  },
  {
    src: "https://osmo.b-cdn.net/resource-media/play-pause-resource-RostislavUzunov.mp4",
    label: "06",
    title: "Time",
    sub: "Sequential vision",
  },
];

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // const expandedRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const cards = gsap.utils.toArray<HTMLElement>(
        ".carousel-card",
        containerRef.current
      );

      cards.forEach((card, i) => {
        const videoEl = card.querySelector("video");
        const innerCard = card.querySelector<HTMLElement>(".card-inner");
        const overlay = card.querySelector<HTMLElement>(".card-overlay");

        // ── Sticky pin: each card pins at viewport top ──────────────────
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          endTrigger: cards[cards.length - 1],
          end: "bottom top",
          pin: true,
          pinSpacing: false,
        });

        // ── Play / Pause on viewport visibility ─────────────────────────
        if (videoEl) {
          ScrollTrigger.create({
            trigger: card,
            start: "top 80%",
            end: "bottom 20%",
            onEnter: () => videoEl.play(),
            onEnterBack: () => videoEl.play(),
            onLeave: () => videoEl.pause(),
            onLeaveBack: () => videoEl.pause(),
          });
        }

        // ── Scale + fade + blur as next card scrolls in ─────────────────
        if (i < cards.length - 1) {
          const nextCard = cards[i + 1];
          gsap.to(innerCard, {
            scale: 0.88,
            opacity: 0.35,
            filter: "blur(6px)",
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top bottom",
              end: "top top",
              scrub: 1,
            },
          });

          // Fade overlay from transparent to a dark tint as card recedes
          gsap.to(overlay, {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 80%",
              end: "top top",
              scrub: 1,
            },
          });
        }
      });
    },
    { scope: containerRef, dependencies: [] }
  );

  // ── Horizontal text repetition effect ────────────────────────────────
  useGSAP(
    () => {
      if (!marqueeRef.current) return;

      const rows = gsap.utils.toArray<HTMLElement>(
        ".marquee-row",
        marqueeRef.current
      );

      rows.forEach((row, i) => {
        const direction = i % 2 === 0 ? -1 : 1;
        const distance = 180;

        gsap.fromTo(
          row,
          { x: direction * distance * -1 },
          {
            x: direction * distance,
            ease: "none",
            scrollTrigger: {
              trigger: marqueeRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          }
        );
      });
    },
    { scope: marqueeRef, dependencies: [] }
  );

  // ── Horizontal letter expansion effect ──────────────────────────────
  // useGSAP(
  //   () => {
  //     if (!expandedRef.current) return;

  //     const rows = gsap.utils.toArray<HTMLElement>(
  //       ".expand-row",
  //       expandedRef.current
  //     );

  //     rows.forEach((row, rowIdx) => {
  //       const letters = gsap.utils.toArray<HTMLElement>(".expand-letter", row);
  //       const isOdd = rowIdx % 2 !== 0;

  //       // Each letter starts squished (scaleX near 0) and expands to full width
  //       gsap.fromTo(
  //         letters,
  //         {
  //           scaleX: 0.04,
  //           opacity: 0,
  //         },
  //         {
  //           scaleX: 1,
  //           opacity: 1,
  //           ease: "power2.out",
  //           stagger: {
  //             each: isOdd ? -0.04 : 0.04, // reverse stagger on odd rows
  //             from: isOdd ? "end" : "start",
  //           },
  //           scrollTrigger: {
  //             trigger: expandedRef.current,
  //             start: "top 85%",
  //             end: "center center",
  //             scrub: 2,
  //           },
  //         }
  //       );
  //     });
  //   },
  //   { scope: expandedRef, dependencies: [] }
  // );

  useGSAP(
    () => {
      if (menuOpen) {
        gsap.to(".aw-header", { yPercent: 0, duration: 0.3, ease: "power2.out" });
        return;
      }

      const showAnim = gsap.fromTo(".aw-header",
        { yPercent: 0 },
        { yPercent: -120, duration: 0.35, ease: "power2.out", paused: true }
      );

      ScrollTrigger.create({
        start: "top -80",
        onUpdate: (self) => {
          if (self.direction === 1) {
            showAnim.play();
          } else {
            showAnim.reverse();
          }
        }
      });
    },
    { dependencies: [menuOpen] }
  );

  return (
    <ReactLenis root>
      {/* ── Header ── */}
      <header className="aw-header">
        <div className="aw-header__inner">
          <div className="aw-header__brand">
            <span className="aw-header__logo">Restoker</span>
          </div>
          <nav className="aw-header__nav">
            <a href="#" className="aw-header__nav-link">Work</a>
            <a href="#" className="aw-header__nav-link">Studio</a>
            <a href="#" className="aw-header__nav-link">Contact</a>
          </nav>
          <div className="aw-header__cta-wrapper">
            <a href="mailto:hello@studio.io" className="aw-header__cta">
              <span>Start project</span>
              <span className="aw-header__cta-icon" aria-hidden="true">↗</span>
            </a>
          </div>
          <button
            className="aw-header__toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`aw-header__toggle-line ${menuOpen ? 'active' : ''}`} />
            <span className={`aw-header__toggle-line ${menuOpen ? 'active' : ''}`} />
          </button>
        </div>
      </header>

      {/* Fullscreen Overlay Menu */}
      <div className={`aw-menu-overlay ${menuOpen ? 'active' : ''}`}>
        <div className="aw-menu-overlay__bg" onClick={() => setMenuOpen(false)} />
        <div className="aw-menu-overlay__content">
          <nav className="aw-menu-overlay__nav">
            <a href="#" className="aw-menu-overlay__link" style={{ '--idx': 0 } as any} onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#" className="aw-menu-overlay__link" style={{ '--idx': 1 } as any} onClick={() => setMenuOpen(false)}>Studio</a>
            <a href="#" className="aw-menu-overlay__link" style={{ '--idx': 2 } as any} onClick={() => setMenuOpen(false)}>Process</a>
            <a href="#" className="aw-menu-overlay__link" style={{ '--idx': 3 } as any} onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
        </div>
      </div>

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="hero-section">
        <div className="hero-noise" aria-hidden="true" />

        <div className="hero-content">
          <span className="hero-eyebrow">Based in Perú</span>
          <h1 className="hero-title">
            Restoker<br />
            <em>Fullstack</em>
          </h1>
          <p className="hero-sub">
            This is studies in motion, light, and temporal form.
            <br />
            Scroll to explore.
          </p>
        </div>

        <div className="hero-visual-wrapper">
          <div className="hero-visual-overlay" />
          <img
            className="hero-visual-img"
            src={heroVisual}
            alt="Abstract 3D digital sculpture representing light and motion in warm bronze tones"
          />
        </div>

        <div className="hero-scroll-cue" aria-hidden="true" onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}>
          <span className="scroll-text">Gently scroll down 🤫</span>
          <div className="mouse-icon">
            <div className="mouse-wheel" />
          </div>
        </div>

        {/* <div className="hero-logo-label" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M5 12h14M12 5v14" />
          </svg>
          <span>Restoker</span>
        </div> */}
      </section>

      {/* section fullstack developer — horizontal marquee on scroll */}
      <section
        ref={marqueeRef}
        className="marquee-section"
      >
        {[
          { text: "FullStack Developer", outlined: false },
          { text: "FullStack Developer", outlined: true },
          { text: "FullStack Developer", outlined: false },
        ].map((row, i) => (
          <div key={i} className="marquee-row">
            {Array.from({ length: 6 }).map((_, j) => (
              <span
                key={j}
                className={`marquee-word ${row.outlined ? "marquee-word--outline" : ""
                  }`}
              >
                {row.text}
              </span>
            ))}
          </div>
        ))}
      </section>

      {/* section expanded letters on horizontal */}
      {/* <section ref={expandedRef} className="expand-section">
        {[
          "Fullstack",
          "Developer",
          "Fullstack",
          // "Developer",
          // "Fullstack",
        ].map((word, rowIdx) => (
          <div key={rowIdx} className="expand-row">
            {word.split("").map((char, charIdx) => (
              <span key={charIdx} className="expand-letter">
                {char}
              </span>
            ))}
          </div>
        ))}
      </section> */}

      {/* section repeat text - horizontal line animation  */}
      {/* ── Carousel ─────────────────────────────────────────────────── */}
      <div ref={containerRef} className="carousel-container">
        {videosList.map((item, index) => (
          <div className="carousel-card" key={index}>
            {/* Dark tint overlay that fades in as card recedes */}
            <div className="card-overlay" aria-hidden="true" />

            {/* Outer double-bezel shell */}
            <div className="card-bezel-outer">
              {/* Inner core */}
              <div className="card-inner">
                {/* Video */}
                <div className="card-video-wrapper">
                  <video
                    className="card-video"
                    src={item.src}
                    muted
                    loop
                    playsInline
                  />
                </div>

                {/* Metadata overlay */}
                <div className="card-meta">
                  <div className="card-meta-left">
                    <span className="card-label">{item.label}</span>
                    <div className="card-meta-text">
                      <h2 className="card-title">{item.title}</h2>
                      <p className="card-sub">{item.sub}</p>
                    </div>
                  </div>

                  <div className="card-meta-right">
                    <span className="card-counter">
                      {index + 1} / {videosList.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>



      {/* ── Awwwards Footer ──────────────────────────────────────────── */}
      <footer className="aw-footer">
        {/* Top strip: marquee wordmark */}
        <div className="aw-footer__marquee" aria-hidden="true">
          <div className="aw-footer__marquee-track">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="aw-footer__marquee-item">
                Fullstack Developer<em>·</em>
              </span>
            ))}
          </div>
          <div className="aw-footer__marquee-track" aria-hidden="true">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="aw-footer__marquee-item">
                Fullstack Developer<em>·</em>
              </span>
            ))}
          </div>
        </div>

        {/* Main grid */}
        <div className="aw-footer__body">
          {/* Left — Logotype + tagline */}
          <div className="aw-footer__brand">
            <p className="aw-footer__logotype">
              Restoker<br />
              <em>Fullstack</em>
            </p>
            <p className="aw-footer__tagline">
              Six studies in motion,<br />
              light, and temporal form.
            </p>
          </div>

          {/* Center — nav links */}
          <nav className="aw-footer__nav" aria-label="Footer navigation">
            <ul className="aw-footer__nav-col">
              <li className="aw-footer__nav-label">Work</li>
              <li><a href="#" className="aw-footer__link">Motion Studies</a></li>
              <li><a href="#" className="aw-footer__link">Installations</a></li>
              <li><a href="#" className="aw-footer__link">Direction</a></li>
            </ul>
            <ul className="aw-footer__nav-col">
              <li className="aw-footer__nav-label">Studio</li>
              <li><a href="#" className="aw-footer__link">About</a></li>
              <li><a href="#" className="aw-footer__link">Process</a></li>
              <li><a href="#" className="aw-footer__link">Contact</a></li>
            </ul>
          </nav>

          {/* Right — CTA + socials */}
          <div className="aw-footer__cta-block">
            <a href="mailto:hello@studio.io" className="aw-footer__cta">
              <span>Start a project</span>
              <span className="aw-footer__cta-icon" aria-hidden="true">↗</span>
            </a>
            <div className="aw-footer__socials">
              {["Instagram", "X", "Vimeo", "Are.na"].map((s) => (
                <a key={s} href="#" className="aw-footer__social-link">{s}</a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="aw-footer__bottom">
          <span className="aw-footer__copy">
            © {new Date().getFullYear()} Restoker
          </span>
          <div className="aw-footer__bottom-right">
            <span className="aw-footer__locale">EN / ES</span>
            <span className="aw-footer__legal">Privacy · Terms</span>
          </div>
        </div>
      </footer>
    </ReactLenis>
  );
}

export default App;
