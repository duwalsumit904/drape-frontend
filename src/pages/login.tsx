import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

// ─── Animated fabric thread SVG background ────────────────────────────────
function FabricBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="threads"
          x="0"
          y="0"
          width="60"
          height="60"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(15)"
        >
          <line x1="0" y1="0" x2="0" y2="60" stroke="#c8b89a" strokeWidth="0.4" opacity="0.35" />
          <line x1="20" y1="0" x2="20" y2="60" stroke="#c8b89a" strokeWidth="0.2" opacity="0.2" />
          <line x1="40" y1="0" x2="40" y2="60" stroke="#c8b89a" strokeWidth="0.4" opacity="0.35" />
          <line x1="0" y1="0" x2="60" y2="0" stroke="#b5a48a" strokeWidth="0.3" opacity="0.25" />
          <line x1="0" y1="30" x2="60" y2="30" stroke="#b5a48a" strokeWidth="0.2" opacity="0.18" />
        </pattern>
        <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#1a1410" stopOpacity="0" />
          <stop offset="100%" stopColor="#0d0b08" stopOpacity="0.85" />
        </radialGradient>
        <linearGradient id="sheen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2a2018" />
          <stop offset="40%" stopColor="#1e1810" />
          <stop offset="100%" stopColor="#130f0a" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#sheen)" />
      <rect width="100%" height="100%" fill="url(#threads)" />
      <rect width="100%" height="100%" fill="url(#vignette)" />
    </svg>
  );
}

// ─── Floating decorative stitch marks ─────────────────────────────────────
function StitchAccent({
  x,
  y,
  rotate = 0,
  opacity = 0.3,
}: {
  x: string;
  y: string;
  rotate?: number;
  opacity?: number;
}) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{ left: x, top: y, transform: `rotate(${rotate}deg)`, opacity }}
    >
      <svg width="48" height="8" viewBox="0 0 48 8">
        {[0, 8, 16, 24, 32, 40].map((cx) => (
          <ellipse key={cx} cx={cx + 4} cy="4" rx="2.5" ry="1.2" fill="none" stroke="#c8a96e" strokeWidth="0.8" />
        ))}
        <line x1="0" y1="4" x2="48" y2="4" stroke="#c8a96e" strokeWidth="0.4" strokeDasharray="3 5" />
      </svg>
    </div>
  );
}

