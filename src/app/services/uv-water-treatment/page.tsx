"use client"

import Image from "next/image";
import Link from "next/link";
import { 
  Zap, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Flame,
  Sun,
  Activity,
  Microscope
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const BANNER_IMAGE = "https://aquasaferoworks.sirv.com/GettyImages-168583229-2880w.jpg";

export default function UvWaterTreatmentPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-36 bg-slate-900 text-white overflow-hidden border-b-4 border-amber-500">
        <div className="absolute inset-0 z-0">
          <Image 
            src={BANNER_IMAGE}
            alt="UV Treatment Background"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Badge className="bg-amber-500 hover:bg-amber-600 text-white border-none px-4 py-1 uppercase tracking-widest font-black text-[10px]">
              Advanced Sterilization
            </Badge>
            <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tight leading-[1.05] uppercase">
              UV Water <br /><span className="text-amber-500">Treatment</span> Hub
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-bold leading-relaxed max-w-2xl">
              Chemical-free microbiological disinfection using high-intensity UV-C radiation to eliminate 99.99% of bacteria and viruses in Visakhapatnam.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl bg-amber-500 text-white font-black uppercase tracking-widest text-sm shadow-2xl shadow-amber-500/30 border-none">
                <Link href="/contact">Enquire for Sterilization Audit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8 order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Pure Light Disinfection</h2>
              <p className="text-lg text-slate-600 font-bold leading-relaxed">
                UV treatment is the most efficient way to ensure water is pathogen-free without adding harmful chemicals or changing the taste. Perfect for hospitals, schools, and pharma units in Vizag.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "254nm UV-C Radiation", icon: Sun },
                  { title: "Bacteria Elimination", icon: Flame },
                  { title: "Stainless Steel Chambers", icon: ShieldCheck },
                  { title: "Real-time Dosimetry", icon: Activity }
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <f.icon className="h-5 w-5 text-amber-500" />
                    <span className="font-black uppercase tracking-tight text-[10px]">{f.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative order-1 lg:order-2">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-slate-50 bg-slate-100">
                <Image 
                  src="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2028%2C%202026%2C%2009_39_14%20AM.png"
                  alt="UV Water Disinfection System Vizag"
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
            <h2 className="text-3xl font-black font-headline uppercase tracking-tight text-slate-900 mb-8">Premium UV Water Treatment Solutions in Andhra Pradesh</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-600 font-bold text-sm leading-relaxed">
              <div className="space-y-6">
                <p>
                  As a leading <strong>UV water treatment supplier in Vizag</strong>, Aqua Safe provides high-intensity ultraviolet disinfection systems for mission-critical applications. Our UV systems utilize specialized quartz sleeves and high-output UV-C lamps that disrupt the DNA of microorganisms, rendering them harmless without the use of chlorine or ozone.
                </p>
                <p>
                  In the tropical climate of Visakhapatnam, microbiological growth in storage tanks is a significant concern. Our <strong>UV sterilizers</strong> serve as the final polishing stage for drinking water hubs and pharmaceutical production lines, ensuring that the water remains sterile until the point of use.
                </p>
              </div>
              <div className="space-y-6">
                <p>
                  Key advantages of our industrial UV systems include corrosion-resistant SS316L chambers, digital ballast monitoring, and lamp-life indicators. We offer both standard residential units and high-capacity multi-lamp reactors for Vizag's industrial parks.
                </p>
                <p>
                  Searching for <em>"UV water filter service in Vizag"</em>? Our team in Gajuwaka stocks original Philips and Hanovia UV lamps to ensure your system never fails. Contact us for a technical audit of your disinfection protocols.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-8">
          <div className="inline-flex p-4 rounded-full bg-amber-500/10 text-amber-500 mb-4">
            <Microscope className="h-12 w-12" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Pathogen-Free Performance</h2>
          <p className="text-lg text-slate-500 font-bold max-w-2xl mx-auto">
            Ensure your facility meets the highest hygiene standards. Let our senior technicians calibrate a UV disinfection hub for your water supply.
          </p>
          <Button asChild className="h-16 px-12 rounded-2xl bg-amber-500 text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-amber-500/20 border-none transition-all">
            <Link href="/contact">Request Technical Quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
