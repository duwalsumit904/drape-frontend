import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, CheckCircle, ChevronDown, ArrowLeft } from "lucide-react";
import { useEmployee } from "@/hooks/useEmployee";

/* ── Role config ────────────────────────────────────────── */
const ROLES = [
  { value: "admin",     label: "Admin",     desc: "Full system access"         },
  { value: "manager",   label: "Manager",   desc: "Manage staff & orders"      },
  { value: "support",   label: "Support",   desc: "Customer-facing operations" },
  { value: "view_only", label: "View Only", desc: "Read-only access"           },
] as const;

type RoleValue = (typeof ROLES)[number]["value"];

const DEPARTMENTS = [
  "Fashion", "Operations", "Marketing",
  "Customer Service", "Logistics", "Finance",
];

/* ── Role card ──────────────────────────────────────────── */
function RoleCard({
  role, selected, onClick,
}: {
  role: (typeof ROLES)[number];
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`role-card ${selected ? "selected" : ""}`}
      onClick={onClick}
    >
      <span className="role-card-label">{role.label}</span>
      <span className="role-card-desc">{role.desc}</span>
      <span className="role-card-check" aria-hidden>✦</span>
    </button>
  );
}

/* ── Field wrapper ──────────────────────────────────────── */
function Field({
  label, hint, error, children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="field-group">
      <div className="field-label-row">
        <span className="field-label">{label}</span>
        {hint  && <span className="field-hint">{hint}</span>}
        {error && <span className="field-error">{error}</span>}
      </div>
      {children}
    </div>
  );
}

