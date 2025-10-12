'use client';

import React, { useEffect, useRef } from 'react';
import LineEffect from './components/icons/LineEffect';
import Sphere from './components/ui/Sphere';
import AboutCard from './components/ui/AboutCard';
import SpaceStars from './components/ui/Background';
import Hand from './components/icons/Hand';
import Hat from './components/icons/Hat';
import Headset from './components/icons/Headset';
import Tag from './components/icons/Tag';
import Team from './components/icons/Team';
import Time from './components/icons/Time';
import Image from 'next/image';
import MoreButton from './components/ui/MoreButton';
import Mongol from './components/icons/Mongol';
import Person from './components/icons/Person';
import House from './components/icons/House';
import ProjectCard from './components/ui/ProjectCard';

interface Project {
    id: number;
    title: string;
    category: string;
    location: string;
    date: string;
    image: string;
    description: string;
}

export default function LandingPage() {
    const aboutTitleRef = useRef<HTMLHeadingElement>(null);
    const aboutDescRef = useRef<HTMLParagraphElement>(null);
    const serviceTitleRef = useRef<HTMLHeadingElement>(null);
    const serviceDescRef = useRef<HTMLParagraphElement>(null);
    const visionTitleRef = useRef<HTMLHeadingElement>(null);
    const visionSubtitleRef = useRef<HTMLParagraphElement>(null);
    const visionDescRef = useRef<HTMLParagraphElement>(null);

    const [currentTextIndex, setCurrentTextIndex] = React.useState(0);
    
    const rotatingTexts = [
        "Камер суурилуулалт, засвар үйлчилгээ, сүлжээний тохиргоо, кибер аюулгүй байдлын цогц үйлчилгээ. Гэр, албан газар, байгууллагын аюулгүй байдлыг бид хангана.",
        "Өндөр технологийн аюулгүй байдлын шийдлүүд таны гэр болон байгууллагын хамгаалалтыг бүрэн хангана.",
        "24/7 мониторинг, шуурхай засвар үйлчилгээ. Найдвартай дэмжлэг – Таны бизнесийн тасралтгүй ажиллагааны түнш"
    ];

    const projects: Project[] = [
        {
            id: 1,
            title: "ТОП Их Сургууль - Камер систем",
            category: "Боловсрол",
            location: "Улаанбаатар",
            date: "2024.09",
            description: "50+ камертай бүрэн интеграцчлагдсан аюулгүй байдлын систем",
            image: "/images/muis.png"
        },
        {
            id: 2,
            title: "Шангри-Ла Зочид Буудал",
            category: "Зочид Буудал",
            location: "Улаанбаатар",
            date: "2024.07",
            description: "Премиум зэрэглэлийн аюулгүй байдлын шийдэл",
            image: "/images/shangrila.jpg"
        },
        {
            id: 3,
            title: "Голомт Банк - Салбар",
            category: "Санхүү",
            location: "Улаанбаатар",
            date: "2024.05",
            description: "Банкны салбарын бүрэн хамгаалалтын систем",
            image: "/images/golomt.jpg"
        },
        {
            id: 4,
            title: "Сүхбаатар Дүүрэг ЗТГ",
            category: "Төрийн байгууллага",
            location: "Улаанбаатар",
            date: "2024.03",
            description: "Захиргааны барилгын аюулгүй байдлын систем",
            image: "/images/sukhbaatar.jpg"
        }
    ];

    useEffect(() => {
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        const refs = [
            aboutTitleRef,
            aboutDescRef,
            serviceTitleRef,
            serviceDescRef,
            visionTitleRef,
            visionSubtitleRef,
            visionDescRef
        ];

        refs.forEach(ref => {
            if (ref.current) {
                observer.observe(ref.current);
            }
        });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTextIndex((prev) => (prev + 1) % rotatingTexts.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.history.scrollRestoration = 'manual';
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
    }, []);

    return (
        <div className="relative text-white">
          <style jsx global>{`
            .scroll-animate {
              opacity: 0;
              transform: translateY(30px);
              transition: opacity 0.8s ease-out, transform 0.8s ease-out;
            }
            
            .scroll-animate.animate-in {
              opacity: 1;
              transform: translateY(0);
            }

            .scroll-animate-title {
              opacity: 0;
              transform: translateY(50px) scale(0.95);
              transition: opacity 1s ease-out, transform 1s cubic-bezier(0.34, 1.56, 0.64, 1);
            }
            
            .scroll-animate-title.animate-in {
              opacity: 1;
              transform: translateY(0) scale(1);
            }

            .text-fade-transition {
              animation: textFade 1s ease-in-out;
            }

            @keyframes textFade {
              0% {
                opacity: 0;
                transform: translateY(10px);
              }
              100% {
                opacity: 1;
                transform: translateY(0);
              }
            }

            @keyframes fadeInUp {
              from {
                opacity: 0;
                transform: translateY(30px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}</style>

          {/* Home section */}
          <section id="home" className='relative h-[900px] overflow-hidden'>
                <div className="absolute top-0 left-0 w-full h-full z-0">
                  <SpaceStars />
                </div>

                <div className="flex items-center flex-col pt-[180px] gap-[30px] relative z-20">
                  <h1 className="text-white font-[600] text-[52px] text-center leading-tight">
                      ТАНЫ ОРЧНЫ АЮУЛГҮЙ <br/> БАЙДЛЫН ЦОГЦ 
                      <span className="text-[#78CDD7] font-[600] text-[52px] pl-[12px]">ШИЙДЭЛ.</span>
                  </h1>
                  <p 
                    key={currentTextIndex} 
                    className="text-white text-[16px] text-center max-w-[800px] leading-relaxed text-fade-transition"
                  >
                      {rotatingTexts[currentTextIndex]}
                  </p>
                  <LineEffect/>
                </div>
                
                <div className='absolute bottom-0 left-0 w-full z-10 pointer-events-none'>
                  <Sphere/>
                </div>
          </section>

          {/* About section */}
          <section id="about" className='min-h-screen relative py-[120px]'>
              <div className='flex flex-col gap-[80px]'>
                <div className='flex flex-col items-center gap-[24px]'>
                  <h1 ref={aboutTitleRef} className="text-white text-[52px] font-[600] scroll-animate-title">
                    ЯАГААД БИД ГЭЖ?
                  </h1>
                  <LineEffect/>
                  <p ref={aboutDescRef} className='text-[16px] text-center text-white max-w-[850px] pt-[24px] scroll-animate'>
                    Бид хурдан, мэргэжлийн камер суурилуулалт, кибер аюулгүй байдлын шийдэл, 24/7 тусламжийг ил тод үнээр, найдвартай туршлагатайгаар санал болгодог. Таны аюулгүй байдал — бидний нэгдүгээр зорилго.
                  </p>
                </div>
                <div className='w-[1190px] mx-auto grid grid-cols-3 gap-x-[10px] gap-y-[10px]'>
                    <AboutCard 
                      icon={<Time/>}
                      title="Хурдан, найдвартай суурилуулалт"
                      description="Камер ба сүлжээний төхөөрөмжийг мэргэжлийн түвшинд суурилуулна."
                    />
                    <AboutCard 
                      icon={<Hat/>}
                      title="Кибер аюулгүй байдлын мэргэжилтнүүд"
                      description="Манай баг сүлжээ болон мэдээллийн аюулгүй байдлын чиглэлээр мэргэшсэн."
                    />
                    <AboutCard 
                      icon={<Headset/>}
                      title="Бүх төрлийн үйлчилгээг нэг дор багтаасан"
                      description="Суурилуулалт, засвар, зөвлөгөө — бүгдийг нэг газраас авах боломжтой."
                    />
                    <AboutCard 
                      icon={<Tag/>}
                      title="Ил тод, ойлгомжтой үнэ"
                      description="Нууц төлбөргүй, яг хэрэгтэй зүйлээ шударга үнээр авна."
                    />
                    <AboutCard 
                      icon={<Hand/>}
                      title="24/7 тусламж ба дэмжлэг"
                      description="Асуудал гарсан үед бид танд үргэлж нээлттэй — шуурхай холбоо барих боломжтой."
                    />
                    <AboutCard 
                      icon={<Team/>}
                      title="Туршлагатай, найдвартай баг"
                      description="Олон жилийн туршлага, итгэл даасан гүйцэтгэлээр бид салбартаа танигдсан."
                    />
                </div>
              </div>
            </section>

          {/* Service section */}
            <section id="service" className='min-h-screen relative px-[322px] py-[140px] flex justify-center' style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(120, 205, 215, 0.5) 50%, transparent 100%)' }}>
              <div className='flex flex-col items-center justify-center gap-[24px]'>
                <h1 ref={serviceTitleRef} className='text-[52px] font-[600] text-center max-w-1/3 scroll-animate-title' style={{ color: '#FFFFFF' }}>
                  БИДНИЙ ЦОГЦ ҮЙЛЧИЛГЭЭ
                </h1>
                 <Image 
                    src="/images/services8.png"
                    alt="Services"
                    width={1200}
                    height={600}
                    className="rounded-[24px] pt-[58px] transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#78CDD7]/20"/>
                <p ref={serviceDescRef} className='pt-[110px] pb-[24px] text-center text-[16px] max-w-3/5 scroll-animate' style={{ color: '#ffffff' }}>
                  Бид камер суурилуулалт, сүлжээний тохиргоо, засвар болон кибер аюулгүй байдлын үйлчилгээг мэргэжлийн түвшинд санал болгодог. Шуурхай, найдвартай, ил тод.
                </p>
                <MoreButton />
              </div>
            </section>

          {/* Vision section */}
          <section id='vision' className='min-h-screen relative px-[322px] py-[140px]' style={{ backgroundColor: '#000000' }}>
            <div className='flex flex-col items-center justify-center gap-[24px]'>
              <h1 ref={visionTitleRef} className='text-[52px] font-[600] text-center scroll-animate-title'>
                БИДНИЙ АЛСЫН ХАРАА
              </h1>
              <p ref={visionSubtitleRef} className='text-[#78CDD7] scroll-animate'>
                Ирээдүйн аюулгүй байдлыг өнөөдөр бүтээнэ.
              </p>
              
              <div className='relative pt-[120px] flex items-center justify-center'>
                <Image 
                  src="/images/details.png"
                  alt="details"
                  width={2500}
                  height={900}
                  className="rounded-[24px]"
                />
                
                <Image 
                  src="/images/map.png"
                  alt="Mongolian 3d map"
                  width={900}
                  height={500}
                  className="rounded-[24px] absolute z-10"
                />
              </div>

              <div className='flex items-center gap-[118px] text-[24px] font-[600] text-white pt-[170px]'>
                <div className='flex flex-col items-center gap-[24px]'>
                    <Mongol/>
                    МОНГОЛ УЛС
                </div>
                <div className='flex flex-col items-center gap-[24px]'>
                    <House/>
                    БАЙГУУЛГА
                </div>
                <div className='flex flex-col items-center gap-[24px]'>
                  <Person/>
                    ХУВЬ ХҮМҮҮС
                </div>
              </div>

              <p ref={visionDescRef} className='text-[#D8D8D8] font-[500] text-[16px] pt-[64px] max-w-2/3 text-center scroll-animate'>
                Бид технологид суурилсан, найдвартай, хүртээмжтэй аюулгүй байдлын системийг Монгол орон даяар түгээж, хувь хүний болон байгууллагын аюулгүй байдлыг шинэ түвшинд хүргэх зорилготой.
              </p>
            </div>
          </section>

                    {/* Projects section */}
          <section id='projects' className='min-h-screen relative px-[322px] py-[140px]' style={{ backgroundColor: '#000000' }}>
            <div className="text-center mb-[80px]">
                <h1 className="text-white text-[52px] font-[600] mb-[16px]">
                    БИДНИЙ <span className="text-[#78CDD7]">ТӨСЛҮҮД</span>
                </h1>
                <p className="text-[#D8D8D8] text-[16px] max-w-[600px] mx-auto">
                    Бид Монгол орон даяар 100+ төслийг амжилттай хэрэгжүүлсэн туршлагатай.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-[32px] mb-[80px]">
                {projects.map((project, index) => (
                    <div 
                        key={project.id}
                        style={{
                            animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                        }}
                    >
                        <ProjectCard
                            id={project.id}
                            title={project.title}
                            image={project.image}
                            category={project.category}
                            location={project.location}
                            date={project.date}
                            description={project.description}
                        />
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-3 gap-[32px]">
                <div className="text-center p-[40px] bg-[#1A1A1A]/50 rounded-[24px] border border-[#D8D8D8]/10">
                    <div className="text-[#78CDD7] text-[48px] font-[600] mb-[8px]">100+</div>
                    <div className="text-[#D8D8D8] text-[16px]">Амжилттай төсөл</div>
                </div>
                <div className="text-center p-[40px] bg-[#1A1A1A]/50 rounded-[24px] border border-[#D8D8D8]/10">
                    <div className="text-[#78CDD7] text-[48px] font-[600] mb-[8px]">50+</div>
                    <div className="text-[#D8D8D8] text-[16px]">Итгэл даасан үйлчлүүлэгч</div>
                </div>
                <div className="text-center p-[40px] bg-[#1A1A1A]/50 rounded-[24px] border border-[#D8D8D8]/10">
                    <div className="text-[#78CDD7] text-[48px] font-[600] mb-[8px]">24/7</div>
                    <div className="text-[#D8D8D8] text-[16px]">Тасралтгүй дэмжлэг</div>
                </div>
            </div>
          </section>
        </div>
    );
}