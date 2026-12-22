import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";

const MOON_PATH = "M20.8 14.4A9 9 0 0 1 9.6 3.2 9 9 0 1 0 20.8 14.4Z";
const SUN_PATH = "M12 4V2m0 20v-2M4 12H2m20 0h-2M6.3 6.3 4.9 4.9m14.2 14.2 1.4 1.4m0-15.6-1.4 1.4M6.3 17.7l-1.4 1.4M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z";
const INQUIRY_KEY = "techbuddy-test-inquiry";

function Header({ dark, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 721px)");
    const onEscape = e => { if (e.key === "Escape" && open) { closeMenu(); document.getElementById("menu")?.focus(); } };
    media.addEventListener("change", closeMenu);
    document.addEventListener("keydown", onEscape);
    return () => { media.removeEventListener("change", closeMenu); document.removeEventListener("keydown", onEscape); };
  }, [open]);
  return (<header className="header"><div className="container nav-wrap">
<a className="brand" href="#home" aria-label="TechBuddy Labs home"><img src="mark.svg" alt="" width="38" height="38" /><span>TechBuddy<span className="accent"> Labs</span></span></a>
<nav id="nav" className={open ? "open" : ""} aria-label="Main navigation" onClick={closeMenu}><a href="#services">Services</a><a href="#approach">Our approach</a><a href="#contact">Contact</a></nav>
<div className="nav-actions"><button id="theme" className="icon-button" type="button" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme} title="Toggle appearance"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d={dark ? SUN_PATH : MOON_PATH} /></svg></button><a className="btn btn-small desktop-contact" href="#contact">Let's talk</a><button id="menu" className="icon-button menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} aria-controls="nav" type="button"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.8"><path d="M4 7h16M4 12h16M4 17h16" /></svg></button></div>
</div></header>
);
}
function Hero() { return (<section className="hero" id="home"><div className="container hero-grid">
<div className="hero-copy"><p className="eyebrow"><span className="signal"></span> Digital product studio · TechBuddy Labs</p><h1>Build what<br /> <span className="accent">matters.</span></h1><p className="lead">Turn ambitious ideas into reliable digital products. From the first sketch to the final deployment, we bring design, engineering and automation together.</p><div className="buttons"><a className="btn" href="#contact">Start a project</a><a className="text-btn" href="#services">Explore our services</a></div><div className="hero-detail"><span>Designed for people.</span><span>Built to grow.</span></div></div>
<div className="hero-art" aria-label="Illustration of a digital product workspace" role="img"><div className="art-grid"></div><div className="art-label"><span className="signal"></span> PRODUCT WORKSPACE</div>
<div className="window"><div className="window-top"><div className="dots"><i></i><i></i><i></i></div><span>Project / Overview</span><span className="pill">Ready</span></div><div className="window-body"><div className="workspace-title"><div><small>Delivery pipeline</small><strong>Product sprint</strong></div><div className="orbit"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="23" fill="none" stroke="#d5e5e0" strokeWidth="5"/><circle cx="30" cy="30" r="23" fill="none" stroke="#087d66" strokeWidth="5" strokeLinecap="round" strokeDasharray="108 145" transform="rotate(-90 30 30)"/></svg><span>75%</span></div></div><div className="chart"><div className="chart-lines"></div><svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 92 L37 79 L65 84 L99 60 L133 65 L166 43 L199 51 L235 23 L270 32 L300 8 V100 H0Z" fill="#d8f2e9" /><path d="M0 92 L37 79 L65 84 L99 60 L133 65 L166 43 L199 51 L235 23 L270 32 L300 8" fill="none" stroke="#087d66" strokeWidth="3" strokeLinejoin="round" /></svg></div><div className="mini-grid"><div><small>Design</small><strong>Complete</strong><span className="bar"></span></div><div><small>Engineering</small><strong>In progress</strong><span className="bar alt"></span></div></div></div></div>
<div className="floating"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m4 12 5 5 11-11" /></svg><div><b>Built for clarity</b><small>Every step, visible.</small></div></div>
<div className="art-caption">Concept interface · illustrative data</div></div>
</div></section>
); }
function Capabilities() { return (<section className="capabilities"><div className="container cap-row"><span>Strategy &amp; design</span><span>Front-end engineering</span><span>API development</span><span>Quality &amp; deployment</span></div></section>
); }
function Services({selectService}) { return (<section id="services" className="section container"><div className="section-heading"><div><p className="eyebrow">What we do</p><h2>Useful technology.<br /> Thoughtful execution.</h2></div><p>We focus on solving the right problem first, then bring the right tools to build it well.</p></div>
<div className="services">
<article className="service"><div className="service-mark"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.65"><rect x="4" y="6" width="24" height="20" rx="3"/><path d="M4 12h24M11 17l-4 3 4 3m10-6 4 3-4 3M18 15l-4 10" /></svg></div><h3>Web development</h3><p>Responsive websites and web applications with clean code, accessible interfaces and a performance-first approach.</p><a href="#contact" onClick={() => selectService("Web development")}>Discuss web development</a></article>
<article className="service"><div className="service-mark"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.65"><rect x="9" y="3" width="14" height="26" rx="3"/><path d="M13 7h6M14 25h4M12 12h8v6h-8z" /></svg></div><h3>Product design</h3><p>Intuitive digital experiences, design systems and practical prototypes that make complicated workflows feel simple.</p><a href="#contact" onClick={() => selectService("Product design")}>Discuss product design</a></article>
<article className="service"><div className="service-mark"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.65"><rect x="12" y="3" width="8" height="8" rx="2"/><rect x="3" y="21" width="8" height="8" rx="2"/><rect x="21" y="21" width="8" height="8" rx="2"/><path d="M16 11v5M7 21v-5h18v5" /></svg></div><h3>Automation &amp; integrations</h3><p>Connect systems, reduce repetitive work and build dependable workflows that help teams spend time on what counts.</p><a href="#contact" onClick={() => selectService("Automation & integrations")}>Discuss automation</a></article>
</div></section>
); }
function Approach() { return (<section id="approach" className="approach section"><div className="container approach-grid"><div><p className="eyebrow">Our approach</p><h2>Good work starts<br /> with a conversation.</h2><p className="lead">A clear process helps us make decisions early and deliver software that is easier to maintain.</p><a className="text-btn" href="#contact">Tell us about your idea</a></div><ol className="steps"><li><span>01</span><div><h3>Discover</h3><p>Understand the problem, the people and the goals before writing code.</p></div></li><li><span>02</span><div><h3>Design &amp; build</h3><p>Translate the plan into prototypes and tested, maintainable software.</p></div></li><li><span>03</span><div><h3>Launch &amp; learn</h3><p>Ship intentionally, collect feedback and improve with each iteration.</p></div></li></ol></div></section>
); }
function Footer() { return (<footer><div className="container footer-row"><a className="brand" href="#home"><img src="mark.svg" alt="" width="32" height="32" />TechBuddy<span className="accent"> Labs</span></a><span>Landing page concept · Web development assessment</span><a href="#home">Back to top</a></div></footer>
); }

