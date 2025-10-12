import React from 'react';
import UudamLogo from '../icons/UudamLogo';
import TextLogo from '../icons/TextLogo';

export default function Footer() {
  return (
    <footer id="footer" className="relative border-t border-[#78CDD7]/20 bg-black">
      {/* Subtle glow line at top */}
      <div 
        className="absolute top-0 left-0 w-full h-[1px]" 
        style={{
          background: 'linear-gradient(90deg, transparent 0%, #78CDD7 50%, transparent 100%)',
          boxShadow: '0 0 10px rgba(120, 205, 215, 0.3)'
        }}
      />
      
      <div 
        className="origin-top"
        style={{
          padding: '80px 322px',
          transform: 'scale(min(1, calc(100vw / 1920)))',
        }}
      >
        <div className="grid grid-cols-3 gap-[120px]">
          {/* Column 1: Logo and description */}
          <div className="flex flex-col gap-[24px]">
            <div className="flex items-center gap-[12px]">
              <UudamLogo className="w-10 h-10" />
              <TextLogo className="text-white text-[18px] font-semibold" />
            </div>
            <p className="text-[#D8D8D8] text-[14px] leading-relaxed">
              Монголын хамгийн шилдэг камер болон кибер аюулгүй байдлын шийдэл санал болгодог компани.
            </p>
            {/* Social links - clean and minimal */}
            <div className="flex gap-[16px] mt-[4px]">
              <a 
                href="#" 
                className="text-[#78CDD7]/60 hover:text-[#78CDD7] transition-colors duration-300"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="text-[#78CDD7]/60 hover:text-[#78CDD7] transition-colors duration-300"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="text-[#78CDD7]/60 hover:text-[#78CDD7] transition-colors duration-300"
                aria-label="X (Twitter)"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Working Hours */}
          <div className="flex flex-col gap-[20px]">
            <h3 className="text-white text-[16px] font-[600]">Ажлын цаг</h3>
            <div className="flex flex-col gap-[10px] text-[14px]">
              <div className="grid grid-cols-2 gap-x-[40px]">
                <span className="text-[#D8D8D8]">Даваа - Баасан</span>
                <span className="text-white font-[500] text-right">09:00 - 18:00</span>
              </div>
              <div className="grid grid-cols-2 gap-x-[40px]">
                <span className="text-[#D8D8D8]">Бямба</span>
                <span className="text-white font-[500] text-right">10:00 - 16:00</span>
              </div>
              <div className="grid grid-cols-2 gap-x-[40px]">
                <span className="text-[#D8D8D8]">Ням</span>
                <span className="text-white font-[500] text-right">Амарна</span>
              </div>
              <div className="mt-[12px] pt-[12px] border-t border-[#78CDD7]/20">
                <p className="text-[#78CDD7] text-[13px] font-[500]">24/7 Яаралтай үйлчилгээ</p>
              </div>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col gap-[20px]">
            <h3 className="text-white text-[16px] font-[600] mb-[4px]">Холбоо барих</h3>
            <div className="flex flex-col gap-[16px] text-[14px]">
              <a 
                href="tel:+976-1234-5678" 
                className="text-[#D8D8D8] hover:text-[#78CDD7] transition-colors duration-300"
              >
                +976 1234 5678
              </a>
              
              <a 
                href="mailto:info@uudam.mn" 
                className="text-[#D8D8D8] hover:text-[#78CDD7] transition-colors duration-300"
              >
                info@uudam.mn
              </a>
              
              <p className="text-[#D8D8D8] leading-relaxed">
                Сүхбаатар дүүрэг<br />
                Улаанбаатар, Монгол Улс
              </p>
            </div>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="mt-[60px] pt-[30px] border-t border-[#78CDD7]/10 text-center">
          <p className="text-[#D8D8D8]/50 text-[13px]">
            © 2025 Uudam. Бүх эрх хуулиар хамгаалагдсан.
          </p>
        </div>
      </div>
    </footer>
  );
}