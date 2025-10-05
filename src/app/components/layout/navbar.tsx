import React from "react";
import PhoneButton from "../icons/PhoneButton";
import TextLogo from "../icons/TextLogo";
import UudamLogo from "../icons/UudamLogo";

export default function Navbar() {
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
  };

  const handleLogoClick = () => {
    const homeElement = document.querySelector("#home");
    if (homeElement) {
      homeElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handlePhoneClick = () => {
    const footerElement = document.querySelector("#footer");
    if (footerElement) {
      footerElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav
      className="w-[1276px] h-[64px] mx-auto flex items-center justify-between rounded-full 
                 px-[12px] py-[12px]"
      style={{
        background: "rgba(64, 64, 64, 0.3)",
        border: "1px solid rgba(216, 216, 216, 0.1)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div className="flex items-center gap-[16px] cursor-pointer" onClick={handleLogoClick}>
        <UudamLogo className="w-8 h-8" />
        <TextLogo className="text-white text-[16px] font-semibold whitespace-nowrap" />
      </div>

      <div className="flex items-center gap-[60px]">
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

      <div onClick={handlePhoneClick}>
        <PhoneButton className="w-10 h-10 stroke-[#78CDD7] stroke-[1px] rounded-full cursor-pointer" />
      </div>
    </nav>
  );
}