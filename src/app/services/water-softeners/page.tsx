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
  Droplet
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const BANNER_IMAGE = "https://aquasaferoworks.sirv.com/GettyImages-168583229-2880w.jpg";

export default function WaterSoftenersPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-36 bg-slate-900 text-white overflow-hidden border-b-4 border-slate-900">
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
              Water Softener <br /><span className="text-primary">Specialists</span> Vizag
            </h1>
            <p className="text-xl md:text-2xl text-white font-bold leading-relaxed max-w-2xl opacity-90">
              Protect your plumbing, appliances, and skin from the damaging effects of hard water with our high-capacity Ion-Exchange softening systems.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-2xl border-none">
                <Link href="/contact">Enquire for Site Test</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Breakdown */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-slate-50 bg-slate-100">
                <Image 
                  src="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2015%2C%202026%2C%2012_52_23%20PM.png"
                  alt="Industrial Water Softener Plant Vizag"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Technical Purity</h2>
              <p className="text-lg text-slate-600 font-bold leading-relaxed">
                Water in Visakhapatnam often exceeds 400ppm of hardness. Our systems utilize premium Food-Grade Resin to exchange calcium and magnesium ions with soft sodium ions.
              </p>
              <div className="space-y-6">
                {[
                  { title: "Automatic Regeneration", desc: "Digital control valves for maintenance-free operation.", icon: Settings },
                  { title: "Food-Grade Resins", desc: "High-capacity exchange media for longevity.", icon: Beaker },
                  { title: "Corrosion Resistance", desc: "FRP pressure vessels built for coastal Vizag.", icon: ShieldCheck }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0 h-fit">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-black uppercase tracking-tight text-xs mb-1">{item.title}</h4>
                      <p className="text-xs font-bold text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise SEO Content Block */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="prose prose-slate max-w-none">
            <h2 className="text-3xl font-black font-headline uppercase tracking-tight text-slate-900 mb-8 text-center">Premium Water Softener Manufacturer in Visakhapatnam</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-600 font-bold text-sm leading-relaxed">
              <div className="space-y-6">
                <p>
                  Are you experiencing scale buildup on your taps or finding your clothes dull after washing? Aqua Safe is the leading <strong>water softener manufacturer in Vizag</strong>, providing tailored solutions to combat the extreme water hardness found in North Andhra Pradesh.
                </p>
                <p>
                  Our <strong>water softening plants</strong> utilize advanced ion-exchange technology to provide "Zero-Hard" water for residential apartments, hospitals, and industrial boilers. Hard water causes irreversible damage to RO membranes and industrial machinery; our softeners serve as a critical pre-treatment hub, extending the life of your expensive assets by up to 300%.
                </p>
              </div>
              <div className="space-y-6">
                <p>
                  As an <strong>ISO certified company in Vizag</strong>, we offer both manual and fully automatic regeneration valves. Our automatic systems use volume-based or time-based sensors to recharge the resin media, ensuring a continuous supply of soft water without human intervention.
                </p>
                <p>
                  We serve the entire Visakhapatnam district including Gajuwaka, Anakapalle, and Vizianagaram. Contact our technical hub today for a free hardness test of your source water.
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
            <Waves className="h-12 w-12" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Protect Your Assets from Scale</h2>
          <p className="text-lg text-slate-500 font-bold max-w-2xl mx-auto">
            Hard water is a slow poison for your machinery and skin. Upgrade to an AquaSafe softener and feel the difference in the first wash.
          </p>
          <Button asChild className="h-16 px-12 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 border-none transition-all">
            <Link href="/contact">Get a Technical Quote <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
