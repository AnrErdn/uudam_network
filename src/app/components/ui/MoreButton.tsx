import Link from 'next/link';
import Arrow from '@/app/components/icons/Arrow';

export default function MoreButton() {
    return (
        <Link href="/more">
            <div 
                className="flex text-white items-center justify-center gap-[4px] rounded-full px-[24px] py-[12px] w-[176px] h-[44px] cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#78CDD7]/50" 
                style={{
                    color: '#ffffff',
                    background: 'linear-gradient(-120deg, #78CDD7 0%, #5C9CA4 50%, #3F6C71 100%)'
                }}
            >
                Дэлгэрэнгүй <Arrow />
            </div>
        </Link>
    );
}