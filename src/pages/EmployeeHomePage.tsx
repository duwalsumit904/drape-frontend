// import { Link } from "react-router-dom";
// import {
//   Package, ShoppingCart, Users,
//   UserPlus, ArrowRight, TrendingUp,
//   Clock, CheckCircle, AlertCircle,
// } from "lucide-react";
// import { useProfile } from "@/hooks/useProfile";

// /* ── Dashboard cards config ─────────────────────────────── */
// const CARDS = [
//   {
//     label:    "Products",
//     desc:     "Manage listings, inventory, and pricing across all categories.",
//     href:     "/employee/products",
//     icon:     Package,
//     stat:     "—",
//     statLabel:"items in stock",
//     accent:   "rgba(200,169,110,0.85)",
//   },
//   {
//     label:    "Orders",
//     desc:     "Review, process, and track all customer orders in real time.",
//     href:     "/employee/orders",
//     icon:     ShoppingCart,
//     stat:     "—",
//     statLabel:"pending today",
//     accent:   "rgba(130,180,140,0.75)",
//   },
//   {
//     label:    "Customers",
//     desc:     "View customer profiles, purchase history, and activity.",
//     href:     "/employee/customers",
//     icon:     Users,
//     stat:     "—",
//     statLabel:"registered",
//     accent:   "rgba(140,160,200,0.75)",
//   },
//   {
//     label:    "Employees",
//     desc:     "Create new employee accounts and manage team access.",
//     href:     "/employees/list",
//     icon:     UserPlus,
//     stat:     "—",
//     statLabel:"active staff",
//     accent:   "rgba(200,140,110,0.75)",
//   },
// ];

// /* ── Quick stat pills ───────────────────────────────────── */
// const STATS = [
//   { icon: TrendingUp,    label: "Revenue Today",    value: "—",  color: "#c8a96e" },
//   { icon: Clock,         label: "Avg. Order Time",  value: "—",  color: "#82b48c" },
//   { icon: CheckCircle,   label: "Fulfilled Today",  value: "—",  color: "#8ca0c8" },
//   { icon: AlertCircle,   label: "Needs Attention",  value: "—",  color: "#c88a6e" },
// ];

// export default function EmployeeHomePage() {
//   const { profile, loading } = useProfile();

//   const greeting = (() => {
//     const h = new Date().getHours();
//     if (h < 12) return "Good morning";
//     if (h < 18) return "Good afternoon";
//     return "Good evening";
//   })();

//   const firstName = profile?.first_name ?? profile?.full_name?.split(" ")[0] ?? null;
//   const today = new Date().toLocaleDateString("en-GB", {
//     weekday: "long", day: "numeric", month: "long", year: "numeric",
//   });

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');

//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//         .eh-root {
//           background: #0d0b08;
//           min-height: 100vh;
//           font-family: 'Jost', sans-serif;
//           color: #e8dcc8;
//           padding: 100px 64px 80px;
//           position: relative;
//           overflow-x: hidden;
//         }

//         /* Background texture */
//         .eh-bg {
//           position: fixed;
//           inset: 0;
//           pointer-events: none;
//           z-index: 0;
//           background:
//             radial-gradient(ellipse 60% 50% at 80% 20%, rgba(200,169,110,0.05) 0%, transparent 60%),
//             radial-gradient(ellipse 40% 40% at 10% 80%, rgba(180,140,80,0.04) 0%, transparent 55%);
//         }

//         .eh-content { position: relative; z-index: 1; }

//         /* ── Header ─────────────────────────────── */
//         .eh-header {
//           margin-bottom: 48px;
//           display: flex;
//           align-items: flex-end;
//           justify-content: space-between;
//           gap: 24px;
//           flex-wrap: wrap;
//         }

//         .eh-eyebrow {
//           font-size: 9px;
//           letter-spacing: 0.42em;
//           text-transform: uppercase;
//           color: rgba(200,169,110,0.5);
//           margin-bottom: 12px;
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }
//         .eh-eyebrow::before {
//           content: '';
//           width: 24px; height: 1px;
//           background: rgba(200,169,110,0.4);
//         }

//         .eh-title {
//           font-family: 'Cormorant Garamond', Georgia, serif;
//           font-size: clamp(36px, 5vw, 58px);
//           font-weight: 300;
//           letter-spacing: 0.02em;
//           line-height: 1;
//           color: #e8dcc8;
//         }

