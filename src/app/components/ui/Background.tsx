"use client";

import React, { useEffect, useRef } from 'react';

// This component creates a space background with moving stars
const SpaceStars = () => {
  // useRef lets us access the canvas element directly
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Store stars in a ref so they don't get recreated
  const starsRef = useRef<Array<{
    x: number;      // horizontal position
    y: number;      // vertical position
    size: number;   // how big the star is
    speedX: number; // how fast it moves horizontally
    speedY: number; // how fast it moves vertically
  }>>([]);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Get the drawing context (like a paintbrush for the canvas)
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Make canvas fill the whole screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Only create stars once (if they don't exist yet)
    if (starsRef.current.length === 0) {
      const numberOfStars = 200;
      
      // Generate random stars
      for (let i = 0; i < numberOfStars; i++) {
        starsRef.current.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 0.6 + 0.4, // random size between 0.3 and 0.8 pixels
          speedX: (Math.random() - 0.5) * 0.3, // random horizontal speed
          speedY: (Math.random() - 0.5) * 0.3  // random vertical speed
        });
      }
    }
    
    const stars = starsRef.current;
    
    // This function draws everything on the screen
    function animate() {
      if (!ctx || !canvas) return;
      
      // Clear the screen (paint it black)
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw each star
      stars.forEach(star => {
        // Move the star
        star.x += star.speedX;
        star.y += star.speedY;
        
        // If star goes off screen, wrap it around to the other side
        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;
        if (star.y < 0) star.y = canvas.height;
        if (star.y > canvas.height) star.y = 0;
        
        // Draw the glow effect (outer circle)
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)'; // very transparent white
        ctx.fill();
        
        // Draw the star itself (inner circle)
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)'; // semi-transparent white
        ctx.fill();
      });
      
      // Call animate again for the next frame (creates the animation loop)
      requestAnimationFrame(animate);
    }
    
    // Start the animation
    animate();
    
    // Handle window resize
    const handleResize = () => {
      const oldWidth = canvas.width;
      const oldHeight = canvas.height;
      const newWidth = window.innerWidth;
      const newHeight = window.innerHeight;
      
      canvas.width = newWidth;
      canvas.height = newHeight;
      
      // Scale all star positions to match the new screen size
      stars.forEach(star => {
        star.x = (star.x / oldWidth) * newWidth;
        star.y = (star.y / oldHeight) * newHeight;
      });
    };
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup function (runs when component is removed)
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return (
    <canvas 
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: 'block', background: '#000000' }}
    />
  );
};

export default SpaceStars;