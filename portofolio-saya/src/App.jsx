import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, Code, Layout, Smartphone, Menu, X, Mail } from 'lucide-react';

// --- INJECT CUSTOM CSS FOR ANIMATIONS & GLASSMORPHISM ---
const customStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700;900&family=Inter:wght@400;500&display=swap');

  :root {
    --brand-blue: #0024FF;
    --brand-lime: #CCFF00;
    --brand-dark: #111111;
  }

  body {
    margin: 0;
    padding: 0;
    font-family: 'Inter', sans-serif;
    background-color: var(--brand-dark);
    color: white;
    overflow-x: hidden;
  }
  
  #root {
    width: 100%;
    margin: 0;
    padding: 0;
  }

  h1, h2, h3, h4, h5, h6, .font-heading {
    font-family: 'Space Grotesk', sans-serif;
  }

  /* Infinite Marquee Animation */
  @keyframes marquee {
    0% { transform: translateX(0%); }
    100% { transform: translateX(-50%); }
  }
  .animate-marquee {
    display: flex;
    width: max-content;
    animation: marquee 20s linear infinite;
  }

  /* Glassmorphism utility */
  .glass-panel {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .glass-panel-dark {
    background: rgba(17, 17, 17, 0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  /* Custom Selection */
  ::selection {
    background: var(--brand-lime);
    color: var(--brand-dark);
  }
`;

// --- BRAND ICONS (INLINE SVG) ---
const GithubIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.5-1.42 6.5-7a4.6 4.6 0 0 0-1.39-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.35-3.5 1.36a11.8 11.8 0 0 0-6 0C7.1 1.63 6 1.98 6 1.98a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.5 8.3c0 5.58 3.36 6.65 6.5 7a4.8 4.8 0 0 0-1 3.02v4"></path>
    <path d="M9 20a5.5 5.5 0 0 1-4-1"></path>
  </svg>
);

const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect width="4" height="12" x="2" y="9"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);


const FigmaLogo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12C5 8.13401 8.13401 5 12 5C15.866 5 19 8.13401 19 12C19 15.866 15.866 19 12 19C8.13401 19 5 15.866 5 12Z" fill="#CCFF00" stroke="#111111" strokeWidth="2"/>
    <circle cx="12" cy="12" r="4" fill="#0024FF" />
  </svg>
);

const ReactLogo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0024FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="2" fill="#CCFF00"/>
    <path d="M6 12C3 14 3 10 6 12zm0 0c3 2 3-2 0 0zm6 6c2 3-2 3 0 0zm0 0c-2-3 2-3 0 0zm6-6c3-2 3 2 0 0zm0 0c-3-2-3 2 0 0zm-6-6c-2-3 2-3 0 0zm0 0c2 3-2 3 0 0z"/>
  </svg>
);

const NextJsLogo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#111111" stroke="#CCFF00" strokeWidth="2"/>
    <path d="M8 16v-8l8 8" stroke="white" strokeWidth="2"/>
    <path d="M16 8v8" stroke="#CCFF00" strokeWidth="2"/>
  </svg>
);

const FirebaseLogo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3L3 8L5 18L12 22L19 18L21 8L12 3Z" fill="#111111" stroke="#CCFF00" strokeWidth="2"/>
    <path d="M12 3L7.5 12.5L3 8L12 3Z" fill="#0024FF"/>
    <path d="M12 3L16.5 12.5L21 8L12 3Z" fill="#CCFF00"/>
  </svg>
);

const AndroidStudioLogo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 18h12V8H6v10z" fill="#CCFF00" stroke="#111111"/>
    <path d="M9 8V5a3 3 0 0 1 6 0v3" fill="none" stroke="#111111"/>
    <path d="M3 15h2M19 15h2" stroke="#0024FF" strokeWidth="3"/>
  </svg>
);

const CodeLogo = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#CCFF00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>
  </svg>
);

// --- REUSABLE COMPONENTS ---

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-heading font-bold uppercase tracking-wide transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]";
  const variants = {
    primary: "bg-[#CCFF00] text-[#111111] hover:bg-white hover:shadow-[0_0_20px_rgba(204,255,0,0.4)]",
    secondary: "bg-white text-[#111111] hover:bg-gray-200",
    outline: "border-2 border-[#CCFF00] text-[#CCFF00] hover:bg-[#CCFF00] hover:text-[#111111]"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const GlassBadge = ({ icon: Icon, title, subtitle, className = '' }) => (
  <div className={`glass-panel rounded-2xl p-4 flex items-center gap-4 shadow-xl transition-transform hover:-translate-y-1 duration-300 ${className}`}>
    <div className="bg-[#CCFF00] p-3 rounded-xl text-[#111111]">
      <Icon size={24} strokeWidth={2.5} />
    </div>
    <div>
      <p className="font-heading font-bold text-white uppercase text-sm">{title}</p>
      <p className="text-white/70 text-xs font-medium">{subtitle}</p>
    </div>
  </div>
);

const ProjectCard = ({ image, title, category }) => (
  <div className="group relative rounded-3xl overflow-hidden cursor-pointer">
    <div className="aspect-[4/3] w-full overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/20 to-transparent opacity-80" />
    <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
      <div className="flex items-center gap-3 mb-3">
        <span className="px-4 py-1.5 rounded-full bg-[#CCFF00] text-[#111111] text-xs font-bold font-heading uppercase tracking-wider">
          {category}
        </span>
      </div>
      <h3 className="text-3xl font-heading font-black text-white uppercase tracking-tight mb-2">{title}</h3>
      <div className="flex items-center gap-2 text-white/70 font-medium text-sm opacity-0 transition-opacity duration-300 delay-100 group-hover:opacity-100">
        <span>View Project</span>
        <ArrowRight size={16} />
      </div>
    </div>
  </div>
);


// --- MAIN APP ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: customStyles }} />
      
      {/* NAVBAR */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-panel-dark py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#CCFF00] animate-pulse"></div>
            <span className="font-heading font-black text-2xl tracking-tighter text-white">PORTFOLIO</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 font-heading font-bold text-sm tracking-widest text-white/80">
            <a href="#services" className="relative group transition-colors hover:text-[#CCFF00]">
              SKILL
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#CCFF00] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#works" className="relative group transition-colors hover:text-[#CCFF00]">
              WORKS
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#CCFF00] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#about" className="relative group transition-colors hover:text-[#CCFF00]">
              ABOUT
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#CCFF00] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=muhammadhestiavindaffa@gmail.com" target="_blank" rel="noopener noreferrer">
            <Button variant="primary" className="py-2.5 px-6 text-xs">
              HIRE ME <Star size={14} className="fill-current" />
            </Button>
          </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white hover:text-[#CCFF00] transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full glass-panel-dark border-t border-white/10 p-6 flex flex-col gap-6 md:hidden">
            <a href="#services" className="font-heading font-bold text-xl text-white hover:text-[#CCFF00] transition-all duration-300 hover:translate-x-2" onClick={() => setIsMobileMenuOpen(false)}>
              SERVICES
            </a>
            <a href="#works" className="font-heading font-bold text-xl text-white hover:text-[#CCFF00] transition-all duration-300 hover:translate-x-2" onClick={() => setIsMobileMenuOpen(false)}>
              WORKS
            </a>
            <a href="#about" className="font-heading font-bold text-xl text-white hover:text-[#CCFF00] transition-all duration-300 hover:translate-x-2" onClick={() => setIsMobileMenuOpen(false)}>
              ABOUT
            </a>
            <a href="mailto:emailkamu@domain.com" className="w-full">
              <Button variant="primary" className="w-full">HIRE ME</Button>
            </a>
          </div>
        )}
      </nav>

      <main>
        {/* HERO SECTION */}
        <section className="relative min-h-[100vh] bg-[#0024FF] overflow-hidden flex items-center pt-32 pb-40">
          <div className="absolute inset-0 opacity-20 pointer-events-none" 
               style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
          </div>

          <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="relative z-20 text-center lg:text-left mt-10 lg:mt-0">
              <div className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
                <span className="font-heading font-bold text-[#CCFF00] tracking-widest text-sm flex items-center gap-2">
                  <Star size={14} className="fill-current" /> AVAILABLE FOR WORK
                </span>
              </div>
              
              <h1 className="font-heading font-black text-5xl sm:text-6xl lg:text-[4.5rem] xl:text-[4.5rem] leading-[0.95] uppercase tracking-tighter text-white mb-6">
                HELLO, I am  <br />
                <span className="text-[#CCFF00]">MUHAMMAD HESTIAVIN DAFFA</span>
              </h1>
              
              <p className="text-base sm:text-lg text-white/80 max-w-lg mx-auto lg:mx-0 font-medium leading-relaxed mb-10">
                I am undergraduate an Information Technology Education at the State University of Surabaya with an interest in UI/UX design and web development.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <a href="#works">
                  <Button variant="primary">
                    EXPLORE WORKS <ArrowRight size={20} />
                  </Button>
                </a>
                <a href="/Cv-Daffa.pdf" download="CV_Muhammad_Hestiavin_Daffa.pdf">
                  <Button variant="outline">
                    DOWNLOAD CV
                  </Button>
                </a>
              </div>
            </div>

            <div className="relative h-[500px] hidden lg:block">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[450px] rounded-[40px] bg-gradient-to-br from-[#111111] to-[#0018a8] overflow-hidden border-2 border-white/10 shadow-2xl">
                 <img src="/assets/PP.png" alt="Muhammad Hestiavin Daffa" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
              </div>

              <GlassBadge 
                icon={Code} 
                title="Frontend Dev" 
                subtitle="React, Next.js, TS" 
                className="absolute top-[10%] -left-[10%] z-30"
              />
              
              <GlassBadge 
                icon={Layout} 
                title="UI/UX Design" 
                subtitle="Figma to Code" 
                className="absolute bottom-[20%] -right-[5%] z-30 delay-150"
              />
              
              <div className="absolute top-[20%] right-[10%] z-20 animate-[spin_10s_linear_infinite]">
                 <div className="w-24 h-24 rounded-full border-4 border-dashed border-[#CCFF00]/50 flex items-center justify-center">
                    <Star size={32} className="text-[#CCFF00] fill-[#CCFF00]" />
                 </div>
              </div>
            </div>

          </div>
        </section>

        {/* SKILLS & STACK SECTION */}
        <section 
          id="services" 
          className="py-32 bg-[#FAFAFA] text-black px-6 md:px-12 lg:px-24 rounded-t-[3rem] -mt-16 relative z-20 overflow-hidden"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(0,36,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,36,255,0.03) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        >
          <div className="absolute top-[5%] left-[10%] w-72 h-72 bg-[#CCFF00]/20 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-[5%] right-[10%] w-96 h-96 bg-[#0024FF]/10 rounded-full blur-[130px] pointer-events-none"></div>

          <div className="max-w-6xl mx-auto relative z-10">
            
            <div className="mb-20 text-center max-w-2xl mx-auto">
              <span className="inline-block px-6 py-2.5 text-xs font-heading font-black tracking-widest bg-[#CCFF00] border-2 border-black rounded-full uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                My Capabilities
              </span>
              <h2 className="font-heading text-5xl md:text-7xl font-black tracking-tighter uppercase mt-8 mb-6">
                Expertise & <br />
                <span className="text-[#0024FF]">Tech Stack</span>
              </h2>
              <p className="text-gray-600 font-medium text-base md:text-lg leading-relaxed">
                A breakdown of my technical capabilities and the modern toolsets I leverage to bring digital products to life.
              </p>
            </div>

            {/* 1. CORE SKILLS */}
            <div className="mb-28">
              <div className="flex justify-center mb-12">
                <h3 className="font-heading text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-4 bg-white px-8 py-4 border-2 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                  <span className="w-6 h-2 bg-[#0024FF]"></span> Core Skills
                </h3>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white border-2 border-black rounded-[32px] p-8 transition-all duration-300 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1">
                  <div className="w-14 h-14 bg-[#CCFF00] border-2 border-black rounded-2xl flex items-center justify-center font-heading font-black text-xl mb-6">UI</div>
                  <h4 className="font-heading text-2xl font-black uppercase tracking-tight mb-3">UI/UX Design</h4>
                  <p className="text-gray-600 font-medium leading-relaxed text-sm">Designing intuitive, modern, and engaging user interfaces with a strong focus on user experience and visual hierarchy.</p>
                </div>
                <div className="bg-white border-2 border-black rounded-[32px] p-8 transition-all duration-300 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1">
                  <div className="w-14 h-14 bg-[#0024FF] text-white border-2 border-black rounded-2xl flex items-center justify-center font-heading font-black text-xl mb-6">FE</div>
                  <h4 className="font-heading text-2xl font-black uppercase tracking-tight mb-3">Frontend Dev</h4>
                  <p className="text-gray-600 font-medium leading-relaxed text-sm">Building lightning-fast, highly responsive, and scalable web applications following modern clean-code architecture.</p>
                </div>
                <div className="bg-white border-2 border-black rounded-[32px] p-8 transition-all duration-300 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1">
                  <div className="w-14 h-14 bg-black text-white border-2 border-black rounded-2xl flex items-center justify-center font-heading font-black text-xl mb-6">GP</div>
                  <h4 className="font-heading text-2xl font-black uppercase tracking-tight mb-3">Graphic Design</h4>
                  <p className="text-gray-600 font-medium leading-relaxed text-sm">Transforming information and messages into an engaging format through graphic elements, layout, and typography.</p>
                </div>
              </div>
            </div>

            {/* 2. SOFTWARE & TECHNOLOGIES */}
            <div>
              <div className="flex justify-center mb-12">
                <h3 className="font-heading text-2xl md:text-3xl font-black uppercase tracking-tight flex items-center gap-4 bg-white px-8 py-4 border-2 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                  <span className="w-6 h-2 bg-[#CCFF00]"></span> Software & Technologies
                </h3>
              </div>
              <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                <span className="inline-flex items-center gap-3 px-6 py-4 bg-white border-2 border-black rounded-2xl font-heading font-black text-base uppercase tracking-wider hover:bg-[#CCFF00] transition-all duration-200 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"><FigmaLogo /> Figma</span>
                <span className="inline-flex items-center gap-3 px-6 py-4 bg-white border-2 border-black rounded-2xl font-heading font-black text-base uppercase tracking-wider hover:bg-[#CCFF00] transition-all duration-200 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"><ReactLogo /> React JS</span>
                <span className="inline-flex items-center gap-3 px-6 py-4 bg-white border-2 border-black rounded-2xl font-heading font-black text-base uppercase tracking-wider hover:bg-[#CCFF00] transition-all duration-200 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"><NextJsLogo /> Next.js</span>
                <span className="inline-flex items-center gap-3 px-6 py-4 bg-white border-2 border-black rounded-2xl font-heading font-black text-base uppercase tracking-wider hover:bg-[#CCFF00] transition-all duration-200 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"><CodeLogo /> TypeScript</span>
                <span className="inline-flex items-center gap-3 px-6 py-4 bg-white border-2 border-black rounded-2xl font-heading font-black text-base uppercase tracking-wider hover:bg-[#CCFF00] transition-all duration-200 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"><CodeLogo /> Tailwind CSS</span>
                <span className="inline-flex items-center gap-3 px-6 py-4 bg-white border-2 border-black rounded-2xl font-heading font-black text-base uppercase tracking-wider hover:bg-[#CCFF00] transition-all duration-200 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"><FirebaseLogo /> Firebase</span>
                <span className="inline-flex items-center gap-3 px-6 py-4 bg-white border-2 border-black rounded-2xl font-heading font-black text-base uppercase tracking-wider hover:bg-[#CCFF00] transition-all duration-200 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"><AndroidStudioLogo /> Android Studio</span>
                <span className="inline-flex items-center gap-3 px-6 py-4 bg-white border-2 border-black rounded-2xl font-heading font-black text-base uppercase tracking-wider hover:bg-[#CCFF00] transition-all duration-200 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"><CodeLogo /> Java</span>
                <span className="inline-flex items-center gap-3 px-6 py-4 bg-white border-2 border-black rounded-2xl font-heading font-black text-base uppercase tracking-wider hover:bg-[#CCFF00] transition-all duration-200 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"><CodeLogo /> PHP</span>
                <span className="inline-flex items-center gap-3 px-6 py-4 bg-white border-2 border-black rounded-2xl font-heading font-black text-base uppercase tracking-wider hover:bg-[#CCFF00] transition-all duration-200 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"><CodeLogo /> Python</span>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="bg-[#CCFF00] py-4 border-y-4 border-[#111111] overflow-hidden relative z-20">
          <div className="animate-marquee items-center">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center mx-4">
                <span className="font-heading font-black text-2xl md:text-4xl uppercase tracking-tighter text-[#111111]">UI/UX DESIGN</span>
                <Star size={24} className="mx-8 text-[#111111] fill-current" />
                <span className="font-heading font-black text-2xl md:text-4xl uppercase tracking-tighter text-transparent" style={{ WebkitTextStroke: '1px #111111' }}>WEB DEVELOPMENT</span>
                <Star size={24} className="mx-8 text-[#111111] fill-current" />
                <span className="font-heading font-black text-2xl md:text-4xl uppercase tracking-tighter text-[#111111]">FRONTEND</span>
                <Star size={24} className="mx-8 text-[#111111] fill-current" />
              </div>
            ))}
          </div>
        </div>

        {/* SELECTED WORKS SECTION */}
        <section id="works" className="py-32 bg-[#111111]">
          <div className="max-w-7xl mx-auto px-6">
             <div className="text-center mb-20">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
                  <Star size={16} className="text-[#CCFF00] fill-current" />
                  <span className="font-heading font-bold text-white tracking-widest text-sm uppercase">Portfolio</span>
                </div>
                <h2 className="font-heading font-black text-5xl md:text-7xl text-white uppercase tracking-tighter">
                  My Best <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-[#99cc00]">Work</span>
                </h2>
             </div>

            <div className="grid md:grid-cols-3 gap-10">
  <div className="md:mt-12">
    <a href="https://www.behance.net/gallery/251245743/PORTOFOLIO-2026-GRAPHIC-DESIGN" target="_blank" rel="noopener noreferrer" className="block h-full">
      <ProjectCard 
        image="/assets/Frame 44.png"
        title="Portfolio Graphic Design"
        category="Figma/Canva"
      />
    </a>
  </div>
  <div>
    <a href="https://www.behance.net/gallery/251733681/PORTOFOLIO-UI-UX-2026" target="_blank" rel="noopener noreferrer" className="block h-full">
      <ProjectCard 
        image="/assets/jak3.png"
        title="Portfolio UI&UX Design"
        category="Figma"
      />
    </a>
  </div>
  <div className="md:mt-12">
    <a href="https://github.com/dafaavin" target="_blank" rel="noopener noreferrer" className="block h-full">
      <ProjectCard 
        image="/assets/Porto.png"
        title="Website Profile"
        category="React"
      />
    </a>
  </div>
  <div>
    <ProjectCard 
      image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
      title="E-Commerce Modern"
      category="Frontend / Tailwind"
    />
  </div>
  <div>
    <ProjectCard 
      image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
      title="E-Commerce Modern"
      category="Frontend / Tailwind"
    />
  </div>
  <div className="md:mt-12">
    <ProjectCard 
      image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
      title="E-Commerce Modern"
      category="Frontend / Tailwind"
    />
  </div>
</div>

             <div className="mt-20 text-center">
                <a href="https://github.com/dafaavin" target="_blank" rel="noopener noreferrer">
                  <Button variant="primary">
                    VIEW MORE ON GITHUB <GithubIcon size={20} className="ml-2" />
                  </Button>
                </a>
             </div>
          </div>
        </section>

        {/* CONTACT / FOOTER SECTION */}
        <section className="bg-[#0024FF] pt-32 pb-10 rounded-t-[3rem] -mt-10 relative z-20 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="flex flex-col items-center text-center mb-24">
               <h2 className="font-heading font-black text-6xl md:text-[8rem] leading-[0.8] uppercase tracking-tighter text-white mb-8">
                 Let's Work<br/>
                 <span className="text-[#CCFF00]">Together.</span>
               </h2>
               <p className="text-xl text-white/80 font-medium max-w-2xl mb-12">
                 Looking for a developer who understands design? Let's build something extraordinary together.
               </p>

               <a href="https://mail.google.com/mail/?view=cm&fs=1&to=muhammadhestiavindaffa@gmail.com" className="group flex items-center gap-4 text-3xl md:text-5xl font-heading font-bold text-white hover:text-[#CCFF00] transition-colors">
                  muhammadhestiavindaffa@gmail.com
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#CCFF00] text-[#0024FF] flex items-center justify-center transition-transform group-hover:rotate-45 group-hover:scale-110">
                    <ArrowRight size={32} />
                  </div>
               </a>
            </div>

            <div className="border-t border-white/20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
               <div className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-[#CCFF00]"></div>
                 <span className="font-heading font-black text-xl tracking-tighter text-white">DAFFA.</span>
               </div>
               
               <p className="text-white/60 font-medium text-sm text-center">
                 © {new Date().getFullYear()} Crafted with code & coffee. All rights reserved.
               </p>

               <div className="flex items-center gap-4">
                  <a href="https://github.com/dafaavin" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white hover:bg-[#CCFF00] hover:text-[#111111] transition-colors">
                    <GithubIcon size={18} />
                  </a>

                  <a href="https://www.linkedin.com/in/muhammad-hestiavin-daffa-87627b409" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white hover:bg-[#CCFF00] hover:text-[#111111] transition-colors">
                    <LinkedinIcon size={18} />
                  </a>
                  <a href="https://mail.google.com/mail/?view=cm&fs=1&to=muhammadhestiavindaffa@gmail.com" target="_blank" rel="noopener noreferrer">
                    <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white hover:bg-[#CCFF00] hover:text-[#111111] transition-colors">
                      <Mail size={18} />
                    </div>
                  </a>
               </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}