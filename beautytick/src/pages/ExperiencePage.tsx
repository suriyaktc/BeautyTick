import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, RotateCcw, Sparkles, Download, ChevronRight, Check, Target, BrainCircuit, Scan, Split, Zap, Star, Droplets, Leaf, TrendingUp, Trophy, Gift, Award } from "lucide-react";
import { analyzeFacialFeatures, BeautyAnalysis, generateVisualTransformation, getHairstyleInsights, analyzeGroomingNeeds, GroomingAnalysis, predictSatisfactionScore } from "../services/aiService";
import { cn } from "../lib/utils";

const HAIR_STYLES = [
  { 
    id: 'buzz-cut', 
    name: 'Buzz Cut', 
    category: 'Classic', 
    img: 'https://images.unsplash.com/photo-1593702275677-f916c8c96045?w=400&fit=crop',
    prompt: 'A precise buzz cut, military style, very short hair (3mm) uniform all over the head with a sharp, clean hairline.'
  },
  { 
    id: 'low-fade', 
    name: 'Low Fade', 
    category: 'Modern', 
    img: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&fit=crop',
    prompt: 'A modern low fade haircut with a smooth gradient on the sides and back, starting near the ears, and slightly longer hair on top styled naturally.'
  },
  { 
    id: 'mid-fade', 
    name: 'Mid Fade', 
    category: 'Popular', 
    img: 'https://images.unsplash.com/photo-1622286332305-1a396263520f?w=400&fit=crop',
    prompt: 'A sharp mid fade haircut with the fade starting halfway up the sides and back, creating a bold contrast with textured hair on top.'
  },
  { 
    id: 'mullet', 
    name: 'Modern Mullet', 
    category: 'Trendy', 
    img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&fit=crop',
    prompt: 'A stylish modern mullet, shorter on the sides and top but significantly longer and textured at the back, with a messy, cool aesthetic.'
  },
  { 
    id: 'wolf-1', 
    name: 'Wolf Cut', 
    category: 'Creative', 
    img: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&fit=crop',
    prompt: 'A creative wolf cut with heavy layers and volume, choppy textures, and a face-framing shaggy look.'
  },
  { 
    id: 'korean-1', 
    name: 'Comma Hair', 
    category: 'Korean', 
    img: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=400&fit=crop',
    prompt: 'A trendy Korean comma hairstyle where the bangs are curved inwards to resemble a comma shape, with soft volume and a clean finish.'
  },
];

const COLORS = [
  { name: 'Natural Black', hex: '#0a0a0a' },
  { name: 'Ash Brown', hex: '#634e34' },
  { name: 'Golden Blonde', hex: '#e2bd89' },
  { name: 'Burgundy', hex: '#4a0e0e' },
  { name: 'Platinum', hex: '#d4dae0' },
];

