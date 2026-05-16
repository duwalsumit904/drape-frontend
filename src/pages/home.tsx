import { useProfile } from "../hooks/useProfile";

/* ── Placeholder product data (swap with real API later) ─── */
const FEATURED = [
  { id: 1, label: "New In",      tag: "Just Arrived",  desc: "The season's freshest silhouettes"   },
  { id: 2, label: "Women",       tag: "Trending Now",  desc: "Elevated femininity, redefined"       },
  { id: 3, label: "Men",         tag: "Essentials",    desc: "Refined staples, timeless cuts"       },
  { id: 4, label: "Collections", tag: "Curated Edit",  desc: "Hand-picked from global runways"      },
];

const CATEGORIES = [
  { label: "Outerwear",   count: "42 pieces"  },
  { label: "Knitwear",    count: "28 pieces"  },
  { label: "Tailoring",   count: "35 pieces"  },
  { label: "Accessories", count: "61 pieces"  },
  { label: "Footwear",    count: "19 pieces"  },
];

/* ── Subtle woven SVG pattern ──────────────────────────────── */
function WovenPattern({ opacity = 0.12 }: { opacity?: number }) {
  return (
    <svg
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="woven-home" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <line x1="0" y1="0" x2="0"  y2="40" stroke="#c8a96e" strokeWidth="0.3" opacity="0.5" />
          <line x1="20" y1="0" x2="20" y2="40" stroke="#c8a96e" strokeWidth="0.15" opacity="0.3" />
          <line x1="0" y1="0" x2="40" y2="0"  stroke="#c8a96e" strokeWidth="0.2" opacity="0.4" />
          <line x1="0" y1="20" x2="40" y2="20" stroke="#c8a96e" strokeWidth="0.1" opacity="0.25" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#woven-home)" opacity={opacity} />
    </svg>
  );
}

