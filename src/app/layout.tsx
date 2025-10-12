"use client";

import "./globals.css";
import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "./components/layout/navbar";
import Footer from "./components/layout/Footer";
import { Raleway } from "next/font/google";

const raleway = Raleway({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const hideNavbar = pathname === "/more";

  return (
    <html lang="en">
      <body className={`${raleway.className} bg-black`} suppressHydrationWarning>
        {/* Navbar - conditionally rendered based on route */}
        {!hideNavbar && (
          <div className="fixed top-0 left-0 w-full px-[322px] pt-[36px] z-50 flex items-center">
            <Navbar />
          </div>
        )}
        
        {children}
        
        {/* Footer at the bottom */}
        <Footer />
      </body>
    </html>
  );
}