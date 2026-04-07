"use client"

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const SQRT_5000 = Math.sqrt(5000);

const unsplashFaces = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&q=80"
];

const testimonials = [
    {
        tempId: 0,
        testimonial: "My favorite solution in the market. We work 5x faster with VENUE.",
        by: "Alex, CEO at TechCorp",
        imgSrc: unsplashFaces[0]
    },
    {
        tempId: 1,
        testimonial: "I'm confident finding my perfect space with VENUE. I can't say that about other providers.",
        by: "Dan, CTO at SecureNet",
        imgSrc: unsplashFaces[1]
    },
    {
        tempId: 2,
        testimonial: "I know it's cliche, but we were lost before we found VENUE. Can't thank you guys enough!",
        by: "Stephanie, COO at InnovateCo",
        imgSrc: unsplashFaces[2]
    },
    {
        tempId: 3,
        testimonial: "VENUE's platforms make planning for the future seamless. Can't recommend them enough!",
        by: "Marie, CFO at FuturePlanning",
        imgSrc: unsplashFaces[3]
    },
    {
        tempId: 4,
        testimonial: "If I could give 11 stars, I'd give 12.",
        by: "Andre, Head of Design at CreativeSolutions",
        imgSrc: unsplashFaces[4]
    },
    {
        tempId: 5,
        testimonial: "SO SO SO HAPPY WE FOUND YOU GUYS!!!! I'd bet you've saved me 100 hours so far.",
        by: "Jeremy, Product Manager at TimeWise",
        imgSrc: unsplashFaces[5]
    },
    {
        tempId: 6,
        testimonial: "Took some convincing, but now that we're on VENUE, we're never going back.",
        by: "Pam, Marketing Director at BrandBuilders",
        imgSrc: unsplashFaces[6]
    },
    {
        tempId: 7,
        testimonial: "I would be lost without VENUE's in-depth listings. The ROI is EASILY 100X for us.",
        by: "Daniel, Data Scientist at AnalyticsPro",
        imgSrc: unsplashFaces[0]
    },
    {
        tempId: 8,
        testimonial: "It's just the best. Period.",
        by: "Fernando, UX Designer at UserFirst",
        imgSrc: unsplashFaces[1]
    },
    {
        tempId: 9,
        testimonial: "I switched 5 years ago and never looked back.",
        by: "Andy, DevOps Engineer at CloudMasters",
        imgSrc: unsplashFaces[2]
    },
    {
        tempId: 10,
        testimonial: "I've been searching for a solution like VENUE for YEARS. So glad I finally found one!",
        by: "Pete, Sales Director at RevenueRockets",
        imgSrc: unsplashFaces[3]
    },
    {
        tempId: 11,
        testimonial: "It's so simple and intuitive, we got the team up to speed in 10 minutes.",
        by: "Marina, HR Manager at TalentForge",
        imgSrc: unsplashFaces[4]
    },
    {
        tempId: 12,
        testimonial: "VENUE's customer support is unparalleled. They're always there when we need them.",
        by: "Olivia, Customer Success Manager at ClientCare",
        imgSrc: unsplashFaces[5]
    },
    {
        tempId: 13,
        testimonial: "The efficiency gains we've seen since implementing VENUE are off the charts!",
        by: "Raj, Operations Manager at StreamlineSolutions",
        imgSrc: unsplashFaces[6]
    },
    {
        tempId: 14,
        testimonial: "VENUE has revolutionized how we handle our workflow. It's a game-changer!",
        by: "Lila, Workflow Specialist at ProcessPro",
        imgSrc: unsplashFaces[0]
    },
    {
        tempId: 15,
        testimonial: "The scalability of VENUE's platforms is impressive. It grows with our business seamlessly.",
        by: "Trevor, Scaling Officer at GrowthGurus",
        imgSrc: unsplashFaces[1]
    },
    {
        tempId: 16,
        testimonial: "I appreciate how VENUE continually innovates. They're always one step ahead.",
        by: "Naomi, Innovation Lead at FutureTech",
        imgSrc: unsplashFaces[2]
    },
    {
        tempId: 17,
        testimonial: "The ROI we've seen with VENUE is incredible. It's paid for itself many times over.",
        by: "Victor, Finance Analyst at ProfitPeak",
        imgSrc: unsplashFaces[3]
    },
    {
        tempId: 18,
        testimonial: "VENUE's platform is so robust, yet easy to use. It's the perfect balance.",
        by: "Yuki, Tech Lead at BalancedTech",
        imgSrc: unsplashFaces[4]
    },
    {
        tempId: 19,
        testimonial: "We've tried many solutions, but VENUE stands out in terms of reliability and performance.",
        by: "Zoe, Performance Manager at ReliableSystems",
        imgSrc: unsplashFaces[5]
    }
];

