import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { ReactLenis } from 'lenis/react';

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

  return (
    <ReactLenis root>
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

        <div className="hero-scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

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
