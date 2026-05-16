import { motion } from "motion/react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";
import { TrendingUp, AlertTriangle, Users, Store, Heart, Zap, ChevronRight, Award, MessageSquare, Sparkles } from "lucide-react";
import { cn } from "../lib/utils";

const SATISFACTION_DATA = [
  { name: 'Mon', score: 85 },
  { name: 'Tue', score: 88 },
  { name: 'Wed', score: 82 },
  { name: 'Thu', score: 91 },
  { name: 'Fri', score: 94 },
  { name: 'Sat', score: 89 },
  { name: 'Sun', score: 92 },
];

const BRANCH_PERFORMANCE = [
  { name: 'Velachery', score: 94, status: 'Healthy' },
  { name: 'Anna Nagar', score: 82, status: 'Watch' },
  { name: 'T-Nagar', score: 76, status: 'Critical' },
  { name: 'OMR', score: 91, status: 'Healthy' },
];

const TOP_STYLISTS = [
  { name: 'Rahul K.', branch: 'Velachery', score: 98, trend: '+2%', avatar: 'https://i.pravatar.cc/150?u=rahul' },
  { name: 'Priya S.', branch: 'OMR', score: 96, trend: '+4%', avatar: 'https://i.pravatar.cc/150?u=priya' },
  { name: 'Arun V.', branch: 'Anna Nagar', score: 92, trend: '-1%', avatar: 'https://i.pravatar.cc/150?u=arun' },
];

const ALERTS = [
  { id: 1, type: 'quality', branch: 'T-Nagar', msg: 'Satisfaction drop detected in Hair Color services.', intensity: 'High' },
  { id: 2, type: 'staff', branch: 'Anna Nagar', msg: 'Stylist Priya score fell below 80%. Retraining recommended.', intensity: 'Medium' },
];

