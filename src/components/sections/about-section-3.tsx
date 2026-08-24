"use client";

import { TimelineContent } from "@/components/ui/timeline-animation";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";
import { ArrowRight, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { useRef } from "react";
import Link from "next/link";

export default function AboutSection3() {
  const heroRef = useRef<HTMLDivElement>(null);
  
  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.4,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  const scaleVariants = {
    visible: (i: number) => ({
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.4,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      opacity: 0,
    },
  };

  return (
    <section className="py-20 px-4 bg-slate-50" ref={heroRef}>
      <div className="max-w-6xl mx-auto">
        <div className="relative mb-20">
          {/* Header with social icons */}
          <div className="flex justify-between items-center mb-8 w-full max-w-[85%] absolute lg:top-4 md:top-0 sm:-top-2 -top-3 z-10">
            <div className="flex items-center gap-2 text-xl">
              <span className="text-primary animate-spin">✱</span>
              <TimelineContent
                as="span"
                animationNum={0}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="text-[10px] font-black uppercase tracking-widest text-slate-500"
              >
                Our Technical Reach
              </TimelineContent>
            </div>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, href: "https://facebook.com/aquasafero" },
                { Icon: Instagram, href: "https://instagram.com/aquasafero" },
                { Icon: Linkedin, href: "https://linkedin.com/company/aquasafero" },
                { Icon: Youtube, href: "https://youtube.com/aquasafero" }
              ].map((item, idx) => (
                <TimelineContent
                  key={idx}
                  as="a"
                  animationNum={idx}
                  timelineRef={heroRef}
                  customVariants={revealVariants}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary transition-all shadow-sm"
                >
                  <item.Icon className="h-4 w-4" />
                </TimelineContent>
              ))}
            </div>
          </div>

          <TimelineContent
            as="figure"
            animationNum={4}
            timelineRef={heroRef}
            customVariants={scaleVariants}
            className="relative group"
          >
            <svg
              className="w-full"
              width={"100%"}
              height={"100%"}
              viewBox="0 0 100 40"
            >
              <defs>
                <clipPath
                  id="clip-inverted"
                  clipPathUnits={"objectBoundingBox"}
                >
                  <path
                    d="M0.0998072 1H0.422076H0.749756C0.767072 1 0.774207 0.961783 0.77561 0.942675V0.807325C0.777053 0.743631 0.791844 0.731953 0.799059 0.734076H0.969813C0.996268 0.730255 1.00088 0.693206 0.999875 0.675159V0.0700637C0.999875 0.0254777 0.985045 0.00477707 0.977629 0H0.902473C0.854975 0 0.890448 0.138535 0.850165 0.138535H0.0204424C0.00408849 0.142357 0 0.180467 0 0.199045V0.410828C0 0.449045 0.0136283 0.46603 0.0204424 0.469745H0.0523086C0.0696245 0.471019 0.0735527 0.497877 0.0733523 0.511146V0.915605C0.0723903 0.983121 0.090588 1 0.0998072 1Z"
                    fill="#D9D9D9"
                  />
                </clipPath>
              </defs>
              <image
                clipPath="url(#clip-inverted)"
                preserveAspectRatio="xMidYMid slice"
                width={"100%"}
                height={"100%"}
                xlinkHref="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2015%2C%202026%2C%2012_52_23%20PM.png"
              ></image>
            </svg>
          </TimelineContent>

          {/* Stats */}
          <div className="flex flex-wrap lg:justify-start justify-between items-center py-6 text-sm">
            <TimelineContent
              as="div"
              animationNum={5}
              timelineRef={heroRef}
              customVariants={revealVariants}
              className="flex gap-8"
            >
              <div className="flex items-center gap-2 sm:text-base text-xs">
                <span className="text-primary font-black">20+</span>
                <span className="text-slate-500 font-bold uppercase tracking-tight">years experience</span>
              </div>
              <div className="flex items-center gap-2 sm:text-base text-xs">
                <span className="text-primary font-black">10,000+</span>
                <span className="text-slate-500 font-bold uppercase tracking-tight">units installed</span>
              </div>
            </TimelineContent>
            <div className="lg:absolute right-0 bottom-16 flex lg:flex-col flex-row-reverse lg:gap-0 gap-4 text-right">
              <TimelineContent
                as="div"
                animationNum={6}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="flex lg:text-4xl sm:text-3xl text-2xl items-center gap-2 mb-2"
              >
                <span className="text-primary font-black">100+</span>
                <span className="text-slate-900 font-headline font-black uppercase tracking-tight">partners</span>
              </TimelineContent>
              <TimelineContent
                as="div"
                animationNum={7}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="flex items-center gap-2 sm:text-base text-xs justify-end"
              >
                <span className="text-green-500 font-black">30%</span>
                <span className="text-slate-500 font-bold uppercase tracking-tight">More Water Recovery</span>
              </TimelineContent>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h1 className="sm:text-4xl md:text-5xl text-2xl font-black font-headline text-slate-900 mb-8 uppercase tracking-tight leading-[1.1]">
              <VerticalCutReveal
                splitBy="words"
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 30,
                  delay: 2,
                }}
              >
                Crafting Purity That Makes a Difference.
              </VerticalCutReveal>
            </h1>

            <TimelineContent
              as="div"
              animationNum={9}
              timelineRef={heroRef}
              customVariants={revealVariants}
              className="grid md:grid-cols-2 gap-10 text-slate-600"
            >
              <div className="space-y-4">
                <p className="font-bold leading-relaxed text-sm">
                  Our journey began with a mission to solve the complex water quality challenges of the Visakhapatnam industrial belt. Today, we stand as a benchmark for high-performance RO systems.
                </p>
              </div>
              <div className="space-y-4">
                <p className="font-bold leading-relaxed text-sm">
                  Every site has a unique chemical story, and we specialize in telling yours with molecular accuracy. By blending engineering with innovation, we deploy systems that truly last.
                </p>
              </div>
            </TimelineContent>
          </div>

          <div className="md:col-span-1">
            <div className="text-right flex flex-col items-end">
              <TimelineContent
                as="div"
                animationNum={12}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="text-primary text-3xl font-black font-headline mb-1 uppercase tracking-tighter"
              >
                AQUASAFE
              </TimelineContent>
              <TimelineContent
                as="div"
                animationNum={13}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-10"
              >
                Water Treatment Hub | Engineering Specialists
              </TimelineContent>

              <TimelineContent
                as="div"
                animationNum={14}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="mb-8 max-w-[240px]"
              >
                <p className="text-slate-900 font-bold text-sm leading-snug">
                  Ready to transform your facility's water management into consistent results?
                </p>
              </TimelineContent>

              <TimelineContent
                as="button"
                animationNum={15}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="group bg-slate-900 hover:bg-primary text-white px-8 py-4 rounded-2xl flex items-center gap-3 font-black uppercase tracking-widest text-[10px] shadow-xl shadow-slate-900/10 transition-all border-none"
              >
                LET'S COLLABORATE <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </TimelineContent>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
