import React, { useState } from "react";
import logo from "../../assets/logo.png";

const Header = () => {
  const [activeNav, setActiveNav] = useState("Home");

  const navItems = ["Home", "Menu", "Events", "About us"];

  return (
    <header className="w-full bg-[#1C0C00] py-6">
      <div className="mx-auto flex max-w-[1250px] items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <a href="/" className="flex items-center">
          <img
            src={logo}
            alt="pizzashop"
            className="h-7 w-auto object-contain"
          />
        </a>

        <nav className="hidden items-center gap-12 md:flex lg:gap-16">
          {navItems.map((item) => {
            const isActive = activeNav === item;
            return (
              <button
                key={item}
                onClick={() => setActiveNav(item)}
                className={`relative cursor-pointer text-[16px] font-normal transition-colors duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-[#FF9C2A] to-[#FF5D29] bg-clip-text text-transparent"
                    : "text-[#A3A3A3] hover:text-white"
                }`}
              >
                {item}
                {isActive && (
                  <span className="absolute -bottom-2.5 left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#FF9C2A] to-[#FF5D29]" />
                )}
              </button>
            );
          })}
        </nav>


        <div className="flex items-center gap-5">
          <button
            type="button"
            className="h-[40px] w-[140px] cursor-pointer rounded-full bg-gradient-to-r from-[#FF9C2A] to-[#FF5D29] text-[15px] font-medium text-white shadow-[0_6px_20px_rgba(255,115,41,0.3)] transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            Log in
          </button>

          <button
            type="button"
            aria-label="Cart"
            className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#FF9C2A] to-[#FF5D29] text-white shadow-[0_6px_20px_rgba(255,115,41,0.3)] transition-transform duration-200 hover:scale-105 active:scale-95"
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
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;