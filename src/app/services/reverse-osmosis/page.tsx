"use client"

import Image from "next/image";
import Link from "next/link";
import { 
  Droplets, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Layers,
  Activity,
  Cpu,
  Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const BANNER_IMAGE = "https://aquasaferoworks.sirv.com/GettyImages-168583229-2880w.jpg";

export default function ReverseOsmosisPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-36 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src={BANNER_IMAGE}
            alt="Reverse Osmosis Background"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Badge className="bg-primary hover:bg-primary text-white border-none px-4 py-1 uppercase tracking-widest font-black text-[10px]">
              Molecular Level Purity
            </Badge>
            <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tight leading-[1.05] uppercase">
              Reverse <span className="text-primary">Osmosis</span> <br />Plants Vizag
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-bold leading-relaxed max-w-2xl">
              Engineering high-performance RO systems from 250 LPH to 100,000 LPH, delivering WHO-standard water for industrial hubs in Andhra Pradesh.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-2xl shadow-primary/30 border-none">
                <Link href="/contact">Request Technical Proposal</Link>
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
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">The RO Benchmark</h2>
              <p className="text-lg text-slate-600 font-bold leading-relaxed">
                Reverse Osmosis is the heart of modern water treatment. At Aqua Safe, we combine Tier-1 membranes with precision high-pressure pumps to deliver unmatched recovery rates and output purity.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Thin-Film Membranes", icon: Layers },
                  { title: "High-Pressure Pumps", icon: Zap },
                  { title: "Digital Monitoring", icon: Activity },
                  { title: "PLC Controllers", icon: Cpu }
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <f.icon className="h-5 w-5 text-primary" />
                    <span className="font-black uppercase tracking-tight text-[10px]">{f.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-slate-50">
                <Image 
                  src="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2028%2C%202026%2C%2009_39_14%20AM.png"
                  alt="Industrial RO Plant Installation Vizag"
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
            <h2 className="text-3xl font-black font-headline uppercase tracking-tight text-slate-900 mb-8">Expert RO Plant Manufacturer & Service in Visakhapatnam</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-600 font-bold text-sm leading-relaxed">
              <div className="space-y-6">
                <p>
                  Looking for a reliable <strong>RO plant manufacturer in Vizag</strong>? Aqua Safe Water Technologies specializes in the design, assembly, and maintenance of customized Reverse Osmosis (RO) plants for a variety of applications. From pharmaceutical water hubs to corporate campus drinking water solutions, we bring 20+ years of technical excellence to every project.
                </p>
                <p>
                  Our <strong>Industrial RO plants</strong> are engineered for the harsh water conditions of Andhra Pradesh. We analyze TDS, pH, and heavy metal concentrations in our Vizag labs to design a membrane array that provides 98%+ salt rejection. We utilize components from global brands like Dow Filmtec and Grundfos to ensure long-term operational stability.
                </p>
              </div>
              <div className="space-y-6">
                <p>
                  As an <strong>ISO 9001:2015 certified company</strong>, we prioritize after-sales support. Our specialized team in Gajuwaka provides rapid on-site RO repair and membrane chemical cleaning (CIP) services to minimize downtime. We also offer <strong>Reject Water Recovery</strong> systems that allow you to recycle up to 50% of the wastewater produced by standard RO plants.
                </p>
                <p>
                  Contact our engineering hub today for a detailed technical proposal for your upcoming water purification project in Visakhapatnam or Kakinada.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-8">
          <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary mb-4">
            <Heart className="h-12 w-12" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Pure Water. Safe Future.</h2>
          <p className="text-lg text-slate-500 font-bold max-w-2xl mx-auto">
            Don't compromise on the quality of your water. Let our senior engineers design a molecular purification hub for your facility.
          </p>
          <Button asChild className="h-16 px-12 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 border-none transition-all">
            <Link href="/contact">Book Site Audit <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
