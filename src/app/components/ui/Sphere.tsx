"use client";
import { useEffect, useState } from 'react';

export default function Sphere() {
    const [position, setPosition] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            const shouldShow = window.innerWidth <= 1880;
            console.log('Window width:', window.innerWidth, 'Should show:', shouldShow); // Debug log
            setIsVisible(shouldShow);
        };

        handleResize(); // Check on mount
        window.addEventListener('resize', handleResize);
        
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (!isVisible) return;
        
        let currentPosition = 0;
        let direction = 1;
        const speed = 0.3;
        const maxMove = 300;
        
        function animate() {
            currentPosition += speed * direction;
           
            if (currentPosition >= maxMove) {
                currentPosition = maxMove;
                direction = -1;
            }
            if (currentPosition <= -maxMove) {
                currentPosition = -maxMove;
                direction = 1;
            }
            
            setPosition(currentPosition);
            requestAnimationFrame(animate);
        }
       
        const animationId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationId);
    }, [isVisible]);

    if (!isVisible) {
        return null;
    }

    return (
        <div className="relative w-full h-screen overflow-hidden pointer-events-none">
            {/* Animated ellipse - moving left to right */}
            <div
                className="absolute left-1/2 rounded-full"
                style={{
                    width: '2820px',
                    height: '3450px',
                    bottom: '-2784px',
                    background: 'linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.5) 50%, rgba(255, 255, 255, 0) 100%)',
                    filter: 'blur(76px)',
                    transform: `translateX(calc(-50% + ${position}px)) rotate(15deg)`,
                    zIndex: 2,
                }}
            />
           
            {/* Glow effect - Radial gradient behind everything */}
            <div
                className="absolute left-1/2 -translate-x-1/2 rounded-full"
                style={{
                    width: '3480px',
                    height: '3480px',
                    bottom: '-2784px',
                    background: 'radial-gradient(circle at center, rgba(120, 205, 215, 0.95) 0%, rgba(120, 205, 215, 0.6) 30%, rgba(120, 205, 215, 0.3) 60%, rgba(120, 205, 215, 0.05) 85%, rgba(0, 0, 0, 0) 100%)',
                    filter: 'blur(135px)',
                    zIndex: 5,
                }}
            />
           
            {/* Cyan STROKE sphere - 16px ABOVE the black sphere */}
            <div
                className="absolute left-1/2 -translate-x-1/2 rounded-full border-[1px] z-10"
                style={{
                    width: '3480px',
                    height: '3480px',
                    bottom: '-2768px',
                    borderColor: '#78CDD7',
                    backgroundColor: 'transparent',                
                }}
            />
           
            {/* Black FILLED sphere */}
            <div
                className="absolute left-1/2 -translate-x-1/2 rounded-full z-20"
                style={{
                    width: '3480px',
                    height: '3480px',
                    bottom: '-2784px',
                    backgroundColor: '#000000',
                }}
            />
        </div>
    );
}