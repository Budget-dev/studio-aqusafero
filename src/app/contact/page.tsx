import { About3 } from "@/components/ui/about-3";
import AboutSection3 from "@/components/sections/about-section-3";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header for Context */}
      <section className="bg-slate-900 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://aquasaferoworks.sirv.com/GettyImages-168583229-2880w.jpg" 
            alt="Technical Contact" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-900" />
        </div>
        <div className="container mx-auto px-4 max-w-7xl relative z-10 text-center space-y-6">
          <div className="inline-flex px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-md">
            <span className="text-[10px] font-black uppercase tracking-widest text-primary">Inquiry Hub</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black font-headline text-white uppercase tracking-tight">Engineering Support</h1>
        </div>
      </section>

      {/* Main Interactive Layout Component */}
      <About3 
        title="Connect With Our Hub"
        description="Whether you need a full plant installation or small-scale maintenance, our team of senior engineers is available for technical assessments and strategic collaboration."
        achievementsTitle="Operational Scale"
        achievementsDescription="Our presence in the Visakhapatnam industrial belt is built on two decades of consistent technical delivery."
      />

      {/* Animated Technical Reach Section */}
      <AboutSection3 />
      
      {/* Map Section */}
      <section className="h-[400px] w-full grayscale hover:grayscale-0 transition-all duration-500 border-t">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.6784824373413!2d83.2104523!3d17.68962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3969ba88098679%3A0xc66517a612502c38!2sAqua%20Safe%20Water%20Technologies!5e0!3m2!1sen!2sin!4v1715777777777!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      {/* Contact Hub CTA */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-8">
           <h3 className="text-2xl md:text-4xl font-black font-headline uppercase tracking-tight text-slate-900">Immediate Technical Assistance</h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-100">
                <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Direct Phone</p>
                <p className="text-sm font-black text-slate-900">+91 99858 50777</p>
              </div>
              <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-100">
                <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Email Support</p>
                <p className="text-sm font-black text-slate-900">info@aquasafero.com</p>
              </div>
              <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-100">
                <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Technical Hub</p>
                <p className="text-sm font-black text-slate-900">Gajuwaka, Vizag</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
