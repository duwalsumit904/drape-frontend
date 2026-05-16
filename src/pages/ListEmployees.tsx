import { useEffect, useState } from "react";
import { useEmployee } from "../hooks/useEmployee";
import { Loader2, ChevronDown } from "lucide-react";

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

type EmployeeForm = {
  full_name: string;
  email: string;
  password: string;
  role: RoleValue | "";
  department: string;
};

const EMPTY_FORM: EmployeeForm = {
  full_name: "", email: "", password: "", role: "", department: "",
};

export default function ListEmployees() {
  const { fetchEmployees, emp, loading, error, createEmployee, updateEmployee, deleteEmployee } = useEmployee();

  const [showForm,    setShowForm]    = useState(false);
  const [showDelete,  setShowDelete]  = useState(false);
  const [editingId,   setEditingId]   = useState<string | null>(null);
  const [deletingId,  setDeletingId]  = useState<string | null>(null);
  const [form,        setForm]        = useState<EmployeeForm>(EMPTY_FORM);
  const [errors,      setErrors]      = useState<Record<string, string>>({});
  const [submitting,  setSubmitting]  = useState(false);
  const [deptOpen,    setDeptOpen]    = useState(false);

  useEffect(() => { fetchEmployees(); }, []);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.full_name.trim() || form.full_name.trim().length < 2) e.full_name = "Required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!editingId && form.password.length < 8) e.password = "Min. 8 characters";
    if (!form.role) e.role = "Select a role";
    return e;
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setDeptOpen(false);
    setShowForm(true);
  };

  const openEdit = (e: any) => {
    setEditingId(e.id);
    setForm({ full_name: e.full_name, email: e.email, password: "", role: e.role, department: e.department ?? "" });
    setErrors({});
    setDeptOpen(false);
    setShowForm(true);
  };

  const openDelete = (id: string) => { setDeletingId(id); setShowDelete(true); };

  const handleSave = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    try {
      if (editingId) {
        await updateEmployee(editingId, {
          full_name:  form.full_name,
          email:      form.email,
          role:       form.role as RoleValue,
          department: form.department || undefined,
        });
      } else {
        await createEmployee({
          full_name:  form.full_name,
          email:      form.email,
          password:   form.password,
          role:       form.role as RoleValue,
          department: form.department || undefined,
        });
      }
      setShowForm(false);
      fetchEmployees();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (deletingId) await deleteEmployee(deletingId);
    setShowDelete(false);
    fetchEmployees();
  };

  const deletingName = emp?.find((e) => e.id === deletingId)?.full_name ?? "this employee";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .el-root {
          background: #0d0b08; min-height: 100vh;
          font-family: 'Jost', sans-serif; color: #e8dcc8;
          padding: 100px 64px 80px; position: relative; overflow-x: hidden;
        }
        .el-bg {
          position: fixed; inset: 0; pointer-events: none; z-index: 0;
          background:
            radial-gradient(ellipse 60% 50% at 80% 20%, rgba(200,169,110,0.05) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 10% 80%, rgba(180,140,80,0.04) 0%, transparent 55%);
        }
        .el-content { position: relative; z-index: 1; }

        .el-eyebrow {
          font-size: 9px; letter-spacing: 0.42em; text-transform: uppercase;
          color: rgba(200,169,110,0.5); margin-bottom: 10px;
          display: flex; align-items: center; gap: 10px;
        }
        .el-eyebrow::before { content:''; width:24px; height:1px; background:rgba(200,169,110,0.4); }

        .el-header {
          display: flex; align-items: flex-end; justify-content: space-between;
          margin-bottom: 40px; gap: 20px; flex-wrap: wrap;
          animation: fadeUp 0.6s 0.05s both;
        }
        .el-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(32px, 5vw, 48px); font-weight: 300;
          letter-spacing: 0.02em; line-height: 1; color: #e8dcc8;
        }
        .el-title em { font-style: italic; color: #c8a96e; }

        .el-add-btn {
          display: flex; align-items: center; gap: 8px;
          border: 1px solid rgba(200,169,110,0.35); background: transparent;
          color: #c8a96e; font-family: 'Jost', sans-serif;
          font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase;
          padding: 10px 20px; cursor: pointer;
          transition: background 0.2s, border-color 0.2s;
        }
        .el-add-btn:hover { background: rgba(200,169,110,0.08); border-color: rgba(200,169,110,0.6); }

        .el-section-title {
          font-size: 9px; letter-spacing: 0.38em; text-transform: uppercase;
          color: rgba(200,169,110,0.45); margin-bottom: 2px;
          display: flex; align-items: center; gap: 14px;
          animation: fadeUp 0.6s 0.15s both;
        }
        .el-section-title::after { content:''; flex:1; height:1px; background:linear-gradient(90deg,rgba(200,169,110,0.15),transparent); }

        .el-table-wrap { border: 1px solid rgba(200,169,110,0.1); animation: fadeUp 0.6s 0.25s both; overflow-x: auto; }
        .el-table { width: 100%; border-collapse: collapse; }
        .el-table thead tr { border-bottom: 1px solid rgba(200,169,110,0.12); background: rgba(200,169,110,0.03); }
        .el-table th {
          font-size: 8px; letter-spacing: 0.32em; text-transform: uppercase;
          color: rgba(200,169,110,0.45); font-weight: 400; padding: 14px 16px; text-align: left;
        }
        .el-table tbody tr { border-bottom: 1px solid rgba(200,169,110,0.06); transition: background 0.18s; }
        .el-table tbody tr:last-child { border-bottom: none; }
        .el-table tbody tr:hover { background: rgba(200,169,110,0.03); }
        .el-table td { padding: 14px 16px; font-size: 12px; font-weight: 300; color: rgba(232,220,200,0.75); letter-spacing: 0.04em; vertical-align: middle; }

        .td-name { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 17px; font-weight: 400; color: #e8dcc8; letter-spacing: 0.03em; }
        .td-email { color: rgba(200,169,110,0.6); font-size: 11px; }

        .role-pill { display: inline-block; font-size: 8px; letter-spacing: 0.22em; text-transform: uppercase; padding: 3px 10px; border: 1px solid rgba(200,169,110,0.2); color: rgba(200,169,110,0.7); }
        .role-pill-admin { border-color: rgba(200,140,110,0.3); color: rgba(200,140,110,0.8); }

        .actions { display: flex; align-items: center; gap: 4px; }
        .action-btn { width: 28px; height: 28px; border: 1px solid rgba(200,169,110,0.1); background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: border-color 0.2s, background 0.2s, color 0.2s; color: rgba(232,220,200,0.4); font-size: 14px; }
        .action-btn:hover { border-color: rgba(200,169,110,0.35); color: #c8a96e; background: rgba(200,169,110,0.05); }
        .action-btn-del:hover { border-color: rgba(200,80,80,0.35) !important; color: rgba(220,100,100,0.8) !important; background: rgba(200,80,80,0.05) !important; }

        .el-status { padding: 56px; text-align: center; color: rgba(232,220,200,0.2); font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase; }
        .el-footnote { margin-top: 32px; padding-top: 20px; border-top: 1px solid rgba(200,169,110,0.08); display: flex; align-items: center; gap: 12px; font-size: 9px; letter-spacing: 0.24em; text-transform: uppercase; color: rgba(232,220,200,0.2); animation: fadeUp 0.6s 0.35s both; }
        .el-footnote::before { content:''; width:4px; height:4px; background:rgba(200,169,110,0.3); transform:rotate(45deg); }

        /* ── Modal overlay ── */
        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 100; padding: 24px; }

        .modal-box {
          background: linear-gradient(145deg, #1a1610 0%, #131009 100%);
          border: 1px solid rgba(200,169,110,0.15);
          padding: 44px 40px; width: 640px; max-width: 100%;
          position: relative; animation: fadeUp 0.3s both;
          max-height: 90vh; overflow-y: auto;
        }
        .modal-box::before, .modal-box::after {
          content: ''; position: absolute; width: 20px; height: 20px;
          border-color: rgba(200,169,110,0.3); border-style: solid;
        }
        .modal-box::before { top: 10px; left: 10px; border-width: 1px 0 0 1px; }
        .modal-box::after  { bottom: 10px; right: 10px; border-width: 0 1px 1px 0; }

        .modal-eyebrow { font-size: 8px; letter-spacing: 0.38em; text-transform: uppercase; color: rgba(200,169,110,0.4); margin-bottom: 8px; }
        .modal-title { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 30px; font-weight: 300; color: #e8dcc8; margin-bottom: 32px; }
        .modal-title em { font-style: italic; color: #c8a96e; }

        /* ── Form fields ── */
        .field-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
        .field-group { display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px; }
        .field-label-row { display: flex; align-items: baseline; gap: 10px; }
        .field-label { font-size: 9px; font-weight: 400; letter-spacing: 0.3em; text-transform: uppercase; color: rgba(200,169,110,0.65); }
        .field-hint { font-size: 9px; letter-spacing: 0.18em; color: rgba(232,220,200,0.25); text-transform: uppercase; }
        .field-error { font-size: 10px; letter-spacing: 0.06em; color: #c87a6e; margin-left: auto; }

        .field-input {
          width: 100%; background: rgba(255,255,255,0.02);
          border: 1px solid rgba(200,169,110,0.12);
          border-bottom: 1px solid rgba(200,169,110,0.25);
          color: #e8dcc8; font-family: 'Jost', sans-serif;
          font-size: 13px; font-weight: 300; letter-spacing: 0.04em;
          padding: 11px 13px; outline: none;
          transition: border-color 0.25s, background 0.25s;
          caret-color: #c8a96e; border-radius: 0;
        }
        .field-input::placeholder { color: rgba(232,220,200,0.15); font-style: italic; }
        .field-input:focus { border-color: rgba(200,169,110,0.45); background: rgba(200,169,110,0.03); }
        .field-input.invalid { border-color: rgba(200,100,90,0.5); }
        .field-input:-webkit-autofill, .field-input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #131009 inset;
          -webkit-text-fill-color: #e8dcc8;
        }

        /* ── Custom select ── */
        .custom-select-wrap { position: relative; }
        .custom-select-btn {
          width: 100%; background: rgba(255,255,255,0.02);
          border: 1px solid rgba(200,169,110,0.12);
          border-bottom: 1px solid rgba(200,169,110,0.25);
          color: #e8dcc8; font-family: 'Jost', sans-serif;
          font-size: 13px; font-weight: 300; letter-spacing: 0.04em;
          padding: 11px 13px; outline: none; cursor: pointer;
          display: flex; align-items: center; justify-content: space-between;
          text-align: left; transition: border-color 0.25s, background 0.25s; border-radius: 0;
        }
        .custom-select-btn:hover { border-color: rgba(200,169,110,0.35); background: rgba(200,169,110,0.03); }
        .custom-select-dropdown {
          position: absolute; top: calc(100% + 2px); left: 0; right: 0;
          background: #1a1610; border: 1px solid rgba(200,169,110,0.18);
          z-index: 200; box-shadow: 0 12px 40px rgba(0,0,0,0.6);
          animation: dropIn 0.18s ease;
        }
        @keyframes dropIn { from { opacity:0; transform:translateY(-6px); } to { opacity:1; transform:translateY(0); } }
        .select-option {
          width: 100%; background: none; border: none;
          padding: 10px 13px; font-family: 'Jost', sans-serif;
          font-size: 12px; font-weight: 300; letter-spacing: 0.04em;
          color: rgba(232,220,200,0.6); cursor: pointer; text-align: left;
          transition: background 0.15s, color 0.15s;
          border-bottom: 1px solid rgba(200,169,110,0.06);
        }
        .select-option:last-child { border-bottom: none; }
        .select-option:hover { background: rgba(200,169,110,0.06); color: #e8dcc8; }
        .select-option.active { color: #c8a96e; background: rgba(200,169,110,0.08); }

        /* ── Role cards ── */
        .role-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; }
        .role-card {
          position: relative; background: rgba(255,255,255,0.02);
          border: 1px solid rgba(200,169,110,0.1); padding: 16px 14px;
          cursor: pointer; text-align: left; display: flex; flex-direction: column;
          gap: 5px; transition: border-color 0.2s, background 0.2s; border-radius: 0; overflow: hidden;
        }
        .role-card::before { content:''; position:absolute; bottom:0; left:0; width:0; height:1px; background:#c8a96e; transition:width 0.3s cubic-bezier(0.4,0,0.2,1); }
        .role-card:hover { border-color: rgba(200,169,110,0.25); background: rgba(200,169,110,0.03); }
        .role-card:hover::before { width: 100%; }
        .role-card.selected { border-color: rgba(200,169,110,0.5); background: rgba(200,169,110,0.07); }
        .role-card.selected::before { width: 100%; }
        .role-card-label { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 17px; font-weight: 400; letter-spacing: 0.04em; color: rgba(232,220,200,0.8); transition: color 0.2s; }
        .role-card.selected .role-card-label { color: #e8dcc8; }
        .role-card-desc { font-size: 9px; font-weight: 300; letter-spacing: 0.06em; color: rgba(232,220,200,0.3); line-height: 1.5; }
        .role-card-check { position: absolute; top: 10px; right: 12px; font-size: 9px; color: #c8a96e; opacity: 0; transition: opacity 0.2s; }
        .role-card.selected .role-card-check { opacity: 1; }

        /* ── Modal actions ── */
        .modal-actions { display: flex; justify-content: flex-end; gap: 16px; margin-top: 32px; padding-top: 28px; border-top: 1px solid rgba(200,169,110,0.1); align-items: center; }

        .btn-primary {
          padding: 12px 28px; background: linear-gradient(135deg, #c8a96e, #a8874e);
          border: none; cursor: pointer; font-family: 'Jost', sans-serif;
          font-size: 9px; font-weight: 400; letter-spacing: 0.32em; text-transform: uppercase;
          color: #0d0b08; display: inline-flex; align-items: center; gap: 8px;
          transition: opacity 0.2s, transform 0.15s; position: relative; overflow: hidden;
        }
        .btn-primary:hover:not(:disabled) { transform: translateY(-1px); }
        .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }

        .btn-ghost {
          background: none; border: none; cursor: pointer;
          font-family: 'Jost', sans-serif; font-size: 9px; font-weight: 300;
          letter-spacing: 0.28em; text-transform: uppercase;
          color: rgba(200,169,110,0.5); border-bottom: 1px solid rgba(200,169,110,0.2);
          padding-bottom: 2px; transition: color 0.2s, border-color 0.2s;
        }
        .btn-ghost:hover { color: #c8a96e; border-color: rgba(200,169,110,0.55); }

        .btn-del-confirm {
          padding: 12px 28px; border: 1px solid rgba(200,80,80,0.35); background: transparent;
          color: rgba(220,100,100,0.8); font-family: 'Jost', sans-serif;
          font-size: 9px; letter-spacing: 0.25em; text-transform: uppercase;
          cursor: pointer; transition: background 0.2s;
        }
        .btn-del-confirm:hover { background: rgba(200,80,80,0.08); }

        .confirm-text { font-size: 12px; font-weight: 300; color: rgba(232,220,200,0.5); letter-spacing: 0.05em; line-height: 1.7; margin-bottom: 4px; }
        .confirm-text span { color: #e8dcc8; }

        .api-error { margin-bottom: 24px; padding: 12px 16px; border: 1px solid rgba(200,80,70,0.3); border-left: 2px solid rgba(200,80,70,0.7); background: rgba(200,80,70,0.06); font-size: 12px; letter-spacing: 0.05em; color: #c87a70; font-weight: 300; }

        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }

        @media (max-width: 900px) { .el-root { padding: 80px 32px 60px; } }
        @media (max-width: 640px) {
          .el-root { padding: 72px 18px 48px; }
          .el-header { flex-direction: column; align-items: flex-start; }
          .field-row-2 { grid-template-columns: 1fr; }
          .role-grid { grid-template-columns: 1fr 1fr; }
          .modal-box { padding: 32px 20px; }
        }
      `}</style>

      <div className="el-root">
        <div className="el-bg" />
        <div className="el-content">

          <div className="el-header">
            <div>
              <p className="el-eyebrow">Employee Portal</p>
              <h1 className="el-title">Team <em>Directory</em></h1>
            </div>
            <button className="el-add-btn" onClick={openAdd}>+ &nbsp; Add Employee</button>
          </div>

          <p className="el-section-title">Active Staff</p>

          <div className="el-table-wrap">
            {loading ? (
              <div className="el-status">Loading staff…</div>
            ) : error ? (
              <div className="el-status" style={{ color: "rgba(220,100,100,0.5)" }}>{error}</div>
            ) : (
              <table className="el-table">
                <thead>
                  <tr>
                    <th>Full Name</th><th>Email</th><th>Phone</th>
                    <th>Role</th><th>Department</th><th />
                  </tr>
                </thead>
                <tbody>
                  {!emp?.length ? (
                    <tr><td colSpan={6}><div className="el-status">No employees found</div></td></tr>
                  ) : emp.map((e) => (
                    <tr key={e.id}>
                      <td className="td-name">{e.full_name}</td>
                      <td className="td-email">{e.email}</td>
                      <td>{e.phone || "—"}</td>
                      <td><span className={`role-pill ${e.role === "admin" ? "role-pill-admin" : ""}`}>{e.role}</span></td>
                      <td>{e.department || "—"}</td>
                      <td>
                        <div className="actions">
                          <button className="action-btn" onClick={() => openEdit(e)} title="Edit">✎</button>
                          <button className="action-btn action-btn-del" onClick={() => openDelete(e.id)} title="Remove">✕</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="el-footnote">Drape — Internal Staff Directory</div>
        </div>
      </div>

      {/* ── Add / Edit Modal ── */}
      {showForm && (
        <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) setShowForm(false); }}>
          <div className="modal-box">
            <p className="modal-eyebrow">{editingId ? "Edit Employee" : "New Employee"}</p>
            <h2 className="modal-title">{editingId ? <>Edit <em>Member</em></> : <>Add <em>Member</em></>}</h2>

            <form onSubmit={handleSave} noValidate>
              {error && <div className="api-error">{error}</div>}

              {/* Row 1 — Name + Email */}
              <div className="field-row-2">
                <div className="field-group" style={{ marginBottom: 0 }}>
                  <div className="field-label-row">
                    <span className="field-label">Full Name</span>
                    {errors.full_name && <span className="field-error">{errors.full_name}</span>}
                  </div>
                  <input
                    className={`field-input ${errors.full_name ? "invalid" : ""}`}
                    placeholder="e.g. Priya Sharma"
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  />
                </div>
                <div className="field-group" style={{ marginBottom: 0 }}>
                  <div className="field-label-row">
                    <span className="field-label">Email</span>
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                  <input
                    type="email"
                    className={`field-input ${errors.email ? "invalid" : ""}`}
                    placeholder="priya@drape.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              {/* Row 2 — Password (add only) + Department */}
              <div className="field-row-2" style={{ marginTop: 20 }}>
                {!editingId && (
                  <div className="field-group" style={{ marginBottom: 0 }}>
                    <div className="field-label-row">
                      <span className="field-label">Password</span>
                      {errors.password && <span className="field-error">{errors.password}</span>}
                    </div>
                    <input
                      type="password"
                      className={`field-input ${errors.password ? "invalid" : ""}`}
                      placeholder="Min. 8 characters"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                  </div>
                )}
                <div className="field-group" style={{ marginBottom: 0, gridColumn: editingId ? "1 / -1" : "auto" }}>
                  <div className="field-label-row">
                    <span className="field-label">Department</span>
                    <span className="field-hint">Optional</span>
                  </div>
                  <div className="custom-select-wrap">
                    <button
                      type="button"
                      className="custom-select-btn"
                      onClick={() => setDeptOpen((v) => !v)}
                    >
                      <span style={{ color: form.department ? "#e8dcc8" : "rgba(232,220,200,0.2)" }}>
                        {form.department || "Select department…"}
                      </span>
                      <ChevronDown size={13} style={{ color: "rgba(200,169,110,0.5)", transform: deptOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s", flexShrink: 0 }} />
                    </button>
                    {deptOpen && (
                      <div className="custom-select-dropdown">
                        {DEPARTMENTS.map((d) => (
                          <button key={d} type="button"
                            className={`select-option ${form.department === d ? "active" : ""}`}
                            onClick={() => { setForm({ ...form, department: d }); setDeptOpen(false); }}>
                            {d}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Role cards */}
              <div className="field-group" style={{ marginTop: 20 }}>
                <div className="field-label-row">
                  <span className="field-label">Role & Permissions</span>
                  {errors.role && <span className="field-error">{errors.role}</span>}
                </div>
                <div className="role-grid">
                  {ROLES.map((r) => (
                    <button
                      key={r.value}
                      type="button"
                      className={`role-card ${form.role === r.value ? "selected" : ""}`}
                      onClick={() => { setForm({ ...form, role: r.value }); setErrors((p) => ({ ...p, role: "" })); }}
                    >
                      <span className="role-card-label">{r.label}</span>
                      <span className="role-card-desc">{r.desc}</span>
                      <span className="role-card-check" aria-hidden>✦</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={submitting}>
                  {submitting ? <><Loader2 size={12} className="spin" /> Saving…</> : editingId ? "Save Changes" : "Create Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Delete Confirm Modal ── */}
      {showDelete && (
        <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) setShowDelete(false); }}>
          <div className="modal-box" style={{ width: 420 }}>
            <p className="modal-eyebrow">Confirm Action</p>
            <h2 className="modal-title">Remove <em>Member</em></h2>
            <p className="confirm-text">
              Are you sure you want to remove <span>{deletingName}</span> from the team? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button className="btn-ghost" onClick={() => setShowDelete(false)}>Cancel</button>
              <button className="btn-del-confirm" onClick={handleDelete}>Remove Employee</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}