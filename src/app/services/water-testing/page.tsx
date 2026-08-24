"use client"

import Image from "next/image";
import Link from "next/link";
import { 
  Microscope, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Beaker,
  TestTube,
  Activity,
  ClipboardCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const BANNER_IMAGE = "https://aquasaferoworks.sirv.com/GettyImages-168583229-2880w.jpg";

export default function WaterTestingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-36 bg-slate-900 text-white overflow-hidden border-b-4 border-emerald-500">
        <div className="absolute inset-0 z-0">
          <Image 
            src={BANNER_IMAGE}
            alt="Water Testing Background"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white border-none px-4 py-1 uppercase tracking-widest font-black text-[10px]">
              Scientific Accuracy
            </Badge>
            <h1 className="text-5xl md:text-8xl font-black font-headline tracking-tight leading-[1.05] uppercase">
              Water Testing <br /><span className="text-emerald-500">Analysis</span> Lab
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-bold leading-relaxed max-w-2xl">
              Professional chemical and physical water analysis for homes and industries in Visakhapatnam. Get a detailed technical report on your source water.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl bg-emerald-500 text-white font-black uppercase tracking-widest text-sm shadow-2xl shadow-emerald-500/30 border-none">
                <Link href="/contact">Book a Sample Collection</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Know Your Water</h2>
              <p className="text-lg text-slate-600 font-bold leading-relaxed">
                You cannot treat what you do not measure. Our testing lab provides detailed analysis of over 25 parameters, including TDS, Hardness, pH, Iron, and heavy metal concentrations.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Chemical Analysis", icon: Beaker },
                  { title: "Physical Parameters", icon: Activity },
                  { title: "Microbiological Test", icon: Microscope },
                  { title: "Certification Ready", icon: ClipboardCheck }
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <f.icon className="h-5 w-5 text-emerald-500" />
                    <span className="font-black uppercase tracking-tight text-[10px]">{f.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-slate-50 bg-slate-100">
                <Image 
                  src="https://aquasaferoworks.sirv.com/ChatGPT%20Image%20May%2015%2C%202026%2C%2003_17_43%20PM.png"
                  alt="Water Quality Specialist Lab Vizag"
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
            <h2 className="text-3xl font-black font-headline uppercase tracking-tight text-slate-900 mb-8">Professional Water Testing Lab in Visakhapatnam</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-600 font-bold text-sm leading-relaxed">
              <div className="space-y-6">
                <p>
                  Aqua Safe provides the most comprehensive <strong>water testing services in Vizag</strong>, catering to residential householders and industrial site managers. Water quality in the Vizag industrial belt fluctuates significantly due to coastal salinity and industrial discharge. Regular testing is essential to ensure that your purification systems are operating correctly and that your water is safe for consumption.
                </p>
                <p>
                  Our <strong>water analysis lab</strong> utilizes calibrated digital instrumentation and chemical reagents to provide accurate results within 24-48 hours. We test for critical parameters such as Total Dissolved Solids (TDS), Total Hardness, pH value, Chlorides, Nitrates, and heavy metals like Lead and Arsenic.
                </p>
              </div>
              <div className="space-y-6">
                <p>
                  Why choose our lab services? Beyond just providing numbers, we provide a <em>Technical Interpretation</em> of the results. Our senior engineers will review your report and suggest the most cost-effective treatment strategy based on the specific chemistry of your water.
                </p>
                <p>
                  Searching for <em>"Water testing near me in Vizag"</em>? We offer doorstep sample collection in Gajuwaka, Anakapalle, and Pendurthi. Contact us today to schedule your water quality audit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-8">
          <div className="inline-flex p-4 rounded-full bg-emerald-500/10 text-emerald-500 mb-4">
            <TestTube className="h-12 w-12" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-headline text-slate-900 uppercase tracking-tight">Accurate Science. Safe Water.</h2>
          <p className="text-lg text-slate-500 font-bold max-w-2xl mx-auto">
            Don't guess the quality of your water. Get a laboratory-certified analysis today and design your purification hub with confidence.
          </p>
          <Button asChild className="h-16 px-12 rounded-2xl bg-emerald-500 text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-500/20 border-none transition-all">
            <Link href="/contact">Book Lab Test Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
