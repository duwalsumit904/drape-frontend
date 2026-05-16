import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBag, User, Search, Menu, X, LogOut, Heart } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "New In",      href: "/new" },
  { label: "Women",       href: "/women" },
  { label: "Men",         href: "/men" },
  { label: "Collections", href: "/collections" },
  { label: "Sale",        href: "/sale" },
];

export default function Navbar() {
  const location = useLocation();
  const navigate  = useNavigate();
  const { logout } = useAuth();
  const { profile } = useProfile();

  const [scrolled,       setScrolled]       = useState(false);
  const [mobileOpen,     setMobileOpen]      = useState(false);
  const [searchOpen,     setSearchOpen]      = useState(false);
  const [profileOpen,    setProfileOpen]     = useState(false);
  const [searchQuery,    setSearchQuery]     = useState("");

  const searchInputRef = useRef<HTMLInputElement>(null);
  const profileRef     = useRef<HTMLDivElement>(null);
  const isLoggedIn     = !!localStorage.getItem("access_token");

  /* ── scroll detection ──────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── close mobile menu on route change ────────────────── */
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  /* ── focus search input when opened ───────────────────── */
  useEffect(() => {
    if (searchOpen) setTimeout(() => searchInputRef.current?.focus(), 120);
  }, [searchOpen]);

  /* ── close profile dropdown on outside click ──────────── */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ── lock body scroll when mobile menu is open ────────── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleLogout = async () => {
    setProfileOpen(false);
    await logout();
  };

  const isActive = (href: string) => location.pathname === href;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@200;300;400;500&display=swap');

        /* ── Base ───────────────────────────────────────── */
        .drape-nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          font-family: 'Jost', sans-serif;
          transition: background 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
        }

        .drape-nav.transparent {
          background: linear-gradient(180deg, rgba(13,11,8,0.82) 0%, transparent 100%);
          border-bottom: 1px solid transparent;
          box-shadow: none;
        }

        .drape-nav.scrolled {
          background: rgba(13, 11, 8, 0.97);
          border-bottom: 1px solid rgba(200, 169, 110, 0.14);
          box-shadow: 0 4px 32px rgba(0,0,0,0.5);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        /* ── Top announcement bar ───────────────────────── */
        .drape-announce {
          background: #c8a96e;
          text-align: center;
          padding: 7px 16px;
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #0d0b08;
          transition: max-height 0.4s ease, opacity 0.4s ease;
          max-height: 36px;
          overflow: hidden;
        }

        .drape-nav.scrolled .drape-announce {
          max-height: 0;
          opacity: 0;
          padding-top: 0;
          padding-bottom: 0;
        }

        /* ── Main bar ───────────────────────────────────── */
        .drape-bar {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 0 40px;
          height: 68px;
        }

        /* ── Logo ───────────────────────────────────────── */
        .drape-logo-link {
          text-decoration: none;
          grid-column: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }

        .drape-logo-text {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 28px;
          font-weight: 300;
          letter-spacing: 0.3em;
          color: #e8dcc8;
          text-transform: uppercase;
          line-height: 1;
          transition: color 0.2s;
        }
        .drape-logo-link:hover .drape-logo-text { color: #c8a96e; }

        .drape-logo-sub {
          font-size: 7px;
          font-weight: 300;
          letter-spacing: 0.42em;
          color: rgba(200, 169, 110, 0.55);
          text-transform: uppercase;
        }

        /* ── Desktop nav links ──────────────────────────── */
        .drape-links {
          display: flex;
          align-items: center;
          gap: 32px;
          list-style: none;
          grid-column: 1;
          justify-self: start;
        }

        .drape-links a {
          text-decoration: none;
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: rgba(232, 220, 200, 0.65);
          position: relative;
          padding-bottom: 2px;
          transition: color 0.2s;
        }

        .drape-links a::after {
          content: '';
          position: absolute;
          bottom: -1px; left: 0;
          height: 1px;
          width: 0;
          background: #c8a96e;
          transition: width 0.28s cubic-bezier(0.4,0,0.2,1);
        }

        .drape-links a:hover,
        .drape-links a.active { color: #e8dcc8; }
        .drape-links a:hover::after,
        .drape-links a.active::after { width: 100%; }

        .drape-links a.sale { color: #c87a6e; }
        .drape-links a.sale:hover { color: #e8a098; }
        .drape-links a.sale::after { background: #c87a6e; }

        /* ── Icon actions ───────────────────────────────── */
        .drape-actions {
          display: flex;
          align-items: center;
          gap: 20px;
          grid-column: 3;
          justify-self: end;
        }

        .nav-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: rgba(232, 220, 200, 0.65);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          transition: color 0.2s;
          position: relative;
        }
        .nav-icon-btn:hover { color: #e8dcc8; }

        /* Cart badge */
        .cart-badge {
          position: absolute;
          top: -4px; right: -5px;
          width: 14px; height: 14px;
          border-radius: 50%;
          background: #c8a96e;
          color: #0d0b08;
          font-size: 8px;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          letter-spacing: 0;
        }

        /* ── Profile dropdown ───────────────────────────── */
        .profile-wrap { position: relative; }

        .profile-dropdown {
          position: absolute;
          top: calc(100% + 16px);
          right: 0;
          width: 200px;
          background: rgba(22, 18, 9, 0.98);
          border: 1px solid rgba(200, 169, 110, 0.18);
          box-shadow: 0 16px 48px rgba(0,0,0,0.6);
          padding: 8px 0;
          animation: dropIn 0.2s cubic-bezier(0.22,1,0.36,1);
          backdrop-filter: blur(12px);
        }

        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .profile-header {
          padding: 12px 16px 10px;
          border-bottom: 1px solid rgba(200,169,110,0.1);
          margin-bottom: 4px;
        }

        .profile-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 15px;
          font-weight: 400;
          color: #e8dcc8;
          letter-spacing: 0.04em;
        }

        .profile-email {
          font-size: 10px;
          color: rgba(200,169,110,0.55);
          letter-spacing: 0.06em;
          margin-top: 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          text-decoration: none;
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(232, 220, 200, 0.6);
          transition: color 0.15s, background 0.15s;
          cursor: pointer;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
          font-family: 'Jost', sans-serif;
          font-weight: 300;
        }
        .dropdown-item:hover {
          color: #e8dcc8;
          background: rgba(200,169,110,0.06);
        }
        .dropdown-item.danger { color: rgba(200, 100, 90, 0.7); }
        .dropdown-item.danger:hover {
          color: #e89890;
          background: rgba(200,100,90,0.06);
        }

        .dropdown-divider {
          height: 1px;
          background: rgba(200,169,110,0.1);
          margin: 4px 0;
        }

        /* ── Search overlay ─────────────────────────────── */
        .search-overlay {
          position: fixed;
          inset: 0;
          z-index: 200;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          padding-top: 120px;
          background: rgba(13, 11, 8, 0.97);
          animation: fadeIn 0.25s ease;
          backdrop-filter: blur(8px);
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        .search-close {
          position: absolute;
          top: 28px; right: 40px;
          background: none;
          border: none;
          cursor: pointer;
          color: rgba(232,220,200,0.5);
          transition: color 0.2s;
          padding: 4px;
        }
        .search-close:hover { color: #e8dcc8; }

        .search-label {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 12px;
          font-style: italic;
          letter-spacing: 0.2em;
          color: rgba(200,169,110,0.6);
          margin-bottom: 24px;
          text-transform: uppercase;
        }

        .search-form {
          width: min(600px, calc(100vw - 64px));
          position: relative;
        }

        .search-input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(200,169,110,0.35);
          color: #e8dcc8;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 36px;
          font-weight: 300;
          letter-spacing: 0.04em;
          padding: 8px 48px 12px 0;
          outline: none;
          caret-color: #c8a96e;
        }

        .search-input::placeholder {
          color: rgba(232,220,200,0.18);
          font-style: italic;
        }

        .search-submit {
          position: absolute;
          right: 0; top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: rgba(200,169,110,0.55);
          padding: 4px;
          transition: color 0.2s;
        }
        .search-submit:hover { color: #c8a96e; }

        .search-line {
          width: min(600px, calc(100vw - 64px));
          height: 1px;
          background: linear-gradient(90deg, #c8a96e, transparent);
          margin-top: 0;
          animation: expandLine 0.4s 0.1s cubic-bezier(0.4,0,0.2,1) both;
          transform-origin: left;
        }

        @keyframes expandLine {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }

        /* ── Mobile menu ────────────────────────────────── */
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: rgba(232,220,200,0.7);
          padding: 4px;
          transition: color 0.2s;
        }
        .mobile-menu-btn:hover { color: #e8dcc8; }

        .mobile-overlay {
          position: fixed;
          inset: 0;
          z-index: 90;
          background: rgba(13, 11, 8, 0.98);
          display: flex;
          flex-direction: column;
          padding: 100px 40px 48px;
          animation: slideRight 0.35s cubic-bezier(0.22,1,0.36,1);
          overflow-y: auto;
        }

        @keyframes slideRight {
          from { opacity: 0; transform: translateX(-24px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .mobile-close {
          position: absolute;
          top: 24px; right: 24px;
          background: none;
          border: none;
          cursor: pointer;
          color: rgba(232,220,200,0.5);
          padding: 4px;
          transition: color 0.2s;
        }
        .mobile-close:hover { color: #e8dcc8; }

        .mobile-links {
          list-style: none;
          margin-bottom: 40px;
        }

        .mobile-links li { border-bottom: 1px solid rgba(200,169,110,0.08); }

        .mobile-links a {
          display: block;
          text-decoration: none;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 30px;
          font-weight: 300;
          letter-spacing: 0.08em;
          color: rgba(232,220,200,0.7);
          padding: 16px 0;
          transition: color 0.2s, padding-left 0.2s;
        }
        .mobile-links a:hover,
        .mobile-links a.active {
          color: #e8dcc8;
          padding-left: 8px;
        }
        .mobile-links a.sale { color: #c87a6e; }

        .mobile-actions {
          display: flex;
          flex-direction: column;
          gap: 4px;
          border-top: 1px solid rgba(200,169,110,0.12);
          padding-top: 24px;
        }

        .mobile-action-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 0;
          text-decoration: none;
          font-size: 10px;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: rgba(232, 220, 200, 0.5);
          cursor: pointer;
          background: none;
          border: none;
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          transition: color 0.2s;
          width: 100%;
          text-align: left;
        }
        .mobile-action-link:hover { color: #e8dcc8; }
        .mobile-action-link.danger { color: rgba(200,100,90,0.6); }
        .mobile-action-link.danger:hover { color: #e89890; }

        /* ── Responsive ─────────────────────────────────── */
        @media (max-width: 900px) {
          .drape-links { display: none; }
          .mobile-menu-btn { display: flex; }
          .drape-bar { grid-template-columns: auto 1fr auto; gap: 0; padding: 0 24px; }
          .drape-logo-link { justify-self: center; }
          .drape-actions .search-desktop,
          .drape-actions .wishlist-desktop { display: none; }
        }

        @media (max-width: 480px) {
          .drape-bar { padding: 0 16px; }
          .mobile-overlay { padding: 90px 24px 40px; }
          .search-input { font-size: 26px; }
        }
      `}</style>

      {/* ── Navbar ──────────────────────────────────────────── */}
      <nav className={`drape-nav ${scrolled ? "scrolled" : "transparent"}`}>
        {/* Announcement bar */}
        <div className="drape-announce">
          Free shipping on orders over $150 &nbsp;·&nbsp; New collection just dropped
        </div>

        <div className="drape-bar">
          {/* Desktop nav links */}
          <ul className="drape-links">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  to={href}
                  className={[
                    isActive(href) ? "active" : "",
                    label === "Sale"  ? "sale"   : "",
                  ].join(" ").trim()}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger (left on mobile grid) */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          {/* Logo (always centered) */}
          <Link to="/home" className="drape-logo-link">
            <span className="drape-logo-text">Drape</span>
            <span className="drape-logo-sub">Est. 2024</span>
          </Link>

          {/* Icon actions */}
          <div className="drape-actions">
            {/* Search */}
            <button
              className="nav-icon-btn search-desktop"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <Search size={17} />
            </button>

            {/* Wishlist */}
            {isLoggedIn && (
              <Link to="/wishlist" className="nav-icon-btn wishlist-desktop" aria-label="Wishlist">
                <Heart size={17} />
              </Link>
            )}

            {/* Cart */}
            <Link to="/cart" className="nav-icon-btn" aria-label="Cart">
              <ShoppingBag size={17} />
              {/* swap 0 for real cart count from your store */}
              {/* <span className="cart-badge">2</span> */}
            </Link>

            {/* Profile / Auth */}
            {isLoggedIn ? (
              <div className="profile-wrap" ref={profileRef}>
                <button
                  className="nav-icon-btn"
                  onClick={() => setProfileOpen((v) => !v)}
                  aria-label="Account"
                >
                  <User size={17} />
                </button>

                {profileOpen && (
                  <div className="profile-dropdown">
                    {profile && (
                      <div className="profile-header">
                        <div className="profile-name">
                          {profile.first_name ?? "Welcome back"}
                        </div>
                        <div className="profile-email">{profile.email}</div>
                      </div>
                    )}
                    <Link to="/profile"   className="dropdown-item"><User size={12} /> My Profile</Link>
                    <Link to="/orders"    className="dropdown-item"><ShoppingBag size={12} /> My Orders</Link>
                    <Link to="/wishlist"  className="dropdown-item"><Heart size={12} /> Wishlist</Link>
                    <div className="dropdown-divider" />
                    <button className="dropdown-item danger" onClick={handleLogout}>
                      <LogOut size={12} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/" className="nav-icon-btn" aria-label="Sign in">
                <User size={17} />
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* ── Search overlay ──────────────────────────────────── */}
      {searchOpen && (
        <div className="search-overlay">
          <button
            className="search-close"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            <X size={20} />
          </button>

          <p className="search-label">What are you looking for?</p>

          <form className="search-form" onSubmit={handleSearch}>
            <input
              ref={searchInputRef}
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search styles, brands…"
            />
            <button type="submit" className="search-submit" aria-label="Submit search">
              <Search size={20} />
            </button>
          </form>
          <div className="search-line" />
        </div>
      )}

      {/* ── Mobile menu ─────────────────────────────────────── */}
      {mobileOpen && (
        <div className="mobile-overlay">
          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>

          <ul className="mobile-links">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  to={href}
                  className={[
                    isActive(href) ? "active" : "",
                    label === "Sale" ? "sale"  : "",
                  ].join(" ").trim()}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mobile-actions">
            <button
              className="mobile-action-link"
              onClick={() => { setMobileOpen(false); setSearchOpen(true); }}
            >
              <Search size={14} /> Search
            </button>

            {isLoggedIn ? (
              <>
                <Link to="/profile"  className="mobile-action-link"><User        size={14} /> My Profile</Link>
                <Link to="/orders"   className="mobile-action-link"><ShoppingBag size={14} /> My Orders</Link>
                <Link to="/wishlist" className="mobile-action-link"><Heart       size={14} /> Wishlist</Link>
                <button className="mobile-action-link danger" onClick={handleLogout}>
                  <LogOut size={14} /> Sign Out
                </button>
              </>
            ) : (
              <Link to="/" className="mobile-action-link"><User size={14} /> Sign In</Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}