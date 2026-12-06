import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo.png";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/#menu" },
  { label: "Events", to: "/#events" },
  { label: "About us", to: "/#about" },
];

const Header = ({ cartCount = 0 }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const isNavActive = (itemTo) => {
    if (itemTo === "/") {
      return location.pathname === "/" && !location.hash;
    }
    return `${location.pathname}${location.hash}` === itemTo;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#1C0C00]/95 backdrop-blur-md">
      <div className="container mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-4 sm:h-[84px] sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex shrink-0 items-center focus:outline-none"
        >
          <img
            src={logo}
            alt="pizzashop"
            className="h-6 w-auto object-contain sm:h-7"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex lg:gap-14"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isNavActive(item.to);
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`group relative py-1 text-[15px] font-medium transition-colors duration-200 lg:text-[16px] ${
                  isActive
                    ? "bg-gradient-to-r from-[#FF9C2A] to-[#FF5D29] bg-clip-text text-transparent"
                    : "text-[#B8AFA8] hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-2 left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#FF9C2A] to-[#FF5D29] transition-all duration-200 ${
                    isActive
                      ? "scale-100 opacity-100"
                      : "scale-0 opacity-0 group-hover:scale-75 group-hover:opacity-60"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Log in link button */}
          <Link
            to="/login"
            className={`flex h-[38px] items-center justify-center rounded-full bg-gradient-to-r from-[#FF9C2A] to-[#FF5D29] px-4 text-[13px] font-medium text-white shadow-[0_6px_20px_rgba(255,115,41,0.3)] transition-all duration-200 hover:brightness-110 active:scale-95 sm:h-[42px] sm:w-[136px] sm:px-0 sm:text-[15px] ${
              location.pathname === "/login" ? "ring-2 ring-white/50" : ""
            }`}
          >
            Log in
          </Link>

          {/* Cart link button with badge */}
          <Link
            to="/cart"
            aria-label="Cart"
            className={`relative flex h-[38px] w-[38px] items-center justify-center rounded-full bg-gradient-to-r from-[#FF9C2A] to-[#FF5D29] text-white shadow-[0_6px_20px_rgba(255,115,41,0.3)] transition-all duration-200 hover:brightness-110 active:scale-95 sm:h-[42px] sm:w-[42px] ${
              location.pathname === "/cart" ? "ring-2 ring-white/50" : ""
            }`}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 7h12l1 12H5L6 7z" />
              <path d="M9 7V5a3 3 0 0 1 6 0v2" />
            </svg>

            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-[#1C0C00] shadow">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Burger Button */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/10 active:scale-95 md:hidden"
          >
            {mobileMenuOpen ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown / Drawer Menu */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[#160900] transition-all duration-300 md:hidden ${
          mobileMenuOpen ? "max-h-[320px] opacity-100" : "max-h-0 border-none opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 py-4 sm:px-6">
          {NAV_ITEMS.map((item) => {
            const isActive = isNavActive(item.to);
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition ${
                  isActive
                    ? "bg-gradient-to-r from-[#FF9C2A]/20 to-[#FF5D29]/20 text-[#FF8A2B]"
                    : "text-[#C7BEB7] hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#FF9C2A] to-[#FF5D29]" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;