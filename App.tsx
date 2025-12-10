import React, { useEffect, useState } from 'react';
import { Shield, Target, Lock, Hexagon } from 'lucide-react';
import { ProductCard } from './components/ProductCard';
import { Button } from './components/Button';
import { VideoCarousel } from './components/VideoCarousel';
import { ShinyText } from './components/ShinyText';
import { PRODUCTS } from './constants';
import { useTranslation } from 'react-i18next';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-graphite-950 font-sans selection:bg-metal-red/30 text-neutral-200 overflow-x-hidden relative"
    >
      {/* Interactive Chrome Background Effect */}
      <div
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-300 ease-out"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.06), transparent 40%)`
        }}
      />

      {/* Static Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/5 rounded-full blur-[120px] opacity-10" />
        <div className="absolute bottom-[20%] right-[-5%] w-[30%] h-[30%] bg-metal-red/10 rounded-full blur-[100px] opacity-20" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-graphite-950/80 backdrop-blur-md border-b border-neutral-800' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Hexagon className="w-8 h-8 text-neutral-200 fill-neutral-200/10" />
            <span className="text-xl font-bold tracking-[0.2em] text-white">ELITE</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest uppercase text-neutral-400">
            <a href="#showcase" className="hover:text-white transition-colors">{t('nav.showcase')}</a>
            <a href="#features" className="hover:text-white transition-colors">{t('nav.security')}</a>
            <a href="#products" className="hover:text-white transition-colors">{t('nav.tools')}</a>
          </div>
          {/* SELETOR DE IDIOMA AQUI  */}
          <div style={{padding:'0 16px',display:'flex',alignItems:'center',gap:8}}>
            <select
              id="lang-select"
              value={i18n.language}
              onChange={e => i18n.changeLanguage(e.target.value)}
              style={{ 
                fontSize: '13px', 
                fontFamily: 'inherit',
                background:'#18181c',
                color:'#fff',
                border:'1px solid #b91c1c',
                borderRadius:'4px',
                outline:'none',
                padding:'2px 16px 2px 10px',
                appearance:'none',
                WebkitAppearance:'none',
                MozAppearance:'none',
                boxShadow: 'none',
                transition:'border 0.2s',
                minWidth:'110px',
                fontWeight:'bold',
                letterSpacing:'1px',
                marginRight:'16px',
              }}
            >
              <option value="pt" style={{background:'#18181c',color:'#fff'}}>Português</option>
              <option value="en" style={{background:'#18181c',color:'#fff'}}>English</option>
              <option value="es" style={{background:'#18181c',color:'#fff'}}>Español</option>
              <option value="fr" style={{background:'#18181c',color:'#fff'}}>Français</option>
            </select>
            <button
                onClick={() => {
                  navigator.clipboard.writeText('@masaricoss');
                  alert(t('nav.discord_copied'));
                }}
                className="text-xs font-bold tracking-widest text-metal-red hover:text-white transition-colors uppercase border-b border-transparent hover:border-metal-red pb-1"
              >
                @masaricoss
            </button>
            <img src="/videos/discord.png" alt="Discord" style={{ width: 28, height: 28, marginLeft: 0, marginTop: -8, display: 'inline', verticalAlign: 'middle' }} />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative z-10 pt-32 pb-12 lg:pt-48 lg:pb-16 overflow-hidden">
        <div className="absolute inset-0 transform -skew-y-2 origin-top-left bg-gradient-to-b from-graphite-900 to-graphite-950 border-b border-neutral-800/50" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-4 py-2 border border-metal-red/30 bg-metal-red/5 rounded-sm">
                <span className="w-2 h-2 rounded-full bg-metal-red animate-pulse" />
                <span className="text-xs font-bold tracking-widest text-metal-red uppercase">Sistema Operacional</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tighter">
                <ShinyText className="block mb-2">{t('hero.precision')}</ShinyText>
                <ShinyText className="block">{t('hero.absolute')}</ShinyText>
              </h1>

              <p className="text-lg text-neutral-400 max-w-xl leading-relaxed border-l-2 border-metal-red/50 pl-6">
                {t('hero.description')}
              </p>

              <div className="flex flex-col sm:flex-row gap-6 pt-4">
                <Button onClick={() => window.open('https://discord.gg/7zj3GfFeX', '_blank')}>{t('hero.button_catalog')}</Button>
                <div className="flex items-center gap-4 text-sm text-neutral-500">
                  <Shield className="w-5 h-5 text-neutral-300" />
                  <span className="uppercase tracking-wider text-xs">{t('hero.stealth')}</span>
                </div>
              </div>
            </div>

            {/* Right Visual - Geometric Core */}
            <div className="relative hidden lg:flex justify-center items-center h-[500px]">
               
               {/* Red Rotating Square - Clockwise */}
               <div className="absolute w-[500px] h-[500px] border border-metal-red/50 rotate-14 animate-[spin_80s_linear_infinite]" />
               
               {/* Ambient Glow */}
               <div className="absolute w-[450px] h-[450px] bg-metal-red/5 blur-[90px] rounded-full" />
               
               {/* Outer Rotating Square */}
               <div className="absolute w-[500px] h-[500px] border border-neutral-800/60 rotate-45 animate-[spin_60s_linear_infinite]" />
               
               {/* Middle Counter-Rotating Square */}
               <div className="absolute w-[400px] h-[400px] border border-neutral-700/60 -rotate-12 animate-[spin_40s_linear_infinite_reverse]" />
               
               {/* Inner Static Frame */}
               <div className="absolute w-[320px] h-[320px] border border-metal-red/20 rotate-12 backdrop-blur-sm" />

              {/* Central Core Video */}
              <div className="relative z-10 w-80 h-80 bg-black border border-neutral-600 shadow-2xl overflow-hidden group">
                <div className="absolute inset-0 bg-metal-red/10 mix-blend-overlay z-10" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />

                <video
                  className="w-full h-full object-cover scale-110 opacity-70"
                  autoPlay
                  loop
                  muted
                  playsInline
                  src="/videos/hero.mp4"
                />

                {/* Core HUD Overlay */}
                <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/50" />
                <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/50" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* NEW SECTION: Video Showcase */}
      {/* Reduced padding-top and added border-t to connect visually with Hero */}
      <section id="showcase" className="relative z-20 pt-8 pb-20 bg-graphite-950 border-t border-neutral-800/50">
        {/* Subtle connector line to match "Arsenal Disponivel" style */}
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
        </div>

        <VideoCarousel />
      </section>

      {/* Features - Slanted */}
      <section id="features" className="relative z-10 py-24 bg-graphite-900 transform skew-y-1 border-t border-neutral-800 border-b">
        <div className="max-w-7xl mx-auto px-6 transform -skew-y-1">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Lock className="w-8 h-8" />,
                title: t('features.0.title'),
                desc: t('features.0.desc')
              },
              {
                icon: <Target className="w-8 h-8" />,
                title: t('features.1.title'),
                desc: t('features.1.desc')
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: t('features.2.title'),
                desc: t('features.2.desc')
              }
            ].map((item, i) => (
              <div key={i} className="bg-graphite-950 p-8 border border-neutral-800 hover:border-metal-red/40 transition-colors group">
                <div className="mb-6 text-neutral-400 group-hover:text-white transition-colors">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3">
                  <ShinyText>{item.title}</ShinyText>
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="relative z-10 py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 border-b border-neutral-800 pb-8">
            <h2 className="text-4xl font-bold mb-4">
              <ShinyText>{t('products.arsenal')}</ShinyText>
            </h2>
            <p className="text-neutral-500 uppercase tracking-widest text-sm">{t('products.select_advantage')}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust/Banner Section - Asymmetrical */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-neutral-900 transform -skew-y-2 scale-110 border-t border-b border-metal-red/20" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            <ShinyText>{t('banner.cta')}</ShinyText>
          </h2>
          <p className="text-neutral-400 mb-10 max-w-2xl mx-auto">
            {t('banner.desc')}
          </p>
          <Button className="mx-auto" onClick={() => window.open('https://discord.gg/7zj3GfFeX', '_blank')}>
            {t('banner.discord')}
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-graphite-950 pt-20 pb-10 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Hexagon className="w-6 h-6 text-neutral-500" />
                <span className="text-lg font-bold tracking-[0.2em] text-white">ELITE</span>
              </div>
              <p className="text-neutral-500 text-sm max-w-xs">
                Software de alta performance para usuários exigentes. Segurança, privacidade e dominação.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">{t('footer.legal')}</h4>
              <ul className="space-y-4 text-sm text-neutral-500">
                <li><a href="#" className="hover:text-metal-red transition-colors">{t('footer.terms')}</a></li>
                <li><a href="#" className="hover:text-metal-red transition-colors">{t('footer.privacy')}</a></li>
                <li><a href="#" className="hover:text-metal-red transition-colors">{t('footer.refund')}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">{t('footer.contact')}</h4>
              <ul className="space-y-4 text-sm text-neutral-500">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  {t('footer.discord')}
                </li>
                <li>{t('footer.support')}</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-600 uppercase tracking-wider">
            <p>&copy; 2024 Elite Vanguard. Todos os direitos reservados.</p>
            <p>Design System: Chrome/Graphite</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;