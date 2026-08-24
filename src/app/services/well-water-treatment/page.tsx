"use client"

import Image from "next/image";
import Link from "next/link";
import { 
  Factory, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Droplet,
  Beaker,
  ThermometerSun,
  Layers
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const BANNER_IMAGE = "https://aquasaferoworks.sirv.com/GettyImages-168583229-2880w.jpg";

export default function WellWaterTreatmentPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-36 bg-slate-900 text-white overflow-hidden border-b-4 border-primary">
        <div className="absolute inset-0 z-0">
          <Image 
            src={BANNER_IMAGE}
            alt="Well Water Background"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Badge className="bg-primary hover:bg-primary/90 text-white border-none px-4 py-1 uppercase tracking-widest font-black text-[10px]">
              Groundwater Engineering
            </Badge>
            <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tight leading-[1.05] uppercase">
              Well Water <br /><span className="text-primary">Treatment</span> Vizag
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-bold leading-relaxed max-w-2xl">
              Specialized purification for borewells and open wells, removing iron, salinity, and seasonal contaminants in Visakhapatnam.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-2xl shadow-primary/30 border-none">
                <Link href="/contact">Book Well Water Audit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Breakdown */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8 order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Complex Extraction</h2>
              <p className="text-lg text-slate-600 font-bold leading-relaxed">
                Groundwater in coastal Vizag often contains high levels of iron, manganese, and salt. Our well water systems utilize multi-stage media filtration combined with membrane technology to provide crystal clear output.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Iron Removal", icon: ThermometerSun },
                  { title: "Salinity Control", icon: Beaker },
                  { title: "Arsenic Removal", icon: Layers },
                  { title: "Micron Filtration", icon: Droplet }
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <f.icon className="h-5 w-5 text-primary" />
                    <span className="font-black uppercase tracking-tight text-[10px]">{f.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative order-1 lg:order-2">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-slate-50 bg-slate-100">
                <Image 
                  src="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2025%2C%202026%2C%2005_45_01%20PM.png"
                  alt="Well Water Purification Plant Vizag"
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
            <h2 className="text-3xl font-black font-headline uppercase tracking-tight text-slate-900 mb-8">Specialized Well Water Treatment Solutions in Visakhapatnam</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-600 font-bold text-sm leading-relaxed">
              <div className="space-y-6">
                <p>
                  Aqua Safe is the leading expert in <strong>well water treatment in Visakhapatnam</strong>, providing customized solutions for borewells that exhibit high turbidity or chemical contamination. Groundwater quality in the Gajuwaka and coastal regions of Vizag varies significantly with the seasons, requiring a dynamic treatment approach.
                </p>
                <p>
                  Our <strong>borewell water treatment plants</strong> utilize specialized catalytic media for iron and manganese removal, which are common issues in Andhra Pradesh's groundwater. We also incorporate high-grade softening resins to tackle extreme hardness and RO membranes for desalination in areas affected by seawater intrusion.
                </p>
              </div>
              <div className="space-y-6">
                <p>
                  As an <strong>ISO certified engineering company</strong>, we provide turnkey solutions from source water analysis to final commissioning. Our well water systems are designed for durability in high-salinity environments, utilizing corrosion-resistant FRP vessels and stainless-steel skids.
                </p>
                <p>
                  Searching for <em>"Borewell water filter installation in Vizag"</em>? Contact our technical hub today for a comprehensive groundwater audit and a performance-guaranteed treatment blueprint.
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
            <Factory className="h-12 w-12" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Unlock Your Source Potential</h2>
          <p className="text-lg text-slate-500 font-bold max-w-2xl mx-auto">
            Don't let poor groundwater quality hinder your operations. Let our senior engineers turn your well water into a scientific purification hub.
          </p>
          <Button asChild className="h-16 px-12 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 border-none transition-all">
            <Link href="/contact">Get Technical Well Audit <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