export default function Home() {
  const { profile, loading } = useProfile();

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  })();

  const firstName = profile?.first_name ?? profile?.full_name?.split(" ")[0] ?? null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@200;300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .home-root {
          background: #0d0b08;
          min-height: 100vh;
          font-family: 'Jost', sans-serif;
          color: #e8dcc8;
          overflow-x: hidden;
        }

        /* ══ HERO ═══════════════════════════════════════════ */
        .hero {
          position: relative;
          min-height: 92vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 120px 80px 80px;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 80% 60% at 70% 40%, rgba(200,169,110,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 50% 70% at 10% 80%, rgba(180,140,80,0.05) 0%, transparent 55%),
            linear-gradient(160deg, #1a1610 0%, #0d0b08 50%, #111009 100%);
        }

        .hero-eyebrow {
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 0.42em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.65);
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 14px;
          animation: fadeUp 0.7s 0.1s both;
        }

        .hero-eyebrow::before {
          content: '';
          width: 32px;
          height: 1px;
          background: rgba(200,169,110,0.45);
        }

        .hero-greeting {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(52px, 8vw, 108px);
          font-weight: 300;
          line-height: 0.92;
          letter-spacing: -0.01em;
          color: #e8dcc8;
          animation: fadeUp 0.8s 0.2s both;
        }

        .hero-greeting em {
          font-style: italic;
          color: #c8a96e;
        }

        .hero-name {
          display: block;
          font-size: clamp(48px, 7.5vw, 100px);
          color: rgba(232,220,200,0.92);
        }

        .hero-sub {
          margin-top: 28px;
          font-size: 13px;
          font-weight: 300;
          letter-spacing: 0.14em;
          color: rgba(232,220,200,0.4);
          max-width: 360px;
          line-height: 1.8;
          animation: fadeUp 0.8s 0.35s both;
        }

        .hero-cta-row {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-top: 44px;
          animation: fadeUp 0.8s 0.45s both;
        }

        .btn-primary {
          padding: 14px 36px;
          background: linear-gradient(135deg, #c8a96e, #a8874e);
          border: none;
          cursor: pointer;
          font-family: 'Jost', sans-serif;
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: #0d0b08;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: opacity 0.2s, transform 0.15s;
          position: relative;
          overflow: hidden;
        }
        .btn-primary::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .btn-primary:hover { transform: translateY(-2px); }
        .btn-primary:hover::before { opacity: 1; }

        .btn-ghost {
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.6);
          text-decoration: none;
          border-bottom: 1px solid rgba(200,169,110,0.25);
          padding-bottom: 2px;
          transition: color 0.2s, border-color 0.2s;
        }
        .btn-ghost:hover {
          color: #c8a96e;
          border-color: rgba(200,169,110,0.6);
        }

        /* Skeleton shimmer for name loading */
        .skeleton-name {
          display: inline-block;
          width: 280px;
          height: 0.9em;
          background: linear-gradient(90deg, rgba(200,169,110,0.08) 25%, rgba(200,169,110,0.15) 50%, rgba(200,169,110,0.08) 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          border-radius: 2px;
          vertical-align: middle;
        }

        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        /* Decorative vertical rule */
        .hero-rule {
          position: absolute;
          right: 80px;
          top: 15%;
          bottom: 15%;
          width: 1px;
          background: linear-gradient(180deg, transparent, rgba(200,169,110,0.2) 30%, rgba(200,169,110,0.2) 70%, transparent);
          animation: fadeUp 1s 0.6s both;
        }

        .hero-rule-label {
          position: absolute;
          bottom: -32px;
          right: -28px;
          font-size: 8px;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.35);
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }

        /* Scroll indicator */
        .scroll-hint {
          position: absolute;
          bottom: 36px;
          left: 80px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 9px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.35);
          animation: fadeUp 1s 0.8s both;
        }

        .scroll-line {
          width: 40px;
          height: 1px;
          background: rgba(200,169,110,0.3);
          position: relative;
          overflow: hidden;
        }
        .scroll-line::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 100%; height: 100%;
          background: #c8a96e;
          animation: scrollSlide 2s 1.5s ease-in-out infinite;
        }
        @keyframes scrollSlide {
          0%   { left: -100%; }
          50%  { left: 0; }
          100% { left: 100%; }
        }

        /* ══ FEATURED GRID ══════════════════════════════════ */
        .section {
          padding: 80px;
          position: relative;
        }

        .section-header {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 40px;
        }

        .section-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 36px;
          font-weight: 300;
          letter-spacing: 0.04em;
          color: #e8dcc8;
        }

        .section-title em {
          font-style: italic;
          color: rgba(200,169,110,0.8);
        }

        .section-link {
          font-size: 9px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.5);
          text-decoration: none;
          border-bottom: 1px solid rgba(200,169,110,0.2);
          padding-bottom: 2px;
          transition: color 0.2s, border-color 0.2s;
        }
        .section-link:hover { color: #c8a96e; border-color: rgba(200,169,110,0.55); }

        .featured-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2px;
        }

        .featured-card {
          position: relative;
          aspect-ratio: 3/4;
          background: #1a1610;
          overflow: hidden;
          cursor: pointer;
          group: true;
        }

        /* Woven texture per card */
        .featured-card-bg {
          position: absolute;
          inset: 0;
          transition: transform 0.6s cubic-bezier(0.4,0,0.2,1);
        }

        .featured-card:hover .featured-card-bg {
          transform: scale(1.04);
        }

        /* Different warm tones per card */
        .featured-card:nth-child(1) .featured-card-bg { background: linear-gradient(145deg, #211a0e 0%, #16110a 100%); }
        .featured-card:nth-child(2) .featured-card-bg { background: linear-gradient(145deg, #1a1812 0%, #100e08 100%); }
        .featured-card:nth-child(3) .featured-card-bg { background: linear-gradient(145deg, #1e160c 0%, #14100a 100%); }
        .featured-card:nth-child(4) .featured-card-bg { background: linear-gradient(145deg, #191410 0%, #120f0c 100%); }

        .card-content {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 28px 24px;
          background: linear-gradient(0deg, rgba(10,8,5,0.85) 0%, transparent 55%);
        }

        .card-tag {
          font-size: 8px;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.7);
          margin-bottom: 8px;
        }

        .card-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 26px;
          font-weight: 300;
          letter-spacing: 0.06em;
          color: #e8dcc8;
          margin-bottom: 6px;
        }

        .card-desc {
          font-size: 11px;
          font-weight: 300;
          letter-spacing: 0.06em;
          color: rgba(232,220,200,0.4);
          line-height: 1.6;
        }

        .card-arrow {
          position: absolute;
          top: 24px;
          right: 24px;
          width: 32px;
          height: 32px;
          border: 1px solid rgba(200,169,110,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(200,169,110,0.4);
          transition: border-color 0.25s, color 0.25s, transform 0.25s;
        }

        .featured-card:hover .card-arrow {
          border-color: rgba(200,169,110,0.7);
          color: #c8a96e;
          transform: translate(2px, -2px);
        }

        /* ══ CATEGORIES STRIP ════════════════════════════════ */
        .categories-strip {
          padding: 0 80px 80px;
          display: flex;
          gap: 2px;
        }

        .cat-item {
          flex: 1;
          padding: 24px 20px;
          border: 1px solid rgba(200,169,110,0.1);
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: border-color 0.25s, background 0.25s;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .cat-item::before {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 1px;
          background: #c8a96e;
          transition: width 0.35s cubic-bezier(0.4,0,0.2,1);
        }

        .cat-item:hover { border-color: rgba(200,169,110,0.25); background: rgba(200,169,110,0.03); }
        .cat-item:hover::before { width: 100%; }

        .cat-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 18px;
          font-weight: 300;
          color: rgba(232,220,200,0.8);
          letter-spacing: 0.06em;
          transition: color 0.2s;
        }
        .cat-item:hover .cat-name { color: #e8dcc8; }

        .cat-count {
          font-size: 9px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.4);
        }

        /* ══ EDITORIAL BAND ══════════════════════════════════ */
        .editorial-band {
          position: relative;
          margin: 0 80px 80px;
          padding: 60px 72px;
          border: 1px solid rgba(200,169,110,0.12);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
        }

        .editorial-band::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(200,169,110,0.04), transparent 60%);
        }

        .editorial-text { position: relative; z-index: 1; }

        .editorial-overline {
          font-size: 8px;
          letter-spacing: 0.42em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.55);
          margin-bottom: 12px;
        }

        .editorial-headline {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(28px, 4vw, 48px);
          font-weight: 300;
          color: #e8dcc8;
          line-height: 1.15;
          letter-spacing: 0.02em;
        }

        .editorial-headline em { font-style: italic; color: #c8a96e; }

        .editorial-body {
          margin-top: 16px;
          font-size: 12px;
          font-weight: 300;
          letter-spacing: 0.08em;
          color: rgba(232,220,200,0.4);
          line-height: 1.9;
          max-width: 340px;
        }

        .editorial-cta { position: relative; z-index: 1; flex-shrink: 0; }

        /* ══ ANIMATIONS ══════════════════════════════════════ */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .anim-1 { animation: fadeUp 0.7s 0.1s both; }
        .anim-2 { animation: fadeUp 0.7s 0.2s both; }
        .anim-3 { animation: fadeUp 0.7s 0.3s both; }
        .anim-4 { animation: fadeUp 0.7s 0.4s both; }

        /* ══ RESPONSIVE ══════════════════════════════════════ */
        @media (max-width: 1100px) {
          .hero          { padding: 120px 48px 80px; }
          .section       { padding: 60px 48px; }
          .categories-strip { padding: 0 48px 60px; }
          .editorial-band   { margin: 0 48px 60px; padding: 48px; }
          .hero-rule         { right: 48px; }
          .scroll-hint       { left: 48px; }
          .featured-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 768px) {
          .hero          { padding: 100px 24px 60px; min-height: 80vh; }
          .section       { padding: 48px 24px; }
          .categories-strip { padding: 0 24px 48px; flex-wrap: wrap; }
          .cat-item      { flex: 1 1 calc(50% - 1px); }
          .editorial-band { margin: 0 24px 48px; padding: 36px 28px; flex-direction: column; align-items: flex-start; }
          .hero-rule     { display: none; }
          .scroll-hint   { left: 24px; }
          .hero-cta-row  { flex-wrap: wrap; }
        }

        @media (max-width: 520px) {
          .featured-grid { grid-template-columns: 1fr; }
          .cat-item      { flex: 1 1 100%; }
        }
      `}</style>

      <div className="home-root">

        {/* ── Hero ──────────────────────────────────────────── */}
        <section className="hero">
          <div className="hero-bg" />
          <WovenPattern opacity={0.07} />

          <p className="hero-eyebrow">
            {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
          </p>

          <h1 className="hero-greeting">
            <em>{greeting},</em>
            <span className="hero-name">
              {loading
                ? <span className="skeleton-name" />
                : firstName
                  ? firstName
                  : "Welcome"
              }
            </span>
          </h1>

          <p className="hero-sub">
            Your curated wardrobe awaits. Explore new arrivals, revisit your favourites, and discover what's trending this season.
          </p>

          <div className="hero-cta-row">
            <a href="/new" className="btn-primary">
              Shop New Arrivals
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M9 1l4 4-4 4M1 5h12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </a>
            <a href="/collections" className="btn-ghost">View Collections</a>
          </div>

          <div className="hero-rule">
            <span className="hero-rule-label">SS 2025 Collection</span>
          </div>

          <div className="scroll-hint">
            <div className="scroll-line" />
            Scroll to explore
          </div>
        </section>

        {/* ── Featured Grid ─────────────────────────────────── */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Shop by <em>Category</em></h2>
            <a href="/collections" className="section-link">View all →</a>
          </div>

          <div className="featured-grid">
            {FEATURED.map((item, i) => (
              <a
                key={item.id}
                href={`/${item.label.toLowerCase().replace(" ", "-")}`}
                className="featured-card"
                style={{ textDecoration: "none", animationDelay: `${0.1 * i}s` }}
              >
                <div className="featured-card-bg">
                  <WovenPattern opacity={0.18} />
                </div>
                <div className="card-content">
                  <span className="card-tag">{item.tag}</span>
                  <span className="card-title">{item.label}</span>
                  <span className="card-desc">{item.desc}</span>
                </div>
                <div className="card-arrow">
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                    <path d="M7 1l4 4-4 4M1 5h10" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ── Category Strip ────────────────────────────────── */}
        <div className="categories-strip">
          {CATEGORIES.map((cat) => (
            <a key={cat.label} href={`/category/${cat.label.toLowerCase()}`} className="cat-item">
              <span className="cat-name">{cat.label}</span>
              <span className="cat-count">{cat.count}</span>
            </a>
          ))}
        </div>

        {/* ── Editorial Band ────────────────────────────────── */}
        <div className="editorial-band">
          <WovenPattern opacity={0.1} />
          <div className="editorial-text">
            <p className="editorial-overline">The Drape Edit</p>
            <h3 className="editorial-headline">
              Dressed for the<br /><em>season ahead</em>
            </h3>
            <p className="editorial-body">
              Thoughtfully selected pieces from emerging and established designers. Every item chosen for longevity, craftsmanship, and quiet elegance.
            </p>
          </div>
          <div className="editorial-cta">
            <a href="/collections" className="btn-primary">
              Explore the Edit
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M9 1l4 4-4 4M1 5h12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </a>
          </div>
        </div>

      </div>
    </>
  );
}