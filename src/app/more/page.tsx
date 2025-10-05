'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Service {
    id: number;
    title: string;
    description: string;
    features: string[];
    products: string[];
    image?: string;
}

export default function MorePage() {
    const services: Service[] = [
        {
            id: 1,
            title: "Камер суурилуулалт ба систем",
            description: "Өндөр нарийвчлалтай камер системийг суурилуулж, 24/7 хяналт тавих боломжийг бүрдүүлнэ.",
            features: [
                "HD/4K чанарын камер суурилуулалт",
                "Шөнийн харааны технologi",
                "Алсын зайнаас хяналт (Mobile & Web)",
                "Хадгалах багтаамжийн тохиргоо",
                "24/7 техникийн дэмжлэг"
            ],
            products: [
                "Hikvision / Dahua IP камер",
                "NVR бичлэг хадгалах төхөөрөмж",
                "POE Switch сүлжээний төхөөрөмж",
                "Монитор дэлгэц",
                "Кабель, холбох хэрэгсэл"
            ],
            image: "/images/camera.png"
        },
        {
            id: 2,
            title: "Сүлжээний тохиргоо ба засвар",
            description: "Компаний дотоод сүлжээг найдвартай, хурдан ажиллагаатай болгох бүрэн шийдэл.",
            features: [
                "Ethernet сүлжээний суурилуулалт",
                "WiFi сүлжээний тохиргоо",
                "Router, Switch тохиргоо",
                "Сүлжээний аюулгүй байдал",
                "Интернэт холболтын оновчлол"
            ],
            products: [
                "Cisco / TP-Link Router",
                "Managed Switch",
                "WiFi Access Point",
                "UPS цахилгаан нөөц",
                "Cat6/Cat7 сүлжээний кабель"
            ],
            image: "/images/network.jpg"
        },
        {
            id: 3,
            title: "Кибер аюулгүй байдал",
            description: "Таны мэдээлэл, систем болон сүлжээг хакер халдлагаас хамгаалах цогц шийдэл.",
            features: [
                "Firewall суурилуулалт, тохиргоо",
                "VPN холболт тохируулах",
                "Антивирус программ суулгах",
                "Нууц үг, эрх хандалтын менежмент",
                "Хэрэглэгчийн сургалт"
            ],
            products: [
                "Fortinet / Sophos Firewall",
                "Kaspersky / ESET антивирус",
                "VPN сервер",
                "Encryption програм хангамж",
                "Биометрик систем"
            ],
            image: "/images/cyber.jpg"
        }
    ];

    return (
        <div className="min-h-screen bg-black">
            {/* Back Button */}
            <div className="fixed top-[50px] left-[80px] z-40">
                <Link href="/">
                    <div className="flex items-center gap-[8px] text-[#78CDD7] hover:text-white transition-colors duration-300 cursor-pointer group">
                        <svg 
                            width="24" 
                            height="24" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            className="transition-transform duration-300 group-hover:-translate-x-1"
                        >
                            <path 
                                d="M19 12H5M5 12L12 19M5 12L12 5" 
                                stroke="currentColor" 
                                strokeWidth="2" 
                                strokeLinecap="round" 
                                strokeLinejoin="round"
                            />
                        </svg>
                        <span className="text-[16px] font-[500]">Буцах</span>
                    </div>
                </Link>
            </div>

            {/* Hero Section */}
            <section className="relative pt-[50px] pb-[80px]">
                <div className="w-[1276px] mx-auto text-center">
                    <h1 className="text-white text-[52px] font-[600] mb-[16px]">
                        МАНАЙ <span className="text-[#78CDD7]">ҮЙЛЧИЛГЭЭ</span>
                    </h1>
                    <p className="text-[#D8D8D8] text-[16px] max-w-[700px] mx-auto">
                        Бид таны хэрэгцээнд тохирсон аюулгүй байдлын цогц шийдлийг санал болгодог.
                    </p>
                </div>
            </section>

            {/* Services Detail */}
            <section className="pb-[120px]">
                <div className="w-[1276px] mx-auto flex flex-col gap-[80px]">
                    {services.map((service, index) => (
                        <div 
                            key={service.id}
                            className={`flex items-center gap-[60px] ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
                        >
                            {/* Image */}
                            <div className="w-1/2 relative h-[400px] rounded-[24px] overflow-hidden group">
                                {service.image ? (
                                    <Image 
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#78CDD7]/20 to-[#3F6C71]/20">
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="text-[#78CDD7]/40 text-[72px] font-[600]">
                                                {service.id}
                                            </div>
                                        </div>
                                    </div>
                                )}
                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                            </div>

                            {/* Content */}
                            <div className="w-1/2 flex flex-col gap-[24px]">
                                <h2 className="text-white text-[36px] font-[600]">
                                    {service.title}
                                </h2>
                                <p className="text-[#D8D8D8] text-[16px] leading-relaxed">
                                    {service.description}
                                </p>

                                {/* Features */}
                                <div>
                                    <h3 className="text-[#78CDD7] text-[20px] font-[600] mb-[16px]">
                                        Онцлог шинж чанарууд
                                    </h3>
                                    <ul className="space-y-[12px]">
                                        {service.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-start gap-[12px] text-[#D8D8D8] text-[14px]">
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="mt-[2px] flex-shrink-0">
                                                    <path d="M16.25 5L7.5 13.75L3.75 10" stroke="#78CDD7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Products */}
                                <div>
                                    <h3 className="text-[#78CDD7] text-[20px] font-[600] mb-[16px]">
                                        Ашиглагдах төхөөрөмж
                                    </h3>
                                    <div className="flex flex-wrap gap-[8px]">
                                        {service.products.map((product, idx) => (
                                            <span 
                                                key={idx}
                                                className="px-[16px] py-[8px] bg-[#1A1A1A] border border-[#D8D8D8]/10 rounded-full text-[#D8D8D8] text-[14px]"
                                            >
                                                {product}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="pb-[120px]">
                <div className="w-[1276px] mx-auto text-center bg-gradient-to-r from-[#78CDD7]/10 to-[#3F6C71]/10 rounded-[24px] p-[60px] border border-[#78CDD7]/20">
                    <h2 className="text-white text-[36px] font-[600] mb-[16px]">
                        Үнийн санал авах уу?
                    </h2>
                    <p className="text-[#D8D8D8] text-[16px] mb-[32px] max-w-[600px] mx-auto">
                        Таны төсөл, хэрэгцээнд тохирсон үнийн саналыг бид үнэ төлбөргүй бэлтгэж өгнө.
                    </p>
                    <Link href="/#footer">
                        <div 
                            className="inline-flex items-center justify-center gap-[8px] rounded-full px-[32px] py-[16px] cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#78CDD7]/50" 
                            style={{
                                color: '#ffffff',
                                background: 'linear-gradient(-120deg, #78CDD7 0%, #5C9CA4 50%, #3F6C71 100%)'
                            }}
                        >
                            Холбоо барих
                        </div>
                    </Link>
                </div>
            </section>
        </div>
    );
}