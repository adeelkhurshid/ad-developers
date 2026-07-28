'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const FRAME_COUNT = 300;
const LERP = 0.08;

const properties = [
  {
    slug: 'presidential-villa',
    name: 'Presidential Sky Villa',
    type: 'Villa',
    location: 'Plot 12, Skyline Estate',
    price: '$4,850,000',
    beds: 5, baths: 6, area: '8,200 sqft',
    img: '/villa.png',
  },
  {
    slug: 'sky-penthouse',
    name: 'Sky Master Penthouse',
    type: 'Penthouse',
    location: 'Level 42, The Tower',
    price: '$3,200,000',
    beds: 4, baths: 5, area: '6,100 sqft',
    img: '/penthouse.png',
  },
  {
    slug: 'signature-duplex',
    name: 'Signature Garden Duplex',
    type: 'Duplex',
    location: 'Ground Floor, Residence A',
    price: '$1,950,000',
    beds: 3, baths: 3, area: '4,400 sqft',
    img: '/duplex.png',
  },
];

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrame = useRef(1);
  const targetFrame = useRef(1);
  const lastDrawn = useRef(-1);

  const [loading, setLoading] = useState(true);
  const [pct, setPct] = useState(0);
  const [modal, setModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // ── Preload frames ──
  useEffect(() => {
    let done = 0;
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/Building/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
      img.onload = () => {
        imagesRef.current[i] = img;
        done++;
        setPct(Math.round((done / FRAME_COUNT) * 100));
        if (done === FRAME_COUNT) setLoading(false);
      };
      img.onerror = () => {
        done++;
        if (done === FRAME_COUNT) setLoading(false);
      };
    }
  }, []);

  // ── Canvas + Scroll ──
  useEffect(() => {
    if (loading) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = devicePixelRatio || 1;
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      canvas.style.width = innerWidth + 'px';
      canvas.style.height = innerHeight + 'px';
      ctx.resetTransform();
      ctx.scale(dpr, dpr);
      draw(Math.round(currentFrame.current));
    };

    const draw = (idx: number) => {
      const img = imagesRef.current[idx];
      if (!img) return;
      const dpr = devicePixelRatio || 1;
      const cw = canvas.width / dpr;
      const ch = canvas.height / dpr;
      const ir = img.width / img.height;
      const cr = cw / ch;
      let sx, sy, sw, sh;
      if (cr > ir) {
        sw = img.width; sh = img.width / cr;
        sx = 0; sy = (img.height - sh) / 2;
      } else {
        sw = img.height * cr; sh = img.height;
        sx = (img.width - sw) / 2; sy = 0;
      }
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
    };

    resize();
    addEventListener('resize', resize);
    if (imagesRef.current[1]) draw(1);

    // Scroll → target frame (full page range)
    const onScroll = () => {
      const top = pageYOffset || document.documentElement.scrollTop;
      const max = document.documentElement.scrollHeight - innerHeight;
      const frac = max <= 0 ? 0 : top / max;
      targetFrame.current = Math.max(1, Math.min(FRAME_COUNT, Math.ceil(frac * FRAME_COUNT)));
    };
    addEventListener('scroll', onScroll);

    // Smooth lerp loop
    let raf: number;
    const loop = () => {
      const diff = targetFrame.current - currentFrame.current;
      currentFrame.current += Math.abs(diff) > 0.05 ? diff * LERP : (targetFrame.current - currentFrame.current);
      const f = Math.round(currentFrame.current);
      if (f !== lastDrawn.current) { draw(f); lastDrawn.current = f; }
      raf = requestAnimationFrame(loop);
    };
    loop();

    // GSAP reveals
    document.querySelectorAll('.reveal').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' }
        }
      );
    });

    // Stat counters
    document.querySelectorAll('.stat-num').forEach((el) => {
      const target = parseInt(el.getAttribute('data-val') || '0');
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        onEnter: () => {
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target, duration: 1.5, ease: 'power2.out',
            onUpdate: () => {
              (el as HTMLElement).textContent = Math.ceil(obj.v) + (el.getAttribute('data-suffix') || '');
            }
          });
        }
      });
    });

    return () => {
      removeEventListener('resize', resize);
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [loading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setModal(false); }, 2500);
  };

  return (
    <>
      {/* Preloader */}
      <div className={`preloader ${!loading ? 'done' : ''}`}>
        <div className="preloader-inner">
          <div className="preloader-logo">AD</div>
          <div className="preloader-sub">Property Developers</div>
          <div className="bar-track"><div className="bar-fill" style={{ width: `${pct}%` }} /></div>
          <div className="preloader-pct">{pct}%</div>
        </div>
      </div>

      {/* Fixed Canvas Background */}
      <div className="canvas-wrap">
        <canvas ref={canvasRef} />
        <div className="vignette" />
      </div>

      {/* Header */}
      <header className="site-header">
        <div className="site-logo" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src="/logo.png" alt="AD Properties" style={{ height: '36px', borderRadius: '4px' }} />
          <span>AD Properties</span>
        </div>
        <nav className="site-nav">
          <a href="#hero">Home</a>
          <a href="#properties">Properties</a>
          <a href="#amenities">Amenities</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="header-cta" onClick={() => setModal(true)}>Book Tour</button>
      </header>

      {/* Scrollable Content */}
      <main className="scroll-layer">

        {/* ── Hero: Small overlay, animation visible ── */}
        <section id="hero" className="section">
          <div className="section-inner" style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-end' }}>
            <div className="hud">
              <div className="hud-tag">AD Property Developers</div>
              <h1>Sculpted<br />Elegance</h1>
              <p className="hud-desc">An avant-garde residential masterpiece designed to redefine skyline elegance.</p>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                <button className="contact-cta" style={{ padding: '8px 20px', fontSize: '0.65rem', marginTop: 0 }} onClick={() => setModal(true)}>
                  Reserve
                </button>
                <a href="#properties" className="header-cta" style={{ display: 'inline-flex', alignItems: 'center' }}>
                  Explore
                </a>
              </div>
            </div>
          </div>
          <div className="scroll-hint">
            <span>Scroll</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <polyline points="19 12 12 19 5 12" />
            </svg>
          </div>
        </section>

        {/* Spacers to give room for the scroll animation to play */}
        <section className="section" />
        <section className="section" />

        {/* ── Properties ── */}
        <section id="properties" className="section" style={{ display: 'block', pointerEvents: 'auto', padding: '120px clamp(1.5rem, 4vw, 3rem) 80px' }}>
          <div className="section-inner reveal">
            <span className="section-label">The Collection</span>
            <h2 className="section-title">Luxury Residences</h2>
            <p className="section-subtitle">Each residence is a one-of-a-kind architectural statement, designed for those who demand the extraordinary.</p>

            <div className="properties-grid">
              {properties.map((p) => (
                <div key={p.slug} className="prop-card reveal" onClick={() => { window.location.href = `/properties/${p.slug}`; }}>
                  <div className="prop-img-wrap">
                    <img src={p.img} alt={p.name} loading="lazy" />
                    <div className="prop-badge">{p.type}</div>
                  </div>
                  <div className="prop-body">
                    <h3 className="prop-name">{p.name}</h3>
                    <p className="prop-location">{p.location}</p>
                    <div className="prop-specs">
                      <div className="prop-spec"><strong>{p.beds}</strong>Beds</div>
                      <div className="prop-spec"><strong>{p.baths}</strong>Baths</div>
                      <div className="prop-spec"><strong>{p.area}</strong>Area</div>
                    </div>
                    <div className="prop-footer">
                      <span className="prop-price">{p.price}</span>
                      <span className="prop-cta">View →</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Amenities ── */}
        <section id="amenities" className="section" style={{ display: 'block', pointerEvents: 'auto', padding: '80px clamp(1.5rem, 4vw, 3rem)' }}>
          <div className="section-inner reveal">
            <span className="section-label">Lifestyle</span>
            <h2 className="section-title">World-Class Amenities</h2>
            <p className="section-subtitle">Spaces designed to enrich every dimension of luxury living.</p>

            <div className="amenity-strip">
              <div className="amenity-item reveal">
                <img src="/pool.png" alt="Infinity Pool" loading="lazy" />
                <div className="amenity-info">
                  <h3>Infinity Pool</h3>
                  <p>Glass-edge pool overlooking the skyline with underwater LED illumination.</p>
                </div>
              </div>
              <div className="amenity-item reveal">
                <img src="/living-room.png" alt="Private Lounge" loading="lazy" />
                <div className="amenity-info">
                  <h3>Private Lounge</h3>
                  <p>Members-only social spaces with curated art, library, and wine cellar.</p>
                </div>
              </div>
              <div className="amenity-item reveal">
                <img src="/kitchen.png" alt="Wellness Center" loading="lazy" />
                <div className="amenity-info">
                  <h3>Wellness Center</h3>
                  <p>State-of-the-art fitness studio, spa treatments, and recovery suites.</p>
                </div>
              </div>
              <div className="amenity-item reveal">
                <img src="/master-bedroom.png" alt="Concierge" loading="lazy" />
                <div className="amenity-info">
                  <h3>24/7 Concierge</h3>
                  <p>Dedicated lifestyle management, valet, and personal scheduling services.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── About / Stats ── */}
        <section id="about" className="section" style={{ display: 'block', pointerEvents: 'auto', padding: '80px clamp(1.5rem, 4vw, 3rem)' }}>
          <div className="section-inner reveal" style={{ textAlign: 'center' }}>
            <span className="section-label">Our Legacy</span>
            <h2 className="section-title" style={{ margin: '0 auto 0.5rem' }}>Built on Trust</h2>
            <p className="section-subtitle" style={{ margin: '0 auto 2.5rem', textAlign: 'center' }}>
              15 years of crafting iconic, sustainable real estate communities across the globe.
            </p>

            <div className="stats-row">
              <div className="stat-block reveal">
                <div className="stat-num" data-val="250" data-suffix="+">0</div>
                <div className="stat-text">Luxury Homes</div>
              </div>
              <div className="stat-block reveal">
                <div className="stat-num" data-val="18" data-suffix="">0</div>
                <div className="stat-text">Projects</div>
              </div>
              <div className="stat-block reveal">
                <div className="stat-num" data-val="98" data-suffix="%">0</div>
                <div className="stat-text">Occupancy</div>
              </div>
              <div className="stat-block reveal">
                <div className="stat-num" data-val="15" data-suffix=" Yrs">0</div>
                <div className="stat-text">Experience</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="section" style={{ display: 'block', pointerEvents: 'auto', padding: '80px clamp(1.5rem, 4vw, 3rem)' }}>
          <div className="section-inner contact-block reveal">
            <span className="section-label">Private Invitation</span>
            <h2 className="section-title">Schedule Your Tour</h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', fontWeight: 300, maxWidth: '420px', margin: '0 auto', lineHeight: 1.55 }}>
              Experience AD Property Developers&apos; craftsmanship firsthand. A private consultant will be assigned to your visit.
            </p>
            <button className="contact-cta" onClick={() => setModal(true)}>
              Book Private Tour
            </button>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-logo" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
          <img src="/logo.png" alt="AD Properties" style={{ height: '40px', borderRadius: '4px' }} />
          <span>AD <span style={{ color: 'var(--accent)', fontWeight: 300 }}>Properties</span></span>
        </div>
        <div className="footer-links">
          <a href="#hero">Home</a>
          <a href="#properties">Properties</a>
          <a href="#amenities">Amenities</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <p>&copy; {new Date().getFullYear()} AD Property Developers. All rights reserved.</p>
      </footer>

      {/* Booking Modal */}
      <div className={`modal-bg ${modal ? 'open' : ''}`} onClick={() => setModal(false)}>
        <div className="modal-box" onClick={(e) => e.stopPropagation()}>
          <div className="modal-top">
            <h3>Book Private Tour</h3>
            <button className="modal-x" onClick={() => setModal(false)}>&times;</button>
          </div>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '1.5rem 0', color: 'var(--accent)' }}>
              <p style={{ fontWeight: 600, marginBottom: '0.3rem' }}>Request Sent</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>We&apos;ll contact you within 24 hours.</p>
            </div>
          ) : (
            <form className="modal-form" onSubmit={handleSubmit}>
              <input type="text" required placeholder="Full Name" className="modal-input" />
              <input type="email" required placeholder="Email" className="modal-input" />
              <input type="tel" required placeholder="Phone" className="modal-input" />
              <input type="date" required className="modal-input" />
              <button type="submit" className="modal-submit">Request Tour</button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