//         .eh-title em { font-style: italic; color: #c8a96e; }

//         .eh-skeleton {
//           display: inline-block;
//           width: 180px;
//           height: 0.85em;
//           background: linear-gradient(90deg,
//             rgba(200,169,110,0.07) 25%,
//             rgba(200,169,110,0.14) 50%,
//             rgba(200,169,110,0.07) 75%
//           );
//           background-size: 200% 100%;
//           animation: shimmer 1.5s infinite;
//           vertical-align: middle;
//           border-radius: 2px;
//         }

//         @keyframes shimmer {
//           0%   { background-position: 200% 0; }
//           100% { background-position: -200% 0; }
//         }

//         .eh-date {
//           font-size: 10px;
//           letter-spacing: 0.2em;
//           color: rgba(232,220,200,0.3);
//           text-transform: uppercase;
//           font-weight: 300;
//           text-align: right;
//         }

//         /* ── Stat pills ─────────────────────────── */
//         .eh-stats {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 2px;
//           margin-bottom: 40px;
//         }

//         .stat-pill {
//           background: rgba(255,255,255,0.02);
//           border: 1px solid rgba(200,169,110,0.08);
//           padding: 18px 20px;
//           display: flex;
//           align-items: center;
//           gap: 14px;
//           position: relative;
//           overflow: hidden;
//           transition: border-color 0.25s, background 0.25s;
//         }

//         .stat-pill::before {
//           content: '';
//           position: absolute;
//           bottom: 0; left: 0;
//           width: 0; height: 1px;
//           background: var(--accent);
//           transition: width 0.35s cubic-bezier(0.4,0,0.2,1);
//         }
//         .stat-pill:hover { border-color: rgba(200,169,110,0.16); background: rgba(200,169,110,0.02); }
//         .stat-pill:hover::before { width: 100%; }

//         .stat-icon-ring {
//           width: 32px; height: 32px;
//           border: 1px solid rgba(200,169,110,0.15);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           flex-shrink: 0;
//         }

//         .stat-info { min-width: 0; }

//         .stat-value {
//           font-family: 'Cormorant Garamond', Georgia, serif;
//           font-size: 22px;
//           font-weight: 300;
//           color: #e8dcc8;
//           line-height: 1;
//           margin-bottom: 3px;
//         }

//         .stat-label {
//           font-size: 9px;
//           letter-spacing: 0.22em;
//           text-transform: uppercase;
//           color: rgba(232,220,200,0.3);
//           font-weight: 300;
//           white-space: nowrap;
//           overflow: hidden;
//           text-overflow: ellipsis;
//         }

//         /* ── Section title ──────────────────────── */
//         .eh-section-title {
//           font-size: 9px;
//           letter-spacing: 0.38em;
//           text-transform: uppercase;
//           color: rgba(200,169,110,0.45);
//           margin-bottom: 16px;
//           display: flex;
//           align-items: center;
//           gap: 14px;
//         }
//         .eh-section-title::after {
//           content: '';
//           flex: 1;
//           height: 1px;
//           background: linear-gradient(90deg, rgba(200,169,110,0.15), transparent);
//         }

//         /* ── Cards grid ─────────────────────────── */
//         .eh-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 2px;
//         }

//         .eh-card {
//           background: linear-gradient(145deg, #181410 0%, #100e08 100%);
//           border: 1px solid rgba(200,169,110,0.09);
//           padding: 28px 24px 24px;
//           display: flex;
//           flex-direction: column;
//           position: relative;
//           overflow: hidden;
//           text-decoration: none;
//           transition: border-color 0.25s, background 0.25s, transform 0.2s;
//           group: true;
//         }

//         .eh-card::before {
//           content: '';
//           position: absolute;
//           bottom: 0; left: 0;
//           width: 0; height: 2px;
//           background: var(--card-accent);
//           transition: width 0.4s cubic-bezier(0.4,0,0.2,1);
//         }

//         .eh-card:hover {
//           border-color: rgba(200,169,110,0.2);
//           background: linear-gradient(145deg, #1e1a12 0%, #141009 100%);
//           transform: translateY(-2px);
//         }
//         .eh-card:hover::before { width: 100%; }

//         .card-icon-row {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           margin-bottom: 20px;
//         }

