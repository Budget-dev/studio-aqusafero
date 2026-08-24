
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
  Microscope,
  ShieldAlert,
  Droplets,
  Waves,
  EyeOff,
  AlertTriangle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const BANNER_IMAGE = "https://aquasaferoworks.sirv.com/GettyImages-168583229-2880w.jpg";

export default function UvWaterTreatmentPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-40 bg-slate-900 text-white overflow-hidden border-b-4 border-amber-500">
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
              Innovative Purification
            </Badge>
            <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tight leading-[1.05] uppercase">
              UV Water <br /><span className="text-amber-500">Treatment</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-bold leading-relaxed max-w-2xl">
              Our Ultraviolet Light can provide you with a safe way to disinfect your drinking water for crystal, clean water.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl bg-amber-500 text-white font-black uppercase tracking-widest text-sm shadow-2xl shadow-amber-500/30 border-none transition-all">
                <Link href="/contact">Schedule a Consultation</Link>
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
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">What is UV Water Treatment?</h2>
              <p className="text-lg text-slate-600 font-bold leading-relaxed">
                Ultraviolet light is a safe and effective way to disinfect your drinking water without adding any taste or odor. At Aqua Safe, our residential customers can take advantage of this innovative water purification system.
              </p>
              
              <div className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 space-y-6">
                <div className="flex items-center gap-3">
                  <Sun className="h-6 w-6 text-amber-500" />
                  <h4 className="font-black uppercase tracking-tight text-lg">How Does UV Light Work?</h4>
                </div>
                <p className="text-slate-500 font-bold leading-relaxed">
                  A UV water purifier works by exposing living organisms such as viruses or bacteria to a germicidal UV wavelength. The energy produced by the UV lamp destroys microorganisms that can live in water. When exposed to the right amount of ultraviolet energy, the DNA structure of these microorganisms is destroyed, rendering them unable to reproduce and spread throughout the water supply.
                </p>
                <div className="flex flex-wrap gap-3">
                  {["Virus", "Bacteria", "Fungi", "Algae", "Protozoa"].map((org) => (
                    <Badge key={org} variant="outline" className="border-amber-200 text-amber-600 font-black uppercase text-[10px] tracking-widest px-3 py-1 bg-white">
                      {org}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-slate-50 bg-slate-100 flex items-center justify-center p-12">
                 <div className="absolute inset-0 bg-amber-500/5 blur-[100px]" />
                 <Image 
                  src="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2028%2C%202026%2C%2009_39_14%20AM.png"
                  alt="UV Light Disinfection System"
                  fill
                  className="object-cover"
                />
              </div>
              <Button asChild className="absolute -bottom-6 left-1/2 -translate-x-1/2 h-14 px-12 rounded-xl bg-slate-900 text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-slate-900/10 transition-all border-none">
                <Link href="/contact">Book Service Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Matrix */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl md:text-6xl font-black font-headline text-slate-900 uppercase tracking-tight leading-tight">Advantages of <br /><span className="text-amber-500">Ultraviolet Light</span></h2>
            <div className="w-24 h-1.5 bg-amber-500 mx-auto rounded-full" />
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs pt-4">For low maintenance, safe water purification systems</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "No Chemicals", 
                desc: "UV light will not leave behind any by-products as chemical disinfectants do.", 
                icon: ShieldCheck 
              },
              { 
                title: "Pure Taste", 
                desc: "Because UV purification does not chemically change the water, it does not alter the taste or odor.", 
                icon: Waves 
              },
              { 
                title: "Low Maintenance", 
                desc: "UV lamp changes only need to occur every year, making maintenance fairly easy.", 
                icon: Activity 
              },
              { 
                title: "Conserve Water", 
                desc: "With UV treatment, you do not have to drain any water, so there is no water wasted.", 
                icon: Droplets 
              },
              { 
                title: "Disaster Ready", 
                desc: "Even when your city's water is compromised, you can count on UV treatment to keep water safe.", 
                icon: Zap 
              },
              { 
                title: "DNA Destruction", 
                desc: "Instantly destroys the genetic core of microorganisms, preventing reproduction.", 
                icon: Flame 
              }
            ].map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 mb-8 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-4 text-slate-900">{item.title}</h3>
                <p className="text-slate-500 font-bold leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Expert Installation */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="rounded-[3.5rem] bg-red-50 border-2 border-red-100 p-12 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <EyeOff className="h-40 w-40 text-red-500" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              <div className="lg:col-span-8 space-y-8">
                <div className="flex items-center gap-4 text-red-600">
                  <AlertTriangle className="h-10 w-10 shrink-0" />
                  <h3 className="text-3xl font-black font-headline uppercase tracking-tight">Safety Protocol Warning</h3>
                </div>
                <div className="space-y-6">
                  <p className="text-xl font-black text-red-900 leading-tight uppercase tracking-tight">
                    NEVER LOOK DIRECTLY AT A UV LAMP
                  </p>
                  <p className="text-slate-600 font-bold leading-relaxed">
                    Ultraviolet light can be extremely harmful to the eyes. Ultraviolet energy is produced by low-pressure mercury vapor that is enclosed in a tubular lamp. Because of the technical nature and potential risks, it is critical to have a professional handle your installation and maintenance.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-4 flex justify-center">
                 <div className="h-40 w-40 rounded-full border-8 border-white bg-red-100 flex items-center justify-center text-red-600 shadow-inner">
                   <EyeOff className="h-16 w-16" />
                 </div>
              </div>
            </div>
          </div>

          <div className="mt-20 space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-black font-headline text-slate-900 uppercase tracking-tight">Installation & Free Water Testing</h2>
              <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <p className="text-lg text-slate-600 font-bold leading-relaxed">
                  At Aqua Safe, our experienced, professional water treatment experts can install your Ultraviolet light water purification system to provide you with safe, clean drinking water. 
                </p>
                <div className="flex items-center gap-3 p-5 rounded-2xl bg-primary/5 border border-primary/10">
                  <Microscope className="h-6 w-6 text-primary" />
                  <p className="text-sm font-bold text-slate-700">We offer <strong>free water testing</strong> to help determine if your water is safe for consumption.</p>
                </div>
              </div>
              <div className="bg-slate-900 p-10 rounded-[3rem] text-white space-y-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 -skew-x-12 translate-x-16 -translate-y-16" />
                <h4 className="text-2xl font-black font-headline uppercase tracking-tight relative z-10">Start Your Sterilization Hub</h4>
                <p className="text-slate-400 font-bold relative z-10">
                  Contact us today to learn more about how we can make your drinking water safe!
                </p>
                <Button asChild className="w-full h-16 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 border-none transition-all relative z-10">
                  <Link href="/contact" className="flex items-center justify-center gap-2">
                    Request Analysis <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
