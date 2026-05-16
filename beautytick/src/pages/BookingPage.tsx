import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar as CalendarIcon, Clock, User as UserIcon, Scissors, ChevronRight, Check, Sparkles, MapPin } from "lucide-react";
import { cn } from "../lib/utils";

const BRANCHES = [
  { id: 'b1', name: 'Velachery Elite', distance: '1.2 km', busy: 40 },
  { id: 'b2', name: 'Anna Nagar Platinum', distance: '4.5 km', busy: 80 },
  { id: 'b3', name: 'T-Nagar Boutique', distance: '5.1 km', busy: 15 },
];

const STYLISTS = [
  { id: 's1', name: 'Rahul K.', rate: 98, specialty: 'Fade Specialist', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: 's2', name: 'Deepak S.', rate: 94, specialty: 'Color Expert', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: 's3', name: 'Priya M.', rate: 96, specialty: 'Korean Cuts', avatar: 'https://i.pravatar.cc/150?u=3' },
];

const SLOTS = ["10:00 AM", "11:30 AM", "01:00 PM", "04:30 PM", "06:00 PM", "07:30 PM"];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedBranch, setSelectedBranch] = useState(BRANCHES[0]);
  const [selectedStylist, setSelectedStylist] = useState(STYLISTS[0]);
  const [selectedSlot, setSelectedSlot] = useState(SLOTS[0]);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleBooking = () => {
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="pt-40 flex flex-col items-center justify-center text-center px-6">
        <motion.div
           initial={{ scale: 0 }}
           animate={{ scale: 1 }}
           className="w-24 h-24 rounded-full bg-[#C19A6B] flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(193,154,107,0.4)]"
        >
           <Check className="w-12 h-12 text-black" strokeWidth={3} />
        </motion.div>
        <h1 className="text-4xl font-bold tracking-tighter mb-4 italic uppercase italic leading-none">Intelligence <br /> Confirmed.</h1>
        <p className="text-white/40 max-w-sm mx-auto mb-12">Your session is synchronized with the branch intelligence network. Stylist {selectedStylist.name} has been pre-briefed on your profile.</p>
        <div className="glass p-6 rounded-3xl border-[#C19A6B]/20 bg-[#C19A6B]/5 max-w-xs w-full text-left space-y-3">
           <div className="flex justify-between text-xs tracking-widest font-black opacity-30 uppercase italic">Booking Slip</div>
           <div className="flex justify-between items-center text-sm">
              <span className="opacity-50">Branch</span>
              <span className="font-bold">{selectedBranch.name}</span>
           </div>
           <div className="flex justify-between items-center text-sm">
              <span className="opacity-50">Date</span>
              <span className="font-bold">May 20, 2026</span>
           </div>
           <div className="flex justify-between items-center text-sm">
              <span className="opacity-50">Slot</span>
              <span className="font-bold">{selectedSlot}</span>
           </div>
        </div>
        <button className="mt-12 btn-outline px-12 italic" onClick={() => window.location.href = '/'}>Return Home</button>
      </div>
    );
  }

  return (
    <div className="pt-32 px-6 pb-20 max-w-4xl mx-auto">
      {/* Stepper */}
      <div className="flex justify-between items-center mb-16 relative">
         <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/5 -z-10 -translate-y-1/2"></div>
         {[1, 2, 3].map((s) => (
           <div 
            key={s} 
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all border-2",
              step === s ? "bg-[#C19A6B] text-black border-[#C19A6B] shadow-[0_0_20px_rgba(193,154,107,0.5)] scale-110" : 
              step > s ? "bg-[#C19A6B] text-black border-[#C19A6B]" : "bg-[#050505] text-white/40 border-white/10"
            )}
           >
            {s}
           </div>
         ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl glass flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#C19A6B]" />
               </div>
               <h2 className="text-3xl font-black uppercase tracking-tighter">Choose Branch</h2>
            </div>
            
            <div className="space-y-4">
               {BRANCHES.map(branch => (
                 <button
                   key={branch.id}
                   onClick={() => setSelectedBranch(branch)}
                   className={cn(
                     "w-full glass p-6 rounded-3xl flex items-center justify-between group transition-all",
                     selectedBranch.id === branch.id ? "ring-2 ring-[#C19A6B] bg-[#C19A6B]/5" : "hover:bg-white/[0.03]"
                   )}
                 >
                   <div className="text-left">
                      <h4 className="font-bold text-lg">{branch.name}</h4>
                      <p className="text-xs text-white/40 font-bold uppercase tracking-widest">{branch.distance}</p>
                   </div>
                   <div className="flex items-center gap-6">
                      <div className="text-right">
                         <p className="text-[10px] uppercase font-black text-white/20 mb-1">AI Load Prediction</p>
                         <div className="flex items-center gap-2">
                            <div className="w-20 h-1.5 bg-white/5 rounded-full overflow-hidden">
                               <div className={cn("h-full rounded-full transition-all", branch.busy > 70 ? "bg-red-500" : "bg-[#C19A6B]")} style={{ width: `${branch.busy}%` }}></div>
                            </div>
                            <span className="text-[10px] font-bold text-white/50">{branch.busy}%</span>
                         </div>
                      </div>
                      <ChevronRight className="w-5 h-5 opacity-20" />
                   </div>
                 </button>
               ))}
            </div>
            <button className="w-full btn-premium py-4 font-black uppercase italic tracking-widest" onClick={() => setStep(2)}>Next Step</button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl glass flex items-center justify-center">
                  <Scissors className="w-5 h-5 text-[#C19A6B]" />
               </div>
               <h2 className="text-3xl font-black uppercase tracking-tighter">Select Stylist</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
               {STYLISTS.map(stylist => (
                 <button
                   key={stylist.id}
                   onClick={() => setSelectedStylist(stylist)}
                   className={cn(
                     "glass p-8 rounded-3xl flex flex-col items-center text-center transition-all relative overflow-hidden",
                     selectedStylist.id === stylist.id ? "ring-2 ring-[#C19A6B] bg-[#C19A6B]/5" : "hover:bg-white/[0.03]"
                   )}
                 >
                   {selectedStylist.id === stylist.id && stylist.id === 's1' && (
                     <div className="absolute top-0 right-0 p-3">
                        <Sparkles className="w-4 h-4 text-[#C19A6B]" />
                     </div>
                   )}
                   <img src={stylist.avatar} className="w-20 h-20 rounded-2xl mb-4 object-cover shadow-2xl ring-2 ring-white/5" />
                   <h4 className="font-bold">{stylist.name}</h4>
                   <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-4">{stylist.specialty}</p>
                   <div className="flex items-center gap-1 text-[#C19A6B] bg-[#C19A6B]/10 px-3 py-1 rounded-full">
                      <Sparkles className="w-3 h-3 fill-current" />
                      <span className="text-xs font-bold">{stylist.rate}% Match</span>
                   </div>
                 </button>
               ))}
            </div>
            <div className="flex gap-4">
              <button className="flex-1 btn-outline py-4 font-black uppercase italic" onClick={() => setStep(1)}>Back</button>
              <button className="flex-[2] btn-premium py-4 font-black uppercase italic tracking-widest" onClick={() => setStep(3)}>Confirm Stylist</button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl glass flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#C19A6B]" />
               </div>
               <h2 className="text-3xl font-black uppercase tracking-tighter">Time Intelligence</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
               {SLOTS.map(slot => (
                 <button
                   key={slot}
                   onClick={() => setSelectedSlot(slot)}
                   className={cn(
                     "glass p-6 rounded-2xl font-bold flex flex-col items-center justify-center gap-2 transition-all",
                     selectedSlot === slot ? "ring-2 ring-[#C19A6B] bg-[#C19A6B]/5 text-[#C19A6B]" : "hover:bg-white/[0.03] text-white/50"
                   )}
                 >
                   <Clock className="w-4 h-4 opacity-30" />
                   {slot}
                 </button>
               ))}
            </div>

            <div className="glass p-8 rounded-3xl border-[#C19A6B]/20 bg-[#C19A6B]/5 flex items-center gap-6">
                <div className="w-12 h-12 rounded-xl bg-[#C19A6B] flex items-center justify-center shrink-0">
                   <Sparkles className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">AI PRO-TIP</p>
                  <p className="text-xs text-white/50">Morning slots have 20% lower waiting times and peak performance scores for {selectedStylist.name}.</p>
                </div>
            </div>

            <div className="flex gap-4 pt-8">
              <button className="flex-1 btn-outline py-4 font-black uppercase italic" onClick={() => setStep(2)}>Back</button>
              <button className="flex-[2] btn-premium py-4 font-black uppercase italic tracking-widest" onClick={handleBooking}>Finalize Booking</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
