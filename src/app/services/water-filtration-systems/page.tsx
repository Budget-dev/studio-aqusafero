
"use client"

import Image from "next/image";
import Link from "next/link";
import { 
  Filter, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Droplets,
  Layers,
  ThermometerSun,
  Activity,
  HelpCircle,
  Wrench
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const BANNER_IMAGE = "https://aquasaferoworks.sirv.com/GettyImages-168583229-2880w.jpg";
const PRODUCT_IMAGE = "https://aquasaferoworks.sirv.com/waterfilterpng-74230d12-2880w.png";

export default function WaterFiltrationPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-40 bg-slate-900 text-white overflow-hidden border-b-4 border-primary">
        <div className="absolute inset-0 z-0">
          <Image 
            src={BANNER_IMAGE}
            alt="Water Treatment Background"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Badge className="bg-primary hover:bg-primary/90 text-white border-none px-4 py-1 uppercase tracking-widest font-black text-[10px]">
              Multi-Stage Engineering
            </Badge>
            <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tight leading-[1.05] uppercase">
              Water Filtration <br /><span className="text-primary">Systems</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-bold leading-relaxed max-w-2xl">
              Our systems are capable of filtering water for your entire home or business. We'll help you find the best fit!
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-2xl shadow-primary/30 border-none">
                <Link href="/contact">Schedule a Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Whole Home Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Whole Home Water Filtration</h2>
              <p className="text-lg text-slate-600 font-bold leading-relaxed">
                What starts in your imagination comes to life on your screen. This app is simple to use, and brings a world of creativity into your life by enabling you to build reality out of dreams.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Residential Hubs", icon: Layers },
                  { title: "Business Grade", icon: Filter },
                  { title: "Technical Media", icon: ThermometerSun },
                  { title: "Precision Design", icon: Activity }
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <f.icon className="h-5 w-5 text-primary" />
                    <span className="font-black uppercase tracking-tight text-[10px]">{f.title}</span>
                  </div>
                ))}
              </div>
              <Button asChild variant="outline" className="h-14 px-8 rounded-xl border-2 border-slate-200 font-black uppercase tracking-widest text-xs">
                <Link href="/contact">Book Service</Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden relative p-8">
                <Image 
                  src={PRODUCT_IMAGE}
                  alt="Whole Home Water Filtration System"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Detail Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Our Water Filtration Systems</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
          </div>
          
          <div className="prose prose-slate max-w-none text-center">
            <p className="text-lg text-slate-600 font-bold leading-relaxed">
              There are many different methods of filtrating iron that we use to purify water on peoples homes, it all depends on the media we use inside the tank, and by manipulating the mechanics of the head to get our results. The system installation is very simple and similar to the installation of a water softener, what we use all depends on the type of issues that you are having with your water, and what all you want solved. Schedule your consultation to learn more about our variety of whole home water filtration systems.
            </p>
          </div>
          <div className="text-center mt-12">
            <Button asChild className="h-14 px-12 rounded-xl bg-slate-900 text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-slate-900/10">
              <Link href="/contact">Book Service</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Methods Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-slate-50 bg-slate-100">
                <Image 
                  src="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2028%2C%202026%2C%2009_39_14%20AM.png"
                  alt="Technical Filtration Hub"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            
            <div className="space-y-12 order-1 lg:order-2">
              <div className="space-y-4">
                <h2 className="text-4xl font-black font-headline text-slate-900 uppercase tracking-tight">Filtration Methods</h2>
                <p className="text-slate-500 font-bold">Engineered media solutions for every chemical challenge.</p>
              </div>

              <div className="space-y-8">
                {[
                  { title: "Single Tank Aeriation Systems", desc: "Our most common home installation using air to oxidize contaminants." },
                  { title: "Manganese Greens and Mixture", desc: "Specialized catalytic media for heavy metal removal." },
                  { title: "Carbon Filters", desc: "High-grade organic and chemical absorption hub." },
                  { title: "Calcite Media", desc: "pH balancing and mineral-rich purification stage." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                      <Wrench className="w-5 h-5" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <h4 className="text-lg font-black font-headline uppercase tracking-tight text-slate-900">{step.title}</h4>
                      <p className="text-sm font-bold text-slate-500">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Aeration Detail */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <Badge className="bg-primary text-white border-none px-4 py-1 uppercase tracking-widest font-black text-[10px]">
                Technical Spotlight
              </Badge>
              <h2 className="text-4xl font-black font-headline tracking-tight uppercase leading-tight">Single Tank <br />Aeriation Systems</h2>
              <p className="text-xl text-slate-400 font-bold leading-relaxed">
                This is the tank that we most commonly install into homes. It is used by using air to oxidize the manganese, iron, and hydrogen sulfide into small particles so they can be filtrated out. This system used to use two different tanks but now technology allowed us to simplify it down to one singular tank doing two jobs at once.
              </p>
              <div className="flex items-center gap-3 font-black uppercase text-xs tracking-widest text-primary">
                 <CheckCircle2 className="h-5 w-5" /> Optimized Single-Tank Efficiency
              </div>
            </div>
            <div className="relative">
               <div className="aspect-[4/3] rounded-[3rem] overflow-hidden relative border-8 border-white/5 bg-slate-800">
                <Image 
                  src="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2028%2C%202026%2C%2002_58_58%20PM.png"
                  alt="Aeration System Technical"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16 space-y-4">
            <div className="p-4 rounded-full bg-primary/10 text-primary w-fit mx-auto mb-4">
              <HelpCircle className="h-10 w-10" />
            </div>
            <h2 className="text-4xl font-black font-headline text-slate-900 uppercase tracking-tight">Water Treatment FAQs</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Answering All Your Water Softener Questions</p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              { q: "What Types of Water Filtration Are There?", a: "We offer several types including Single Tank Aeration, Carbon Filtration, Reverse Osmosis, and Specialized Media systems tailored to specific chemical profiles." },
              { q: "Why Should I Have My Well Water Tested?", a: "Well water is susceptible to seasonal changes and underground chemical shifts. Regular testing ensures your family is protected from iron, lead, and bacterial contamination." },
              { q: "How Often Should I Have My Water Tested?", a: "We recommend a professional laboratory audit at least once a year, or immediately if you notice changes in taste, color, or odor." },
              { q: "How Does Lead Get into The Water?", a: "Lead usually enters through corroded plumbing materials, old brass fixtures, or lead-soldered joints in the distribution hub." },
              { q: "How much Lead in the Water is Safe?", a: "The EPA and health organizations state that there is no safe level of lead in drinking water. Our systems are designed to reach 'non-detectable' levels." },
              { q: "What is Hard Water?", a: "Hard water contains high concentrations of calcium and magnesium ions which cause scale buildup and reduce the effectiveness of soaps." },
              { q: "What is Soft Water?", a: "Soft water is water where these minerals have been removed or replaced with sodium ions, protecting your plumbing and making cleaning more efficient." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-2 rounded-[2rem] px-8 bg-slate-50/30 border-slate-100 overflow-hidden shadow-sm">
                <AccordionTrigger className="text-left font-black font-headline text-lg py-6 hover:no-underline uppercase tracking-tight text-slate-900">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-500 font-bold text-sm leading-relaxed pb-8">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 -skew-x-12 translate-x-1/2 pointer-events-none" />
          <h3 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tight relative z-10">Ensure Every Drop is Pure</h3>
          <p className="text-slate-400 font-bold max-w-xl mx-auto relative z-10">Talk to our filtration specialists today for a custom blueprint of your site requirements.</p>
          <Button asChild className="h-16 px-12 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm border-none transition-all shadow-xl shadow-primary/20 relative z-10">
            <Link href="/contact">Request Technical Proposal <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
