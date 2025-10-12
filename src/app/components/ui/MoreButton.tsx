import Link from 'next/link';
import Arrow from '@/app/components/icons/Arrow';

export default function MoreButton() {
    return (
        <Link href="/more">
            <div
                className="flex text-white items-center justify-center gap-[3px] sm:gap-[4px] rounded-full px-[20px] sm:px-[22px] md:px-[24px] py-[10px] sm:py-[11px] md:py-[12px] w-[150px] sm:w-[163px] md:w-[176px] h-[40px] sm:h-[42px] md:h-[44px] cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#78CDD7]/50 text-[14px] sm:text-[15px] md:text-[16px]"
                style={{
                    color: '#ffffff',
                    background: 'linear-gradient(-120deg, #78CDD7 0%, #5C9CA4 50%, #3F6C71 100%)'
                }}
            >
                Дэлгэрэнгүй 
                <span className="[&>svg]:w-[14px] [&>svg]:h-[14px] sm:[&>svg]:w-[15px] sm:[&>svg]:h-[15px] md:[&>svg]:w-[16px] md:[&>svg]:h-[16px]">
                    <Arrow />
                </span>
            </div>
        </Link>
    );
}