//         .card-icon-wrap {
//           width: 40px; height: 40px;
//           border: 1px solid rgba(200,169,110,0.12);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: var(--card-accent);
//           transition: border-color 0.25s, background 0.25s;
//         }
//         .eh-card:hover .card-icon-wrap {
//           border-color: var(--card-accent);
//           background: rgba(200,169,110,0.04);
//         }

//         .card-stat {
//           text-align: right;
//         }

//         .card-stat-value {
//           font-family: 'Cormorant Garamond', Georgia, serif;
//           font-size: 28px;
//           font-weight: 300;
//           color: rgba(232,220,200,0.7);
//           line-height: 1;
//         }

//         .card-stat-label {
//           font-size: 8px;
//           letter-spacing: 0.2em;
//           text-transform: uppercase;
//           color: rgba(232,220,200,0.25);
//           margin-top: 2px;
//         }

//         .card-label {
//           font-family: 'Cormorant Garamond', Georgia, serif;
//           font-size: 24px;
//           font-weight: 300;
//           color: #e8dcc8;
//           letter-spacing: 0.04em;
//           margin-bottom: 8px;
//           transition: color 0.2s;
//         }
//         .eh-card:hover .card-label { color: #fff; }

//         .card-desc {
//           font-size: 11px;
//           font-weight: 300;
//           letter-spacing: 0.06em;
//           color: rgba(232,220,200,0.3);
//           line-height: 1.7;
//           flex: 1;
//           margin-bottom: 20px;
//         }

//         .card-cta {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           font-size: 9px;
//           letter-spacing: 0.28em;
//           text-transform: uppercase;
//           color: rgba(200,169,110,0.5);
//           transition: color 0.2s, gap 0.2s;
//         }
//         .eh-card:hover .card-cta {
//           color: #c8a96e;
//           gap: 12px;
//         }

//         /* ── Footer note ────────────────────────── */
//         .eh-footnote {
//           margin-top: 48px;
//           padding-top: 24px;
//           border-top: 1px solid rgba(200,169,110,0.08);
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           font-size: 9px;
//           letter-spacing: 0.24em;
//           text-transform: uppercase;
//           color: rgba(232,220,200,0.2);
//         }
//         .eh-footnote::before {
//           content: '';
//           width: 4px; height: 4px;
//           background: rgba(200,169,110,0.3);
//           transform: rotate(45deg);
//         }

//         /* ── Animations ─────────────────────────── */
//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(16px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }

//         .eh-header  { animation: fadeUp 0.6s 0.05s both; }
//         .eh-stats   { animation: fadeUp 0.6s 0.15s both; }
//         .eh-grid    { animation: fadeUp 0.6s 0.25s both; }
//         .eh-footnote{ animation: fadeUp 0.6s 0.35s both; }

//         /* ── Responsive ─────────────────────────── */
//         @media (max-width: 1100px) {
//           .eh-root    { padding: 90px 40px 60px; }
//           .eh-stats   { grid-template-columns: repeat(2, 1fr); }
//           .eh-grid    { grid-template-columns: repeat(2, 1fr); }
//         }

//         @media (max-width: 640px) {
//           .eh-root  { padding: 80px 20px 48px; }
//           .eh-stats { grid-template-columns: 1fr 1fr; }
//           .eh-grid  { grid-template-columns: 1fr; }
//           .eh-header { flex-direction: column; align-items: flex-start; }
//           .eh-date  { text-align: left; }
//         }
//       `}</style>

//       <div className="eh-root">
//         <div className="eh-bg" />
//         <div className="eh-content">

//           {/* ── Header ─────────────────────────────── */}
//           <div className="eh-header">
//             <div>
//               <p className="eh-eyebrow">Employee Portal</p>
//               <h1 className="eh-title">
//                 {greeting},&nbsp;
//                 <em>
//                   {loading
//                     ? <span className="eh-skeleton" />
//                     : firstName ?? "there"
//                   }
//                 </em>
//               </h1>
//             </div>
//             <div className="eh-date">{today}</div>
//           </div>

//           {/* ── Stat pills ─────────────────────────── */}
//           <div className="eh-stats">
//             {STATS.map(({ icon: Icon, label, value, color }) => (
//               <div key={label} className="stat-pill" style={{ "--accent": color } as React.CSSProperties}>
//                 <div className="stat-icon-ring">
//                   <Icon size={14} strokeWidth={1.5} style={{ color }} />
//                 </div>
//                 <div className="stat-info">
//                   <div className="stat-value">{value}</div>
//                   <div className="stat-label">{label}</div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* ── Cards ──────────────────────────────── */}
//           <p className="eh-section-title">Quick Access</p>

