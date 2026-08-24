"use client"

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface About3Props {
  title?: string;
  description?: string;
  mainImage?: {
    src: string;
    alt: string;
  };
  secondaryImage?: {
    src: string;
    alt: string;
  };
  breakout?: {
    src: string;
    alt: string;
    title?: string;
    description?: string;
    buttonText?: string;
    buttonUrl?: string;
  };
  companiesTitle?: string;
  companies?: Array<{
    src: string;
    alt: string;
  }>;
  achievementsTitle?: string;
  achievementsDescription?: string;
  achievements?: Array<{
    label: string;
    value: string;
  }>;
}

const defaultCompanies = [
  {
    src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-1.svg",
    alt: "Arc",
  },
  {
    src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-2.svg",
    alt: "Descript",
  },
  {
    src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-3.svg",
    alt: "Mercury",
  },
  {
    src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-4.svg",
    alt: "Ramp",
  },
  {
    src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-5.svg",
    alt: "Retool",
  },
  {
    src: "https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-6.svg",
    alt: "Watershed",
  },
];

const defaultAchievements = [
  { label: "Projects Completed", value: "6000+" },
  { label: "Happy Customers", value: "10000+" },
  { label: "Technical Experience", value: "20+ Yrs" },
  { label: "Quality Standard", value: "100%" },
];

export const About3 = ({
  title = "Contact Our Hub",
  description = "Aqua Safe is a dedicated team of engineers creating innovative water treatment solutions that empower industries and households to thrive with pure, safe water.",
  mainImage = {
    src: "https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2012%2C%202026%2C%2007_19_40%20PM.png",
    alt: "Industrial RO Plant Engineering",
  },
  secondaryImage = {
    src: "https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2015%2C%202026%2C%2012_52_23%20PM.png",
    alt: "Water Purification System",
  },
  breakout = {
    src: "https://aquasaferoworks.sirv.com/ChatGPT%20Image%20Aug%2022%2C%202026%2C%2003_00_29%20PM.png",
    alt: "AquaSafe Seal",
    title: "Strategic Engineering Hub",
    description:
      "Providing businesses with effective tools to improve water quality, boost plant efficiency, and ensure environmental compliance.",
    buttonText: "Request Technical Audit",
    buttonUrl: "https://wa.me/919985850777",
  },
  companiesTitle = "ISO 9001:2015 Certified Excellence",
  companies = defaultCompanies,
  achievementsTitle = "Engineering Milestones",
  achievementsDescription = "Our journey in Andhra Pradesh has been defined by technical precision and a commitment to molecular-level water purity.",
  achievements = defaultAchievements,
}: About3Props = {}) => {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 max-w-screen-2xl">
        <div className="mb-14 grid gap-8 text-center md:grid-cols-2 md:text-left items-center">
          <h1 className="text-4xl md:text-7xl font-black font-headline tracking-tight uppercase text-slate-900 leading-[1.05]">
            {title.split(' ').map((word, i) => (
              <span key={i} className={cn(i === 2 ? "text-primary" : "")}>{word} </span>
            ))}
          </h1>
          <p className="text-slate-500 font-bold text-lg md:text-xl leading-relaxed max-w-xl">
            {description}
          </p>
        </div>
        <div className="grid gap-7 lg:grid-cols-3">
          <img
            src={mainImage.src}
            alt={mainImage.alt}
            className="size-full max-h-[620px] rounded-[2.5rem] object-cover lg:col-span-2 shadow-2xl border-8 border-slate-50"
          />
          <div className="flex flex-col gap-7 md:flex-row lg:flex-col">
            <div className="flex flex-col justify-between gap-6 rounded-[2.5rem] bg-slate-900 text-white p-10 md:w-1/2 lg:w-auto shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 -skew-x-12 translate-x-16 -translate-y-16" />
              <img
                src={breakout.src}
                alt={breakout.alt}
                className="mr-auto h-16 w-16 object-contain relative z-10"
              />
              <div className="relative z-10">
                <p className="mb-2 text-xl font-black font-headline uppercase tracking-tight">{breakout.title}</p>
                <p className="text-slate-400 font-bold text-sm leading-relaxed">{breakout.description}</p>
              </div>
              <Button variant="outline" className="mr-auto h-12 px-6 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-black uppercase tracking-widest text-[10px] relative z-10" asChild>
                <a href={breakout.buttonUrl} target="_blank" rel="noopener noreferrer">
                  {breakout.buttonText}
                </a>
              </Button>
            </div>
            <img
              src={secondaryImage.src}
              alt={secondaryImage.alt}
              className="grow basis-0 rounded-[2.5rem] object-cover md:w-1/2 lg:min-h-0 lg:w-auto shadow-xl border-8 border-slate-50"
            />
          </div>
        </div>
        <div className="py-24 md:py-32">
          <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">{companiesTitle} </p>
          <div className="mt-12 flex flex-wrap justify-center gap-12 opacity-30 grayscale contrast-125">
            {companies.map((company, idx) => (
              <div className="flex items-center gap-3" key={company.src + idx}>
                <img
                  src={company.src}
                  alt={company.alt}
                  className="h-6 w-auto md:h-8"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[3.5rem] bg-slate-50 border border-slate-100 p-12 md:p-24 shadow-inner">
          <div className="flex flex-col gap-6 text-center md:text-left relative z-20">
            <h2 className="text-4xl md:text-6xl font-black font-headline uppercase tracking-tight text-slate-900">{achievementsTitle}</h2>
            <p className="max-w-screen-sm text-slate-500 font-bold text-lg leading-relaxed">
              {achievementsDescription}
            </p>
          </div>
          <div className="mt-16 flex flex-wrap justify-between gap-12 text-center relative z-20">
            {achievements.map((item, idx) => (
              <div className="flex flex-col gap-2" key={item.label + idx}>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{item.label}</p>
                <span className="text-5xl md:text-7xl font-black font-headline text-primary tracking-tighter">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute -top-1 right-1 z-10 hidden h-full w-full bg-[linear-gradient(to_right,hsl(var(--muted-foreground))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--muted-foreground))_1px,transparent_1px)] bg-[size:80px_80px] opacity-10 [mask-image:linear-gradient(to_bottom_right,#000,transparent,transparent)] md:block"></div>
        </div>
      </div>
    </section>
  );
};