/* ── Main component ─────────────────────────────────────── */
export default function CreateEmployeePage() {
  const navigate = useNavigate();
  const { createEmployee, loading, error } = useEmployee();

  const [fullName,   setFullName]   = useState("");
  const [email,      setEmail]      = useState("");
  const [password,   setPassword]   = useState("");
  const [role,       setRole]       = useState<RoleValue | "">("");
  const [department, setDepartment] = useState("");
  const [deptOpen,   setDeptOpen]   = useState(false);
  const [success,    setSuccess]    = useState<{ name: string; role: string } | null>(null);

  // Local validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) e.fullName = "Full name is required";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email";
    if (password.length < 8) e.password = "Password must be at least 8 characters";
    if (!role) e.role = "Please select a role";
    return e;
  };

  const resetForm = () => {
    setFullName(""); setEmail(""); setPassword("");
    setRole(""); setDepartment(""); setErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});

    try {
      await createEmployee({
        email,
        password,
        full_name: fullName,
        role: role as RoleValue,
        department: department || undefined,
      });
      setSuccess({ name: fullName, role });
      resetForm();
    } catch {
      // error is surfaced via useEmployee's error state
    }
  };

  /* ── Success screen ─────────────────────────────────────── */
  if (success) {
    return (
      <>
        <Styles />
        <div className="ce-root">
          <div className="ce-success-wrap">
            <div className="ce-success-card">
              <div className="success-icon-ring">
                <CheckCircle size={28} strokeWidth={1.5} />
              </div>
              <h2 className="success-title">Employee Created</h2>
              <p className="success-name">{success.name}</p>
              <p className="success-role">
                {ROLES.find(r => r.value === success.role)?.label}
              </p>
              <div className="success-actions">
                <button className="btn-primary" onClick={() => setSuccess(null)}>
                  Add Another
                </button>
                <button className="btn-ghost" onClick={() => navigate("/employee")}>
                  Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  /* ── Form ────────────────────────────────────────────────── */
  return (
    <>
      <Styles />
      <div className="ce-root">

        {/* Header */}
        <div className="ce-header">
          <button className="back-btn" type="button" onClick={() => navigate(-1)}>
            <ArrowLeft size={14} />
            <span>Back</span>
          </button>
          <p className="ce-eyebrow">Employee Portal</p>
          <h1 className="ce-title">New <em>Employee</em></h1>
        </div>

        <form className="ce-form" onSubmit={handleSubmit} noValidate>

          {/* API error */}
          {error && <div className="api-error">{error}</div>}

          {/* Row 1 — Name + Email */}
          <div className="field-row">
            <Field label="Full Name" error={errors.fullName}>
              <input
                className={`field-input ${errors.fullName ? "invalid" : ""}`}
                placeholder="e.g. Priya Sharma"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
              />
            </Field>

            <Field label="Email Address" error={errors.email}>
              <input
                type="email"
                className={`field-input ${errors.email ? "invalid" : ""}`}
                placeholder="priya@drape.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </Field>
          </div>

          {/* Row 2 — Password + Department */}
          <div className="field-row">
            <Field label="Password" error={errors.password}>
              <input
                type="password"
                className={`field-input ${errors.password ? "invalid" : ""}`}
                placeholder="Min. 8 characters"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </Field>

            <Field label="Department" hint="Optional">
              <div className="custom-select-wrap">
                <button
                  type="button"
                  className="custom-select-btn"
                  onClick={() => setDeptOpen(v => !v)}
                >
                  <span style={{ color: department ? "#e8dcc8" : "rgba(232,220,200,0.2)" }}>
                    {department || "Select department…"}
                  </span>
                  <ChevronDown
                    size={13}
                    style={{
                      color: "rgba(200,169,110,0.5)",
                      transform: deptOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                      flexShrink: 0,
                    }}
                  />
                </button>
                {deptOpen && (
                  <div className="custom-select-dropdown">
                    {DEPARTMENTS.map(d => (
                      <button
                        key={d}
                        type="button"
                        className={`select-option ${department === d ? "active" : ""}`}
                        onClick={() => { setDepartment(d); setDeptOpen(false); }}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </Field>
          </div>

          {/* Role cards */}
          <div className="field-group">
            <div className="field-label-row">
              <span className="field-label">Role & Permissions</span>
              {errors.role && <span className="field-error">{errors.role}</span>}
            </div>
            <div className="role-grid">
              {ROLES.map(r => (
                <RoleCard
                  key={r.value}
                  role={r}
                  selected={role === r.value}
                  onClick={() => { setRole(r.value); setErrors(p => ({ ...p, role: "" })); }}
                />
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="form-footer">
            <button type="button" className="btn-ghost" onClick={() => navigate(-1)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading
                ? <><Loader2 size={13} className="spin" /> Creating…</>
                : "Create Employee"
              }
            </button>
          </div>

        </form>
      </div>
    </>
  );
}

/* ── Styles ──────────────────────────────────────────────── */
function Styles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');

      .ce-root {
        min-height: 100vh;
        background: #0d0b08;
        font-family: 'Jost', sans-serif;
        color: #e8dcc8;
        padding: 48px 80px 80px;
      }

      /* ── Header ─────────────────────── */
      .ce-header { margin-bottom: 40px; }

      .back-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: none; border: none;
        cursor: pointer;
        font-family: 'Jost', sans-serif;
        font-size: 10px;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: rgba(200,169,110,0.5);
        padding: 0;
        margin-bottom: 16px;
        transition: color 0.2s;
      }
      .back-btn:hover { color: #c8a96e; }

      .ce-eyebrow {
        font-size: 9px;
        letter-spacing: 0.42em;
        text-transform: uppercase;
        color: rgba(200,169,110,0.5);
        margin-bottom: 8px;
      }

      .ce-title {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: clamp(36px, 5vw, 52px);
        font-weight: 300;
        color: #e8dcc8;
        line-height: 1;
        letter-spacing: 0.02em;
      }
      .ce-title em { font-style: italic; color: #c8a96e; }

      /* ── Form card ──────────────────── */
      .ce-form {
        background: linear-gradient(145deg, #1a1610 0%, #131009 100%);
        border: 1px solid rgba(200,169,110,0.12);
        padding: 48px;
        max-width: 860px;
        position: relative;
      }
      .ce-form::before,
      .ce-form::after {
        content: '';
        position: absolute;
        width: 24px; height: 24px;
        border-color: rgba(200,169,110,0.3);
        border-style: solid;
      }
      .ce-form::before { top: 12px; left: 12px; border-width: 1px 0 0 1px; }
      .ce-form::after  { bottom: 12px; right: 12px; border-width: 0 1px 1px 0; }

      /* ── Layout ─────────────────────── */
      .field-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 28px;
        margin-bottom: 28px;
      }
      .field-group { display: flex; flex-direction: column; gap: 10px; }
      .field-label-row { display: flex; align-items: baseline; gap: 10px; }
      .field-label {
        font-size: 9px;
        font-weight: 400;
        letter-spacing: 0.3em;
        text-transform: uppercase;
        color: rgba(200,169,110,0.65);
      }
      .field-hint {
        font-size: 9px;
        letter-spacing: 0.18em;
        color: rgba(232,220,200,0.25);
        text-transform: uppercase;
      }
      .field-error {
        font-size: 10px;
        letter-spacing: 0.06em;
        color: #c87a6e;
        margin-left: auto;
      }

      /* ── Inputs ─────────────────────── */
      .field-input {
        width: 100%;
        background: rgba(255,255,255,0.02);
        border: 1px solid rgba(200,169,110,0.12);
        border-bottom: 1px solid rgba(200,169,110,0.25);
        color: #e8dcc8;
        font-family: 'Jost', sans-serif;
        font-size: 14px;
        font-weight: 300;
        letter-spacing: 0.04em;
        padding: 12px 14px;
        outline: none;
        transition: border-color 0.25s, background 0.25s;
        caret-color: #c8a96e;
        border-radius: 0;
      }
      .field-input::placeholder { color: rgba(232,220,200,0.15); font-style: italic; }
      .field-input:focus { border-color: rgba(200,169,110,0.45); background: rgba(200,169,110,0.03); }
      .field-input.invalid { border-color: rgba(200,100,90,0.5); }
      .field-input:-webkit-autofill,
      .field-input:-webkit-autofill:focus {
        -webkit-box-shadow: 0 0 0 1000px #131009 inset;
        -webkit-text-fill-color: #e8dcc8;
      }

      /* ── Custom select ──────────────── */
      .custom-select-wrap { position: relative; }
      .custom-select-btn {
        width: 100%;
        background: rgba(255,255,255,0.02);
        border: 1px solid rgba(200,169,110,0.12);
        border-bottom: 1px solid rgba(200,169,110,0.25);
        color: #e8dcc8;
        font-family: 'Jost', sans-serif;
        font-size: 14px;
        font-weight: 300;
        letter-spacing: 0.04em;
        padding: 12px 14px;
        outline: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        text-align: left;
        transition: border-color 0.25s, background 0.25s;
        border-radius: 0;
      }
      .custom-select-btn:hover { border-color: rgba(200,169,110,0.35); background: rgba(200,169,110,0.03); }
      .custom-select-dropdown {
        position: absolute;
        top: calc(100% + 2px);
        left: 0; right: 0;
        background: #1a1610;
        border: 1px solid rgba(200,169,110,0.18);
        z-index: 50;
        animation: dropIn 0.18s ease;
        box-shadow: 0 12px 40px rgba(0,0,0,0.6);
      }
      @keyframes dropIn {
        from { opacity: 0; transform: translateY(-6px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .select-option {
        width: 100%;
        background: none; border: none;
        padding: 11px 14px;
        font-family: 'Jost', sans-serif;
        font-size: 13px;
        font-weight: 300;
        letter-spacing: 0.04em;
        color: rgba(232,220,200,0.6);
        cursor: pointer;
        text-align: left;
        transition: background 0.15s, color 0.15s;
        border-bottom: 1px solid rgba(200,169,110,0.06);
      }
      .select-option:last-child { border-bottom: none; }
      .select-option:hover { background: rgba(200,169,110,0.06); color: #e8dcc8; }
      .select-option.active { color: #c8a96e; background: rgba(200,169,110,0.08); }

      /* ── Role cards ─────────────────── */
      .role-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 2px;
      }
      .role-card {
        position: relative;
        background: rgba(255,255,255,0.02);
        border: 1px solid rgba(200,169,110,0.1);
        padding: 20px 16px;
        cursor: pointer;
        text-align: left;
        display: flex;
        flex-direction: column;
        gap: 6px;
        transition: border-color 0.2s, background 0.2s;
        border-radius: 0;
        overflow: hidden;
      }
      .role-card::before {
        content: '';
        position: absolute;
        bottom: 0; left: 0;
        width: 0; height: 1px;
        background: #c8a96e;
        transition: width 0.3s cubic-bezier(0.4,0,0.2,1);
      }
      .role-card:hover { border-color: rgba(200,169,110,0.25); background: rgba(200,169,110,0.03); }
      .role-card:hover::before { width: 100%; }
      .role-card.selected { border-color: rgba(200,169,110,0.5); background: rgba(200,169,110,0.07); }
      .role-card.selected::before { width: 100%; }
      .role-card-label {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 18px;
        font-weight: 400;
        letter-spacing: 0.04em;
        color: rgba(232,220,200,0.8);
        transition: color 0.2s;
      }
      .role-card.selected .role-card-label { color: #e8dcc8; }
      .role-card-desc {
        font-size: 10px;
        font-weight: 300;
        letter-spacing: 0.06em;
        color: rgba(232,220,200,0.3);
        line-height: 1.5;
      }
      .role-card-check {
        position: absolute;
        top: 12px; right: 14px;
        font-size: 10px;
        color: #c8a96e;
        opacity: 0;
        transition: opacity 0.2s;
      }
      .role-card.selected .role-card-check { opacity: 1; }

      /* ── Footer ─────────────────────── */
      .form-footer {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 20px;
        margin-top: 40px;
        padding-top: 32px;
        border-top: 1px solid rgba(200,169,110,0.1);
      }
      .btn-primary {
        padding: 13px 32px;
        background: linear-gradient(135deg, #c8a96e, #a8874e);
        border: none;
        cursor: pointer;
        font-family: 'Jost', sans-serif;
        font-size: 10px;
        font-weight: 400;
        letter-spacing: 0.32em;
        text-transform: uppercase;
        color: #0d0b08;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        transition: opacity 0.2s, transform 0.15s;
        position: relative;
        overflow: hidden;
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
      .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
      .btn-ghost {
        background: none; border: none;
        cursor: pointer;
        font-family: 'Jost', sans-serif;
        font-size: 10px;
        font-weight: 300;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: rgba(200,169,110,0.5);
        border-bottom: 1px solid rgba(200,169,110,0.2);
        padding-bottom: 2px;
        transition: color 0.2s, border-color 0.2s;
      }
      .btn-ghost:hover { color: #c8a96e; border-color: rgba(200,169,110,0.55); }

      /* ── API error ──────────────────── */
      .api-error {
        margin-bottom: 28px;
        padding: 12px 16px;
        border: 1px solid rgba(200,80,70,0.3);
        border-left: 2px solid rgba(200,80,70,0.7);
        background: rgba(200,80,70,0.06);
        font-size: 12px;
        letter-spacing: 0.05em;
        color: #c87a70;
        font-weight: 300;
        animation: slideIn 0.25s ease;
      }
      @keyframes slideIn {
        from { opacity: 0; transform: translateY(-6px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      /* ── Success ────────────────────── */
      .ce-success-wrap {
        min-height: 80vh;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ce-success-card {
        text-align: center;
        padding: 64px 72px;
        background: linear-gradient(145deg, #1a1610, #131009);
        border: 1px solid rgba(200,169,110,0.15);
        position: relative;
        animation: fadeUp 0.6s ease both;
      }
      .ce-success-card::before,
      .ce-success-card::after {
        content: '';
        position: absolute;
        width: 24px; height: 24px;
        border-color: rgba(200,169,110,0.3);
        border-style: solid;
      }
      .ce-success-card::before { top: 12px; left: 12px; border-width: 1px 0 0 1px; }
      .ce-success-card::after  { bottom: 12px; right: 12px; border-width: 0 1px 1px 0; }
      .success-icon-ring {
        width: 64px; height: 64px;
        border: 1px solid rgba(200,169,110,0.3);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 24px;
        color: #c8a96e;
      }
      .success-title {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 32px;
        font-weight: 300;
        color: #e8dcc8;
        letter-spacing: 0.06em;
        margin-bottom: 16px;
      }
      .success-name {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 22px;
        font-style: italic;
        color: #c8a96e;
        margin-bottom: 4px;
      }
      .success-role {
        font-size: 10px;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: rgba(232,220,200,0.35);
        margin-bottom: 36px;
      }
      .success-actions { display: flex; gap: 20px; justify-content: center; align-items: center; }

      /* ── Utils ──────────────────────── */
      .spin { animation: spin 1s linear infinite; }
      @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

      /* ── Responsive ─────────────────── */
      @media (max-width: 900px) {
        .ce-root { padding: 32px 32px 60px; }
        .ce-form { padding: 36px 28px; }
        .field-row { grid-template-columns: 1fr; gap: 20px; }
        .role-grid { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-width: 520px) {
        .ce-root { padding: 24px 16px 48px; }
        .ce-form { padding: 28px 20px; }
        .role-grid { grid-template-columns: 1fr 1fr; }
        .form-footer { flex-direction: column-reverse; align-items: stretch; }
        .btn-primary, .btn-ghost { text-align: center; justify-content: center; }
        .ce-success-card { padding: 48px 28px; }
        .success-actions { flex-direction: column; }
      }
    `}</style>
  );
}