export default function LoginPage() {
  const { login, loading, error } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  // Subtle card tilt on mouse move
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const handleMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(1200px) rotateY(${dx * 3}deg) rotateX(${-dy * 2}deg)`;
    };
    const handleLeave = () => {
      card.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
    };
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  const onSubmit = (data: LoginFormData) => {
    login(data.email, data.password);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .drape-root {
          font-family: 'Jost', sans-serif;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #0d0b08;
          position: relative;
          overflow: hidden;
        }

        /* ── Card ─────────────────────────────── */
        .drape-card {
          position: relative;
          z-index: 10;
          width: min(440px, calc(100vw - 32px));
          transition: transform 0.12s ease-out;
          will-change: transform;
        }

        .card-inner {
          background: linear-gradient(145deg, #1e1a13 0%, #161209 60%, #1b1610 100%);
          border: 1px solid rgba(200, 169, 110, 0.18);
          border-radius: 2px;
          padding: 52px 44px 44px;
          position: relative;
          overflow: hidden;
          box-shadow:
            0 0 0 1px rgba(255,255,255,0.03) inset,
            0 40px 80px rgba(0,0,0,0.7),
            0 8px 32px rgba(0,0,0,0.5);
        }

        /* Corner accents */
        .card-inner::before,
        .card-inner::after {
          content: '';
          position: absolute;
          width: 32px;
          height: 32px;
          border-color: rgba(200, 169, 110, 0.45);
          border-style: solid;
        }
        .card-inner::before {
          top: 16px; left: 16px;
          border-width: 1px 0 0 1px;
        }
        .card-inner::after {
          bottom: 16px; right: 16px;
          border-width: 0 1px 1px 0;
        }

        /* Top sheen line */
        .card-sheen {
          position: absolute;
          top: 0; left: 10%; right: 10%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(200,169,110,0.6), transparent);
        }

        /* ── Logo ─────────────────────────────── */
        .drape-logo {
          text-align: center;
          margin-bottom: 36px;
        }

        .drape-logotype {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 42px;
          font-weight: 300;
          letter-spacing: 0.28em;
          color: #e8dcc8;
          line-height: 1;
          text-transform: uppercase;
        }

        .drape-tagline {
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 0.35em;
          color: rgba(200, 169, 110, 0.7);
          text-transform: uppercase;
          margin-top: 8px;
        }

        .logo-rule {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 14px;
        }
        .logo-rule::before,
        .logo-rule::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(200,169,110,0.35));
        }
        .logo-rule::after {
          background: linear-gradient(270deg, transparent, rgba(200,169,110,0.35));
        }
        .logo-diamond {
          width: 5px; height: 5px;
          background: rgba(200,169,110,0.6);
          transform: rotate(45deg);
          flex-shrink: 0;
        }

        /* ── Section title ────────────────────── */
        .section-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 13px;
          font-weight: 400;
          font-style: italic;
          color: rgba(232, 220, 200, 0.5);
          letter-spacing: 0.12em;
          text-align: center;
          margin-bottom: 28px;
        }

        /* ── Form ─────────────────────────────── */
        .field-group {
          margin-bottom: 20px;
        }

        .field-label {
          display: block;
          font-size: 9px;
          font-weight: 400;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: rgba(200, 169, 110, 0.65);
          margin-bottom: 8px;
          transition: color 0.2s;
        }

        .field-label.active {
          color: rgba(200, 169, 110, 1);
        }

        .field-wrap {
          position: relative;
        }

        .field-input {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: none;
          border-bottom: 1px solid rgba(200,169,110,0.2);
          color: #e8dcc8;
          font-family: 'Jost', sans-serif;
          font-size: 14px;
          font-weight: 300;
          letter-spacing: 0.06em;
          padding: 10px 0;
          outline: none;
          transition: border-color 0.25s, background 0.25s;
          caret-color: #c8a96e;
        }

        .field-input::placeholder {
          color: rgba(232, 220, 200, 0.15);
          font-style: italic;
        }

        .field-input:focus {
          border-bottom-color: rgba(200,169,110,0.75);
          background: rgba(200,169,110,0.03);
        }

        .field-input:-webkit-autofill,
        .field-input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #1b1610 inset;
          -webkit-text-fill-color: #e8dcc8;
        }

        /* Animated underline */
        .field-line {
          position: absolute;
          bottom: 0; left: 0;
          height: 1px;
          width: 0;
          background: linear-gradient(90deg, #c8a96e, #e8c87a);
          transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .field-input:focus ~ .field-line {
          width: 100%;
        }

        .eye-btn {
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: rgba(200,169,110,0.4);
          padding: 4px;
          transition: color 0.2s;
          display: flex;
          align-items: center;
        }
        .eye-btn:hover { color: rgba(200,169,110,0.85); }

        .field-error {
          font-size: 10px;
          letter-spacing: 0.08em;
          color: #c87a6e;
          margin-top: 6px;
          font-weight: 300;
        }

        /* ── Options row ──────────────────────── */
        .options-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin: 20px 0 32px;
        }

        .remember-label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .remember-box {
          width: 13px;
          height: 13px;
          border: 1px solid rgba(200,169,110,0.35);
          background: transparent;
          appearance: none;
          cursor: pointer;
          position: relative;
          transition: border-color 0.2s;
          flex-shrink: 0;
          border-radius: 0;
        }
        .remember-box:checked {
          border-color: rgba(200,169,110,0.75);
          background: rgba(200,169,110,0.12);
        }
        .remember-box:checked::after {
          content: '';
          position: absolute;
          inset: 2px;
          background: #c8a96e;
          clip-path: polygon(14% 44%, 0 57%, 35% 100%, 100% 14%, 82% 0%, 35% 72%);
        }

        .remember-text, .forgot-link {
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-weight: 300;
        }
        .remember-text { color: rgba(232,220,200,0.4); }

        .forgot-link {
          color: rgba(200,169,110,0.55);
          text-decoration: none;
          transition: color 0.2s;
        }
        .forgot-link:hover { color: rgba(200,169,110,1); }

        /* ── Submit ───────────────────────────── */
        .submit-btn {
          width: 100%;
          padding: 15px 24px;
          background: linear-gradient(135deg, #c8a96e 0%, #a8874e 100%);
          border: none;
          cursor: pointer;
          font-family: 'Jost', sans-serif;
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0.38em;
          text-transform: uppercase;
          color: #0d0b08;
          position: relative;
          overflow: hidden;
          transition: opacity 0.2s, transform 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }

        .submit-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .submit-btn:hover:not(:disabled)::before { opacity: 1; }
        .submit-btn:hover:not(:disabled) { transform: translateY(-1px); }
        .submit-btn:active:not(:disabled) { transform: translateY(0); }
        .submit-btn:disabled { opacity: 0.65; cursor: not-allowed; }

        /* ── Error alert ──────────────────────── */
        .api-error {
          margin-bottom: 20px;
          padding: 11px 14px;
          border: 1px solid rgba(200, 80, 70, 0.3);
          border-left: 2px solid rgba(200, 80, 70, 0.7);
          background: rgba(200, 80, 70, 0.06);
          font-size: 11px;
          letter-spacing: 0.05em;
          color: #c87a70;
          font-weight: 300;
          animation: slideIn 0.25s ease;
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Footer ───────────────────────────── */
        .card-footer {
          margin-top: 28px;
          text-align: center;
        }
        .card-footer p {
          font-size: 10px;
          letter-spacing: 0.18em;
          color: rgba(232,220,200,0.3);
          text-transform: uppercase;
          font-weight: 300;
        }
        .card-footer a {
          color: rgba(200,169,110,0.7);
          text-decoration: none;
          transition: color 0.2s;
          margin-left: 6px;
        }
        .card-footer a:hover { color: rgba(200,169,110,1); }

        /* ── Ambient glows ────────────────────── */
        .glow-tl {
          position: absolute;
          top: -120px; left: -80px;
          width: 360px; height: 360px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .glow-br {
          position: absolute;
          bottom: -100px; right: -60px;
          width: 280px; height: 280px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(180,140,80,0.05) 0%, transparent 70%);
          pointer-events: none;
        }

        /* ── Entry animation ──────────────────── */
        @keyframes rise {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .drape-card { animation: rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) both; }

        /* ── Responsive ───────────────────────── */
        @media (max-width: 480px) {
          .card-inner { padding: 40px 28px 36px; }
          .drape-logotype { font-size: 34px; }
        }
      `}</style>

      <div className="drape-root">
        <FabricBackground />

        {/* Scattered stitch accents */}
        <StitchAccent x="8%" y="15%" rotate={-12} opacity={0.18} />
        <StitchAccent x="75%" y="8%" rotate={20} opacity={0.14} />
        <StitchAccent x="82%" y="78%" rotate={-8} opacity={0.16} />
        <StitchAccent x="5%" y="82%" rotate={15} opacity={0.12} />

        <div ref={cardRef} className="drape-card">
          <div className="card-inner">
            <div className="card-sheen" />
            <div className="glow-tl" />
            <div className="glow-br" />

            {/* Logo */}
            <div className="drape-logo">
              <div className="drape-logotype">Drape</div>
              <div className="logo-rule">
                <div className="logo-diamond" />
              </div>
              <div className="drape-tagline">Curated Fashion &amp; Style</div>
            </div>

            <p className="section-title">Sign in to your wardrobe</p>

            {/* API error */}
            {error && <div className="api-error">{error}</div>}

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              {/* Email */}
              <div className="field-group">
                <label
                  className={`field-label ${focused === "email" ? "active" : ""}`}
                  htmlFor="email"
                >
                  Email Address
                </label>
                <div className="field-wrap">
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="field-input"
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    {...register("email")}
                  />
                  <div className="field-line" />
                </div>
                {errors.email && (
                  <p className="field-error">{errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div className="field-group">
                <label
                  className={`field-label ${focused === "password" ? "active" : ""}`}
                  htmlFor="password"
                >
                  Password
                </label>
                <div className="field-wrap">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="field-input"
                    style={{ paddingRight: "28px" }}
                    onFocus={() => setFocused("password")}
                    onBlur={() => setFocused(null)}
                    {...register("password")}
                  />
                  <div className="field-line" />
                  <button
                    type="button"
                    className="eye-btn"
                    onClick={() => setShowPassword((v) => !v)}
                    tabIndex={-1}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="field-error">{errors.password.message}</p>
                )}
              </div>

              {/* Options row */}
              <div className="options-row">
                <label className="remember-label">
                  <input type="checkbox" className="remember-box" />
                  <span className="remember-text">Remember me</span>
                </label>
                <a href="/forgot-password" className="forgot-link">
                  Forgot password?
                </a>
              </div>

              {/* Submit */}
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 size={14} style={{ animation: "spin 1s linear infinite" }} />
                    <span>Signing In</span>
                  </>
                ) : (
                  <>
                    <span>Enter Collection</span>
                    <ArrowRight size={13} />
                  </>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="card-footer">
              <p>
                New to Drape?
                 <Link to="/register">
      Create an account
    </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}