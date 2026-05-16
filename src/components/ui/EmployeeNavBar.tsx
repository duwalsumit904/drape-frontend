import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutGrid, Package, ShoppingCart,
  Users, UserPlus, Menu, X, LogOut, ChevronDown, Shield
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";

const NAV_LINKS = [
  { label: "Dashboard", href: "/employee",          icon: LayoutGrid  },
  { label: "Products",  href: "/employee/products", icon: Package     },
  { label: "Orders",    href: "/employee/orders",   icon: ShoppingCart},
  { label: "Customers", href: "/employee/customers",icon: Users       },
  { label: "Employees", href: "/employee/create",   icon: UserPlus    },
];

export default function EmployeeNavbar() {
  const location                  = useLocation();
  const { logout }                = useAuth();
  const { profile }               = useProfile();
  const [scrolled, setScrolled]   = useState(false);
  const [mobileOpen, setMobile]   = useState(false);
  const [profileOpen, setProfile] = useState(false);
  const profileRef                = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setMobile(false); setProfile(false); }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node))
        setProfile(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const active = (href: string) =>
    href === "/employee" ? location.pathname === href : location.pathname.startsWith(href);

  const displayName = profile?.first_name ?? profile?.full_name?.split(" ")[0] ?? "Employee";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Jost:wght@200;300;400;500&display=swap');

        .en-nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          font-family: 'Jost', sans-serif;
          transition: background 0.3s, border-color 0.3s, box-shadow 0.3s;
          border-bottom: 1px solid transparent;
        }

        .en-nav.scrolled {
          background: rgba(11,9,6,0.97);
          border-bottom-color: rgba(200,169,110,0.12);
          box-shadow: 0 2px 24px rgba(0,0,0,0.5);
          backdrop-filter: blur(10px);
        }

        .en-nav.flat {
          background: #0d0b08;
          border-bottom-color: rgba(200,169,110,0.1);
        }

        /* ── Top badge ──────────────────────────── */
        .en-badge-bar {
          background: linear-gradient(90deg, rgba(200,169,110,0.08), rgba(200,169,110,0.04), rgba(200,169,110,0.08));
          border-bottom: 1px solid rgba(200,169,110,0.08);
          padding: 5px 40px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .en-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 9px;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.55);
        }

        .en-badge-dot {
          width: 5px; height: 5px;
          background: #c8a96e;
          transform: rotate(45deg);
          opacity: 0.6;
        }

        /* ── Main bar ───────────────────────────── */
        .en-bar {
          display: flex;
          align-items: center;
          padding: 0 40px;
          height: 58px;
          gap: 0;
        }

        /* Logo */
        .en-logo {
          text-decoration: none;
          display: flex;
          align-items: baseline;
          gap: 10px;
          margin-right: 48px;
          flex-shrink: 0;
        }

        .en-logo-text {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22px;
          font-weight: 300;
          letter-spacing: 0.3em;
          color: #e8dcc8;
          text-transform: uppercase;
          line-height: 1;
          transition: color 0.2s;
        }
        .en-logo:hover .en-logo-text { color: #c8a96e; }

        .en-logo-sep {
          width: 1px;
          height: 14px;
          background: rgba(200,169,110,0.25);
        }

        .en-logo-sub {
          font-size: 8px;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: rgba(200,169,110,0.45);
          font-weight: 300;
        }

        /* Links */
        .en-links {
          display: flex;
          align-items: center;
          gap: 4px;
          flex: 1;
          list-style: none;
        }

        .en-link {
          display: flex;
          align-items: center;
          gap: 7px;
          text-decoration: none;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(232,220,200,0.45);
          padding: 7px 14px;
          position: relative;
          transition: color 0.2s, background 0.2s;
          white-space: nowrap;
        }

        .en-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 14px; right: 14px;
          height: 1px;
          background: #c8a96e;
          transform: scaleX(0);
          transition: transform 0.25s cubic-bezier(0.4,0,0.2,1);
        }

        .en-link:hover { color: rgba(232,220,200,0.8); background: rgba(200,169,110,0.04); }
        .en-link:hover::after { transform: scaleX(1); }

        .en-link.active {
          color: #e8dcc8;
          background: rgba(200,169,110,0.06);
        }
        .en-link.active::after { transform: scaleX(1); }

        /* Profile */
        .en-profile-wrap { position: relative; margin-left: auto; }

        .en-profile-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(200,169,110,0.06);
          border: 1px solid rgba(200,169,110,0.14);
          cursor: pointer;
          padding: 7px 14px 7px 10px;
          font-family: 'Jost', sans-serif;
          transition: border-color 0.2s, background 0.2s;
          color: rgba(232,220,200,0.7);
        }
        .en-profile-btn:hover {
          border-color: rgba(200,169,110,0.3);
          background: rgba(200,169,110,0.09);
          color: #e8dcc8;
        }

        .en-avatar {
          width: 28px; height: 28px;
          background: linear-gradient(135deg, #c8a96e, #8a6a3a);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: 500;
          color: #0d0b08;
          letter-spacing: 0.04em;
          flex-shrink: 0;
        }

        .en-profile-name {
          font-size: 11px;
          letter-spacing: 0.12em;
          font-weight: 300;
          max-width: 100px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .en-chevron {
          color: rgba(200,169,110,0.4);
          transition: transform 0.2s;
          flex-shrink: 0;
        }
        .en-chevron.open { transform: rotate(180deg); }

        /* Dropdown */
        .en-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          width: 220px;
          background: rgba(18,14,8,0.99);
          border: 1px solid rgba(200,169,110,0.16);
          box-shadow: 0 16px 48px rgba(0,0,0,0.7);
          padding: 6px 0;
          animation: dropIn 0.18s cubic-bezier(0.22,1,0.36,1);
          backdrop-filter: blur(10px);
        }

        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .en-dd-header {
          padding: 12px 16px 10px;
          border-bottom: 1px solid rgba(200,169,110,0.08);
          margin-bottom: 4px;
        }

        .en-dd-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 16px;
          font-weight: 400;
          color: #e8dcc8;
          letter-spacing: 0.04em;
        }

        .en-dd-email {
          font-size: 10px;
          color: rgba(200,169,110,0.45);
          letter-spacing: 0.06em;
          margin-top: 2px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .en-dd-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          text-decoration: none;
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(232,220,200,0.5);
          transition: color 0.15s, background 0.15s;
          cursor: pointer;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
          font-family: 'Jost', sans-serif;
          font-weight: 300;
        }
        .en-dd-item:hover { color: #e8dcc8; background: rgba(200,169,110,0.05); }
        .en-dd-item.danger { color: rgba(200,100,90,0.65); }
        .en-dd-item.danger:hover { color: #e89890; background: rgba(200,90,80,0.06); }

        .en-dd-divider {
          height: 1px;
          background: rgba(200,169,110,0.08);
          margin: 4px 0;
        }

        /* ── Mobile burger ──────────────────────── */
        .en-burger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: rgba(232,220,200,0.6);
          padding: 4px;
          margin-left: auto;
          transition: color 0.2s;
        }
        .en-burger:hover { color: #e8dcc8; }

        /* ── Mobile drawer ──────────────────────── */
        .en-drawer {
          position: fixed;
          inset: 0;
          z-index: 90;
          background: rgba(10,8,5,0.99);
          padding: 88px 32px 48px;
          display: flex;
          flex-direction: column;
          animation: slideIn 0.3s cubic-bezier(0.22,1,0.36,1);
          overflow-y: auto;
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .en-drawer-close {
          position: absolute;
          top: 20px; right: 20px;
          background: none;
          border: none;
          cursor: pointer;
          color: rgba(232,220,200,0.4);
          padding: 4px;
          transition: color 0.2s;
        }
        .en-drawer-close:hover { color: #e8dcc8; }

        .en-drawer-user {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 36px;
          padding-bottom: 24px;
          border-bottom: 1px solid rgba(200,169,110,0.1);
        }

        .en-drawer-avatar {
          width: 44px; height: 44px;
          background: linear-gradient(135deg, #c8a96e, #8a6a3a);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-weight: 500;
          color: #0d0b08;
          flex-shrink: 0;
        }

        .en-drawer-uname {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 20px;
          font-weight: 300;
          color: #e8dcc8;
        }

        .en-drawer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 2px;
          flex: 1;
        }

        .en-drawer-link {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
          font-size: 11px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(232,220,200,0.5);
          padding: 14px 0;
          border-bottom: 1px solid rgba(200,169,110,0.06);
          transition: color 0.2s, padding-left 0.2s;
          font-weight: 300;
        }
        .en-drawer-link:hover,
        .en-drawer-link.active { color: #e8dcc8; padding-left: 6px; }
        .en-drawer-link.active { color: #c8a96e; }

        .en-drawer-logout {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid rgba(200,169,110,0.1);
          background: none;
          border-bottom: none;
          border-left: none;
          border-right: none;
          cursor: pointer;
          font-family: 'Jost', sans-serif;
          font-size: 11px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(200,100,90,0.6);
          font-weight: 300;
          transition: color 0.2s;
          padding-left: 0;
          width: 100%;
          text-align: left;
        }
        .en-drawer-logout:hover { color: #e89890; }

        /* ── Responsive ─────────────────────────── */
        @media (max-width: 960px) {
          .en-links { display: none; }
          .en-profile-wrap { display: none; }
          .en-burger { display: flex; }
          .en-bar { padding: 0 24px; }
          .en-badge-bar { padding: 5px 24px; }
        }
      `}</style>

      {/* ── Navbar ───────────────────────────────────── */}
      <nav className={`en-nav ${scrolled ? "scrolled" : "flat"}`}>

        {/* Admin badge bar */}
        <div className="en-badge-bar">
          <div className="en-badge">
            <Shield size={10} />
            <div className="en-badge-dot" />
            Employee Portal
          </div>
        </div>

        <div className="en-bar">
          {/* Logo */}
          <Link to="/employee" className="en-logo">
            <span className="en-logo-text">Drape</span>
            <div className="en-logo-sep" />
            <span className="en-logo-sub">Staff</span>
          </Link>

          {/* Desktop links */}
          <ul className="en-links">
            {NAV_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <Link to={href} className={`en-link ${active(href) ? "active" : ""}`}>
                  <Icon size={12} strokeWidth={1.5} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Profile dropdown */}
          <div className="en-profile-wrap" ref={profileRef}>
            <button className="en-profile-btn" onClick={() => setProfile(v => !v)}>
              <div className="en-avatar">
                {displayName.slice(0, 2).toUpperCase()}
              </div>
              <span className="en-profile-name">{displayName}</span>
              <ChevronDown size={12} className={`en-chevron ${profileOpen ? "open" : ""}`} />
            </button>

            {profileOpen && (
              <div className="en-dropdown">
                {profile && (
                  <div className="en-dd-header">
                    <div className="en-dd-name">{profile.full_name ?? displayName}</div>
                    <div className="en-dd-email">{profile.email}</div>
                  </div>
                )}
                <Link to="/employee/profile" className="en-dd-item">
                  <Users size={12} /> My Profile
                </Link>
                <div className="en-dd-divider" />
                <button className="en-dd-item danger" onClick={logout}>
                  <LogOut size={12} /> Sign Out
                </button>
              </div>
            )}
          </div>

          {/* Mobile burger */}
          <button className="en-burger" onClick={() => setMobile(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* ── Mobile drawer ─────────────────────────────── */}
      {mobileOpen && (
        <div className="en-drawer">
          <button className="en-drawer-close" onClick={() => setMobile(false)}>
            <X size={20} />
          </button>

          <div className="en-drawer-user">
            <div className="en-drawer-avatar">{displayName.slice(0, 2).toUpperCase()}</div>
            <div>
              <div className="en-drawer-uname">{profile?.full_name ?? displayName}</div>
              <div style={{ fontSize: 10, letterSpacing: "0.1em", color: "rgba(200,169,110,0.45)", marginTop: 2 }}>
                {profile?.email}
              </div>
            </div>
          </div>

          <ul className="en-drawer-links">
            {NAV_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <Link to={href} className={`en-drawer-link ${active(href) ? "active" : ""}`}>
                  <Icon size={14} strokeWidth={1.5} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <button className="en-drawer-logout" onClick={logout}>
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      )}
    </>
  );
}