interface TestimonialCardProps {
    position: number;
    testimonial: typeof testimonials[0];
    handleMove: (steps: number) => void;
    cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
    position,
    testimonial,
    handleMove,
    cardSize
}) => {
    const isCenter = position === 0;

    return (
        <div
            onClick={() => handleMove(position)}
            className={cn(
                "absolute left-1/2 top-1/2 cursor-pointer border-2 p-8 transition-all duration-500 ease-in-out bg-white rounded-lg shadow-sm hover:shadow-md",
                isCenter
                    ? "z-10 bg-brand-ink text-white border-brand-ink"
                    : "z-0 text-brand-ink/80 border-gray-200 hover:border-brand-accent/50"
            )}
            style={{
                width: cardSize,
                height: cardSize,
                clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
                transform: `
          translate(-50%, -50%) 
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
                boxShadow: isCenter ? "0px 8px 0px 4px rgba(0,0,0,0.1)" : "0px 0px 0px 0px transparent"
            }}
        >
            <span
                className={cn(
                    "absolute block origin-top-right rotate-45",
                    isCenter ? "bg-white/20" : "bg-gray-200"
                )}
                style={{
                    right: -2,
                    top: 48,
                    width: SQRT_5000,
                    height: 2
                }}
            />
            <img
                src={testimonial.imgSrc}
                alt={`${testimonial.by.split(',')[0]}`}
                className="mb-4 h-14 w-12 bg-gray-100 object-cover object-top rounded-sm"
                style={{
                    boxShadow: isCenter ? "3px 3px 0px rgba(255,255,255,0.2)" : "3px 3px 0px #f3f4f6"
                }}
            />
            <h3 className={cn(
                "text-base sm:text-xl font-medium",
                isCenter ? "text-white" : "text-brand-ink"
            )}>
                "{testimonial.testimonial}"
            </h3>
            <p className={cn(
                "absolute bottom-8 left-8 right-8 mt-2 text-sm italic",
                isCenter ? "text-white/80" : "text-gray-500"
            )}>
                - {testimonial.by}
            </p>
        </div>
    );
};

export const StaggerTestimonials: React.FC = () => {
    const [cardSize, setCardSize] = useState(365);
    const [testimonialsList, setTestimonialsList] = useState(testimonials);

    const handleMove = (steps: number) => {
        const newList = [...testimonialsList];
        if (steps > 0) {
            for (let i = steps; i > 0; i--) {
                const item = newList.shift();
                if (!item) return;
                newList.push({ ...item, tempId: Math.random() });
            }
        } else {
            for (let i = steps; i < 0; i++) {
                const item = newList.pop();
                if (!item) return;
                newList.unshift({ ...item, tempId: Math.random() });
            }
        }
        setTestimonialsList(newList);
    };

    useEffect(() => {
        const updateSize = () => {
            const { matches } = window.matchMedia("(min-width: 640px)");
            setCardSize(matches ? 365 : 290);
        };

        updateSize();
        window.addEventListener("resize", updateSize);
        return () => window.removeEventListener("resize", updateSize);
    }, []);

    return (
        <div
            className="relative w-full overflow-hidden py-16"
            style={{ height: 600 }}
        >
            {testimonialsList.map((testimonial, index) => {
                const position = testimonialsList.length % 2
                    ? index - (testimonialsList.length + 1) / 2
                    : index - testimonialsList.length / 2;
                return (
                    <TestimonialCard
                        key={testimonial.tempId}
                        testimonial={testimonial}
                        handleMove={handleMove}
                        position={position}
                        cardSize={cardSize}
                    />
                );
            })}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                <button
                    onClick={() => handleMove(-1)}
                    className={cn(
                        "flex h-14 w-14 items-center justify-center text-2xl transition-colors rounded-full",
                        "bg-white border-2 border-gray-200 text-brand-ink hover:bg-brand-ink hover:text-white hover:border-brand-ink",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
                    )}
                    aria-label="Previous testimonial"
                >
                    <ChevronLeft />
                </button>
                <button
                    onClick={() => handleMove(1)}
                    className={cn(
                        "flex h-14 w-14 items-center justify-center text-2xl transition-colors rounded-full",
                        "bg-white border-2 border-gray-200 text-brand-ink hover:bg-brand-ink hover:text-white hover:border-brand-ink",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
                    )}
                    aria-label="Next testimonial"
                >
                    <ChevronRight />
                </button>
            </div>
        </div>
    );
};
