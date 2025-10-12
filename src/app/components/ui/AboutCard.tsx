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
            className="h-[290px] border-[1px] border-[#D8D8D8]/20 text-white flex flex-col p-[40px] gap-[24px] rounded-[24px] transition-all duration-500 hover:border-[#78CDD7]/40 hover:shadow-xl hover:shadow-[#78CDD7]/10"
            style={{
                transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
                transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)'
            }}
            onMouseMove={(e) => {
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
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            }}
        >
            <div>
                {icon}
            </div>
            <div className="flex flex-col gap-[16px]">
                <h3 className="text-[18px] text-white font-[600]">{title}</h3>
                <p className="text-[14px] text-[#D8D8D8] leading-relaxed">{description}</p>
            </div>
        </div>
    );
}