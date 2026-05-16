import { motion } from "motion/react";
import { Sparkles, BrainCircuit, Users, BarChart3, ChevronRight, Zap, Target, Star, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";

const features = [
  {
    title: "AI Smart Mirror",
    desc: "Virtual hairstyle & color try-on with real-time AR facial tracking and Before/After comparison.",
    icon: Sparkles,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Low Fade & Buzz Cut VR",
    desc: "Generative AI visualization for popular styles like Fades, Mullets, and Buzz Cuts.",
    icon: Zap,
    color: "from-amber-500 to-orange-500"
  },
  {
    title: "Franchise Intelligence",
    desc: "Real-time analytics for HQ to standardize quality across all branches.",
    icon: BarChart3,
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Stylist Performance",
    desc: "AI scoring based on customer emotional response and repeat visits.",
    icon: Users,
    color: "from-emerald-500 to-teal-500"
  }
];

export default function LandingPage() {
  return (
    <div className="pt-24 overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-6 py-20 lg:py-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-[#C19A6B]/10 blur-[120px] rounded-full -z-10"></div>
        
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 border-white/10"
          >
            <Zap className="w-4 h-4 text-[#C19A6B]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#C19A6B]">The Future of Beauty is Autonomous</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-8xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent"
          >
            Intelligence Beyond <br /> <span className="text-[#C19A6B]">Grooming.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg lg:text-xl text-white/50 mb-12"
          >
            BeautyTick transforms the traditional salon into a data-driven intelligence platform. Standardize excellence, predict satisfaction, and eliminate uncertainty.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link to="/experience" className="btn-premium flex items-center gap-2 group">
              Start Virtual Try-on
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/dashboard" className="btn-outline">
              Explore Franchise Intelligence
            </Link>
          </motion.div>
        </div>

        {/* Hero Interactive Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="max-w-5xl mx-auto mt-24 relative"
        >
          <div className="glass aspect-video rounded-3xl overflow-hidden border-white/20 p-2 lg:p-4 shadow-[0_0_100px_rgba(193,154,107,0.15)] bg-black/60">
            <div className="w-full h-full rounded-2xl relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=2069')] bg-cover bg-center">
              {/* Overlay Mockup UI */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <div className="glass px-3 py-1 rounded-full text-xs font-bold text-[#C19A6B] border-[#C19A6B]/30">FACE: DIAMOND</div>
                    <div className="glass px-3 py-1 rounded-full text-xs font-bold text-cyan-400 border-cyan-400/30">SUITABILITY: 94%</div>
                  </div>
                  <h3 className="text-2xl font-bold">Textured Quiff Fade</h3>
                  <p className="text-sm text-white/60">Recommended by AI Stylist Agent Pro</p>
                </div>
                
                <div className="flex gap-4">
                   <div className="w-12 h-12 rounded-full glass flex items-center justify-center border-white/20">
                     <Play className="w-5 h-5 fill-white" />
                   </div>
                   <div className="w-32 h-12 rounded-full glass border-white/20 flex items-center justify-center font-bold text-sm">
                      TRY ANOTHER
                   </div>
                </div>
              </div>

              {/* Scanning Lines */}
              <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C19A6B] to-transparent top-1/3 animate-scan shadow-[0_0_15px_#C19A6B]"></div>
            </div>
          </div>
          
          {/* Accent Blobs */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-500/20 blur-[80px] rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/20 blur-[80px] rounded-full"></div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="text-center mb-20">
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4 uppercase">Advanced AI Modules</h2>
          <p className="text-white/50 max-w-xl mx-auto uppercase tracking-widest text-xs">The engines driving the BeautyTick digital transformation.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card flex flex-col group"
            >
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br mb-6 transition-transform group-hover:scale-110", f.color)}>
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust / Metric Section */}
      <section className="bg-white/5 py-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
          <div className="space-y-2">
            <h4 className="text-4xl lg:text-6xl font-bold text-[#C19A6B]">98%</h4>
            <p className="text-sm font-bold opacity-60 uppercase tracking-widest leading-tight">Style Matching Accuracy</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-4xl lg:text-6xl font-bold text-[#C19A6B]">400+</h4>
            <p className="text-sm font-bold opacity-60 uppercase tracking-widest leading-tight">Intelligent Branches</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-4xl lg:text-6xl font-bold text-[#C19A6B]">2M+</h4>
            <p className="text-sm font-bold opacity-60 uppercase tracking-widest leading-tight">Beauty Twin Profiles</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-6 py-40 text-center">
        <div className="glass p-12 lg:p-20 rounded-[3rem] border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C19A6B]/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter mb-8">Ready to evolve your <br /> <span className="text-[#C19A6B]">salon experience?</span></h2>
          <p className="text-lg text-white/50 mb-12 max-w-xl mx-auto">Get started with a free AI virtual consultation and experience the future of personalized grooming.</p>
          <Link to="/experience" className="btn-premium">Launch Smart Mirror</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#C19A6B] rounded flex items-center justify-center font-bold text-black text-xs">B</div>
          <span className="font-bold tracking-tighter">BEAUTYTICK SALON OPS</span>
        </div>
        <div className="flex gap-8 text-xs font-bold uppercase tracking-widest opacity-40">
           <a href="#" className="hover:opacity-100 transition-opacity">Privacy</a>
           <a href="#" className="hover:opacity-100 transition-opacity">Terms</a>
           <a href="#" className="hover:opacity-100 transition-opacity">Franchise</a>
           <a href="#" className="hover:opacity-100 transition-opacity">Support</a>
        </div>
        <p className="text-[10px] opacity-20 font-mono">© 2026 BEAUTYTICK INTEL. ALL RIGHTS RESERVED.</p>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0% { top: 20%; }
          50% { top: 80%; }
          100% { top: 20%; }
        }
        .animate-scan {
          animation: scan 4s ease-in-out infinite;
        }
      `}} />
    </div>
  );
}
