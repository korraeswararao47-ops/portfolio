import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  Moon, Sun, Github, Linkedin, Mail, Phone, MapPin, Download, Send, ArrowRight,
  GraduationCap, BookOpen, Code2, Atom, Server, Database, Braces, GitBranch, Globe,
  FileJson, ChevronLeft, ChevronRight, HeartPulse, Music, Boxes, Lightbulb, Users, Sparkles, Menu, X,
} from "lucide-react";
import heroImg from "../assets/hero-dev.webp";
import aboutImg from "../assets/about-dev.webp";
import gradImg from "../assets/grad-dev.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Eswararao Korra — Aspiring Full Stack Developer" },
      { name: "description", content: "Portfolio of Eswararao Korra: React, Node.js, Express and PostgreSQL projects." },
      { property: "og:title", content: "Eswararao Korra — Portfolio" },
      { property: "og:description", content: "Aspiring full stack developer from Andhra Pradesh, India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "korraeswararao47@gmail.com";
const GITHUB = "https://github.com/korraeswararao47-ops";
const LINKEDIN = "https://linkedin.com/in/korra-eswara-rao-801865434";
const NAV = ["Home", "About", "Education", "Skills", "Projects", "Contact"];
const ROLES = ["Full Stack Developer", "React Developer", "Node.js Learner"];

const SKILLS = [
  { name: "HTML5", icon: Globe, level: 85, tag: "Confident" },
  { name: "CSS3", icon: Code2, level: 80, tag: "Confident" },
  { name: "JavaScript", icon: Braces, level: 70, tag: "Growing" },
  { name: "React.js", icon: Atom, level: 60, tag: "Fundamentals" },
  { name: "Node.js", icon: Server, level: 45, tag: "Learning" },
  { name: "Express.js", icon: Server, level: 45, tag: "Learning" },
  { name: "PostgreSQL", icon: Database, level: 40, tag: "Learning" },
  { name: "REST APIs & JSON", icon: FileJson, level: 55, tag: "Concepts" },
  { name: "Git & GitHub", icon: GitBranch, level: 50, tag: "Basic" },
];

const EDUCATION = [
  { title: "Full-Stack Development Training", org: "Front-end & web application fundamentals", date: "Ongoing", icon: BookOpen, status: "In progress" },
  { title: "B.Com (Computer Application)", org: "Chinthapalli, Andhra Pradesh", date: "2024", icon: GraduationCap, status: "Completed" },
];

const PROJECTS = [
  { name: "Aarogya Drishti", sub: "Healthcare Assistant Web App", status: "Ongoing", icon: HeartPulse, tech: ["React.js", "Node.js", "Express.js", "PostgreSQL"],
    desc: "Patient registration, records and consent management, with an oral screening and assessment workflow in progress." },
  { name: "MusicX", sub: "Music Website UI", status: "Built", icon: Music, tech: ["HTML", "CSS", "JavaScript"],
    desc: "A music website interface focused on layout, navigation, responsive styling and interactive elements." },
  { name: "Smart Inventory", sub: "Inventory Dashboard", status: "Planned concept", icon: Boxes, tech: ["React.js", "JavaScript", "CSS", "Supabase"],
    desc: "Planned dashboard with product management, stock-in/out tracking, low-stock alerts and transaction history." },
];

const STRENGTHS = [
  { t: "Problem-solving", i: Lightbulb }, { t: "Willing to learn", i: BookOpen }, { t: "Positive attitude", i: Sparkles },
  { t: "Teamwork", i: Users }, { t: "Adaptability", i: Atom },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <div className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function SectionTitle({ eyebrow, a, b, center }: { eyebrow: string; a: string; b: string; center?: boolean }) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">{a} <span className="text-gradient">{b}</span></h2>
    </div>
  );
}

function useTyping() {
  const [text, setText] = useState("");
  useEffect(() => {
    let r = 0, i = 0, del = false;
    const id = setInterval(() => {
      const word = ROLES[r] ?? "";
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      if (!del && i === word.length + 8) del = true;
      if (del && i === 0) { del = false; r = (r + 1) % ROLES.length; }
    }, 90);
    return () => clearInterval(id);
  }, []);
  return text;
}

