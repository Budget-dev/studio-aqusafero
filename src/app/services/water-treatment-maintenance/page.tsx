"use client"

import Image from "next/image";
import Link from "next/link";
import { 
  Settings, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Activity,
  Wrench,
  Clock,
  ClipboardList
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const BANNER_IMAGE = "https://aquasaferoworks.sirv.com/GettyImages-168583229-2880w.jpg";

export default function WaterTreatmentMaintenancePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-36 bg-slate-900 text-white overflow-hidden border-b-4 border-primary">
        <div className="absolute inset-0 z-0">
          <Image 
            src={BANNER_IMAGE}
            alt="Maintenance Hub Background"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Badge className="bg-primary hover:bg-primary/90 text-white border-none px-4 py-1 uppercase tracking-widest font-black text-[10px]">
              Asset Longevity Hub
            </Badge>
            <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tight leading-[1.05] uppercase">
              Technical <br /><span className="text-primary">Maintenance</span> Care
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-bold leading-relaxed max-w-2xl">
              Proactive engineering support and component auditing to ensure 99.9% uptime for your industrial and commercial water assets in Visakhapatnam.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-2xl shadow-primary/30 border-none">
                <Link href="/contact">Book Maintenance Audit</Link>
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
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Predictive Engineering</h2>
              <p className="text-lg text-slate-600 font-bold leading-relaxed">
                Maintenance is more than just fixing failures. We provide comprehensive component auditing, membrane flux analysis, and PLC calibration to prevent costly downtime.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Membrane Auditing", icon: Activity },
                  { title: "Pump Calibration", icon: Settings },
                  { title: "Media Replacement", icon: Wrench },
                  { title: "Digital Logging", icon: ClipboardList }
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
                  src="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2028%2C%202026%2C%2002_58_58%20PM.png"
                  alt="Industrial Maintenance Service Vizag"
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
            <h2 className="text-3xl font-black font-headline uppercase tracking-tight text-slate-900 mb-8">Expert Water Treatment Maintenance Company in Andhra Pradesh</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-600 font-bold text-sm leading-relaxed">
              <div className="space-y-6">
                <p>
                  Aqua Safe is the leading <strong>water treatment maintenance company in Visakhapatnam</strong>, providing specialized engineering support for a wide range of purification technologies. In the industrial parks of Gajuwaka and Atchutapuram, unplanned plant downtime can cost millions. Our maintenance protocols are designed to identify performance drops before they lead to system failure.
                </p>
                <p>
                  Our <strong>technical maintenance</strong> services include regular cleaning of RO membranes (CIP), multiport valve servicing, and pressure vessel inspections. We utilize calibrated digital flow meters and TDS sensors to ensure that your plant parameters remain within original design specifications.
                </p>
              </div>
              <div className="space-y-6">
                <p>
                  Why choose our professional support? We provide <strong>ISO-standard auditing</strong> for industrial boilers and cooling tower water systems. Our localized presence in Vizag ensures that a senior technician can be on-site within 4-6 hours for any critical maintenance emergency.
                </p>
                <p>
                  Contact our hub today for a custom maintenance quotation for your facility in Visakhapatnam, Vijayawada, or Kakinada.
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
            <Clock className="h-12 w-12" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Zero-Downtime Guarantee</h2>
          <p className="text-lg text-slate-500 font-bold max-w-2xl mx-auto">
            Avoid emergency repairs and costly component replacements. Partner with AquaSafe for a scientific approach to plant maintenance.
          </p>
          <Button asChild className="h-16 px-12 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 border-none transition-all">
            <Link href="/contact">Inquire for AMC Plans <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
