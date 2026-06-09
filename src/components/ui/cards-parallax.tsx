"use client";
import { FC, useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

// Types
export interface iCardItem {
	title: string;
	description: string;
	tag: string;
	src: string;
	link: string;
	color: string;
	textColor: string;
}

interface iCardProps extends iCardItem {
	i: number;
	progress: any;
	range: number[];
	targetScale: number;
}

// Components
const Card: FC<iCardProps> = ({
	title,
	description,
	color,
	textColor,
	src,
  i,
  progress,
  range,
  targetScale
}) => {
  const container = useRef(null);
  const scale = useTransform(progress, range, [1, targetScale]);
  const shouldReduceMotion = useReducedMotion();

	return (
		<div ref={container} className="h-screen flex items-center justify-center sticky top-0 md:p-0 px-4">
			<motion.div
				className="relative flex flex-col h-[350px] w-full max-w-[800px] py-12 px-10 md:px-12
				rotate-0 md:h-[450px] items-center justify-center mx-auto 
				shadow-2xl overflow-hidden rounded-[2rem] border border-white/10"
				style={{
          backgroundColor: color,
          scale: shouldReduceMotion ? 1 : scale,
          top: `calc(-5vh + ${i * 25}px)`
        }}
			>
        {/* Background Image Overlay */}
				<div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
					<Image
						className="w-full h-full object-cover grayscale brightness-50"
						src={src}
						alt="Background"
						fill
					/>
				</div>

        {/* Gradient for legibility */}
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

				<span className="font-bold relative text-4xl md:text-7xl mt-5 z-10 text-center">
					<span
						className="relative z-10 font-headline font-black tracking-tighter uppercase"
						style={{color: textColor}}
					>
						{title}
					</span>
				</span>
				<div
					className="font-body text-base md:text-xl font-bold text-center mb-0 z-10 mt-6 tracking-tight max-w-lg leading-relaxed opacity-90"
					style={{color: textColor}}
				>
					{description}
				</div>
        
        <div className="absolute bottom-10 z-10">
           <span className="text-[10px] font-black uppercase tracking-[0.4em] px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md" style={{color: textColor}}>
              Section 0{i + 1}
           </span>
        </div>
			</motion.div>
		</div>
	);
};

/**
 * CardsParallax component displays a series of cards in a vertical scroll layout
 * with a smooth stacking and scaling effect using framer-motion.
 */
interface iCardSlideProps {
	items: iCardItem[];
}

const CardsParallax: FC<iCardSlideProps> = ({items}) => {
  const container = useRef(null);
  const [mounted, setMounted] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="relative">
        {items.map((item, i) => (
          <div key={i} className="h-screen flex items-center justify-center">
             <div className="h-[450px] w-full max-w-[800px] rounded-[2rem]" style={{ backgroundColor: item.color }} />
          </div>
        ))}
      </div>
    );
  }

	return (
		<div ref={container} className="relative pt-20">
			{items.map((project, i) => {
        const targetScale = 1 - ( (items.length - i) * 0.05);
				return (
          <Card 
            key={`p_${i}`} 
            {...project} 
            i={i} 
            progress={scrollYProgress}
            range={[i * 0.25, 1]}
            targetScale={targetScale}
          />
        );
			})}
		</div>
	);
};

export {CardsParallax};