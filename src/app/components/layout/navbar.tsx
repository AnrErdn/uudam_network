"use client";

import React, { useState } from "react";
import PhoneButton from "../icons/PhoneButton";
import TextLogo from "../icons/TextLogo";
import UudamLogo from "../icons/UudamLogo";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { text: "Бидний тухай", href: "#about" },
    { text: "Үйлчилгээ", href: "#service" },
    { text: "Үйл ажиллагаа", href: "#vision" },
    { text: "Төслүүд", href: "#projects" }
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setIsMenuOpen(false);
  };

  const handleLogoClick = () => {
    const homeElement = document.querySelector("#home");
    if (homeElement) {
      homeElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setIsMenuOpen(false);
  };

  const handlePhoneClick = () => {
    const footerElement = document.querySelector("#footer");
    if (footerElement) {
      footerElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <div className="w-full flex justify-center px-4">
        {/* Desktop Navbar - shows above 1350px */}
        <nav
          className="w-[1276px] h-[64px] hidden min-[1350px]:flex items-center gap-[80px] rounded-full
                     px-[12px] py-[12px] text-white origin-center transition-transform duration-200"
          style={{
            background: "rgba(64, 64, 64, 0.3)",
            border: "1px solid rgba(216, 216, 216, 0.1)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            transform: "scale(min(1, calc((100vw - 64px) / 1276)))",
          }}
        >
          <div className="flex items-center gap-[16px] cursor-pointer" onClick={handleLogoClick}>
            <UudamLogo className="w-8 h-8 flex-shrink-0" />
            <TextLogo className="text-white text-[16px] font-semibold whitespace-nowrap" />
          </div>

          <div className="flex items-center gap-[60px] flex-1 justify-center">
            {menuItems.map((item) => (
              <a
                key={item.text}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className="relative text-white text-[16px] font-normal whitespace-nowrap transition-all duration-500 ease-out hover:text-[#78CDD7] hover:tracking-wider hover:scale-95"
                style={{
                  textShadow: "0 0 0px rgba(120, 205, 215, 0)",
                  transition:
                    "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), text-shadow 0.5s ease-out",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.textShadow =
                    "0 0 20px rgba(120, 205, 215, 1), 0 0 60px rgba(120, 205, 215, 0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.textShadow =
                    "0 0 0px rgba(120, 205, 215, 0)";
                }}
              >
                <span className="relative z-10">{item.text}</span>
                <span
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-[#78CDD7] to-transparent opacity-0 blur-md transition-opacity duration-500 hover:opacity-30"
                  style={{
                    transform: "scaleX(0)",
                    transition:
                      "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.5s ease-out",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scaleX(1)";
                    e.currentTarget.style.opacity = "0.3";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scaleX(0)";
                    e.currentTarget.style.opacity = "0";
                  }}
                />
              </a>
            ))}
          </div>

          <div onClick={handlePhoneClick} className="flex-shrink-0 cursor-pointer">
            <PhoneButton className="w-10 h-10 stroke-[#78CDD7] stroke-[1px] rounded-full" />
          </div>
        </nav>

        {/* Mobile Navbar - shows below 1350px */}
        <nav
          className="w-[95%] max-w-[600px] h-[64px] flex min-[1350px]:hidden items-center justify-between rounded-full
                     px-[16px] py-[12px] text-white"
          style={{
            background: "rgba(64, 64, 64, 0.3)",
            border: "1px solid rgba(216, 216, 216, 0.1)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
          }}
        >
          <div className="flex items-center gap-[12px] cursor-pointer" onClick={handleLogoClick}>
            <UudamLogo className="w-8 h-8 flex-shrink-0" />
            <TextLogo className="text-white text-[16px] font-semibold whitespace-nowrap" />
          </div>

          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 flex flex-col items-center justify-center gap-[6px] cursor-pointer z-50 relative"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-[2px] bg-white transition-all duration-300 ${
                isMenuOpen ? "rotate-45 translate-y-[8px]" : ""
              }`}
            />
            <span
              className={`w-6 h-[2px] bg-white transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-6 h-[2px] bg-white transition-all duration-300 ${
                isMenuOpen ? "-rotate-45 -translate-y-[8px]" : ""
              }`}
            />
          </button>
        </nav>
      </div>

      {/* Mobile Menu Overlay - only shows below 1350px */}
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-md z-40 min-[1350px]:hidden transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
      >
        <div
          className={`fixed top-[100px] left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] rounded-3xl transition-all duration-300 ${
            isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          }`}
          style={{
            background: "rgba(64, 64, 64, 0.95)",
            border: "1px solid rgba(216, 216, 216, 0.2)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col gap-2 p-6">
            {menuItems.map((item) => (
              <a
                key={item.text}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className="text-white text-[18px] font-normal py-4 px-4 rounded-xl transition-all duration-300 hover:bg-white/10 hover:text-[#78CDD7]"
              >
                {item.text}
              </a>
            ))}
            <button
              onClick={handlePhoneClick}
              className="flex items-center justify-center gap-3 text-white text-[18px] font-normal py-4 px-4 rounded-xl transition-all duration-300 hover:bg-white/10 hover:text-[#78CDD7] mt-2"
            >
              <PhoneButton className="w-6 h-6 stroke-[#78CDD7] stroke-[1px]" />
              <span>Холбогдох</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}