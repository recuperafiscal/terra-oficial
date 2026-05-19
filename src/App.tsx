import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { 
  MessageSquare, 
  Image as ImageIcon, 
  FileText, 
  Play, 
  Star, 
  MapPin, 
  UserRound, 
  Construction,
  ShieldCheck,
  Leaf,
  Zap,
  ChevronRight
} from "lucide-react";
import React, { useState, useEffect, MouseEvent } from "react";

// --- Components ---

/**
 * Magnetic button effect for premium feel
 */
const MagneticButton = ({ children, className = "", href, primary = false }: { children: React.ReactNode, className?: string, href: string, primary?: boolean }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const tx = useSpring(mouseX, springConfig);
  const ty = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x * 0.35);
    mouseY.set(y * 0.35);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.a
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: tx, y: ty }}
      className={`relative group block ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className={`
        absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500
        bg-gradient-to-r from-copper/50 via-burnt-orange/50 to-copper/50 blur-xl
      `} />
      <div className={`
        relative flex items-center justify-between w-full p-5 rounded-2xl border transition-all duration-300
        ${primary 
          ? 'bg-gradient-to-br from-copper/20 to-burnt-orange/20 border-copper/50 text-white' 
          : 'glass-premium border-white/10 hover:border-copper/30 text-white/90'
        }
      `}>
        {children}
        <motion.div 
          className="ml-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.div>
      </div>
    </motion.a>
  );
};

/**
 * Floating 3D-ish brick effect - refined to match the logo's specific brick style
 */
const FloatingBrick = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0, 0.35],
        rotateY: [0, 360],
        rotateX: [12, 18, 12],
        y: ["-50%", "-53%", "-50%"]
      }}
      transition={{
        opacity: { delay: 1.2, duration: 1 },
        rotateY: { duration: 30, repeat: Infinity, ease: "linear" },
        rotateX: { duration: 10, repeat: Infinity, ease: "easeInOut" },
        y: { duration: 7, repeat: Infinity, ease: "easeInOut" }
      }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center items-center pointer-events-none z-0 perspective-[1500px] transform-style-3d"
    >
      <div className="relative w-64 h-32 md:w-80 md:h-40 transform-style-3d">
        {/* FACE TOP - The main functional surface of the brick */}
        <div className="absolute inset-0 bg-[#c67a4e] rounded-[10px] border border-white/10 z-20 translate-z-[25px] flex items-center justify-center transform-style-3d overflow-hidden shadow-[inset_0_0_40px_rgba(0,0,0,0.2)]">
          {/* Subtle logo-like texture */}
          <div className="absolute inset-0 opacity-25 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] mix-blend-multiply" />
          
          <div className="flex justify-around items-center w-full px-10 relative z-20">
            {/* Detailed Circular Collars matching the logo */}
            <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full border-[10px] border-[#9a5833] bg-[#3d200d] shadow-[inset_0_10px_25px_rgba(0,0,0,0.9),0_5px_15px_rgba(0,0,0,0.3)]">
              {/* Internal depth hole */}
              <div className="absolute inset-2 rounded-full bg-black/80 shadow-inner" />
              {/* Highlight on edge */}
              <div className="absolute inset-[-2px] rounded-full border border-white/15 pointer-events-none" />
            </div>
            <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full border-[10px] border-[#9a5833] bg-[#3d200d] shadow-[inset_0_10px_25px_rgba(0,0,0,0.9),0_5px_15px_rgba(0,0,0,0.3)]">
              <div className="absolute inset-2 rounded-full bg-black/80 shadow-inner" />
              <div className="absolute inset-[-2px] rounded-full border border-white/15 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* BOTTOM FACE - darker recessed face */}
        <div className="absolute inset-0 bg-[#7d4e36] rounded-[10px] -translate-z-[25px] rotate-y-180 border border-black/20" />

        {/* SIDES - connecting the faces */}
        <div className="absolute top-0 bottom-0 left-[-25px] w-[50px] bg-[#8e5132] border-x border-black/10 -rotate-y-90 origin-right" />
        <div className="absolute top-0 bottom-0 right-[-25px] w-[50px] bg-[#8e5132] border-x border-black/10 rotate-y-90 origin-left" />
        
        {/* TOP & BOTTOM EDGES - showing thickness */}
        <div className="absolute left-0 right-0 top-[-25px] h-[50px] bg-[#b36d4a] border-y border-white/5 rotate-x-90 origin-bottom" />
        <div className="absolute left-0 right-0 bottom-[-25px] h-[50px] bg-[#5a2e12] border-y border-white/5 -rotate-x-90 origin-top" />
      </div>
    </motion.div>
  );
};

/**
 * Particles background
 */
const Particles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(192,108,44,0.08),transparent_70%)]" />
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-copper/30 rounded-full"
          initial={{
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
            opacity: Math.random() * 0.5 + 0.2
          }}
          animate={{
            y: [null, -150],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10
          }}
        />
      ))}
    </div>
  );
};

/**
 * Intelligent Logo Component to handle white background removal and premium effects
 */
const TransparentLogo = ({ src }: { src: string }) => {
  const [processedSrc, setProcessedSrc] = useState<string | null>(null);
  const [error, setError] = useState(false);

  // Compute directSrc for the component
  const getDirectSrc = (input: string) => {
    if (input.includes('i.imgur.com')) return input;
    const id = input.split('/').pop()?.split('#')[0].split('?')[0];
    return `https://i.imgur.com/${id}.png`;
  };

  const directSrc = getDirectSrc(src);

  useEffect(() => {
    if (!src) return;
    
    let isMounted = true;
    const img = new Image();
    
    const tryProcess = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        let changed = false;
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i], g = data[i+1], b = data[i+2];
          const brightness = (r + g + b) / 3;
          if (brightness > 240) {
            data[i + 3] = 0;
            changed = true;
          }
        }
        if (changed && isMounted) {
          ctx.putImageData(imageData, 0, 0);
          setProcessedSrc(canvas.toDataURL());
        }
      } catch (e) {
        console.warn("Background removal skipped", e);
      }
    };

    img.crossOrigin = "anonymous";
    img.src = directSrc;
    
    img.onload = () => {
      if (!isMounted) return;
      tryProcess();
    };

    img.onerror = () => {
      if (!isMounted) return;
      // Fallback: If CORS load fails, try loading without crossOrigin to at least show the image
      const fallbackImg = new Image();
      fallbackImg.src = directSrc;
      fallbackImg.onload = () => {
        if (isMounted) {
          setProcessedSrc(directSrc);
        }
      };
      fallbackImg.onerror = () => {
        if (isMounted) setError(true);
      };
    };

    return () => { isMounted = false; };
  }, [directSrc, src]);

  const commonClasses = "relative w-full max-w-[320px] md:max-w-[480px] h-auto mx-auto drop-shadow-[0_0_60px_rgba(192,108,44,0.6)]";

  return (
    <div className={`${commonClasses} min-h-[200px] flex items-center justify-center relative z-20`}>
      {error ? (
        <div className="text-3xl font-black text-copper uppercase tracking-tighter">TerraBricks</div>
      ) : (
        <motion.img
          key={processedSrc ? 'processed' : 'raw'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          src={processedSrc || directSrc}
          alt="TERRABRICKS Logo"
          className="w-full h-auto"
          referrerPolicy="no-referrer"
        />
      )}
    </div>
  );
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [introPhase, setIntroPhase] = useState("brick");

  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroPhase("logo");
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    {
      title: "SOLICITAR ORÇAMENTO",
      subtitle: "Atendimento imediato via WhatsApp",
      icon: <MessageSquare className="w-6 h-6 text-burnt-orange" />,
      href: "https://wa.me/553192020603",
      primary: true
    },
    {
      title: "GALERIA DE PROJETOS",
      subtitle: "Veja nossas obras concluídas",
      icon: <ImageIcon className="w-6 h-6 text-copper" />,
      href: "#"
    },
    {
      title: "SITE OFICIAL TERRABRICKS",
      subtitle: "Conheça a revolução na construção",
      icon: <Star className="w-6 h-6 text-copper" />,
      href: "#"
    },
    {
      title: "COMO FUNCIONA",
      subtitle: "O sistema de encaixe inteligente",
      icon: <Play className="w-6 h-6 text-copper" />,
      href: "#"
    },
    {
      title: "BENEFÍCIOS ECOLÓGICOS",
      subtitle: "Economia e Sustentabilidade",
      icon: <Star className="w-6 h-6 text-copper" />,
      href: "#"
    },
    {
      title: "NOSSA LOCALIZAÇÃO",
      subtitle: "Rua Serra Verde - Três Marias, MG",
      icon: <MapPin className="w-6 h-6 text-copper" />,
      href: "https://www.google.com/maps/search/?api=1&query=Rua+Serra+Verde+39205-000+Tres+Marias+MG"
    },
    {
      title: "FALAR COM ESPECIALISTA",
      subtitle: "Consultoria técnica gratuita",
      icon: <UserRound className="w-6 h-6 text-burnt-orange" />,
      href: "https://wa.me/553192020603"
    }
  ];

  return (
    <div className="relative min-h-screen font-sans selection:bg-copper selection:text-white pb-20">
      <Particles />
      
      {/* Background Ambience */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-copper/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-burnt-orange/5 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 max-w-xl mx-auto px-6 pt-16">
        
        {/* Header navigation bar - subtle blur effect on scroll */}
        <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'backdrop-blur-md bg-premium-black/50 border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
          <div className="max-w-xl mx-auto px-6 flex justify-between items-center">
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-white/50">TB Industrial</span>
            <div className="w-2 h-2 rounded-full bg-burnt-orange animate-pulse shadow-[0_0_10px_#ff4e00]" />
          </div>
        </div>

        {/* Hero Section */}
        <header className="text-center mb-12 mt-8 relative min-h-[350px] md:min-h-[450px] flex items-center justify-center">
          <div className="relative w-full overflow-visible">
            {/* The Permanent Background Rotating Brick */}
            <FloatingBrick />
            
            <AnimatePresence mode="wait">
              {/* Phase 1: High-Impact Intro Brick */}
              {introPhase === "brick" && (
                <motion.div
                  key="intro-brick"
                  initial={{ opacity: 0, scale: 0.1, rotateX: 60, rotateY: -45, y: 50 }}
                  animate={{ 
                    opacity: [0, 1, 1], 
                    scale: [0.5, 1.2, 1], 
                    rotateX: [60, 20, 0],
                    rotateY: [-45, 180, 360], 
                    y: [50, -20, 0]
                  }}
                  exit={{ 
                    opacity: 0, 
                    scale: 2, 
                    rotateX: -90,
                    rotateY: 450,
                    filter: "blur(40px)",
                    transition: { duration: 0.6 } 
                  }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-20 perspective-[1500px] transform-style-3d py-10"
                >
                  <div className="relative w-64 h-32 md:w-80 md:h-40 mx-auto transform-style-3d">
                    <div className="absolute inset-0 bg-[#c67a4e] rounded-[10px] border border-white/10 z-20 translate-z-[25px] flex items-center justify-center transform-style-3d overflow-hidden shadow-[inset_0_0_40px_rgba(0,0,0,0.2)]">
                      <div className="absolute inset-0 opacity-25 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] mix-blend-multiply" />
                      <div className="flex justify-around items-center w-full px-10 relative z-20">
                        <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full border-[10px] border-[#9a5833] bg-[#3d200d] shadow-[inset_0_10px_25px_rgba(0,0,0,0.9)]">
                          <div className="absolute inset-2 rounded-full bg-black/80" />
                        </div>
                        <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full border-[10px] border-[#9a5833] bg-[#3d200d] shadow-[inset_0_10px_25px_rgba(0,0,0,0.9)]">
                          <div className="absolute inset-2 rounded-full bg-black/80" />
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-[#7d4e36] rounded-[10px] -translate-z-[25px] rotate-y-180" />
                    <div className="absolute top-0 bottom-0 left-[-25px] w-[50px] bg-[#8e5132] -rotate-y-90 origin-right" />
                    <div className="absolute top-0 bottom-0 right-[-25px] w-[50px] bg-[#8e5132] rotate-y-90 origin-left" />
                  </div>
                </motion.div>
              )}

              {/* Phase 2: Premium Logo Reveal */}
              {introPhase === "logo" && (
                <motion.div
                  key="intro-logo"
                  initial={{ opacity: 0, scale: 0.8, filter: "brightness(0.5) blur(15px)" }}
                  animate={{ 
                     opacity: 1, 
                     scale: 1, 
                     filter: "brightness(1) blur(0px)"
                  }}
                  transition={{ 
                     duration: 1.5, 
                     ease: [0.16, 1, 0.3, 1] 
                  }}
                  className="relative z-10 w-full"
                >
                  <div className="relative group max-w-sm md:max-w-md mx-auto">
                    <motion.div 
                      animate={{ 
                        rotateY: [0, 3, 0],
                        rotateX: [0, -3, 0]
                      }}
                      transition={{ 
                        duration: 8, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                      }}
                      className="relative"
                    >
                      <div className="absolute inset-0 bg-copper/40 blur-[100px] rounded-full opacity-50 animate-pulse-slow" />
                      <TransparentLogo src="https://i.imgur.com/t1q0LC6.png" />
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        {/* Headlines and Benefits - Appear only after logo reveal or staggered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={introPhase === "logo" ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="space-y-2 mb-12">
            <p className="text-lg md:text-xl font-medium text-white/90 tracking-tight">
              Construção inteligente começa aqui.
            </p>
            <p className="text-sm md:text-base text-white/50 max-w-xs mx-auto leading-relaxed">
              Tijolos ecológicos de alta performance que reduzem custos e aceleram sua obra.
            </p>
          </div>

          {/* Benefits Quick View */}
          <div className="grid grid-cols-4 gap-2">
          {[
            { icon: <ShieldCheck className="w-4 h-4" />, label: "Seguro" },
            { icon: <Leaf className="w-4 h-4" />, label: "Eco" },
            { icon: <Zap className="w-4 h-4" />, label: "Rápido" },
            { icon: <Star className="w-4 h-4" />, label: "Prêmio" }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 py-3 glass rounded-xl border-white/5 group hover:bg-white/10 transition-colors cursor-default">
              <div className="text-copper group-hover:text-burnt-orange transition-colors">
                {item.icon}
              </div>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-white/40">{item.label}</span>
            </div>
          ))}
        </div>
        </motion.div>

        {/* Link List */}
        <section className="space-y-4">
          {links.map((link, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={introPhase === "logo" ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
            >
              <MagneticButton href={link.href} primary={link.primary} className="w-full">
                <div className="flex items-center gap-5">
                  <div className={`
                    p-3 rounded-xl transition-colors duration-300
                    ${link.primary ? 'bg-white/10' : 'bg-white/5 group-hover:bg-copper/20'}
                  `}>
                    {link.icon}
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-sm md:text-base tracking-tight uppercase">
                      {link.title}
                    </h3>
                    {link.subtitle && (
                      <p className="text-xs text-white/40 font-medium tracking-wide">
                        {link.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              </MagneticButton>
            </motion.div>
          ))}
        </section>

        {/* Footer */}
        <footer className="mt-20 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="space-y-4"
          >
            <div className="flex justify-center gap-6 text-white/30">
              <a href="#" className="hover:text-copper transition-colors"><MessageSquare className="w-5 h-5" /></a>
              <a href="#" className="hover:text-copper transition-colors"><ImageIcon className="w-5 h-5" /></a>
              <a href="#" className="hover:text-copper transition-colors"><MapPin className="w-5 h-5" /></a>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/20 font-bold">
              © 2024 TERRABRICKS INDUSTRIAL S.A.
            </p>
            <div className="h-1 w-12 bg-gradient-to-r from-transparent via-copper/30 to-transparent mx-auto rounded-full" />
          </motion.div>
        </footer>
      </main>

      {/* Lighting / VFX overlays */}
      <div className="fixed inset-0 pointer-events-none z-50">
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-premium-black to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-premium-black to-transparent" />
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-copper/[0.03] to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>
    </div>
  );
}
