import React from "react";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const { t, i18n } = useTranslation("navbar");

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-[#F1FBFD] to-[#FAEFEB] border-b border-[#4FA87880] z-50">
      <div className="navbar max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Left Section */}
        <div className="flex items-center">
          {/* Mobile Dropdown */}
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-white rounded-box shadow-lg mt-3 w-48"
            >
              <li>
                <a>Home</a>
              </li>
              <li>
                <a>About</a>
              </li>
              <li>
                <a>Contact</a>
              </li>
            </ul>
          </div>

          {/* Logos (hidden on small, visible on lg+) */}
          <div className="hidden lg:flex items-center gap-8">
            <img
              src="https://i.ibb.co/nsJb9M9g/portal.png"
              alt="portal"
              className="h-10"
            />
            <img
              src="https://i.ibb.co/60cYp03s/union.png"
              alt="union"
              className="h-10"
            />
            <img
              src="https://i.ibb.co/xKc9WBR5/iom.png"
              alt="iom"
              className="h-10"
            />
          </div>
        </div>

        {/* Center Menu (only visible on large screen) */}
        <div className="hidden lg:flex items-center gap-6">
          <a href="#" className="hover:text-[#4FA878] font-medium">
            Home
          </a>
          <a href="#" className="hover:text-[#4FA878] font-medium">
            About
          </a>
          <a href="#" className="hover:text-[#4FA878] font-medium">
            Services
          </a>
          <a href="#" className="hover:text-[#4FA878] font-medium">
            Contact
          </a>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Language Switch */}
          <button
            onClick={() => changeLanguage("en")}
            className="px-3 py-1 text-sm border rounded-md hover:bg-[#4FA878] hover:text-white transition"
          >
            ENG
          </button>
          <button
            onClick={() => changeLanguage("bn")}
            className="px-3 py-1 text-sm border rounded-md hover:bg-[#4FA878] hover:text-white transition"
          >
            বাংলা
          </button>

          {/* CTA Button */}
          <button className="btn bg-[#4FA878] text-white border-none hover:bg-[#3b8261]">
            {t("contact") || "Contact Us"}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
