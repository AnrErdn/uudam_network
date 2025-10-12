"use client";
import Image from "next/image";

interface ProjectCardProps {
    id: number;
    title: string;
    category: string;
    location: string;
    date: string;
    description: string;
    image: string;
}

export default function ProjectCard({ id, title, category, location, date, description, image }: ProjectCardProps) {
    return (
        <div
            className="group relative bg-[#1A1A1A] rounded-[16px] sm:rounded-[20px] md:rounded-[24px] overflow-hidden border border-[#D8D8D8]/10 transition-all duration-300 hover:border-[#78CDD7]/40 hover:shadow-xl hover:shadow-[#78CDD7]/10 md:hover:-translate-y-2"
        >
            {/* Project Image */}
            <div className="relative h-[200px] sm:h-[240px] md:h-[280px] overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            {/* Project Info */}
            <div className="p-[20px] sm:p-[26px] md:p-[32px]">
                <div className="flex items-center gap-[8px] sm:gap-[10px] md:gap-[12px] mb-[12px] sm:mb-[14px] md:mb-[16px] flex-wrap">
                    <span className="px-[10px] sm:px-[11px] md:px-[12px] py-[3px] sm:py-[3.5px] md:py-[4px] bg-[#78CDD7]/10 text-[#78CDD7] text-[11px] sm:text-[11.5px] md:text-[12px] rounded-full transition-colors duration-300 group-hover:bg-[#78CDD7]/20 whitespace-nowrap">
                        {category}
                    </span>
                    <span className="text-[#D8D8D8]/60 text-[12px] sm:text-[13px] md:text-[14px]">
                        {date}
                    </span>
                </div>
               
                <h3 className="text-white text-[20px] sm:text-[22px] md:text-[24px] font-[600] mb-[10px] sm:mb-[11px] md:mb-[12px] group-hover:text-[#78CDD7] transition-colors duration-300 leading-tight">
                    {title}
                </h3>
               
                <p className="text-[#D8D8D8] text-[13px] sm:text-[13.5px] md:text-[14px] mb-[12px] sm:mb-[14px] md:mb-[16px] leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {description}
                </p>
               
                <div className="flex items-center gap-[6px] sm:gap-[7px] md:gap-[8px] text-[#D8D8D8]/60 text-[12px] sm:text-[13px] md:text-[14px]">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="sm:w-[15px] sm:h-[15px] md:w-[16px] md:h-[16px] flex-shrink-0">
                        <path d="M8 8.5C9.1 8.5 10 7.6 10 6.5C10 5.4 9.1 4.5 8 4.5C6.9 4.5 6 5.4 6 6.5C6 7.6 6.9 8.5 8 8.5ZM8 10C5.83 10 2 11.09 2 13.25V14.5H14V13.25C14 11.09 10.17 10 8 10Z"
                              fill="currentColor" opacity="0.6"/>
                    </svg>
                    <span className="truncate">{location}</span>
                </div>
            </div>
            

            {/* Hover effect border */}
            <div className="absolute bottom-0 left-0 w-full h-[2px] sm:h-[2.5px] md:h-[3px] bg-gradient-to-r from-transparent via-[#78CDD7] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
        </div>
    );
}