
import React, { useState, useEffect } from 'react';
import { 
  Monitor, 
  Video, 
  Tv, 
  Layers, 
  Phone, 
  Mail, 
  MessageCircle, 
  Facebook, 
  Youtube, 
  Menu,
  X,
  ChevronDown,
  ExternalLink,
  ArrowLeft
} from 'lucide-react';

// --- Types & Interfaces ---
interface SubService {
  title: string;
  description: string;
  price: string;
  image: string;
}

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  url: string;
  driveLink: string;
  subServices: SubService[];
}

// --- Constants ---
const LOGO_URL = "https://res.cloudinary.com/dcnynnstm/image/upload/v1768607132/VAC_Creatuve_LOGO_fzyvbn.png";
const WHATSAPP_BASE = "https://wa.me/51932350348"; // Ajustado formato internacional sugerido

const SERVICES: Service[] = [
  {
    id: "diseno-grafico",
    title: "Diseño Gráfico",
    description: "Identidad visual disruptiva y comunicación de alto impacto que define marcas.",
    icon: <Layers className="w-12 h-12 text-cyan-400" />,
    url: "diseno-grafico.html",
    driveLink: "https://drive.google.com/drive/folders/1yLnIZuOUncGMituKVjMny_3ZKiyCam4X?usp=sharing",
    subServices: [
      { title: "Logos", description: "Creación de marca única y memorable.", price: "Desde $50", image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=400" },
      { title: "Flyers", description: "Diseño publicitario para eventos y promociones.", price: "Desde $30", image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&q=80&w=400" },
      { title: "Banners", description: "Formatos digitales y físicos de gran escala.", price: "Desde $40", image: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=400" },
      { title: "Posters / Afiches", description: "Impacto visual directo en un solo lienzo.", price: "Desde $45", image: "https://images.unsplash.com/photo-1598462047020-d7aa42c161f3?auto=format&fit=crop&q=80&w=400" },
      { title: "Tarjetas / Etiquetas", description: "Papelería corporativa de alta calidad.", price: "Desde $25", image: "https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80&w=400" }
    ]
  },
  {
    id: "audiovisual",
    title: "Audiovisual y Video",
    description: "Producción cinemática para narrativas visuales que cautivan a tu audiencia.",
    icon: <Video className="w-12 h-12 text-cyan-400" />,
    url: "audiovisual-video.html",
    driveLink: "https://drive.google.com/drive/folders/1HpDu1Nu_FP8Lt-ASb6fN7L1CPZaC7mSx?usp=sharing",
    subServices: [
      { title: "Edición de Video", description: "Post-producción profesional de alta gama.", price: "Desde $80", image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=400" },
      { title: "Reels TikTok", description: "Contenido vertical optimizado para viralidad.", price: "Desde $40", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=400" },
      { title: "Videoclips", description: "Producción musical visual completa.", price: "Desde $300", image: "https://images.unsplash.com/photo-1492691523567-69b9a01a7051?auto=format&fit=crop&q=80&w=400" },
      { title: "Spots Visuales", description: "Publicidad cinemática para TV y Web.", price: "Desde $150", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=400" }
    ]
  },
  {
    id: "audio-spots",
    title: "Spots Publicitarios",
    description: "Estrategias de audio orientadas a posicionamiento de mercado.",
    icon: <Tv className="w-12 h-12 text-cyan-400" />,
    url: "audio-spots.html",
    driveLink: "https://drive.google.com/drive/folders/1vgyke9tKHhFlmMdQOpjL-BlphCVb66sI?usp=sharing",
    subServices: [
      { title: "Spots Radiales", description: "Locución y producción de audio impacto.", price: "Desde $60", image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=400" },
      { title: "Musicalización", description: "Composición sonora para tus proyectos.", price: "Desde $100", image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=400" }
    ]
  },
  {
    id: "animacion",
    title: "Animación & Motion",
    description: "Gráficos en movimiento y animación 2D/3D para dar vida a tus ideas.",
    icon: <Monitor className="w-12 h-12 text-cyan-400" />,
    url: "animacion-motion.html",
    driveLink: "https://drive.google.com/drive/folders/11Xb0rcw4bXdB7INXBalw4INRstZ5XYTG?usp=sharing",
    subServices: [
      { title: "Logos Animados", description: "Tu marca cobra vida con movimiento.", price: "Desde $70", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400" },
      { title: "Intros", description: "Comienzos épicos para tus videos.", price: "Desde $50", image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&q=80&w=400" },
      { title: "2D a 3D", description: "Modelado y animación dimensional.", price: "Desde $200", image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400" }
    ]
  }
];

// --- Utilities ---
const getWhatsAppLink = (service?: string, subservice?: string) => {
  let text = "Hola V.A.C. Creative! ";
  if (subservice) {
    text += `Me interesa obtener información sobre el servicio de: ${subservice}.`;
  } else if (service) {
    text += `Me interesa el servicio de: ${service}.`;
  } else {
    text += "Quisiera solicitar una cotización para un proyecto.";
  }
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
};

// --- Subcomponents ---

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: "Servicios", href: "index.html#servicios" },
    { name: "Nosotros", href: "index.html#nosotros" },
    { name: "Contacto", href: "index.html#contacto" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${isScrolled ? 'bg-black/95 backdrop-blur-md py-4 border-b border-cyan-500/20' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="index.html" className="flex items-center gap-3 group">
          <img src={LOGO_URL} alt="V.A.C. Creative Logo" className="h-10 md:h-12 w-auto object-contain transition-transform group-hover:scale-110" />
          <div className="font-display text-xl md:text-2xl font-black text-white glow-text tracking-tighter hidden sm:block uppercase">
            V.A.C. <span className="text-cyan-400">CREATIVE</span>
          </div>
        </a>
        
        <div className="hidden md:flex space-x-10 font-semibold tracking-widest uppercase text-xs">
          {menuItems.map(item => (
            <a key={item.name} href={item.href} className="text-white hover:text-cyan-400 transition-colors border-b border-transparent hover:border-cyan-400/50 pb-1">
              {item.name}
            </a>
          ))}
        </div>

        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white hover:text-cyan-400 focus:outline-none p-2">
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black/98 z-[200] flex flex-col items-center justify-center space-y-10 transition-all duration-500 md:hidden ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 text-white"><X size={32} /></button>
        {menuItems.map(item => (
          <a key={item.name} href={item.href} onClick={() => setIsMenuOpen(false)} className="font-display text-3xl font-bold text-white uppercase tracking-widest hover:text-cyan-400 transition-colors">
            {item.name}
          </a>
        ))}
      </div>
    </nav>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-[#050505] py-20 border-t border-white/5">
    <div className="container mx-auto px-6 text-center">
      <div className="flex flex-col items-center mb-10">
        <img src={LOGO_URL} alt="V.A.C. Creative Logo" className="h-24 w-auto object-contain mb-6 opacity-80" />
        <div className="font-display text-4xl font-black text-white glow-text tracking-tighter uppercase">
          V.A.C. <span className="text-cyan-400">CREATIVE</span>
        </div>
      </div>
      <div className="flex justify-center space-x-12 mb-12">
        <a href="https://www.facebook.com/VAC.Creativ" target="_blank" className="text-gray-500 hover:text-cyan-400 transition-all hover:-translate-y-2"><Facebook size={28} /></a>
        <a href="https://tiktok.com/@vaccreative" target="_blank" className="text-gray-500 hover:text-cyan-400 transition-all hover:-translate-y-2 font-black text-2xl">TT</a>
        <a href="https://youtube.com/@V.A.C.Creative" target="_blank" className="text-gray-500 hover:text-cyan-400 transition-all hover:-translate-y-2"><Youtube size={28} /></a>
      </div>
      <div className="text-gray-700 uppercase tracking-[0.4em] text-[10px] font-bold">
        &copy; {new Date().getFullYear()} V.A.C. Creative Studio • Architecture of Digital Impulse
      </div>
    </div>
  </footer>
);

const SubServicePage: React.FC<{ service: Service }> = ({ service }) => {
  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Header />
      <main className="flex-grow pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-cyan-950/20 to-transparent pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <a href="index.html#servicios" className="group inline-flex items-center gap-3 text-cyan-400 mb-12 font-bold uppercase tracking-[0.2em] text-xs">
            <ArrowLeft size={18} className="group-hover:-translate-x-2 transition-transform" /> Volver al Inicio
          </a>
          
          <div className="flex flex-col lg:flex-row items-start justify-between gap-12 mb-20">
            <div className="max-w-3xl">
              <h1 className="font-display text-5xl md:text-8xl font-black text-white uppercase mb-6 leading-[0.9] tracking-tighter">
                {service.title.split(' ')[0]} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 glow-text">
                  {service.title.split(' ').slice(1).join(' ')}
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">{service.description}</p>
            </div>
            <div className="hidden lg:flex p-10 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl animate-pulse">
              {/* Fix: Casting service.icon to React.ReactElement<any> to allow the 'size' prop in cloneElement */}
              {React.cloneElement(service.icon as React.ReactElement<any>, { size: 64 })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {service.subServices.map((sub, idx) => (
              <div key={idx} className="glass-card group flex flex-col overflow-hidden rounded-xl border border-white/5 bg-white/[0.02]">
                <div className="h-56 overflow-hidden relative">
                  <img src={sub.image} alt={sub.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-6">
                    <span className="font-display text-cyan-400 font-bold uppercase tracking-widest text-sm bg-black/60 px-3 py-1 backdrop-blur-md">
                      {sub.price}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="font-display text-2xl font-bold text-white mb-3 uppercase tracking-wider group-hover:text-cyan-400 transition-colors">
                    {sub.title}
                  </h3>
                  <p className="text-gray-400 mb-8 flex-grow leading-relaxed font-light">{sub.description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <a href={service.driveLink} target="_blank" rel="noopener noreferrer" className="neon-btn py-3 text-center font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2">
                      Portfolio <ExternalLink size={12} />
                    </a>
                    <a href={getWhatsAppLink(service.title, sub.title)} target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-cyan-400 hover:text-black py-3 text-center font-bold uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2">
                      Cotizar <MessageCircle size={12} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        {/* HERO SECTION */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-cyan-600/10 rounded-full blur-[150px] animate-pulse"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-900/10 rounded-full blur-[150px] animate-pulse"></div>
          </div>
          
          <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="font-display text-sm md:text-base font-bold text-cyan-400 mb-6 tracking-[0.5em] uppercase opacity-80">
              Elite Visual Production House
            </h2>
            <h1 className="font-display text-5xl md:text-9xl font-black text-white mb-10 leading-[0.85] uppercase tracking-tighter">
              Creative <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 glow-text">
                Architecture
              </span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-500 max-w-3xl mx-auto mb-14 font-light leading-relaxed">
              Elevamos marcas a través de diseño disruptivo y narrativa audiovisual de alto impacto. El futuro es visual, nosotros lo diseñamos.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a href="#servicios" className="neon-btn border-2 border-cyan-400 text-cyan-400 px-12 py-5 font-bold text-lg uppercase tracking-widest hover:bg-cyan-400 hover:text-black transition-all min-w-[240px]">
                Explorar Servicios
              </a>
              <a href={getWhatsAppLink()} target="_blank" className="border-2 border-white/10 text-white px-12 py-5 font-bold text-lg uppercase tracking-widest hover:bg-white hover:text-black transition-all min-w-[240px]">
                Contacto Directo
              </a>
            </div>
          </div>
          
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
            <a href="#servicios" className="text-cyan-400/50 hover:text-cyan-400 transition-colors">
              <ChevronDown size={40} strokeWidth={1} />
            </a>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="servicios" className="py-32 bg-[#080808] relative">
          <div className="container mx-auto px-6">
            <div className="text-center mb-24">
              <h2 className="font-display text-4xl md:text-6xl font-black text-white uppercase mb-6 tracking-tighter">
                Ecosistema Creativo
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map(service => (
                <a 
                  key={service.id} 
                  href={service.url} 
                  className="glass-card p-10 flex flex-col items-center text-center group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                    <ExternalLink size={20} className="text-cyan-400" />
                  </div>
                  <div className="mb-10 p-6 rounded-full bg-cyan-400/5 group-hover:bg-cyan-400/10 group-hover:scale-110 transition-all duration-700">
                    {service.icon}
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-6 text-white uppercase tracking-wider group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 flex-grow leading-relaxed font-light">
                    {service.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* NOSOTROS SECTION */}
        <section id="nosotros" className="py-32 bg-black relative">
          <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-20">
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 relative group">
                <img src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop" alt="Creative Studio" className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" />
                <div className="absolute inset-0 bg-cyan-400/10 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-cyan-400/20 rounded-full blur-[80px] -z-10"></div>
            </div>
            <div>
              <h4 className="text-cyan-400 font-bold uppercase tracking-[0.4em] mb-6 text-sm">Nuestro ADN</h4>
              <h2 className="font-display text-4xl md:text-6xl font-black text-white uppercase mb-10 leading-tight tracking-tighter">
                Elevamos la Estética <br /> del Éxito Comercial
              </h2>
              <p className="text-gray-400 text-xl leading-relaxed mb-10 font-light">
                Somos una boutique creativa de alto rendimiento. Nuestra misión es fusionar la vanguardia tecnológica con la maestría visual para crear marcas que no solo se vean bien, sino que dominen su mercado.
              </p>
              <div className="grid grid-cols-2 gap-10">
                <div className="border-l-2 border-cyan-400 pl-6">
                  <p className="text-5xl font-black text-white font-display mb-2">100%</p>
                  <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest">Compromiso Total</p>
                </div>
                <div className="border-l-2 border-cyan-400 pl-6">
                  <p className="text-5xl font-black text-white font-display mb-2">PRO</p>
                  <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest">Nivel Cinematográfico</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contacto" className="py-32 bg-[#050505] relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-24">
              <h2 className="font-display text-4xl md:text-6xl font-black text-white uppercase mb-6 tracking-tighter">¿Listo para Impulsar?</h2>
              <div className="w-32 h-1 bg-cyan-400 mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="glass-card p-12 text-center group">
                <Phone className="mx-auto mb-8 text-cyan-400 group-hover:scale-110 transition-transform" size={48} strokeWidth={1} />
                <h3 className="text-white font-bold mb-4 uppercase tracking-widest">Línea Directa</h3>
                <div className="space-y-2">
                  <a href="tel:932350348" className="text-gray-400 block hover:text-cyan-400 transition-colors text-xl">932 350 348</a>
                  <a href="tel:917420348" className="text-gray-400 block hover:text-cyan-400 transition-colors text-xl">917 420 348</a>
                </div>
              </div>
              
              <div className="glass-card p-12 text-center group">
                <Mail className="mx-auto mb-8 text-cyan-400 group-hover:scale-110 transition-transform" size={48} strokeWidth={1} />
                <h3 className="text-white font-bold mb-4 uppercase tracking-widest">Email Corporativo</h3>
                <a href="mailto:vac7creative@gmail.com" className="text-gray-400 block hover:text-cyan-400 transition-colors text-xl break-all">vac7creative@gmail.com</a>
              </div>
              
              <div className="glass-card p-12 text-center flex flex-col items-center group">
                <MessageCircle className="mb-8 text-cyan-400 group-hover:scale-110 transition-transform" size={48} strokeWidth={1} />
                <h3 className="text-white font-bold mb-8 uppercase tracking-widest">Atención Inmediata</h3>
                <a href={getWhatsAppLink()} target="_blank" className="bg-[#25D366] text-white px-10 py-5 rounded-none font-bold hover:scale-105 transition-all shadow-[0_10px_30px_rgba(37,211,102,0.2)] flex items-center gap-3">
                  <MessageCircle size={20} fill="white" /> Iniciar Chat
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

// --- App Root Controller ---

const App: React.FC<{ initialPage?: string }> = ({ initialPage = 'home' }) => {
  const [page, setPage] = useState(initialPage);

  useEffect(() => {
    // Manejo de scroll suave y saltos de ID para producción
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [page]);

  const currentService = SERVICES.find(s => s.id === page);

  if (currentService) {
    return <SubServicePage service={currentService} />;
  }

  return <HomePage />;
};

export default App;
