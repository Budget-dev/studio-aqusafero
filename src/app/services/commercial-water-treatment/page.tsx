"use client"

import Image from "next/image";
import Link from "next/link";
import { 
  Building2, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  LayoutGrid,
  Activity,
  Droplets,
  Hotel
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const BANNER_IMAGE = "https://aquasaferoworks.sirv.com/GettyImages-168583229-2880w.jpg";

export default function CommercialWaterTreatmentPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-36 bg-slate-900 text-white overflow-hidden border-b-4 border-primary">
        <div className="absolute inset-0 z-0">
          <Image 
            src={BANNER_IMAGE}
            alt="Commercial Water Background"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Badge className="bg-primary hover:bg-primary/90 text-white border-none px-4 py-1 uppercase tracking-widest font-black text-[10px]">
              Business Grade Purity
            </Badge>
            <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tight leading-[1.05] uppercase">
              Commercial <br /><span className="text-primary">Water</span> Treatment
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-bold leading-relaxed max-w-2xl">
              Scalable purification hubs designed for the hospitality, healthcare, and corporate sectors of Visakhapatnam.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-2xl shadow-primary/30 border-none">
                <Link href="/contact">Request Corporate Quotation</Link>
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
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Enterprise Infrastructure</h2>
              <p className="text-lg text-slate-600 font-bold leading-relaxed">
                Commercial spaces require high uptime and consistent water chemistry. Our skid-mounted systems are modular, allowing your capacity to grow with your business.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Modular Skids", icon: LayoutGrid },
                  { title: "Hospitality Grade", icon: Hotel },
                  { title: "Energy Efficient", icon: Zap },
                  { title: "Low Noise Ops", icon: Activity }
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
                  src="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2015%2C%202026%2C%2012_52_23%20PM.png"
                  alt="Commercial RO Water Hub Vizag"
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
            <h2 className="text-3xl font-black font-headline uppercase tracking-tight text-slate-900 mb-8">Expert Commercial Water Treatment Company in Visakhapatnam</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-600 font-bold text-sm leading-relaxed">
              <div className="space-y-6">
                <p>
                  Aqua Safe Water Technologies is the premier <strong>commercial water treatment company in Vizag</strong>, providing comprehensive purification solutions for hotels, hospitals, shopping malls, and office complexes. We understand that in a commercial setting, water is mission-critical for guest satisfaction, hygiene compliance, and equipment longevity.
                </p>
                <p>
                  Our <strong>Commercial RO systems</strong> are specifically engineered for the high-volume requirements of the hospitality industry in Visakhapatnam. We provide compact, high-efficiency plants that fit into utility rooms or basements, providing crystal-clear water for drinking, kitchen use, and laundry.
                </p>
              </div>
              <div className="space-y-6">
                <p>
                  Why corporate clients trust Aqua Safe? We provide 24/7 technical support and rapid on-site service through our Gajuwaka hub. Our systems feature advanced instrumentation for real-time tracking of TDS and flow rates, ensuring that your facility remains compliant with health and safety regulations at all times.
                </p>
                <p>
                  Whether you are planning a new project in the Madhurawada IT SEZ or upgrading an existing facility in the Vizag main road area, our senior engineers are ready to provide a custom water treatment blueprint.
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
            <Building2 className="h-12 w-12" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Scale Your Purity Hub</h2>
          <p className="text-lg text-slate-500 font-bold max-w-2xl mx-auto">
            Avoid costly breakdowns and ensure your clients receive the best water quality. Partner with Vizag's most trusted commercial water specialists.
          </p>
          <Button asChild className="h-16 px-12 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 border-none transition-all">
            <Link href="/contact">Book Site Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
