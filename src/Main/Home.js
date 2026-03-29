import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../hemo.css";
import "./Home.css";
import img2 from "../assets/img/Homepage_blood.gif";
import img3 from "../assets/img/blood-5053771.webp";
import img4 from "../assets/img/Blood7.webp";
import img5 from "../assets/img/GITAM Drone.webp";
import imgBlood from "../assets/img/Blood.webp";
import imgSample from "../assets/img/blood_sample1.webp";

const slideImages = [img3, imgBlood, imgSample, img4];

function HemoLogoSVG({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <defs>
        <linearGradient id="hg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e63946" />
          <stop offset="100%" stopColor="#9b111e" />
        </linearGradient>
      </defs>
      <path d="M20 3C20 3 7 16.5 7 25.5C7 32.9 12.9 39 20 39C27.1 39 33 32.9 33 25.5C33 16.5 20 3 20 3Z" fill="url(#hg2)" />
      <path d="M14 18.5L14 30M14 24L26 24M26 18.5L26 30" stroke="rgba(255,255,255,0.93)" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slideImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Animate counter numbers on scroll
  useEffect(() => {
    const animateNum = (el, target, suffix = "") => {
      let start = 0, startTime = null;
      const step = (ts) => {
        if (!startTime) startTime = ts;
        const p = Math.min((ts - startTime) / 2000, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(ease * target).toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animateNum(e.target, +e.target.dataset.val, e.target.dataset.sfx || "");
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll("[data-val]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="page-content" style={{ background: "var(--bg-900)" }}>

      {/* ═══ HERO ═══ */}
      <section className="hero">
        <div className="hero-grid-bg" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />

        <div className="hero-inner">
          {/* Left */}
          <div className="hero-text">
            <div className="hemo-badge" data-aos="fade-up">
              <span className="hemo-badge-dot" />
              Life-Saving Blood Bank
            </div>

            <h1 className="hero-title" data-aos="fade-up" data-aos-delay="100">
              Every Drop<br />
              <span className="grad">Saves a Life.</span>
            </h1>

            <p className="hero-desc" data-aos="fade-up" data-aos-delay="200">
              Hemo connects blood donors with patients in need — instantly, reliably,
              and for free. Register today and be someone's hero.
            </p>

            <div className="hero-btns" data-aos="fade-up" data-aos-delay="300">
              <Link to="/donate" className="hemo-btn-primary" id="hero-donate">🩸 Donate Blood</Link>
              <Link to="/request" className="hemo-btn-secondary" id="hero-request">📋 Request Blood</Link>
            </div>

            <div className="hero-stats" data-aos="fade-up" data-aos-delay="400">
              {[
                { val: 1200, sfx: "+", lbl: "Donors" },
                { val: 850, sfx: "+", lbl: "Lives Saved" },
                { val: 8, sfx: "", lbl: "Blood Types" },
              ].map((s) => (
                <div key={s.lbl}>
                  <div className="hero-stat-val">
                    <span data-val={s.val} data-sfx={s.sfx}>{s.val}{s.sfx}</span>
                  </div>
                  <div className="hero-stat-lbl">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="hero-visual">
            <span className="hero-float-tag hero-float-tag-1">🩸 A+ Available</span>
            <span className="hero-float-tag hero-float-tag-2">⚡ Instant Match</span>
            <div className="hero-img-frame">
              {slideImages.map((src, i) => (
                <img 
                  key={i} 
                  src={src} 
                  alt="Blood Donation Slideshow" 
                  className={`hero-img-slide ${i === slideIdx ? "active" : ""}`}
                />
              ))}
              <div className="hero-img-overlay" />
              <div className="hero-img-chip">
                <div className="hero-img-chip-icon">🏥</div>
                <div>
                  <strong>24/7 Emergency Support</strong>
                  <span>Always ready to connect you</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <div className="hiw-section">
        <div className="hiw-inner">
          <div className="section-header-center hemo-section">
            <span className="section-tag">Simple Process</span>
            <h2 className="section-heading">How Hemo Works</h2>
            <p className="section-desc">Three simple steps. Save a life or find the blood you need.</p>
          </div>
          <div className="hiw-grid">
            {[
              { n: "01", title: "Create Your Account", desc: "Register in under 2 minutes as a donor or patient. Your data is always safe." },
              { n: "02", title: "Submit Your Details", desc: "Donors share availability. Patients submit blood type and urgency." },
              { n: "03", title: "We Find Your Match", desc: "Our system instantly matches donors to patients and coordinates delivery." },
            ].map((s, idx) => (
              <div className="hiw-card" key={s.n} data-aos="fade-up" data-aos-delay={idx * 150}>
                <div className="hiw-num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ SERVICES ═══ */}
      <section className="hemo-section">
        <div className="section-header-center">
          <span className="section-tag">Our Services</span>
          <h2 className="section-heading">Everything You Need</h2>
          <p className="section-desc">From donation drives to emergency requests — we have you covered.</p>
        </div>
          <div className="services-grid">
          {[
            { id: "svc-about", img: img5, icon: "ℹ️", title: "About Us", desc: "An initiative by UOB HDIT, SLIIT and Jaffna undergrads to revolutionise blood donation.", link: "/about", label: "Learn More" },
            { id: "svc-donate", img: img3, icon: "🩸", title: "Donate Blood", desc: "Register as a donor and choose your preferred donation date and location.", link: "/donate", label: "Donate Now" },
            { id: "svc-request", img: img4, icon: "📋", title: "Request Blood", desc: "Submit a blood request with your type and urgency level and we'll find a match.", link: "/request", label: "Request Now" },
          ].map((s, idx) => (
            <div className="svc-card" key={s.id} id={s.id} data-aos="zoom-in-up" data-aos-delay={idx * 100}>
              <img src={s.img} alt={s.title} />
              <div className="svc-overlay">
                <div className="svc-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <Link to={s.link} className="svc-link">{s.label} →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <div className="stats-strip">
        <div className="stats-strip-inner">
          {[
            { val: 1200, sfx: "+", lbl: "Registered Donors" },
            { val: 850, sfx: "+", lbl: "Patients Helped" },
            { val: 3,    sfx: "",  lbl: "Cities Covered" },
            { val: 99,   sfx: "%", lbl: "Match Success" },
          ].map((s) => (
            <div key={s.lbl}>
              <div className="stat-big">
                <span data-val={s.val} data-sfx={s.sfx}>{s.val}{s.sfx}</span>
              </div>
              <div className="stat-lbl">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ CTA ═══ */}
      <section className="cta-band">
        <div className="cta-box">
          <h2>Ready to Save Lives?</h2>
          <p>Join thousands of heroes who donate blood regularly and give hope to patients across the region.</p>
          <div className="cta-btns">
            <Link to="/register" className="hemo-btn-primary" id="cta-register">🚀 Get Started — It's Free</Link>
            <Link to="/login" className="hemo-btn-secondary" id="cta-login">Already a member? Log In</Link>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="hemo-footer">
        <div className="hemo-footer-inner">
          <div className="hemo-footer-grid">
            <div className="hemo-footer-brand">
              <div style={{ display:"flex", alignItems:"center", gap:"0.5rem" }}>
                <HemoLogoSVG size={32} />
                <span style={{ fontSize:"1.3rem", fontWeight:900, background:"linear-gradient(135deg,#fff 30%,#e63946)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Hemo</span>
              </div>
              <p>Life-Saving Blood Bank — connecting donors and patients across Jaffna and beyond. A student-led initiative making a real difference.</p>
            </div>
            <div className="hemo-footer-col">
              <h5>Navigation</h5>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/donate">Donate</Link></li>
                <li><Link to="/request">Request</Link></li>
              </ul>
            </div>
            <div className="hemo-footer-col">
              <h5>Account</h5>
              <ul>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register">Register</Link></li>
              </ul>
            </div>
            <div className="hemo-footer-col">
              <h5>Contact</h5>
              <div className="hemo-contact-item">
                <span className="ci-icon">📍</span>
                <a href="https://goo.gl/maps/bFanvvmbxhrSjWVC7" target="_blank" rel="noreferrer">No 48, 3rd Cross Street<br />Jaffna - 40000, Sri Lanka</a>
              </div>
              <div className="hemo-contact-item">
                <span className="ci-icon">📞</span>
                <a href="tel:+94766509678">+94 76650 9678</a>
              </div>
              <div className="hemo-contact-item">
                <span className="ci-icon">✉️</span>
                <span>lsbb@gmail.com</span>
              </div>
            </div>
          </div>
          <div className="hemo-footer-bottom">
            <p>© 2024 Hemo Blood Bank. All rights reserved.</p>
            <p>Built with ❤️ by UOB HDIT, SLIIT & Jaffna Students</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