//           <div className="eh-grid">
//             {CARDS.map(({ label, desc, href, icon: Icon, stat, statLabel, accent }) => (
//               <Link
//                 key={href}
//                 to={href}
//                 className="eh-card"
//                 style={{ "--card-accent": accent } as React.CSSProperties}
//               >
//                 <div className="card-icon-row">
//                   <div className="card-icon-wrap">
//                     <Icon size={18} strokeWidth={1.4} />
//                   </div>
//                   <div className="card-stat">
//                     <div className="card-stat-value">{stat}</div>
//                     <div className="card-stat-label">{statLabel}</div>
//                   </div>
//                 </div>

//                 <div className="card-label">{label}</div>
//                 <p className="card-desc">{desc}</p>

//                 <div className="card-cta">
//                   Open {label}
//                   <ArrowRight size={12} />
//                 </div>
//               </Link>
//             ))}
//           </div>

//           {/* ── Footer note ─────────────────────────── */}
//           <div className="eh-footnote">
//             Stats shown are placeholders — connect your API to populate live data
//           </div>

//         </div>
//       </div>
//     </>
//   );
// }



import { Link } from "react-router-dom";
import {
  Package, ShoppingCart, Users,
  UserPlus, ArrowRight, TrendingUp,
  Clock, CheckCircle, AlertCircle,
} from "lucide-react";
import { useProfile } from "@/hooks/useProfile";
import { useEmployees } from "@/hooks/useEmp";