function Index() {
  const [dark, setDark] = useState(true);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("Home");
  const [slide, setSlide] = useState(0);
  const typed = useTyping();

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setDark(saved === "dark");
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    const so = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id.replace(/^./, (c) => c.toUpperCase()))), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach((n) => { const el = document.getElementById(n.toLowerCase()); if (el) so.observe(el); });
    return () => { io.disconnect(); so.disconnect(); };
  }, []);

  const go = (n: string) => { setMenu(false); document.getElementById(n.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* background orbs */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-0">
        <div className="animate-drift absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-orb blur-3xl" />
        <div className="animate-drift absolute -right-40 top-1/3 h-[32rem] w-[32rem] rounded-full bg-orb blur-3xl" style={{ animationDelay: "-5s" }} />
        <div className="animate-drift absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-orb blur-3xl" style={{ animationDelay: "-9s" }} />
      </div>

      {/* nav */}
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="glass mx-auto flex max-w-5xl items-center justify-between rounded-2xl px-5 py-3 shadow-glow">
          <button onClick={() => go("Home")} className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">EK</span>
            Eswar<span className="text-gradient">Korra</span>
          </button>
          <ul className="hidden gap-7 text-sm font-medium md:flex">
            {NAV.map((n) => (
              <li key={n}>
                <button onClick={() => go(n)} className={`relative pb-1 transition-colors hover:text-primary ${active === n ? "text-foreground" : "text-muted-foreground"}`}>
                  {n}
                  <span className={`absolute -bottom-0.5 left-0 h-0.5 rounded bg-gradient-primary transition-all duration-300 ${active === n ? "w-full" : "w-0"}`} />
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button aria-label="Dark theme" onClick={() => setDark(true)} className={`grid h-9 w-9 place-items-center rounded-full border border-border transition ${dark ? "bg-gradient-primary text-primary-foreground" : ""}`}><Moon size={16} /></button>
            <button aria-label="Light theme" onClick={() => setDark(false)} className={`grid h-9 w-9 place-items-center rounded-full border border-border transition ${!dark ? "bg-gradient-primary text-primary-foreground" : ""}`}><Sun size={16} /></button>
            <button aria-label="Menu" onClick={() => setMenu(!menu)} className="grid h-9 w-9 place-items-center md:hidden">{menu ? <X size={18} /> : <Menu size={18} />}</button>
          </div>
        </nav>
        {menu && (
          <div className="glass mx-auto mt-2 max-w-5xl rounded-2xl p-4 md:hidden">
            {NAV.map((n) => <button key={n} onClick={() => go(n)} className="block w-full py-2 text-left">{n}</button>)}
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* hero */}
        <section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-36 md:grid-cols-2">
          <Reveal>
            <div className="flex gap-3">
              {[{ h: LINKEDIN, i: Linkedin, l: "LinkedIn" }, { h: GITHUB, i: Github, l: "GitHub" }, { h: `mailto:${EMAIL}`, i: Mail, l: "Email" }].map(({ h, i: I, l }) => (
                <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className="grid h-10 w-10 place-items-center rounded-full border border-border transition hover:-translate-y-1 hover:bg-gradient-primary hover:text-primary-foreground"><I size={17} /></a>
              ))}
            </div>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-tight md:text-6xl">
              Hi, I'm<br /><span className="text-gradient">Eswararao Korra</span>
            </h1>
            <p className="mt-3 h-8 font-display text-2xl font-semibold text-primary">{typed}<span className="animate-blink">|</span></p>
            <p className="mt-4 max-w-md text-muted-foreground">
              Entry-level developer building responsive web applications and connecting frontend interfaces with backend services through hands-on projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="/Eswararao_Korra_Resume.pdf" download className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 font-semibold text-primary-foreground shadow-glow transition hover:scale-105"><Download size={17} /> Download CV</a>
              <button onClick={() => go("Contact")} className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-6 py-3 font-semibold transition hover:bg-primary hover:text-primary-foreground"><Mail size={17} /> Hire Me</button>
            </div>
          </Reveal>
          <Reveal delay={200} className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-8 rounded-full bg-gradient-primary opacity-40 blur-3xl" />
            <div className="absolute inset-4 rounded-full border-2 border-dashed border-primary/40 animate-spin-slow" />
            <img src={heroImg} alt="Illustration of Eswararao coding on a laptop" fetchPriority="high" width={800} height={800} className="animate-float relative rounded-full" />
            <span className="glass animate-float absolute left-0 top-10 grid h-14 w-14 place-items-center rounded-2xl text-primary" style={{ animationDelay: "-1s" }}><Code2 /></span>
            <span className="glass animate-float absolute right-0 top-4 grid h-14 w-14 place-items-center rounded-2xl text-cyan" style={{ animationDelay: "-2.5s" }}><Atom /></span>
            <span className="glass animate-float absolute bottom-10 right-2 grid h-14 w-14 place-items-center rounded-2xl text-primary" style={{ animationDelay: "-3.5s" }}><Database /></span>
          </Reveal>
        </section>

        {/* about */}
        <section id="about" className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
          <Reveal className="relative mx-auto w-72 md:w-96">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[45%] bg-gradient-primary opacity-60 blur-md" />
            <img src={aboutImg} alt="Portrait illustration of Eswararao" loading="lazy" width={800} height={800} className="relative rounded-[45%] border border-border" />
          </Reveal>
          <Reveal delay={150}>
            <SectionTitle eyebrow="About me" a="Turning Ideas Into" b="Digital Reality" />
            <p className="mt-5 text-muted-foreground">
              I hold a B.Com (Computer Application) degree and I'm in ongoing full-stack development training. I work with HTML, CSS, JavaScript and React.js, and I'm learning Node.js, Express.js, PostgreSQL and REST APIs. My goal is to begin a career as a Full Stack Developer and contribute to reliable, user-friendly applications.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[["3", "Projects"], ["9+", "Technologies"], ["100%", "Dedication"]].map(([v, l]) => (
                <div key={l} className="glass rounded-xl p-4 text-center transition hover:-translate-y-1 hover:shadow-glow">
                  <p className="font-display text-2xl font-bold text-gradient">{v}</p><p className="text-xs text-muted-foreground">{l}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {STRENGTHS.map(({ t, i: I }) => <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs text-accent-foreground"><I size={13} />{t}</span>)}
            </div>
            <button onClick={() => go("Contact")} className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 font-semibold text-primary-foreground shadow-glow transition hover:gap-3">Let's Talk <ArrowRight size={17} /></button>
          </Reveal>
        </section>

        {/* education */}
        <section id="education" className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.3fr_1fr]">
          <div>
            <Reveal><SectionTitle eyebrow="Learning journey" a="Education &" b="Training" /></Reveal>
            <div className="mt-8 space-y-4">
              {EDUCATION.map((e, idx) => (
                <Reveal key={e.title} delay={idx * 150}>
                  <div className="glass grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl p-5 transition hover:translate-x-2 hover:shadow-glow">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-primary text-primary-foreground"><e.icon size={22} /></span>
                    <div className="min-w-0"><p className="font-semibold">{e.title}</p><p className="text-sm text-muted-foreground">{e.org}</p></div>
                    <div className="text-right text-xs"><p className="text-muted-foreground">{e.date}</p><span className="mt-1 inline-block rounded-full border border-cyan px-2 py-0.5 text-cyan">{e.status}</span></div>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={300}>
                <div className="glass rounded-2xl p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-cyan">Career objective</p>
                  <p className="mt-2 text-sm text-muted-foreground">Apply my web development knowledge to real-world projects, learn from experienced professionals and build user-friendly applications.</p>
                </div>
              </Reveal>
            </div>
          </div>
          <Reveal delay={200} className="relative mx-auto w-64 md:w-80">
            <div className="absolute inset-x-0 bottom-0 top-16 rounded-full bg-gradient-primary opacity-50 blur-2xl" />
            <img src={gradImg} alt="Graduation illustration" loading="lazy" width={800} height={1200} className="animate-float relative rounded-[2rem]" />
          </Reveal>
        </section>

        {/* skills */}
        <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
          <Reveal><SectionTitle eyebrow="Expertise" a="Skills &" b="Technologies" /></Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((s, idx) => (
              <Reveal key={s.name} delay={(idx % 3) * 120}>
                <div className="glass group flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-1 hover:shadow-glow">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-primary transition group-hover:rotate-12 group-hover:bg-gradient-primary group-hover:text-primary-foreground"><s.icon size={22} /></span>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between text-sm"><p className="font-semibold">{s.name}</p><p className="text-xs text-muted-foreground">{s.tag}</p></div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="bar h-full rounded-full bg-gradient-primary" style={{ width: `${s.level}%` }} /></div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* projects */}
        <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
          <Reveal className="flex items-end justify-between">
            <SectionTitle eyebrow="Portfolio" a="My Creative" b="Projects" />
            <div className="flex gap-2 md:hidden">
              <button aria-label="Previous project" onClick={() => setSlide((slide + PROJECTS.length - 1) % PROJECTS.length)} className="grid h-10 w-10 place-items-center rounded-full border-2 border-primary"><ChevronLeft size={18} /></button>
              <button aria-label="Next project" onClick={() => setSlide((slide + 1) % PROJECTS.length)} className="grid h-10 w-10 place-items-center rounded-full border-2 border-primary"><ChevronRight size={18} /></button>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PROJECTS.map((p, idx) => (
              <Reveal key={p.name} delay={idx * 150} className={idx === slide ? "" : "hidden md:block"}>
                <article className="glass group h-full overflow-hidden rounded-2xl transition duration-500 hover:-translate-y-2 hover:shadow-glow">
                  <div className="relative grid h-40 place-items-center overflow-hidden bg-gradient-primary">
                    <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)", backgroundSize: "18px 18px" }} />
                    <p.icon size={64} className="relative text-primary-foreground transition duration-500 group-hover:scale-125 group-hover:rotate-6" />
                    <span className="absolute right-3 top-3 rounded-full bg-background/80 px-2.5 py-0.5 text-xs font-medium">{p.status}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold">{p.name}</h3>
                    <p className="text-sm text-primary">{p.sub}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">{p.tech.map((t) => <span key={t} className="rounded-md bg-accent px-2 py-0.5 text-xs text-accent-foreground">{t}</span>)}</div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* contact */}
        <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
          <Reveal><SectionTitle eyebrow="Get in touch" a="Let's Work" b="Together" center /></Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Reveal className="space-y-4">
              {[{ i: Mail, l: "Email", v: EMAIL, h: `mailto:${EMAIL}` }, { i: Phone, l: "Phone", v: "+91 7981144815", h: "tel:+917981144815" },
                { i: MapPin, l: "Location", v: "Chinthapalli, Andhra Pradesh" }, { i: Github, l: "GitHub", v: "korraeswararao47-ops", h: GITHUB },
                { i: Linkedin, l: "LinkedIn", v: "korra-eswara-rao", h: LINKEDIN }].map(({ i: I, l, v, h }) => (
                <a key={l} href={h} target={h?.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:translate-x-2 hover:shadow-glow">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-primary text-primary-foreground"><I size={18} /></span>
                  <div className="min-w-0"><p className="text-xs text-muted-foreground">{l}</p><p className="truncate font-medium">{v}</p></div>
                </a>
              ))}
            </Reveal>
            <Reveal delay={150}>
              <form className="glass space-y-4 rounded-2xl p-6" onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Portfolio enquiry from ${String(f.get("name"))}`)}&body=${encodeURIComponent(String(f.get("message")))}`;
              }}>
                <input name="name" required placeholder="Your name" aria-label="Your name" className="w-full rounded-xl border border-input bg-background/50 px-4 py-3 outline-hidden focus:border-primary" />
                <input name="email" type="email" required placeholder="Your email" aria-label="Your email" className="w-full rounded-xl border border-input bg-background/50 px-4 py-3 outline-hidden focus:border-primary" />
                <textarea name="message" required rows={5} placeholder="Your message" aria-label="Your message" className="w-full rounded-xl border border-input bg-background/50 px-4 py-3 outline-hidden focus:border-primary" />
                <button className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary py-3 font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.02]"><Send size={17} /> Send Message</button>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Eswararao Korra · Built with passion & code
      </footer>
    </div>
  );
}