export default function DashboardPage() {
  return (
    <div className="pt-24 px-6 pb-20 max-w-screen-2xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500">Autonomous Intelligence Active</span>
          </div>
          <h1 className="text-4xl font-black tracking-tighter uppercase italic">BeautyTick <span className="text-[#C19A6B]">Intel</span></h1>
          <p className="text-white/40 text-sm">Enterprise Franchise Performance & Quality Control</p>
        </div>
        
        <div className="flex gap-3">
           <button className="glass px-6 py-2 rounded-xl text-xs font-bold hover:bg-white/10 transition-colors uppercase tracking-widest">Generate Report</button>
           <button className="btn-premium py-2 text-xs uppercase tracking-widest">System Settings</button>
        </div>
      </div>

      {/* High Level Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Avg Consistency", value: "92.4%", icon: Zap, color: "text-[#C19A6B]" },
          { label: "Total Sessions", value: "84.2K", icon: Users, color: "text-blue-400" },
          { label: "Emotional Health", value: "96.8%", icon: Heart, color: "text-pink-400" },
          { label: "Active Branches", value: "412", icon: Store, color: "text-amber-400" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card flex items-center justify-between"
          >
            <div>
              <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
            <div className={cn("p-3 rounded-xl bg-white/5", stat.color)}>
              <stat.icon className="w-6 h-6" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
         {/* Chart Section */}
         <div className="lg:col-span-2 space-y-8">
            <div className="glass shadow-2xl rounded-3xl p-8 border-white/5">
               <div className="flex items-center justify-between mb-8">
                  <h3 className="font-bold flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#C19A6B]" />
                    BEAUTYTICK EMOTIONAL INDEX (BEI)
                  </h3>
                  <select className="bg-transparent border-none text-xs font-bold text-white/40 uppercase focus:ring-0 cursor-pointer">
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                  </select>
               </div>
               <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={SATISFACTION_DATA}>
                      <defs>
                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#C19A6B" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#C19A6B" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                      <XAxis dataKey="name" stroke="#ffffff40" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis stroke="#ffffff40" fontSize={10} axisLine={false} tickLine={false} hide />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                        itemStyle={{ color: '#C19A6B' }}
                      />
                      <Area type="monotone" dataKey="score" stroke="#C19A6B" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                    </AreaChart>
                  </ResponsiveContainer>
               </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Branch Performance */}
              <div className="glass-card">
                 <h3 className="font-bold mb-6 flex items-center gap-2 uppercase tracking-wide text-xs opacity-50">Branch Quality Matrix</h3>
                 <div className="space-y-4">
                    {BRANCH_PERFORMANCE.map(branch => (
                      <div key={branch.name} className="flex items-center justify-between group cursor-help">
                        <div className="flex flex-col">
                           <span className="font-bold text-sm tracking-tight">{branch.name}</span>
                           <span className={cn(
                             "text-[10px] font-black uppercase tracking-widest",
                             branch.status === 'Healthy' ? "text-emerald-500" : branch.status === 'Watch' ? "text-amber-500" : "text-red-500"
                           )}>{branch.status}</span>
                        </div>
                        <div className="flex items-center gap-3">
                           <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${branch.score}%` }}
                                className={cn(
                                  "h-full rounded-full transition-all duration-1000",
                                  branch.status === 'Healthy' ? "bg-emerald-500" : branch.status === 'Watch' ? "bg-amber-500" : "bg-red-500"
                                )}
                              />
                           </div>
                           <span className="font-mono text-sm font-bold">{branch.score}</span>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Quality Alerts */}
              <div className="glass-card border-red-500/20 bg-red-500/5">
                 <h3 className="font-bold mb-4 flex items-center gap-2 text-xs uppercase text-red-400">
                   <AlertTriangle className="w-4 h-4" />
                   AI Quality Alerts
                 </h3>
                 <div className="space-y-4">
                    {ALERTS.map(alert => (
                      <div key={alert.id} className="p-3 rounded-xl bg-black/40 border border-white/5 flex gap-3">
                         <div className={cn("w-1 h-auto rounded-full", alert.intensity === 'High' ? "bg-red-500" : "bg-amber-500")} />
                         <div>
                            <p className="text-[10px] font-black text-white/40 uppercase">{alert.branch} • {alert.intensity} Priority</p>
                            <p className="text-xs font-medium text-white/80 leading-tight mt-1">{alert.msg}</p>
                         </div>
                      </div>
                    ))}
                 </div>
                 <button className="w-full mt-4 text-[10px] font-black uppercase text-center text-white/40 hover:text-white transition-colors">
                    View Automated Protocols
                 </button>
              </div>
            </div>
         </div>

         {/* Sidebar - Stylist Performance */}
         <div className="space-y-8">
            <div className="glass-card shadow-amber-500/5">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold flex items-center gap-2 uppercase tracking-wide text-xs opacity-50">
                  <Award className="w-4 h-4 text-[#C19A6B]" />
                  Top Stylists
                </h3>
                <ChevronRight className="w-4 h-4 opacity-30" />
              </div>
              <div className="space-y-6">
                 {TOP_STYLISTS.map((s, i) => (
                   <div key={s.name} className="flex items-center gap-4 group">
                      <div className="relative">
                        <img src={s.avatar} className="w-12 h-12 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all shadow-xl" />
                        <div className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-[#C19A6B] text-black font-bold text-[10px] flex items-center justify-center">
                          {i + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-sm tracking-tight">{s.name}</p>
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">{s.branch}</p>
                        <div className="mt-1 flex items-center gap-2">
                           <span className="text-xs font-mono font-bold text-[#C19A6B]">{s.score}%</span>
                           <span className="text-[8px] font-bold text-emerald-400 bg-emerald-500/10 px-1 rounded">{s.trend}</span>
                        </div>
                      </div>
                      <button className="p-2 rounded-lg glass opacity-0 group-hover:opacity-100 transition-all">
                        <MessageSquare className="w-4 h-4" />
                      </button>
                   </div>
                 ))}
              </div>
            </div>

            <div className="glass p-8 rounded-3xl space-y-6 relative overflow-hidden bg-gradient-to-br from-[#C19A6B]/20 to-transparent">
               <div className="absolute top-0 right-0 p-4">
                  <Sparkles className="w-6 h-6 text-[#C19A6B]/40" />
               </div>
               <h4 className="text-xl font-bold uppercase italic tracking-tighter leading-none">Autonomous <br /> Training <br /> Mode</h4>
               <p className="text-xs text-white/60 leading-relaxed">
                 The AI has automatically scheduled 4 training modules for Anna Nagar branch based on recent style match accuracy drops.
               </p>
               <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="flex -space-x-2">
                     {[1,2,3].map(i => <img key={i} src={`https://i.pravatar.cc/150?u=${i}`} className="w-6 h-6 rounded-full border border-black" />)}
                  </div>
                  <span className="text-[10px] font-bold uppercase bg-black px-2 py-1 rounded">Protocol V2.4 Active</span>
               </div>
            </div>

            <div className="glass-card flex flex-col items-center text-center p-8">
               <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                 <Zap className="w-8 h-8 text-blue-400 animate-pulse" />
               </div>
               <h4 className="font-bold text-lg mb-2">Revenue Prediction</h4>
               <p className="text-xs text-white/40 mb-6 uppercase tracking-widest font-bold font-mono">Next 30D Forecast</p>
               <p className="text-3xl font-black tracking-tighter mb-2">₹ 4.2 Cr</p>
               <p className="text-emerald-400 text-xs font-bold leading-none">+12.4% vs Previous Month</p>
            </div>
         </div>
      </div>
    </div>
  );
}
