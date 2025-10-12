"use client";
import { ReactNode } from "react";

interface AboutCardProps {
    icon: ReactNode;
    title: string;
    description: string;
}

export default function AboutCard({ icon, title, description }: AboutCardProps) {
    return (
        <div
            className="h-[290px] sm:h-[320px] md:h-[290px] border-[1px] border-[#D8D8D8]/20 text-white flex flex-col p-[24px] sm:p-[32px] md:p-[40px] gap-[16px] sm:gap-[20px] md:gap-[24px] rounded-[16px] sm:rounded-[20px] md:rounded-[24px] transition-all duration-500 hover:border-[#78CDD7]/40 hover:shadow-xl hover:shadow-[#78CDD7]/10"
            style={{
                transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
                transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)'
            }}
            onMouseMove={(e) => {
                // Disable 3D effect on mobile/tablet
                if (window.innerWidth < 1024) return;
                
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
               
                const centerX = rect.width / 3;
                const centerY = rect.height / 3;
               
                const rotateX = (y - centerY) / 30;
                const rotateY = (centerX - x) / 30;
               
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            }}
            onMouseLeave={(e) => {
                if (window.innerWidth < 1024) return;
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            }}
        >
            <div className="[&>svg]:w-[40px] [&>svg]:h-[40px] sm:[&>svg]:w-[48px] sm:[&>svg]:h-[48px] md:[&>svg]:w-[56px] md:[&>svg]:h-[56px]">
                {icon}
            </div>
            <div className="flex flex-col gap-[12px] sm:gap-[14px] md:gap-[16px]">
                <h3 className="text-[16px] sm:text-[17px] md:text-[18px] text-white font-[600] leading-tight">{title}</h3>
                <p className="text-[13px] sm:text-[13.5px] md:text-[14px] text-[#D8D8D8] leading-relaxed">{description}</p>
            </div>
        </div>
    );
}