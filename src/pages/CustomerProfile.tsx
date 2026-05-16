import { useState, useEffect } from "react";
import { User, Phone, Mail, Save, Loader2, CheckCircle } from "lucide-react";
import { useProfile } from "@/hooks/useProfile";

const initials = (name?: string | null) =>
  (name ?? "?").split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();

export default function ProfilePage() {
  const { profile, loading, error, updateProfile } = useProfile();

  const [fullName, setFullName] = useState("");
  const [phone,    setPhone]    = useState("");
  const [success,  setSuccess]  = useState(false);
  const [focused,  setFocused]  = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name ?? "");
      setPhone(profile.phone ?? "");
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(false);
    const result = await updateProfile(fullName, phone);
    if (result) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .pp-root {
          min-height: 100vh;
          background: #0d0b08;
          font-family: 'Jost', sans-serif;
          color: #e8dcc8;
          padding: 56px 64px 80px;
        }

        /* ── Header ─────────────────────────────── */
        .pp-eyebrow {
          font-size: 9px;
          letter-spacing: 0.42em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.5);
          margin-bottom: 8px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .pp-eyebrow::before {
          content: '';
          width: 24px; height: 1px;
          background: rgba(200,169,110,0.4);
        }
        .pp-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 300;
          color: #e8dcc8;
          line-height: 1;
          margin-bottom: 48px;
        }
        .pp-title em { font-style: italic; color: #c8a96e; }

        /* ── Grid ───────────────────────────────── */
        .pp-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 2px;
          max-width: 900px;
          animation: fadeUp 0.6s 0.1s both;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Left card ──────────────────────────── */
        .pp-card {
          background: linear-gradient(145deg, #1a1610, #131009);
          border: 1px solid rgba(200,169,110,0.12);
          padding: 36px 24px;
          position: relative;
        }
        .pp-card::before, .pp-card::after {
          content: '';
          position: absolute;
          width: 18px; height: 18px;
          border-color: rgba(200,169,110,0.28);
          border-style: solid;
        }
        .pp-card::before { top: 10px; left: 10px; border-width: 1px 0 0 1px; }
        .pp-card::after  { bottom: 10px; right: 10px; border-width: 0 1px 1px 0; }

        .pp-avatar-ring {
          width: 80px; height: 80px;
          border: 1px solid rgba(200,169,110,0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 18px;
        }
        .pp-avatar {
          width: 64px; height: 64px;
          border-radius: 50%;
          background: linear-gradient(135deg, #c8a96e, #8a6a3a);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22px;
          font-weight: 400;
          color: #0d0b08;
        }

        /* Skeleton */
        .sk {
          background: linear-gradient(90deg,
            rgba(200,169,110,0.07) 25%,
            rgba(200,169,110,0.13) 50%,
            rgba(200,169,110,0.07) 75%
          );
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          border-radius: 2px;
        }
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .pp-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 20px;
          font-weight: 400;
          color: #e8dcc8;
          text-align: center;
          margin-bottom: 4px;
        }
        .pp-email-text {
          font-size: 11px;
          letter-spacing: 0.06em;
          color: rgba(200,169,110,0.5);
          text-align: center;
          margin-bottom: 24px;
          word-break: break-all;
        }

        .pp-rule {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(200,169,110,0.15), transparent);
          margin-bottom: 20px;
        }

        .pp-info-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }
        .pp-info-icon {
          width: 26px; height: 26px;
          border: 1px solid rgba(200,169,110,0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(200,169,110,0.45);
          flex-shrink: 0;
        }
        .pp-info-label {
          font-size: 8px;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.4);
          margin-bottom: 2px;
        }
        .pp-info-value {
          font-size: 12px;
          font-weight: 300;
          color: rgba(232,220,200,0.65);
          letter-spacing: 0.04em;
        }

        .pp-badge {
          margin-top: 20px;
          padding: 9px 12px;
          border: 1px solid rgba(200,169,110,0.1);
          background: rgba(200,169,110,0.04);
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 9px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.5);
        }
        .pp-badge-dot {
          width: 5px; height: 5px;
          background: #c8a96e;
          transform: rotate(45deg);
          opacity: 0.6;
          flex-shrink: 0;
        }

        /* ── Right form panel ───────────────────── */
        .pp-form-panel {
          background: linear-gradient(145deg, #181410, #100e08);
          border: 1px solid rgba(200,169,110,0.1);
          padding: 40px 44px;
          position: relative;
        }
        .pp-form-panel::before {
          content: '';
          position: absolute;
          top: 0; left: 10%; right: 10%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(200,169,110,0.2), transparent);
        }

        .form-section-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 26px;
          font-weight: 300;
          color: #e8dcc8;
          margin-bottom: 6px;
        }
        .form-section-title em { font-style: italic; color: #c8a96e; }

        .form-section-sub {
          font-size: 11px;
          font-weight: 300;
          letter-spacing: 0.07em;
          color: rgba(232,220,200,0.3);
          line-height: 1.7;
          margin-bottom: 32px;
        }

        /* ── Fields ─────────────────────────────── */
        .field-group { margin-bottom: 24px; }

        .field-label {
          display: block;
          font-size: 9px;
          font-weight: 400;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          margin-bottom: 10px;
          transition: color 0.2s;
          color: rgba(200,169,110,0.6);
        }
        .field-label.active { color: rgba(200,169,110,1); }

        .field-wrap { position: relative; }

        .field-icon {
          position: absolute;
          left: 0; top: 50%;
          transform: translateY(-50%);
          color: rgba(200,169,110,0.25);
          pointer-events: none;
          transition: color 0.2s;
        }
        .field-wrap:focus-within .field-icon { color: rgba(200,169,110,0.6); }

        .field-input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(200,169,110,0.18);
          color: #e8dcc8;
          font-family: 'Jost', sans-serif;
          font-size: 14px;
          font-weight: 300;
          letter-spacing: 0.05em;
          padding: 10px 0 10px 26px;
          outline: none;
          caret-color: #c8a96e;
          transition: border-color 0.25s;
        }
        .field-input::placeholder { color: rgba(232,220,200,0.13); font-style: italic; }
        .field-input:focus { border-bottom-color: rgba(200,169,110,0.6); }
        .field-input[readonly] { opacity: 0.35; cursor: not-allowed; }
        .field-input:-webkit-autofill,
        .field-input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #100e08 inset;
          -webkit-text-fill-color: #e8dcc8;
        }

        .field-line {
          position: absolute;
          bottom: 0; left: 0;
          height: 1px; width: 0;
          background: linear-gradient(90deg, #c8a96e, #e8c87a);
          transition: width 0.35s cubic-bezier(0.4,0,0.2,1);
        }
        .field-input:focus ~ .field-line { width: 100%; }

        .field-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
        }

        /* ── Alerts ─────────────────────────────── */
        .alert {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 14px;
          font-size: 12px;
          letter-spacing: 0.04em;
          font-weight: 300;
          margin-bottom: 20px;
          animation: slideIn 0.25s ease;
        }
        .alert-error {
          border: 1px solid rgba(200,80,70,0.3);
          border-left: 2px solid rgba(200,80,70,0.7);
          background: rgba(200,80,70,0.06);
          color: #c87a70;
        }
        .alert-success {
          border: 1px solid rgba(100,180,100,0.25);
          border-left: 2px solid rgba(100,180,100,0.55);
          background: rgba(100,180,100,0.05);
          color: rgba(140,200,140,0.85);
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Form footer ────────────────────────── */
        .form-footer {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-top: 32px;
          padding-top: 28px;
          border-top: 1px solid rgba(200,169,110,0.08);
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 28px;
          background: linear-gradient(135deg, #c8a96e, #a8874e);
          border: none;
          cursor: pointer;
          font-family: 'Jost', sans-serif;
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: #0d0b08;
          position: relative;
          overflow: hidden;
          transition: transform 0.15s, opacity 0.2s;
        }
        .btn-primary::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .btn-primary:hover:not(:disabled) { transform: translateY(-1px); }
        .btn-primary:hover:not(:disabled)::before { opacity: 1; }
        .btn-primary:disabled { opacity: 0.55; cursor: not-allowed; }

        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── Responsive ─────────────────────────── */
        @media (max-width: 860px) {
          .pp-root { padding: 40px 32px 60px; }
          .pp-grid { grid-template-columns: 1fr; max-width: 100%; }
          .pp-form-panel { padding: 32px 28px; }
        }
        @media (max-width: 520px) {
          .pp-root { padding: 32px 16px 48px; }
          .field-row-2 { grid-template-columns: 1fr; gap: 0; }
          .pp-form-panel { padding: 24px 20px; }
          .form-footer { flex-direction: column; align-items: stretch; }
          .btn-primary { justify-content: center; }
        }
      `}</style>

      <div className="pp-root">
        <p className="pp-eyebrow">My Account</p>
        <h1 className="pp-title">Your <em>Profile</em></h1>

        <div className="pp-grid">

          {/* ── Left: info card ─────────────────── */}
          <div className="pp-card">
            <div className="pp-avatar-ring">
              <div className="pp-avatar">
                {loading ? "…" : initials(profile?.full_name)}
              </div>
            </div>

            {loading ? (
              <>
                <div className="sk" style={{ height: 16, width: 120, margin: "0 auto 6px" }} />
                <div className="sk" style={{ height: 11, width: 160, margin: "0 auto 24px" }} />
              </>
            ) : (
              <>
                <div className="pp-name">{profile?.full_name ?? "—"}</div>
                <div className="pp-email-text">{profile?.email ?? "—"}</div>
              </>
            )}

            <div className="pp-rule" />

            <div className="pp-info-row">
              <div className="pp-info-icon"><Mail size={12} strokeWidth={1.5} /></div>
              <div>
                <div className="pp-info-label">Email</div>
                <div className="pp-info-value">
                  {loading
                    ? <span className="sk" style={{ display: "inline-block", width: 140, height: 11 }} />
                    : profile?.email ?? "—"
                  }
                </div>
              </div>
            </div>

            <div className="pp-info-row">
              <div className="pp-info-icon"><Phone size={12} strokeWidth={1.5} /></div>
              <div>
                <div className="pp-info-label">Phone</div>
                <div className="pp-info-value">
                  {loading
                    ? <span className="sk" style={{ display: "inline-block", width: 100, height: 11 }} />
                    : profile?.phone ?? "Not set"
                  }
                </div>
              </div>
            </div>

            <div className="pp-info-row">
              <div className="pp-info-icon"><User size={12} strokeWidth={1.5} /></div>
              <div>
                <div className="pp-info-label">Member Since</div>
                <div className="pp-info-value">
                  {loading
                    ? <span className="sk" style={{ display: "inline-block", width: 80, height: 11 }} />
                    : profile?.created_at
                      ? new Date(profile.created_at).toLocaleDateString("en-GB", { month: "long", year: "numeric" })
                      : "—"
                  }
                </div>
              </div>
            </div>

            <div className="pp-badge">
              <div className="pp-badge-dot" />
              Drape Member
            </div>
          </div>

          {/* ── Right: edit form ────────────────── */}
          <div className="pp-form-panel">
            <h2 className="form-section-title">Personal <em>Information</em></h2>
            <p className="form-section-sub">
              Update your display name and contact number. Your email address cannot be changed.
            </p>

            {error   && <div className="alert alert-error">{error}</div>}
            {success && (
              <div className="alert alert-success">
                <CheckCircle size={13} />
                Profile updated successfully
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="field-row-2">
                <div className="field-group">
                  <label className={`field-label ${focused === "name" ? "active" : ""}`}>
                    Full Name
                  </label>
                  <div className="field-wrap">
                    <User size={13} className="field-icon" strokeWidth={1.5} />
                    <input
                      className="field-input"
                      placeholder="Your full name"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                    />
                    <div className="field-line" />
                  </div>
                </div>

                <div className="field-group">
                  <label className={`field-label ${focused === "phone" ? "active" : ""}`}>
                    Phone Number
                  </label>
                  <div className="field-wrap">
                    <Phone size={13} className="field-icon" strokeWidth={1.5} />
                    <input
                      type="tel"
                      className="field-input"
                      placeholder="+977 98XXXXXXXX"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      onFocus={() => setFocused("phone")}
                      onBlur={() => setFocused(null)}
                    />
                    <div className="field-line" />
                  </div>
                </div>
              </div>

              {/* Email — read only */}
              <div className="field-group">
                <label className="field-label">Email Address</label>
                <div className="field-wrap">
                  <Mail size={13} className="field-icon" strokeWidth={1.5} />
                  <input
                    className="field-input"
                    value={profile?.email ?? ""}
                    readOnly
                  />
                  <div className="field-line" />
                </div>
              </div>

              <div className="form-footer">
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading
                    ? <><Loader2 size={13} className="spin" /> Saving…</>
                    : <><Save size={13} /> Save Changes</>
                  }
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </>
  );
}