
"use client"

import Image from "next/image";
import Link from "next/link";
import { 
  Waves, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Beaker,
  Settings,
  Activity,
  Droplet,
  AlertCircle,
  FlaskConical,
  Scale,
  Clock,
  HelpCircle,
  PhoneCall
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const BANNER_IMAGE = "https://aquasaferoworks.sirv.com/GettyImages-168583229-2880w.jpg";

export default function WaterSoftenersPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-40 bg-slate-900 text-white overflow-hidden border-b-4 border-primary">
        <div className="absolute inset-0 z-0">
          <Image 
            src={BANNER_IMAGE}
            alt="Water Softener Background"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Badge className="bg-primary hover:bg-primary/90 text-white border-none px-4 py-1 uppercase tracking-widest font-black text-[10px]">
              Hardness Elimination Experts
            </Badge>
            <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tight leading-[1.05] uppercase">
              Water <br /><span className="text-primary">Softeners</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-bold leading-relaxed max-w-2xl">
              We provide homeowners with a range of water softener options to help improve their water quality and get rid of hard water issues permanently.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-2xl shadow-primary/30 border-none transition-all">
                <Link href="/contact">Schedule a Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-16 px-10 rounded-2xl border-2 border-white/20 bg-white/5 text-white hover:bg-white/10 font-black uppercase tracking-widest text-sm backdrop-blur-md transition-all">
                <Link href="tel:+919985850777" className="flex items-center gap-2"><PhoneCall className="h-4 w-4" /> Call Us Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Understanding Hard Water</h2>
              <p className="text-lg text-slate-600 font-bold leading-relaxed">
                Water Softeners are used to treat what is called "hard water." Hard water is groundwater that contains high levels of minerals such as calcium and magnesium, which can cause a variety of issues in the home from dry skin to damaged plumbing. A water softener works to reduce the effects of these excess minerals in your home's water supply.
              </p>
              
              <div className="space-y-4">
                <h4 className="font-black uppercase tracking-widest text-xs text-primary">Visible Signs of Hard Water</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Rust, staining, discoloration on faucets",
                    "Spots on glasses and silverware",
                    "Dry, itchy skin and/or dull hair",
                    "Milky or cloudy water appearance"
                  ].map((sign, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                      <AlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm font-bold text-slate-700">{sign}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-slate-50 bg-slate-100">
                <Image 
                  src="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2015%2C%202026%2C%2012_52_23%20PM.png"
                  alt="Industrial Water Softener Plant"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -z-10" />
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl md:text-6xl font-black font-headline uppercase tracking-tight">How a Water Softener Works</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div className="space-y-6">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shrink-0 shadow-lg">
                  <FlaskConical className="h-7 w-7" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-black uppercase tracking-tight">Molecular Attraction</h4>
                  <p className="text-slate-400 font-bold leading-relaxed">
                    Water softeners take water from city or well pipes and filter it through a mineral tank containing resin beads. These beads have a negative electrical charge, which attracts the positive charge of hard particles like calcium and magnesium, literally pulling them out of the water flow.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shrink-0 shadow-lg">
                  <Zap className="h-7 w-7" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-black uppercase tracking-tight">Brine Regeneration</h4>
                  <p className="text-slate-400 font-bold leading-relaxed">
                    Once the beads are covered in hard minerals, the control valve sends a salt-and-water mixture from the brine tank to the resin bed. The salt removes the particles from the beads, and the debris is flushed from the system, resetting the beads for another cycle.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md p-10 rounded-[3rem] border border-white/10 space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary text-white shadow-xl shadow-primary/20">
                  <Settings className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight">Advanced Efficiency</h3>
              </div>
              <p className="text-xl font-bold leading-relaxed text-slate-200">
                Water softener technology is better than ever! The technology we use here at Aqua Safe includes new techniques that use significantly less salt than average systems.
              </p>
              <div className="p-6 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Salt Per Rinse</p>
                  <p className="text-3xl font-black">6 lbs <span className="text-sm font-bold text-slate-400 line-through ml-2">10 lbs</span></p>
                </div>
                <div className="text-right">
                  <Badge className="bg-green-500 text-white border-none uppercase text-[10px] font-black tracking-widest">40% Savings</Badge>
                  <p className="text-[10px] font-bold text-slate-400 mt-2">Save a bag every 10 rinses</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Softener Types */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Softener Configurations</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Precision solutions for every demand scale</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-10 rounded-[3rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                <Scale className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4 text-slate-900">Ion Exchange Systems</h3>
              <p className="text-slate-500 font-bold leading-relaxed mb-6">
                The industry standard for residential purity. These systems substitute sodium ions for calcium, iron, and magnesium. They require periodic salt refills and provide consistent, reliable soft water for entire households.
              </p>
              <div className="flex items-center gap-2 font-black uppercase text-[10px] tracking-widest text-primary">
                <CheckCircle2 className="h-4 w-4" /> Most Popular Residential Choice
              </div>
            </div>

            <div className="p-10 rounded-[3rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                <Droplet className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4 text-slate-900">Dual-Tank Systems</h3>
              <p className="text-slate-500 font-bold leading-relaxed mb-6">
                Designed for high-demand environments. While one tank is regenerating, the second tank provides softened water, ensuring zero downtime in your supply. Ideal for larger estates and commercial applications.
              </p>
              <div className="flex items-center gap-2 font-black uppercase text-[10px] tracking-widest text-primary">
                <CheckCircle2 className="h-4 w-4" /> Continuous 24/7 Supply Hub
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16 space-y-4">
            <div className="p-4 rounded-full bg-primary/10 text-primary w-fit mx-auto mb-4 shadow-inner">
              <HelpCircle className="h-10 w-10" />
            </div>
            <h2 className="text-4xl font-black font-headline text-slate-900 uppercase tracking-tight">Water Softener FAQs</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Answering common technical queries</p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              { 
                q: "What is Water Softening?", 
                a: "Water softening is the process of removing calcium, magnesium, and certain other metal cations in hard water. The resulting soft water requires less soap for the same cleaning effort, as soap is not wasted bonding with calcium ions." 
              },
              { 
                q: "What is a Water Softener?", 
                a: "A water softener is a filtration system that works to remove high concentrations of calcium and magnesium that cause hard water. When water flows through a water softener, the system filters out these hard water minerals and the softened water then leaves the water softening system to flow through plumbing." 
              },
              { 
                q: "What Does a Water Softener Do?", 
                a: "It eliminates scale buildup in pipes and appliances, prevents soap scum from forming, and makes cleaning easier. It also protects your plumbing from the internal corrosion and blockage caused by mineral deposits." 
              },
              { 
                q: "How long does a water softener last?", 
                a: "A high-quality water softener system typically lasts between 10 to 15 years. Regular maintenance and using the correct grade of salt can help extend its lifespan towards the higher end of that range." 
              },
              { 
                q: "Is Softened Water Safe to Drink?", 
                a: "Yes, softened water is safe to drink. While it does add a small amount of sodium to the water (proportional to the amount of hardness removed), it is generally negligible for most healthy individuals. If you are on a sodium-restricted diet, we recommend installing an RO system for drinking water." 
              },
              { 
                q: "Can I mix Water Softening Salts?", 
                a: "Generally, yes, but it is not recommended to switch frequently. Using a consistent high-purity pellet salt is best for preventing 'salt bridges' in the brine tank which can hinder the regeneration process." 
              },
              { 
                q: "How Do I Maintain My Water Softener?", 
                a: "The primary maintenance task is adding salt to the brine tank once a month. We also recommend an annual engineering audit to check the control valve settings, resin health, and to perform a professional cleaning of the brine tank." 
              }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-2 rounded-[2rem] px-8 bg-slate-50/30 border-slate-100 overflow-hidden shadow-sm hover:border-primary/20 transition-all">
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
          <h3 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tight relative z-10">Stop Hard Water Damage Today</h3>
          <p className="text-slate-400 font-bold max-w-xl mx-auto relative z-10">Talk to our efficiency experts today for a custom technical assessment of your home's water quality.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10 pt-4">
            <Button asChild className="h-16 px-12 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm border-none transition-all shadow-xl shadow-primary/20">
              <Link href="/contact">Book Service <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" className="h-16 px-12 rounded-2xl border-2 border-white/20 bg-white/5 hover:bg-white/10 text-white font-black uppercase tracking-widest text-sm">
              <Link href="tel:+919985850777">Talk to an Engineer</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
