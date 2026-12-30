import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { caseStudies, certifications, copy, education, metrics, moreRepos, profile, projects, skills } from "./data";
import { githubHandle, linkedinHandle, resumeFile } from "./derived";
import { sig } from "./signature";
import ContactDesk from "./components/ContactDesk";
import PullCord from "./components/PullCord";
import Roadmap from "./components/Roadmap";
import ResumeBook from "./components/ResumeBook";
import DeskScene, { LoadingVeil } from "./scene/DeskScene";

gsap.registerPlugin(ScrollTrigger);

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl")));
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function useClock(tz: string) {
  const fmt = () => new Date().toLocaleTimeString("en-IN", { timeZone: tz, hour: "numeric", minute: "2-digit" });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20000);
    return () => clearInterval(id);
  });
  return t;
}

function useMedia(q: string) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [q]);
  return m;
}

function SplitText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`split ${className}`}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="split__w">
          {word}
          {i < text.split(" ").length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}

const NAV = [
  { id: "home", label: "Home" },
  { id: "work", label: "Case studies" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  const progress = useRef(0);
  const lockAt = useRef<number | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const projectsTrack = useRef<HTMLDivElement>(null);
  const webglOk = useMemo(() => hasWebGL(), []);
  const [sceneOn, setSceneOn] = useState(true);
  const [active, setActive] = useState("home");
  const [lampOn, setLampOn] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [bookId, setBookId] = useState("resume");
  const [pulled, setPulled] = useState<string | null>(null);
  const [gameActive, setGameActive] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [nearScreen, setNearScreen] = useState(false);
  const [openCase, setOpenCase] = useState<string>(caseStudies[0]?.id ?? "");
  const tipRef = useRef<HTMLDivElement>(null);
  const compact = useMedia("(max-width: 820px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const time = useClock(profile.timezone);
  const lenisRef = useRef<Lenis | null>(null);

  const [resumeScreen, setResumeScreen] = useState(false);
  const openResumeScreen = useCallback(() => {
    setMenuOpen(false);
    setGameActive(false);
    setLampOn(true);
    if (window.scrollY > 10) {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    }
    setTimeout(() => setResumeScreen(true), 60);
  }, []);
  const closeResumeScreen = useCallback(() => setResumeScreen(false), []);

  const openBook = useCallback(() => {
    setMenuOpen(false);
    setBookId("resume");
    setBookOpen(true);
  }, []);
  const closeBook = useCallback(() => {
    setBookOpen(false);
    setPulled(null);
  }, []);
  const pullBook = useCallback((section: string) => {
    setGameActive(false);
    setHoverLabel(null);
    setPulled(section);
    setBookId(section);
    setTimeout(() => setBookOpen(true), 980);
  }, []);
  const powerOn = useCallback(() => {
    setLampOn(true);
    setMenuOpen(false);
  }, []);
  const toggleLamp = useCallback(() => {
    setLampOn((v) => !v);
    setGameActive(false);
    setHoverLabel(null);
  }, []);

  useEffect(() => {
    lockAt.current = lampOn ? null : Math.max(0.3, progress.current);
  }, [lampOn]);

  const pullCord = () => {
    setMenuOpen((m) => !m);
    setLampOn(menuOpen);
    if (!menuOpen) setGameActive(false);
  };

  useEffect(() => setHoverLabel(null), [gameActive, bookOpen]);

  useEffect(() => {
    if (bookOpen || menuOpen || gameActive || resumeScreen) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [bookOpen, menuOpen, gameActive, resumeScreen]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (tipRef.current) tipRef.current.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 18}px)`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const lenis = reduced ? null : new Lenis({ lerp: 0.085 });
    lenisRef.current = lenis;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
          document.documentElement.style.setProperty("--hero-p", self.progress.toFixed(3));
          const lock = lockAt.current;
          if (lock !== null && self.progress > lock + 0.002) {
            const y = self.start + lock * (self.end - self.start);
            if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate: true, force: true });
            else window.scrollTo(0, y);
          }
          const near = (self.progress > 0.3 && self.progress < 0.97) || (lock !== null && self.progress >= lock - 0.01);
          setNearScreen((v) => (v === near ? v : near));
        },
        onToggle: (self) => setSceneOn(self.isActive || self.progress < 1),
      });
      if (reduced) return;

      gsap.utils.toArray<HTMLElement>(".split").forEach((h) => {
        gsap.fromTo(
          h.querySelectorAll(".split__w"),
          { opacity: 0.14, y: 18, rotateX: -36 },
          { opacity: 1, y: 0, rotateX: 0, stagger: 0.07, ease: "none", scrollTrigger: { trigger: h, start: "top 88%", end: "top 44%", scrub: 0.6 } }
        );
      });
      gsap.utils.toArray<HTMLElement>(".fade-up").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 36 }, { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 92%", end: "top 64%", scrub: 0.6 } });
      });

      // light up pipeline nodes as each case study enters view
      gsap.utils.toArray<HTMLElement>(".case").forEach((card) => {
        const nodes = card.querySelectorAll(".pipe__node, .pipe__link");
        ScrollTrigger.create({
          trigger: card,
          start: "top 75%",
          once: true,
          onEnter: () => {
            nodes.forEach((n, i) => setTimeout(() => n.classList.add("is-lit"), i * 140));
          },
        });
      });

      // horizontal projects track on desktop
      if (!compact && projectsRef.current && projectsTrack.current) {
        const getScroll = () => Math.max(0, (projectsTrack.current?.scrollWidth ?? 0) - window.innerWidth + 40);
        gsap.to(projectsTrack.current, {
          x: () => -getScroll(),
          ease: "none",
          scrollTrigger: {
            trigger: projectsRef.current,
            start: "top top",
            end: () => "+=" + getScroll(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>(".desk-item").forEach((it, i) => {
        gsap.from(it, {
          y: -240 - i * 36,
          rotation: (i % 2 ? 1 : -1) * (18 + i * 5),
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: ".desk-surface", start: "top 95%", end: "top 35%", scrub: 0.8 },
        });
      });
      gsap.fromTo(
        ".desk-surface",
        { rotateX: 32, y: 70 },
        { rotateX: 0, y: 0, ease: "none", scrollTrigger: { trigger: ".desk-surface", start: "top 100%", end: "top 40%", scrub: 0.8 } }
      );
    });

    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
      rootMargin: "-45% 0px -50% 0px",
    });
    sections.forEach((s) => io.observe(s));
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      ctx.revert();
      io.disconnect();
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, [reduced, compact]);

  const go = (id: string) => {
    setMenuOpen(false);
    setLampOn(true);
    const el = document.getElementById(id);
    if (!el) return;
    setTimeout(() => {
      if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: 0, duration: 1.4 });
      else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }, 50);
  };

  const fallbackDesk = (
    <div className="webgl-fallback" role="img" aria-label="Night desk backdrop">
      <div className="webgl-fallback__glow" />
    </div>
  );

  return (
    <div className={`${lampOn ? "" : "lights-off"} ${gameActive || resumeScreen ? "is-gaming" : ""}`}>
      {webglOk && <LoadingVeil />}
      <div ref={tipRef} className={`scene-tip ${hoverLabel && !bookOpen ? "scene-tip--on" : ""}`} aria-hidden="true">
        {hoverLabel}
      </div>

      <header className="topbar">
        <button className="brand" onClick={() => go("home")} aria-label="Back to top">
          <img src={sig.white} alt={profile.name} className="sig-write" />
        </button>
        <button className="btn btn--ghost btn--sm" onClick={openResumeScreen}>
          Résumé
        </button>
      </header>

      <PullCord on={lampOn && !menuOpen} onPull={pullCord} />

      <div className={`menu ${menuOpen ? "menu--open" : ""}`} aria-hidden={!menuOpen}>
        <div className="menu__board">
          <span className="eyebrow">Lights off · menu</span>
          <ol>
            {NAV.map((n, i) => (
              <li key={n.id}>
                <button tabIndex={menuOpen ? 0 : -1} onClick={() => go(n.id)}>
                  <em>{String(i + 1).padStart(2, "0")}</em>
                  {n.label}
                </button>
              </li>
            ))}
            <li>
              <button tabIndex={menuOpen ? 0 : -1} onClick={openResumeScreen}>
                <em>{String(NAV.length + 1).padStart(2, "0")}</em>Résumé
              </button>
            </li>
          </ol>
          <p className="menu__foot">Pull the cord again to switch the lamp back on.</p>
        </div>
      </div>

      <main>
        <section id="home" className="hero" ref={heroRef}>
          <div className="hero__sticky">
            {webglOk ? (
              <SceneBoundary fallback={fallbackDesk}>
                <Suspense fallback={null}>
                  <DeskScene
                    progress={progress}
                    running={sceneOn && !bookOpen}
                    compact={compact}
                    lampOn={lampOn}
                    onLampClick={toggleLamp}
                    onPowerOn={powerOn}
                    pulledSection={pulled}
                    onBookClick={pullBook}
                    gameActive={gameActive}
                    onGameChange={setGameActive}
                    resumeActive={resumeScreen && !compact}
                    onResumeClose={closeResumeScreen}
                    onHover={setHoverLabel}
                  />
                </Suspense>
              </SceneBoundary>
            ) : (
              fallbackDesk
            )}

            {!lampOn && nearScreen && !gameActive && webglOk && (
              <div className="power-prompt" role="status">
                <span className="power-prompt__icon" aria-hidden="true">⏻</span>
                <p>The computer is switched off.</p>
                <span>Turn it on to keep scrolling.</span>
                <button className="btn" onClick={powerOn}>Turn on the computer</button>
              </div>
            )}

            {resumeScreen && !compact && webglOk && (
              <div className="game-bar resume-bar">
                <span>{profile.name} · Résumé · scroll to read</span>
                <a className="btn btn--sm" href={profile.links.resume} download={resumeFile}>
                  Download PDF ↓
                </a>
                <button className="btn btn--ghost btn--sm" onClick={closeResumeScreen}>Close ✕</button>
              </div>
            )}

            {gameActive && (
              <div className="game-bar">
                <span>Debug Run · ← → run · Space jump</span>
                <div className="pad" aria-label="Game controls">
                  {[
                    ["ArrowLeft", "◀", "Run left"],
                    ["ArrowRight", "▶", "Run right"],
                    ["Space", "⤒", "Jump"],
                  ].map(([code, glyph, label]) => {
                    const send = (type: "keydown" | "keyup") => window.dispatchEvent(new KeyboardEvent(type, { code, key: code === "Space" ? " " : code }));
                    return (
                      <button
                        key={code}
                        className="pad__btn"
                        aria-label={label}
                        onPointerDown={(e) => {
                          e.preventDefault();
                          send("keydown");
                        }}
                        onPointerUp={() => send("keyup")}
                        onPointerLeave={() => send("keyup")}
                        onPointerCancel={() => send("keyup")}
                      >
                        {glyph}
                      </button>
                    );
                  })}
                </div>
                <button className="btn btn--sm" onClick={() => setGameActive(false)}>Exit ✕</button>
              </div>
            )}

            <div className="hero__copy">
              <p className="status">
                <span className="pulse" /> {copy.status} · {profile.location} · {time} {profile.timezoneLabel}
              </p>
              <h1>
                Hi, I'm {profile.first}.
                <span>{copy.headline}</span>
              </h1>
              <p className="hero__intro">{profile.intro}</p>
              <div className="hero__cta">
                <a className="btn" href={profile.links.github} target="_blank" rel="noopener noreferrer">
                  GitHub profile ↗
                </a>
                <a className="btn btn--ghost" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </div>
              <ul className="stackline" aria-label="Core technologies">
                {profile.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>

            {webglOk && (
              <p className="lamp-tip" aria-hidden="true">
                Click the lamp · click a book to read · drag the mug, plant or mouse · click the screen to play
              </p>
            )}
            <p className="scroll-hint" aria-hidden="true">Scroll to step into the screen</p>
            <div className="hero__fade" aria-hidden="true" />
          </div>
        </section>

        {metrics.length > 0 && (
          <section className="metrics" aria-label="Verified evaluation highlights">
            {metrics.map((m) => (
              <div className="metric" key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </section>
        )}

        <section id="work" className="section">
          <div className="section__head">
            <span className="eyebrow">Case studies</span>
            <h2>
              <SplitText text={copy.work.heading} />
            </h2>
            <p className="fade-up">{copy.work.intro}</p>
          </div>
          <div className="cases">
            {caseStudies.map((cs, idx) => {
              const expanded = openCase === cs.id;
              return (
                <article className="case" key={cs.id} style={{ ["--i" as string]: idx }}>
                  <div className="case__meta">
                    <span className="eyebrow">{cs.tag}</span>
                    <h3>{cs.title}</h3>
                    <p className="case__summary">{cs.summary}</p>
                    <div className="case__results">
                      {cs.result.map((r) => (
                        <div key={r.label}>
                          <strong>{r.value}</strong>
                          <span>{r.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="chips">
                      {cs.stack.map((s) => (
                        <span className="chip" key={s}>{s}</span>
                      ))}
                    </div>
                    {cs.repo && (
                      <div className="case__actions">
                        <a className="btn btn--ghost btn--sm" href={cs.repo} target="_blank" rel="noopener noreferrer">
                          View source on GitHub ↗
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="pipe" aria-label={`${cs.title} architecture flow`}>
                    {cs.diagram.map((step, si) => (
                      <div className="pipe__step" key={step.label}>
                        <div className={`pipe__node pipe__node--${step.kind}`}>{step.label}</div>
                        {si < cs.diagram.length - 1 && (
                          <div className="pipe__link" aria-hidden="true">
                            <i />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <button
                    className="case__toggle"
                    aria-expanded={expanded}
                    onClick={() => setOpenCase(expanded ? "" : cs.id)}
                  >
                    {expanded ? "Hide architecture notes" : "Read problem & approach"}
                    <span>{expanded ? "−" : "+"}</span>
                  </button>

                  {expanded && (
                    <div className="case__detail">
                      <h4>Problem</h4>
                      <p>{cs.problem}</p>
                      <h4>Implementation</h4>
                      <ul>
                        {cs.approach.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="projects" className="section section--projects" ref={projectsRef}>
          <div className="section__head">
            <span className="eyebrow">Selected builds</span>
            <h2>
              <SplitText text={copy.projects.heading} />
            </h2>
            <p className="fade-up">Hands-on AI engineering projects with verified source repositories on GitHub.</p>
          </div>
          <div className="projects" ref={projectsTrack}>
            {projects.map((project, idx) => (
              <article className={`project ${idx === 0 ? "project--feature" : ""}`} key={project.title}>
                <div className="project__visual">
                  {project.image ? (
                    <img src={project.image} alt={`${project.title} screenshot`} />
                  ) : idx === 0 ? (
                    <div className="nova" aria-label="Twiggy Genie simulated agentic ordering flow">
                      <div className="nova__top">
                        <span className="dot" />
                        <span>Twiggy Genie · MCP Agent</span>
                        <em>8 tools</em>
                      </div>
                      <div className="nova__msgs">
                        <p className="msg"><b>User</b>Order a veg meal under ₹250, no peanuts.</p>
                        <p className="msg msg--ai"><b>Gemini + MCP</b>Calling search_restaurants & dietary_filter…</p>
                        <p className="msg msg--ai"><b>Go Guardrails</b>Checked allergens, approval gate & duplicate lock.</p>
                        <p className="msg msg--ai"><b>Preview Ready</b>Simulated order preview returned for approval.</p>
                        <p className="msg msg--ai typing"><b>Evals</b>91/91 passing · 0 unauthorized ops <span /><span /><span /></p>
                      </div>
                    </div>
                  ) : (
                    <div className="fusion" aria-label="Offline Multi-LLM Assistant response fusion flow">
                      <div className="nova__top">
                        <span className="dot" />
                        <span>Offline Multi-LLM · Local</span>
                        <em>Ollama · Mistral</em>
                      </div>
                      <div className="fusion__body">
                        <div className="fusion__row"><span>Endpoint</span><code>POST /chat · Flask REST</code></div>
                        <div className="fusion__row"><span>Runtime</span><code>Local inference (no internet post-setup)</code></div>
                        <div className="fusion__row"><span>Validation</span><code>Request check & error handling</code></div>
                        <div className="fusion__row fusion__row--hi"><span>Fusion</span><code>Deduplicated output + agreement score</code></div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="project__body">
                  <span className="eyebrow">{project.tag}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="chips">
                    {project.stack.map((item) => (
                      <span className="chip" key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="project__links">
                    {project.repo && (
                      <a className="btn btn--sm" href={project.repo} target="_blank" rel="noopener noreferrer">
                        GitHub repo ↗
                      </a>
                    )}
                    {project.live && (
                      <a className="btn btn--ghost btn--sm" href={project.live} target="_blank" rel="noopener noreferrer">
                        Live demo ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}

            <article className="project project--more">
              <div className="project__body">
                <span className="eyebrow">Open source</span>
                <h3>{copy.projects.moreTitle}</h3>
                <ul className="repo-list">
                  {moreRepos.map((r) => (
                    <li key={r.name}>
                      <b>{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer">{r.name} ↗</a> : r.name}</b>
                      <span>{r.note}</span>
                    </li>
                  ))}
                </ul>
                <a className="btn btn--sm" href={profile.links.github} target="_blank" rel="noopener noreferrer">
                  Visit GitHub ↗
                </a>
              </div>
            </article>
          </div>
        </section>

        <section id="education" className="section details-section">
          <div className="section__head">
            <span className="eyebrow">Education & certifications</span>
            <h2>
              <SplitText text={education.role} />
            </h2>
            <p>
              {education.company} · {education.period}
            </p>
          </div>
          <article className="detail-card fade-up">
            <strong>{education.points[0]}</strong>
            <p>{education.points[1]}</p>
          </article>
          <div className="activities">
            <h3>Certifications</h3>
            <div className="cert-grid">
              {certifications.map((cert) => (
                <article className="detail-card cert-card" key={cert.title}>
                  <strong>{cert.title}</strong>
                  <p>{cert.issuer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Roadmap compact={compact} reduced={reduced} />

        <section id="skills" className="section section--skills details-section">
          <div className="section__head">
            <span className="eyebrow">Technical skills</span>
            <h2>
              <SplitText text={copy.skillsHeading} />
            </h2>
            <p className="fade-up">Languages, AI/LLM tooling, backend APIs, and data fundamentals from my coursework and projects.</p>
          </div>
          <div className="skill-groups">
            {skills.map((group) => (
              <article className="detail-card" key={group.group}>
                <h3>{group.group}</h3>
                <div className="chips">
                  {group.items.map((item) => (
                    <span className="chip" key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="contact__copy">
            <span className="eyebrow">About & contact</span>
            <h2 className="fade-up">
              Let's <em>talk</em>.
            </h2>
            <p className="fade-up">{copy.contactIntro}</p>
            <ul className="contact__list fade-up">
              {profile.phone && (
                <li>
                  <span>Phone</span>
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
                </li>
              )}
              {profile.links.email && (
                <li>
                  <span>Email</span>
                  <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
                </li>
              )}
              <li>
                <span>LinkedIn</span>
                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">{linkedinHandle}</a>
              </li>
              <li>
                <span>GitHub</span>
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer">{githubHandle}</a>
              </li>
              <li>
                <span>Location</span>
                <span>{profile.location}</span>
              </li>
            </ul>
          </div>
          <div className="desk-wrap">
            <ContactDesk onOpenResume={openBook} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {copy.year} {profile.name} · AI Engineer</span>
        <span>Desk modelled in Blender, rendered with Three.js.</span>
      </footer>

      <nav className="dock" aria-label="Sections">
        {NAV.map((n) => (
          <button
            key={n.id}
            className={active === n.id ? "is-active" : ""}
            aria-current={active === n.id ? "true" : undefined}
            onClick={() => go(n.id)}
          >
            {n.label}
          </button>
        ))}
        <span className="dock__time" aria-label={`Local time ${time}`}>
          <span className="pulse" /> {time}
        </span>
      </nav>

      {resumeScreen && (compact || !webglOk) && (
        <div className="resume-sheet" role="dialog" aria-modal="true" aria-label="Résumé">
          <div className="resume-sheet__top">
            <span>{resumeFile}</span>
            <button className="btn btn--ghost btn--sm" onClick={closeResumeScreen}>Close ✕</button>
          </div>
          <div className="resume-sheet__page">
            <iframe src={profile.links.resume} title={`${profile.name} resume`} />
          </div>
          <a className="btn resume-sheet__dl" href={profile.links.resume} download={resumeFile}>
            Download PDF ↓
          </a>
        </div>
      )}

      <ResumeBook open={bookOpen} onClose={closeBook} bookId={bookId} />
    </div>
  );
}