function Contact({ service, setService }) {
  const [inquiry, setInquiry] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(INQUIRY_KEY) || "null"); } catch { return null; }
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const statusRef = useRef(null);
  function report(text, invalid = false) {
    setError(invalid); setMessage(text);
  }
  useEffect(() => { if (message) statusRef.current?.focus(); }, [message]);
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("bot-field") || "").trim() || !form.reportValidity()) return;
    const details = {
      name: String(data.get("name")).trim(), email: String(data.get("email")).trim(),
      service, message: String(data.get("message")).trim()
    };
    if (!details.name || details.message.length < 10) {
      report("Enter your name and at least 10 characters about the project.", true); return;
    }
    const reference = "TB-" + (crypto.randomUUID ? crypto.randomUUID().slice(0,8) : Date.now().toString(36)).toUpperCase();
    const record = {...details, reference, submittedAt:new Date().toISOString(), delivery:"Browser session only"};
    try { sessionStorage.setItem(INQUIRY_KEY, JSON.stringify(record)); } catch {}
    setInquiry(record); form.reset(); setService("");
    report("Demo inquiry saved in this browser session. No email was sent. Reference: " + reference);
  }
  function download() {
    if (!inquiry) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify(inquiry,null,2)],{type:"application/json"}));
    const a = document.createElement("a"); a.href = url; a.download = "techbuddy-inquiry-" + inquiry.reference + ".json"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function clear() {
    setInquiry(null); try { sessionStorage.removeItem(INQUIRY_KEY); } catch {}
    report("Saved inquiry cleared from this browser session.");
  }
  return (<section id="contact" className="section container contact-grid"><div><p className="eyebrow">Get in touch</p><h2>Let's build<br /> something useful.</h2><p className="lead">Have an idea or a challenge? Share a few details about your project to get the conversation started.</p><p className="demo-note"><strong>Assessment demo</strong><br />The form is for testing only. Use fictional details; it does not contact the real TechBuddy Labs.</p></div>
<div className="form-card"><form id="contact-form" name="contact" method="POST" onSubmit={submit}><div className="honeypot" hidden><label>Leave blank <input name="bot-field" tabIndex="-1" autoComplete="off" /></label></div>
<div className="field-row"><label>Your name <span aria-hidden="true">*</span><input name="name" autoComplete="name" placeholder="Alex Taylor" required maxLength="100" /></label><label>Email address <span aria-hidden="true">*</span><input type="email" name="email" autoComplete="email" placeholder="alex@example.com" required maxLength="254" /></label></div>
<label>What can we help with? <span aria-hidden="true">*</span><select name="service" value={service} onChange={e => setService(e.target.value)} required><option value="">Select a service</option><option>Web development</option><option>Product design</option><option>Automation &amp; integrations</option><option>Something else</option></select></label><label>Tell us about your project <span aria-hidden="true">*</span><textarea name="message" rows="5" required minLength="10" maxLength="2500" placeholder="A few lines about what you have in mind…"></textarea></label>
<p className="form-hint" id="form-hint">This preview saves your test inquiry in this browser, not to a company inbox.</p><button className="btn submit" type="submit">Submit inquiry</button><p id="form-status" role="status" aria-live="polite" className={error ? "error" : ""} tabIndex="-1" ref={statusRef}>{message}</p><button id="download" type="button" className="text-btn" hidden={!inquiry} onClick={download}>Download submission receipt</button><button id="clear" type="button" className="text-btn" hidden={!inquiry} onClick={clear}>Clear saved inquiry</button></form></div>
</section>);
}
function App() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === "dark");
  const [service, setService] = useState("");
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("tb-theme", dark ? "dark" : "light"); } catch {}
  }, [dark]);
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <Header dark={dark} toggleTheme={() => setDark(value => !value)} />
    <main id="main"><Hero /><Capabilities /><Services selectService={setService} /><Approach /><Contact service={service} setService={setService} /></main>
    <Footer />
  </>;
}
createRoot(document.getElementById("root")).render(<App />);
