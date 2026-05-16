import { useState, useEffect } from "react";
import { User, onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { motion } from "motion/react";
import { BrainCircuit, History, ShieldAlert, BadgeCheck, Droplet, Wind, CloudRain, ChevronRight, Star } from "lucide-react";
import { cn } from "../lib/utils";

interface BeautyTwin {
  faceShape: string;
  hairType: string;
  skinTone: string;
  history: any[];
  allergies: string[];
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [twin, setTwin] = useState<BeautyTwin | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const docRef = doc(db, "customers", u.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setTwin(docSnap.data().beautyTwin);
        } else {
          // Mock data if no doc exists yet
          setTwin({
            faceShape: "Oval",
            hairType: "Dense, Wavy",
            skinTone: "Warm Beige",
            history: [
              { date: '2026-03-15', service: 'Textured Fade', stylist: 'Rahul K.', satisfaction: 98 },
              { date: '2026-01-10', service: 'Deep Nourishing Treatment', stylist: 'Deepak S.', satisfaction: 94 },
            ],
            allergies: ["Ammonia-based dyes", "Synthetic Fragrances"]
          });
        }
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return null;

  if (!user) {
    return (
      <div className="pt-40 text-center">
        <h2 className="text-2xl font-bold mb-4">Please login to view your Beauty Twin</h2>
        <button className="btn-premium">Login with Google</button>
      </div>
    );
  }

  return (
    <div className="pt-24 px-6 pb-20 max-w-7xl mx-auto grid lg:grid-cols-[1fr_350px] gap-8">
      {/* Main Stats */}
      <div className="space-y-8">
        <header className="glass p-8 rounded-[3rem] flex flex-col md:flex-row items-center gap-8 border-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#C19A6B]/10 to-transparent pointer-events-none"></div>
          <div className="relative">
             <img src={user.photoURL || ""} className="w-32 h-32 rounded-3xl object-cover ring-2 ring-white/10 shadow-2xl" />
             <div className="absolute -bottom-2 -right-2 bg-[#C19A6B] p-1.5 rounded-xl text-black">
                <BadgeCheck className="w-6 h-6" />
             </div>
          </div>
          <div className="flex-1 text-center md:text-left space-y-2">
            <h1 className="text-4xl font-bold tracking-tighter">{user.displayName}</h1>
            <p className="text-white/40 font-bold uppercase tracking-widest text-xs">Persistent Beauty Identification: {user.uid.slice(0, 8)}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
               <span className="glass px-3 py-1 rounded-lg text-[10px] font-black italic uppercase border-[#C19A6B]/30 text-[#C19A6B]">DIAMOND LEVEL CUSTOMER</span>
               <span className="glass px-3 py-1 rounded-lg text-[10px] font-black italic uppercase border-emerald-500/30 text-emerald-400">SATISFACTION INDEX: 97.4%</span>
            </div>
          </div>
        </header>

        {/* Beauty Twin Matrix */}
        <section className="grid md:grid-cols-2 gap-6">
           <div className="glass-card flex items-start gap-4 h-full">
              <div className="w-12 h-12 rounded-2xl bg-[#C19A6B]/20 flex items-center justify-center shrink-0">
                 <BrainCircuit className="w-6 h-6 text-[#C19A6B]" />
              </div>
              <div className="space-y-4 flex-1">
                 <h3 className="font-bold flex items-center justify-between uppercase text-xs tracking-widest text-white/40">
                    Facial Intelligence
                    <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded">V2.4</span>
                 </h3>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <p className="text-[10px] uppercase font-bold text-white/30">Face Shape</p>
                       <p className="text-sm font-bold">{twin?.faceShape}</p>
                    </div>
                    <div>
                       <p className="text-[10px] uppercase font-bold text-white/30">Skin Tone</p>
                       <p className="text-sm font-bold">{twin?.skinTone}</p>
                    </div>
                    <div>
                       <p className="text-[10px] uppercase font-bold text-white/30">Hair Texture</p>
                       <p className="text-sm font-bold">{twin?.hairType}</p>
                    </div>
                    <div>
                       <p className="text-[10px] uppercase font-bold text-white/30">Growth Pattern</p>
                       <p className="text-sm font-bold">Linear-Med</p>
                    </div>
                 </div>
              </div>
           </div>

           <div className="glass-card flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center shrink-0">
                 <ShieldAlert className="w-6 h-6 text-red-400" />
              </div>
              <div className="space-y-4 flex-1">
                 <h3 className="font-bold flex items-center justify-between uppercase text-xs tracking-widest text-white/40">
                    BIO-CONSTRAINTS
                 </h3>
                 <div className="flex flex-wrap gap-2">
                    {twin?.allergies.map(a => (
                      <span key={a} className="bg-red-500/10 text-red-300 text-[10px] font-bold px-3 py-1.5 rounded-lg border border-red-500/20">{a}</span>
                    ))}
                 </div>
                 <p className="text-[10px] text-white/30 italic">Stylist alert automatically broadcasted upon check-in.</p>
              </div>
           </div>
        </section>

        {/* History */}
        <section>
           <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
             <History className="w-6 h-6 text-[#C19A6B]" />
             SERVICE HISTORY
           </h2>
           <div className="space-y-4">
              {twin?.history.map((h, i) => (
                <div key={i} className="glass border-white/5 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-white/[0.03] transition-colors">
                   <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-xl glass border-white/10 flex items-center justify-center font-bold text-white/40">
                         {h.date.split('-')[2]}<br/>MAR
                      </div>
                      <div>
                         <h4 className="text-lg font-bold">{h.service}</h4>
                         <p className="text-xs text-white/40 uppercase font-black tracking-widest">{h.stylist} • Velachery Branch</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-8">
                      <div className="text-right">
                         <p className="text-[10px] font-bold text-white/30 uppercase">SATISFACTION</p>
                         <div className="flex items-center gap-1 text-[#C19A6B]">
                            <Star className="w-3 h-3 fill-current" />
                            <span className="font-mono font-bold text-sm">{h.satisfaction}%</span>
                         </div>
                      </div>
                      <button className="p-3 rounded-full glass border-white/10 hover:border-[#C19A6B]/50">
                         <ChevronRight className="w-5 h-5" />
                      </button>
                   </div>
                </div>
              ))}
           </div>
        </section>
      </div>

      {/* Sidebar Insights */}
      <div className="space-y-8">
         <div className="glass p-8 rounded-[2.5rem] space-y-6 relative border-[#C19A6B]/20">
            <h3 className="font-bold uppercase tracking-widest text-[#C19A6B] text-xs">AI SMART RECO</h3>
            <div className="space-y-6">
               <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                     <CloudRain className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                     <p className="text-xs font-bold leading-tight mb-1">Humidity Alert: Chennai</p>
                     <p className="text-[10px] text-white/50 leading-relaxed">Forecast predicts 85% humidity. Switch to anti-frizz serum for 4 days to maintain texture.</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                     <Droplet className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                     <p className="text-xs font-bold leading-tight mb-1">Water Hardness Intel</p>
                     <p className="text-[10px] text-white/50 leading-relaxed">PH-level in your area is high. Recommended scaling treatment in next session.</p>
                  </div>
               </div>
            </div>
            <button className="w-full btn-outline py-3 text-[10px] tracking-[0.2em] font-black uppercase italic">
               Order Reco Products
            </button>
         </div>

         <div className="glass p-8 rounded-[2.5rem] bg-gradient-to-b from-[#C19A6B]/20 to-transparent flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full border-2 border-[#C19A6B] p-1 mb-6 relative">
               <div className="w-full h-full rounded-full bg-[#C19A6B] flex flex-col items-center justify-center text-black">
                  <p className="text-xl font-black">92%</p>
               </div>
               <div className="absolute inset-0 rounded-full border-4 border-white/5 animate-spin-slow"></div>
            </div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-2 italic">GROWTH RADIUS</h4>
            <p className="text-xs text-white/40 leading-relaxed mb-6">Your hair density is optimal. Next maintenance window is 14 days from now.</p>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-4">
                <div className="w-[70%] h-full bg-emerald-500 rounded-full"></div>
            </div>
            <p className="text-[10px] font-black uppercase text-emerald-400">Linear Growth Mode</p>
         </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}} />
    </div>
  );
}