export default function EmployeeHomePage() {
  const { profile, loading } = useProfile();
  const { data: employees, isLoading: empLoading } = useEmployees();

  // ── Derived employee stats ─────────────────────────────────────────────────
  const totalStaff       = employees?.length ?? null;
  const totalDepartments = employees
    ? new Set(employees.map((e) => e.department).filter(Boolean)).size
    : null;

  const fmt = (n: number | null) => (n === null ? "—" : String(n));

  // ── Cards (stat wired to real data where available) ────────────────────────
  const CARDS = [
    {
      label:     "Products",
      desc:      "Manage listings, inventory, and pricing across all categories.",
      href:      "/employee/products",
      icon:      Package,
      stat:      "—",
      statLabel: "items in stock",
      accent:    "rgba(200,169,110,0.85)",
    },
    {
      label:     "Orders",
      desc:      "Review, process, and track all customer orders in real time.",
      href:      "/employee/orders",
      icon:      ShoppingCart,
      stat:      "—",
      statLabel: "pending today",
      accent:    "rgba(130,180,140,0.75)",
    },
    {
      label:     "Customers",
      desc:      "View customer profiles, purchase history, and activity.",
      href:      "/employee/customers",
      icon:      Users,
      stat:      "—",
      statLabel: "registered",
      accent:    "rgba(140,160,200,0.75)",
    },
    {
      label:     "Employees",
      desc:      "Create new employee accounts and manage team access.",
      href:      "/employees/list",
      icon:      UserPlus,
      stat:      empLoading ? "…" : fmt(totalStaff),
      statLabel: "active staff",
      accent:    "rgba(200,140,110,0.75)",
      badge:     totalDepartments !== null
                   ? `${totalDepartments} dept${totalDepartments !== 1 ? "s" : ""}`
                   : undefined,
    },
  ];

  // ── Quick stat pills ───────────────────────────────────────────────────────
  const STATS = [
    { icon: TrendingUp,  label: "Revenue Today",   value: "—",                      color: "#c8a96e" },
    { icon: Clock,       label: "Avg. Order Time", value: "—",                      color: "#82b48c" },
    { icon: CheckCircle, label: "Fulfilled Today", value: "—",                      color: "#8ca0c8" },
    { icon: AlertCircle, label: "Active Staff",    value: empLoading ? "…" : fmt(totalStaff), color: "#c88a6e" },
  ];

  // ── Greeting ───────────────────────────────────────────────────────────────
  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  })();

  const firstName = profile?.first_name ?? profile?.full_name?.split(" ")[0] ?? null;
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .eh-root {
          background: #0d0b08;
          min-height: 100vh;
          font-family: 'Jost', sans-serif;
          color: #e8dcc8;
          padding: 100px 64px 80px;
          position: relative;
          overflow-x: hidden;
        }

        .eh-bg {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background:
            radial-gradient(ellipse 60% 50% at 80% 20%, rgba(200,169,110,0.05) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 10% 80%, rgba(180,140,80,0.04) 0%, transparent 55%);
        }

        .eh-content { position: relative; z-index: 1; }

        /* ── Header ─────────────────────────────── */
        .eh-header {
          margin-bottom: 48px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        .eh-eyebrow {
          font-size: 9px;
          letter-spacing: 0.42em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.5);
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .eh-eyebrow::before {
          content: '';
          width: 24px; height: 1px;
          background: rgba(200,169,110,0.4);
        }

        .eh-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(36px, 5vw, 58px);
          font-weight: 300;
          letter-spacing: 0.02em;
          line-height: 1;
          color: #e8dcc8;
        }

        .eh-title em { font-style: italic; color: #c8a96e; }

        .eh-skeleton {
          display: inline-block;
          width: 180px;
          height: 0.85em;
          background: linear-gradient(90deg,
            rgba(200,169,110,0.07) 25%,
            rgba(200,169,110,0.14) 50%,
            rgba(200,169,110,0.07) 75%
          );
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          vertical-align: middle;
          border-radius: 2px;
        }

        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .eh-date {
          font-size: 10px;
          letter-spacing: 0.2em;
          color: rgba(232,220,200,0.3);
          text-transform: uppercase;
          font-weight: 300;
          text-align: right;
        }

        /* ── Stat pills ─────────────────────────── */
        .eh-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2px;
          margin-bottom: 40px;
        }

        .stat-pill {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(200,169,110,0.08);
          padding: 18px 20px;
          display: flex;
          align-items: center;
          gap: 14px;
          position: relative;
          overflow: hidden;
          transition: border-color 0.25s, background 0.25s;
        }

        .stat-pill::before {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 1px;
          background: var(--accent);
          transition: width 0.35s cubic-bezier(0.4,0,0.2,1);
        }
        .stat-pill:hover { border-color: rgba(200,169,110,0.16); background: rgba(200,169,110,0.02); }
        .stat-pill:hover::before { width: 100%; }

        .stat-icon-ring {
          width: 32px; height: 32px;
          border: 1px solid rgba(200,169,110,0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .stat-info { min-width: 0; }

        .stat-value {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22px;
          font-weight: 300;
          color: #e8dcc8;
          line-height: 1;
          margin-bottom: 3px;
        }

        .stat-label {
          font-size: 9px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(232,220,200,0.3);
          font-weight: 300;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* ── Section title ──────────────────────── */
        .eh-section-title {
          font-size: 9px;
          letter-spacing: 0.38em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.45);
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .eh-section-title::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, rgba(200,169,110,0.15), transparent);
        }

        /* ── Cards grid ─────────────────────────── */
        .eh-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2px;
        }

        .eh-card {
          background: linear-gradient(145deg, #181410 0%, #100e08 100%);
          border: 1px solid rgba(200,169,110,0.09);
          padding: 28px 24px 24px;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
          text-decoration: none;
          transition: border-color 0.25s, background 0.25s, transform 0.2s;
        }

        .eh-card::before {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: var(--card-accent);
          transition: width 0.4s cubic-bezier(0.4,0,0.2,1);
        }

        .eh-card:hover {
          border-color: rgba(200,169,110,0.2);
          background: linear-gradient(145deg, #1e1a12 0%, #141009 100%);
          transform: translateY(-2px);
        }
        .eh-card:hover::before { width: 100%; }

        .card-icon-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .card-icon-wrap {
          width: 40px; height: 40px;
          border: 1px solid rgba(200,169,110,0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--card-accent);
          transition: border-color 0.25s, background 0.25s;
        }
        .eh-card:hover .card-icon-wrap {
          border-color: var(--card-accent);
          background: rgba(200,169,110,0.04);
        }

        .card-stat { text-align: right; }

        .card-stat-value {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 28px;
          font-weight: 300;
          color: rgba(232,220,200,0.7);
          line-height: 1;
        }

        .card-stat-label {
          font-size: 8px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(232,220,200,0.25);
          margin-top: 2px;
        }

        .card-badge {
          font-size: 8px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.6);
          border: 1px solid rgba(200,169,110,0.2);
          padding: 2px 7px;
          margin-top: 4px;
          display: inline-block;
        }

        .card-label {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 24px;
          font-weight: 300;
          color: #e8dcc8;
          letter-spacing: 0.04em;
          margin-bottom: 8px;
          transition: color 0.2s;
        }
        .eh-card:hover .card-label { color: #fff; }

        .card-desc {
          font-size: 11px;
          font-weight: 300;
          letter-spacing: 0.06em;
          color: rgba(232,220,200,0.3);
          line-height: 1.7;
          flex: 1;
          margin-bottom: 20px;
        }

        .card-cta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 9px;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.5);
          transition: color 0.2s, gap 0.2s;
        }
        .eh-card:hover .card-cta { color: #c8a96e; gap: 12px; }

        /* ── Footer note ────────────────────────── */
        .eh-footnote {
          margin-top: 48px;
          padding-top: 24px;
          border-top: 1px solid rgba(200,169,110,0.08);
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 9px;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: rgba(232,220,200,0.2);
        }
        .eh-footnote::before {
          content: '';
          width: 4px; height: 4px;
          background: rgba(200,169,110,0.3);
          transform: rotate(45deg);
        }

        /* ── Animations ─────────────────────────── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .eh-header  { animation: fadeUp 0.6s 0.05s both; }
        .eh-stats   { animation: fadeUp 0.6s 0.15s both; }
        .eh-grid    { animation: fadeUp 0.6s 0.25s both; }
        .eh-footnote{ animation: fadeUp 0.6s 0.35s both; }

        /* ── Responsive ─────────────────────────── */
        @media (max-width: 1100px) {
          .eh-root  { padding: 90px 40px 60px; }
          .eh-stats { grid-template-columns: repeat(2, 1fr); }
          .eh-grid  { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 640px) {
          .eh-root  { padding: 80px 20px 48px; }
          .eh-stats { grid-template-columns: 1fr 1fr; }
          .eh-grid  { grid-template-columns: 1fr; }
          .eh-header { flex-direction: column; align-items: flex-start; }
          .eh-date  { text-align: left; }
        }
      `}</style>

      <div className="eh-root">
        <div className="eh-bg" />
        <div className="eh-content">

          {/* ── Header ─────────────────────────────── */}
          <div className="eh-header">
            <div>
              <p className="eh-eyebrow">Employee Portal</p>
              <h1 className="eh-title">
                {greeting},&nbsp;
                <em>
                  {loading
                    ? <span className="eh-skeleton" />
                    : firstName ?? "there"
                  }
                </em>
              </h1>
            </div>
            <div className="eh-date">{today}</div>
          </div>

          {/* ── Stat pills ─────────────────────────── */}
          <div className="eh-stats">
            {STATS.map(({ icon: Icon, label, value, color }) => (
              <div key={label} className="stat-pill" style={{ "--accent": color } as React.CSSProperties}>
                <div className="stat-icon-ring">
                  <Icon size={14} strokeWidth={1.5} style={{ color }} />
                </div>
                <div className="stat-info">
                  <div className="stat-value">{value}</div>
                  <div className="stat-label">{label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Cards ──────────────────────────────── */}
          <p className="eh-section-title">Quick Access</p>

          <div className="eh-grid">
            {CARDS.map(({ label, desc, href, icon: Icon, stat, statLabel, accent, badge }) => (
              <Link
                key={href}
                to={href}
                className="eh-card"
                style={{ "--card-accent": accent } as React.CSSProperties}
              >
                <div className="card-icon-row">
                  <div className="card-icon-wrap">
                    <Icon size={18} strokeWidth={1.4} />
                  </div>
                  <div className="card-stat">
                    <div className="card-stat-value">{stat}</div>
                    <div className="card-stat-label">{statLabel}</div>
                    {badge && <div className="card-badge">{badge}</div>}
                  </div>
                </div>

                <div className="card-label">{label}</div>
                <p className="card-desc">{desc}</p>

                <div className="card-cta">
                  Open {label}
                  <ArrowRight size={12} />
                </div>
              </Link>
            ))}
          </div>

          {/* ── Footer note ─────────────────────────── */}
          <div className="eh-footnote">
            Products, orders & customer stats require their respective API hooks
          </div>

        </div>
      </div>
    </>
  );
}