export default function ExperiencePage() {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [transformedImage, setTransformedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isTransforming, setIsTransforming] = useState(false);
  const [isAnalyzingGrooming, setIsAnalyzingGrooming] = useState(false);
  const [analysis, setAnalysis] = useState<BeautyAnalysis | null>(null);
  const [grooming, setGrooming] = useState<GroomingAnalysis | null>(null);
  const [satisfaction, setSatisfaction] = useState<{ score: number; feedback: string } | null>(null);
  const [history, setHistory] = useState<any[]>([
    {
      id: 1,
      style: "Classic Taper Fade",
      score: 94,
      feedback: "Excellent precision on the taper and clean neckline integration.",
      date: "Apr 12, 2026",
      stylist: "Rajesh K."
    }
  ]);
  const [insights, setInsights] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState(HAIR_STYLES[0]);
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [compareMode, setCompareMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'intelligence' | 'grooming' | 'transformation'>('intelligence');
  const [isBirthdayMonth, setIsBirthdayMonth] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  const fetchInsights = async (style: string, data: BeautyAnalysis) => {
    try {
      const res = await getHairstyleInsights(style, data);
      setInsights(res);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (analysis) {
      fetchInsights(selectedStyle.name, analysis);
    }
  }, [selectedStyle, analysis]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
    } catch (err) {
      console.error("Camera access denied", err);
    }
  };

  useEffect(() => {
    if (!capturedImage) startCamera();
    return () => stream?.getTracks().forEach(t => t.stop());
  }, [capturedImage]);

  const capturePhoto = async () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext("2d")?.drawImage(videoRef.current, 0, 0);
    const imageData = canvas.toDataURL("image/jpeg");
    setCapturedImage(imageData);
    await performAnalysis(imageData);
  };

  const performAnalysis = async (imageData: string) => {
    setIsAnalyzing(true);
    setIsAnalyzingGrooming(true);
    try {
      const base64 = imageData.split(',')[1];
      const res = await analyzeFacialFeatures(base64);
      setAnalysis(res);
      
      const groomRes = await analyzeGroomingNeeds(base64);
      setGrooming(groomRes);

      // Check if user is a "regular" (simulated check)
      const isRegular = true; // Mocking true
      const currentMonth = new Date().getMonth();
      // For demo, assume May is the birthday month (matches the current local time 2026-05-16)
      if (isRegular && currentMonth === 4) { // 4 is May
        setIsBirthdayMonth(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
      setIsAnalyzingGrooming(false);
    }
  };

  const applyTransformation = async () => {
    if (!capturedImage) return;
    setIsTransforming(true);
    try {
      const base64 = capturedImage.split(',')[1];
      const res = await generateVisualTransformation(base64, (selectedStyle as any).prompt || selectedStyle.name);
      setTransformedImage(res);
      setCompareMode(true); 

      // Predict satisfaction score
      const satRes = await predictSatisfactionScore(base64, res.split(',')[1]);
      setSatisfaction(satRes);

      // Add to history
      setHistory(prev => [
        {
          id: Date.now(),
          style: selectedStyle.name,
          score: satRes.score,
          feedback: satRes.feedback,
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          stylist: "BeautyTick AI Stylist"
        },
        ...prev
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTransforming(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen grid lg:grid-cols-[1fr_400px] gap-8 px-6 pb-12">
      {/* Main Experience Area */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tighter uppercase italic">BeautyTick <span className="text-[#C19A6B]">Smart Mirror</span></h1>
            <p className="text-white/50 text-sm">Virtual Identity Reimagined by Generative Intelligence.</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => { setCapturedImage(null); setTransformedImage(null); setAnalysis(null); }}
              className="glass p-3 rounded-full hover:bg-white/10"
              title="Reset"
            >
              <RotateCcw className="w-5 h-5 opacity-60" />
            </button>
            <button 
              onClick={() => setCompareMode(!compareMode)}
              className={cn("glass p-3 rounded-full transition-colors", compareMode ? "bg-[#C19A6B] text-black" : "hover:bg-white/10")}
              title="Compare Mode"
            >
              <Split className="w-5 h-5" />
            </button>
            <button className="btn-premium px-6 py-2 text-xs uppercase tracking-widest flex items-center gap-2">
              <Download className="w-4 h-4" /> Save Look
            </button>
          </div>
        </div>

        {/* Viewport */}
        <div className="relative aspect-[3/4] lg:aspect-video rounded-[2.5rem] overflow-hidden glass border-white/20 bg-black/40 shadow-[0_0_100px_rgba(193,154,107,0.1)] group">
          {!capturedImage ? (
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover grayscale-[0.2]"
            />
          ) : (
            <div className="relative w-full h-full">
               {compareMode && transformedImage ? (
                 <div className="grid grid-cols-2 h-full gap-1">
                    <div className="relative h-full">
                       <img src={capturedImage} className="w-full h-full object-cover" />
                       <div className="absolute top-4 left-4 glass px-3 py-1 rounded-lg text-[10px] font-black uppercase">Original</div>
                    </div>
                    <div className="relative h-full overflow-hidden">
                        <img src={transformedImage} className="w-full h-full object-cover" />
                        <div className="absolute top-4 left-4 glass px-3 py-1 rounded-lg text-[10px] font-black uppercase text-[#C19A6B] border-[#C19A6B]/30">AI Generative Preview</div>
                        
                        {/* AI Hair Simulation Overlay - Subtle overlay to guide result */}
                        <div 
                          className={cn(
                            "absolute inset-0 pointer-events-none mix-blend-soft-light opacity-30 transition-all duration-1000",
                            selectedStyle.id === 'buzz-cut' && "bg-neutral-900/40 border-t-[120px] border-neutral-950/30 blur-[40px] rounded-t-full scale-x-90 translate-y-[-10px]",
                            selectedStyle.id === 'low-fade' && "bg-neutral-900/30 border-x-[40px] border-neutral-950/20 blur-2xl translate-y-10",
                            selectedStyle.id === 'mid-fade' && "bg-neutral-900/40 border-x-[60px] border-neutral-950/30 blur-3xl",
                            selectedStyle.id === 'mullet' && "bg-slate-900/20 border-b-[150px] border-slate-950/20 blur-3xl",
                            selectedStyle.id === 'wolf-1' && "bg-zinc-900/20 backdrop-blur-sm brightness-110",
                          )}
                        ></div>
                        
                        {/* Dynamic Scanning Line for transformation result */}
                        <div className="absolute inset-x-0 h-1 bg-[#C19A6B] z-10 opacity-40 blur-sm shadow-[0_0_15px_#C19A6B] animate-scan-line-fast"></div>
                        <div className="absolute inset-0 bg-gradient-to-b from-[#C19A6B]/5 via-transparent to-transparent animate-pulse pointer-events-none"></div>
                    </div>
                 </div>
               ) : (
                <div className="relative w-full h-full">
                  <img src={transformedImage || capturedImage} className="w-full h-full object-cover" />
                  {transformedImage && (
                    <>
                      {/* Shared AI Simulation Overlay */}
                      <div 
                        className={cn(
                          "absolute inset-0 pointer-events-none mix-blend-soft-light opacity-60 transition-all duration-1000",
                          selectedStyle.id === 'buzz-cut' && "bg-neutral-900/80 border-t-[140px] border-neutral-950/70 blur-[50px] rounded-t-[100px] scale-x-95 translate-y-[-20px]",
                          selectedStyle.id === 'low-fade' && "bg-neutral-900/60 border-x-[50px] border-neutral-950/50 blur-3xl translate-y-20",
                          selectedStyle.id === 'mid-fade' && "bg-neutral-900/70 border-x-[70px] border-neutral-950/60 blur-[40px]",
                          selectedStyle.id === 'mullet' && "bg-slate-900/50 border-b-[180px] border-slate-950/50 blur-[50px]",
                          selectedStyle.id === 'wolf-1' && "bg-zinc-900/40 backdrop-blur-sm brightness-110",
                        )}
                      ></div>
                      <img 
                        src={selectedStyle.img} 
                        className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay scale-110 blur-[3px] pointer-events-none" 
                      />
                      
                      {/* Vitals Overlay */}
                      <div className="absolute inset-0 pointer-events-none">
                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-[#C19A6B]/20 animate-pulse rounded-full blur-3xl opacity-30"></div>
                      </div>
                      <div className="absolute top-4 left-4 glass px-3 py-1 rounded-lg text-[10px] font-black uppercase text-[#C19A6B] border-[#C19A6B]/30">Live Simulation</div>
                    </>
                  )}
                </div>
              )}
               
               {/* UI Overlays */}
               <AnimatePresence>
                {(isAnalyzing || isTransforming) && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center space-y-6"
                   >
                    <div className="relative">
                       <div className="w-24 h-24 border-4 border-[#C19A6B]/20 border-t-[#C19A6B] rounded-full animate-spin"></div>
                       <Scan className="w-8 h-8 text-[#C19A6B] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    </div>
                    <div className="text-center space-y-2">
                       <p className="text-[#C19A6B] font-black tracking-[0.3em] uppercase text-xs">
                         {isAnalyzing ? "Analyzing Facial Architecture" : "Generative Look Synthesis"}
                       </p>
                       <p className="text-white/40 text-[10px] font-mono tracking-widest uppercase">
                         Processing biometric nodes 142.1...
                       </p>
                    </div>
                  </motion.div>
                )}
               </AnimatePresence>

               {analysis && !isAnalyzing && !isTransforming && !transformedImage && (
                 <motion.div 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   className="absolute inset-x-8 bottom-8 pointer-events-none"
                 >
                    <div className="glass p-6 rounded-3xl border-[#C19A6B]/30 backdrop-blur-3xl bg-black/40 flex items-end justify-between">
                       <div className="space-y-3">
                          <div className="flex gap-2">
                             <span className="text-[10px] font-black bg-[#C19A6B] text-black px-2 py-0.5 rounded italic uppercase">IDENTITY CONFIRMED</span>
                             <span className="text-[10px] font-black bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2 py-0.5 rounded italic uppercase">{analysis.faceShape} DETECTED</span>
                          </div>
                          <h4 className="text-3xl font-black italic tracking-tighter uppercase leading-none">Ready for <br /> Transformation</h4>
                          <div className="flex gap-1">
                            {analysis.recommendations.slice(0, 2).map((r, i) => (
                              <span key={i} className="text-[9px] font-black opacity-60 uppercase tracking-tight">{r} • </span>
                            ))}
                          </div>
                       </div>
                       
                       <button 
                         onClick={(e) => { e.stopPropagation(); applyTransformation(); }} 
                         className="pointer-events-auto btn-premium group flex items-center gap-2"
                       >
                          Apply {selectedStyle.name}
                          <Zap className="w-4 h-4 fill-current group-hover:scale-125 transition-transform" />
                       </button>
                    </div>
                 </motion.div>
               )}
            </div>
          )}

          {/* Camera Controls */}
          {!capturedImage && (
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/20 backdrop-blur-sm">
               <button onClick={capturePhoto} className="w-24 h-24 rounded-full border-4 border-white flex items-center justify-center hover:scale-110 transition-transform bg-white/5">
                  <div className="w-20 h-20 rounded-full bg-[#C19A6B] flex items-center justify-center">
                    <Camera className="w-10 h-10 text-black" />
                  </div>
               </button>
               <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#C19A6B]">Initiate Scan</p>
            </div>
          )}

          {/* Scanning Lines (Simulation) */}
          {!capturedImage && (
            <div className="absolute inset-x-0 h-px bg-[#C19A6B] top-1/4 animate-scan-line shadow-[0_0_20px_#C19A6B] opacity-50"></div>
          )}
        </div>

        {/* AI Stats Bar */}
        <div className="grid md:grid-cols-4 gap-4">
          <div className="glass-card flex items-center gap-4 py-4">
             <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-400" />
             </div>
             <div>
                <p className="text-[10px] uppercase font-black text-white/30 tracking-widest">Bone Structure</p>
                <p className="text-sm font-bold">{analysis?.faceShape || "---"}</p>
             </div>
          </div>
          <div className="glass-card flex items-center gap-4 py-4">
             <div className="w-10 h-10 rounded-xl bg-[#C19A6B]/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#C19A6B]" />
             </div>
             <div>
                <p className="text-[10px] uppercase font-black text-white/30 tracking-widest">Color Match</p>
                <p className="text-sm font-bold">{analysis?.bestColor || "---"}</p>
             </div>
          </div>
          <div className="glass-card flex items-center gap-4 py-4">
             <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <BrainCircuit className="w-5 h-5 text-blue-400" />
             </div>
             <div>
                <p className="text-[10px] uppercase font-black text-white/30 tracking-widest">Gen Int Score</p>
                <p className="text-sm font-bold">{analysis?.suitabilityScore || 0}%</p>
             </div>
          </div>
          <div className="glass-card flex items-center gap-4 py-4">
             <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <Check className="w-5 h-5 text-emerald-400" />
             </div>
             <div>
                <p className="text-[10px] uppercase font-black text-white/30 tracking-widest">Confidence</p>
                <p className="text-sm font-bold">{analysis?.confidenceScore || 0}%</p>
             </div>
          </div>
        </div>
      </div>

      {/* Control Panel */}
      <div className="space-y-8 h-full overflow-y-auto pr-2 scrollbar-none">
        {/* Navigation Tabs */}
        <div className="flex glass p-1 rounded-2xl border-white/10">
          <button 
            onClick={() => setActiveTab('intelligence')}
            className={cn(
              "flex-1 py-3 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all",
              activeTab === 'intelligence' ? "bg-[#C19A6B] text-black" : "text-white/40 hover:text-white"
            )}
          >
            Intelligence
          </button>
          <button 
            onClick={() => setActiveTab('grooming')}
            className={cn(
              "flex-1 py-3 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all",
              activeTab === 'grooming' ? "bg-[#C19A6B] text-black" : "text-white/40 hover:text-white"
            )}
          >
            Groom Up
          </button>
          <button 
            onClick={() => setActiveTab('transformation')}
            className={cn(
              "flex-1 py-3 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all",
              activeTab === 'transformation' ? "bg-[#C19A6B] text-black" : "text-white/40 hover:text-white"
            )}
          >
            History
          </button>
        </div>

        {isBirthdayMonth && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass border-pink-500/30 bg-pink-500/10 p-4 rounded-3xl flex items-center gap-4 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            <Gift className="w-8 h-8 text-pink-400 shrink-0" />
            <div>
              <p className="text-[10px] font-black text-pink-400 uppercase tracking-widest">Loyalty Reward</p>
              <h4 className="text-sm font-black uppercase italic">Birthday Month Special!</h4>
              <p className="text-[10px] text-white/60">Enjoy <span className="text-pink-400 font-black text-xs">50% OFF</span> on all services as a BeautyTick regular.</p>
            </div>
          </motion.div>
        )}

        {activeTab === 'intelligence' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <section>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-black uppercase text-white/40 tracking-[0.2em]">Hairstyle Matrix</h3>
                <span className="text-[10px] font-mono text-[#C19A6B]/50">FILTER: MALE</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                 {HAIR_STYLES.map(style => (
                <button
                  key={style.id}
                  onClick={() => {
                    setSelectedStyle(style);
                    setTransformedImage(null);
                  }}
                  className={cn(
                    "group relative aspect-[4/5] rounded-3xl overflow-hidden glass transition-all border-white/5",
                    selectedStyle.id === style.id ? "ring-2 ring-[#C19A6B] bg-[#C19A6B]/5" : "hover:bg-white/[0.03]"
                  )}
                >
                  <img src={style.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-left">
                    <p className="text-[10px] uppercase font-black tracking-widest text-[#C19A6B] mb-1">{style.category}</p>
                    <p className="text-xs font-black leading-tight uppercase italic">{style.name}</p>
                  </div>
                  {selectedStyle.id === style.id && (
                    <div className="absolute top-3 right-3 w-7 h-7 bg-[#C19A6B] rounded-full flex items-center justify-center shadow-lg animate-in zoom-in duration-300">
                      <Check className="w-4 h-4 text-black" strokeWidth={3} />
                    </div>
                  )}
                </button>
              ))}
           </div>
         </section>

        <section>
          <h3 className="text-xs font-black uppercase text-white/40 mb-4 tracking-[0.2em]">Deep Color Selection</h3>
          <div className="flex flex-wrap gap-2">
             {COLORS.map(color => (
               <button
                 key={color.name}
                 onClick={() => setSelectedColor(color)}
                 className={cn(
                   "px-5 py-3 rounded-2xl text-[10px] font-black uppercase glass transition-all flex items-center gap-3 tracking-widest",
                   selectedColor.name === color.name ? "bg-[#C19A6B] text-black border-transparent shadow-[0_0_20px_rgba(193,154,107,0.3)]" : "hover:bg-white/5"
                 )}
               >
                 <div className="w-4 h-4 rounded-full border border-white/20 shadow-inner" style={{ backgroundColor: color.hex }}></div>
                 {color.name}
               </button>
             ))}
          </div>
        </section>
      </div>
    )}

    {activeTab === 'grooming' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* Biometric Scan Section */}
            <section className="glass p-6 rounded-[2.5rem] border-white/5 space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#C19A6B]">Biometric Vitals</h4>
                <div className="flex gap-1 items-center">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-[8px] font-black text-emerald-500 uppercase">Live Sensor</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                    <Droplets className="w-5 h-5 text-blue-400 mb-2" />
                    <p className="text-[9px] uppercase font-black text-white/40">Moisture</p>
                    <p className="text-lg font-black">{grooming?.moistureLevel || 0}%</p>
                    <div className="w-full bg-white/5 h-1 rounded-full mt-2 overflow-hidden">
                       <div className="bg-blue-400 h-full transition-all duration-1000" style={{ width: `${grooming?.moistureLevel || 0}%` }}></div>
                    </div>
                 </div>
                 <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                    <Sparkles className="w-5 h-5 text-amber-400 mb-2" />
                    <p className="text-[9px] uppercase font-black text-white/40">Glow Score</p>
                    <p className="text-lg font-black">{grooming?.glowScore || 0}%</p>
                    <div className="w-full bg-white/5 h-1 rounded-full mt-2 overflow-hidden">
                       <div className="bg-amber-400 h-full transition-all duration-1000" style={{ width: `${grooming?.glowScore || 0}%` }}></div>
                    </div>
                 </div>
              </div>

              <div className="space-y-4">
                 <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                       <Leaf className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                       <p className="text-[9px] font-black uppercase text-white/40">Skin Texture Analysis</p>
                       <p className="text-xs text-white/80 italic">"{grooming?.skinTexture || "Awaiting scan results..."}"</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                       <TrendingUp className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                       <p className="text-[9px] font-black uppercase text-white/40">Hair Density Check</p>
                       <p className="text-xs text-white/80 italic">"{grooming?.hairDensity || "Awaiting scan results..."}"</p>
                    </div>
                 </div>
              </div>
            </section>

            {/* Product Recommendations */}
            <section className="space-y-4">
              <h3 className="text-xs font-black uppercase text-white/40 tracking-[0.2em] px-4">Glow Engine: Suggested Products</h3>
              {grooming && grooming.suggestedProducts.map((p, i) => (
                <div key={i} className="glass p-5 rounded-3xl border-white/5 flex gap-4 transition-all hover:bg-[#C19A6B]/5 group">
                   <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-[#C19A6B] shrink-0">
                      {p.type === 'skin' ? <Droplets className="w-8 h-8" /> : <TrendingUp className="w-8 h-8" />}
                   </div>
                   <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[8px] font-black uppercase bg-[#C19A6B]/10 text-[#C19A6B] px-2 py-0.5 rounded tracking-widest">{p.type} Professional</span>
                        <h4 className="text-sm font-black uppercase">{p.name}</h4>
                      </div>
                      <p className="text-[10px] text-white/40 mb-2 leading-relaxed">{p.description}</p>
                      <div className="flex items-center gap-1 text-[9px] font-black text-emerald-400 uppercase tracking-tighter">
                         <Check className="w-3 h-3" />
                         {p.benefit}
                      </div>
                   </div>
                </div>
              ))}
            </section>
          </div>
        )}

        {activeTab === 'transformation' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             {/* Stylist Satisfaction Score */}
             <section className="glass p-8 rounded-[3rem] border-[#C19A6B]/30 bg-gradient-to-br from-[#C19A6B]/20 to-black/60 relative overflow-hidden text-center">
                <div className="absolute top-0 left-0 w-full h-1 bg-[#C19A6B] animate-pulse"></div>
                
                <div className="w-24 h-24 rounded-full border-2 border-[#C19A6B]/20 flex items-center justify-center mx-auto mb-6 relative">
                   <div className="absolute inset-0 border-2 border-[#C19A6B] rounded-full border-t-transparent animate-spin duration-[3s]"></div>
                   <Trophy className="w-10 h-10 text-[#C19A6B]" />
                </div>

                <div className="space-y-2">
                   <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#C19A6B]">Transformation Score</p>
                   {satisfaction ? (
                     <motion.h2 
                       initial={{ scale: 0.5, opacity: 0 }}
                       animate={{ scale: 1, opacity: 1 }}
                       className="text-6xl font-black italic tracking-tighter text-white"
                     >
                       {satisfaction.score}<span className="text-sm opacity-40">%</span>
                     </motion.h2>
                   ) : (
                     <h2 className="text-6xl font-black italic tracking-tighter text-white/10 uppercase">N/A</h2>
                   )}
                </div>

                <div className="mt-6 p-4 glass rounded-2xl border-white/5 min-h-[60px] flex items-center justify-center italic text-xs text-white/60">
                   {satisfaction?.feedback || "Complete a transformation to generate satisfaction analytics."}
                </div>

                <div className="mt-8 pt-8 border-t border-white/10 flex justify-center gap-8">
                   <div>
                      <p className="text-[9px] font-black uppercase text-white/30 tracking-widest mb-1">Stylist Rating</p>
                      <div className="flex items-center gap-1">
                         <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map(i => (
                              <Award key={i} className={cn("w-3 h-3", i <= Math.round((satisfaction?.score || 0) / 20) ? "text-[#C19A6B]" : "text-white/10")} />
                            ))}
                         </div>
                         <span className="text-xs font-black">{((satisfaction?.score || 0) / 20).toFixed(1)}</span>
                      </div>
                   </div>
                   <div>
                      <p className="text-[9px] font-black uppercase text-white/30 tracking-widest mb-1">Confidence</p>
                      <span className="text-xs font-black uppercase italic">Elite Grade</span>
                   </div>
                </div>
             </section>

             <section className="space-y-4">
                <h3 className="text-xs font-black uppercase text-white/40 tracking-[0.2em] px-4">Timeline History</h3>
                <div className="space-y-3">
                  {history.map((item) => (
                    <div key={item.id} className="glass p-5 rounded-3xl border-white/5 space-y-4 hover:border-[#C19A6B]/30 transition-colors group">
                       <div className="flex items-center justify-between border-b border-white/5 pb-4">
                          <div>
                            <p className="text-[9px] font-black uppercase text-[#C19A6B] tracking-widest">BeautyTick Professional</p>
                            <h5 className="text-xs font-black uppercase italic">{item.style}</h5>
                          </div>
                          <span className="text-[9px] font-black opacity-40 uppercase">{item.date}</span>
                       </div>
                       
                       <div className="space-y-2">
                          <div className="flex items-center justify-between">
                             <div className="flex items-center gap-2">
                                <Award className="w-4 h-4 text-[#C19A6B]" />
                                <span className="text-[10px] font-black uppercase italic tracking-widest text-white/80">{item.stylist}</span>
                             </div>
                             <div className="flex flex-col items-end">
                                <span className="text-xs font-black text-white">{item.score}%</span>
                                <div className="flex gap-0.5">
                                   {[1, 2, 3, 4, 5].map(i => (
                                     <Star key={i} className={cn("w-2 h-2 fill-current", i <= Math.round(item.score / 20) ? "text-[#C19A6B]" : "text-white/10")} />
                                   ))}
                                </div>
                             </div>
                          </div>
                          <p className="text-[10px] text-white/50 bg-white/5 p-2 rounded-xl italic leading-relaxed group-hover:text-white/70 transition-colors">
                             "{item.feedback}"
                          </p>
                       </div>
                    </div>
                  ))}
                </div>
             </section>
          </div>
        )}

        {activeTab === 'intelligence' && (
          <section className="glass p-8 rounded-[3rem] border-[#C19A6B]/20 bg-[#C19A6B]/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
             <Star className="w-5 h-5 text-[#C19A6B]/30 animate-pulse" />
          </div>
          <div className="flex items-center gap-3 mb-6">
             <div className="w-10 h-10 rounded-2xl bg-[#C19A6B] flex items-center justify-center shadow-xl">
                <BrainCircuit className="w-5 h-5 text-black" />
             </div>
             <div>
                <h4 className="font-black text-sm uppercase italic">AI Specialist</h4>
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Natural Intelligence Unit</p>
             </div>
          </div>
          <div className="min-h-[100px] flex items-center">
            {insights ? (
              <p className="text-xs text-white/80 leading-relaxed italic border-l-2 border-[#C19A6B] pl-4 animate-in fade-in slide-in-from-left-2 duration-500">
                "{insights}"
              </p>
            ) : (
               <div className="flex gap-2 items-center opacity-30 italic text-xs pl-4">
                  <div className="w-1 h-1 bg-white rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-white rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1 h-1 bg-white rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  Generating Insight...
               </div>
            )}
          </div>
          <div className="mt-8 space-y-4">
            <button className="w-full btn-premium py-4 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.2em] font-black italic">
              Record Session to Twin
              <ChevronRight className="w-4 h-4" />
            </button>
            <p className="text-[8px] text-center text-white/20 uppercase tracking-[0.3em]">
              Simulation powered by BeautyTick Gen-AI Preview v1.2
            </p>
          </div>
        </section>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan-line {
          0% { top: 10%; opacity: 0; }
          50% { top: 50%; opacity: 0.8; }
          100% { top: 90%; opacity: 0; }
        }
        @keyframes scan-line-fast {
          0% { top: 0%; opacity: 0; }
          20% { opacity: 0.8; }
          80% { opacity: 0.8; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan-line {
          animation: scan-line 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .animate-scan-line-fast {
          animation: scan-line-fast 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}} />
    </div>
  );
}
