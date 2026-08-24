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
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const BANNER_IMAGE = "https://aquasaferoworks.sirv.com/GettyImages-168583229-2880w.jpg";

export default function WaterFiltrationPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-36 bg-slate-900 text-white overflow-hidden border-b-4 border-primary">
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
              Water Filtration <br /><span className="text-primary">Systems</span> Vizag
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-bold leading-relaxed max-w-2xl">
              Removing 99.9% of suspended solids, chlorine, and organic contaminants through high-precision multi-grade filtration technology.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-2xl shadow-primary/30 border-none">
                <Link href="/contact">Book Technical Survey</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Breakdown */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Pure Precision</h2>
              <p className="text-lg text-slate-600 font-bold leading-relaxed">
                Our filtration systems are designed to protect downstream equipment and ensure WHO-standard water quality for households and industrial hubs in Visakhapatnam.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Sand Filtration", icon: Layers },
                  { title: "Activated Carbon", icon: Filter },
                  { title: "Iron Removal", icon: ThermometerSun },
                  { title: "Micron Filters", icon: Activity }
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <f.icon className="h-5 w-5 text-primary" />
                    <span className="font-black uppercase tracking-tight text-[10px]">{f.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-slate-50 bg-slate-100">
                <Image 
                  src="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2025%2C%202026%2C%2005_45_01%20PM.png"
                  alt="Industrial Water Filtration Plant Vizag"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise SEO Content Block */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="prose prose-slate max-w-none">
            <h2 className="text-3xl font-black font-headline uppercase tracking-tight text-slate-900 mb-8">Leading Water Filtration System Supplier in Andhra Pradesh</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-600 font-bold text-sm leading-relaxed">
              <div className="space-y-6">
                <p>
                  As the most trusted <strong>water filtration system supplier in Vizag</strong>, Aqua Safe Water Technologies provides comprehensive pre-treatment solutions for residential, commercial, and industrial sectors. Our systems are engineered to handle the high turbidity and seasonal water quality fluctuations common in Visakhapatnam's coastal environment.
                </p>
                <p>
                  A robust <strong>filtration system</strong> is the first line of defense for any water treatment plant. We utilize high-grade media including quartz sand, silex, and activated carbon to remove suspended solids (TSS), odors, and harmful chemicals. For industrial units in Gajuwaka and Atchutapuram, our pressure sand filters (PSF) and dual media filters (DMF) ensure maximum protection for expensive RO membranes.
                </p>
              </div>
              <div className="space-y-6">
                <p>
                  Why choose Aqua Safe? Our <strong>ISO 9001:2015 certified</strong> engineering team provides site-specific designs based on detailed water chemistry reports. Whether you need a compact system for a luxury villa in Madhurawada or a high-volume filtration hub for a pharma unit, we deliver performance-guaranteed assets.
                </p>
                <p>
                  Searching for <em>"Water filter installation in Vizag"</em>? We offer rapid deployment and localized support. Our localized AMC plans ensure that your filtration media is backwashed and replaced at optimal intervals, preventing downtime and maintaining peak flow rates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="p-12 rounded-[3rem] bg-slate-900 text-white text-center space-y-8 shadow-2xl shadow-primary/20">
             <Droplets className="h-16 w-16 mx-auto mb-4 text-primary" />
             <h3 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tight">Ensure Every Drop is Pure</h3>
             <p className="text-white/80 font-bold max-w-xl mx-auto">Talk to our filtration specialists today for a custom blueprint of your site requirements.</p>
             <Button asChild className="h-16 px-12 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm border-none transition-all">
               <Link href="/contact">Request Technical Proposal <ArrowRight className="ml-2 h-4 w-4" /></Link>
             </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
