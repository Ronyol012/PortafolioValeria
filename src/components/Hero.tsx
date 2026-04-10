import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 120);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative h-screen flex flex-col justify-end overflow-hidden bg-void">

      {/* Background photo */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url("https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
        }}
      />

      {/* Cinematic gradient — heavy bottom, light top */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-void via-void/55 to-void/15" />
      {/* Left vignette */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-void/60 via-transparent to-transparent" />

      {/* ── Content ─────────────────────────────────── */}
      <div className="relative z-20 px-8 md:px-16 pb-14 md:pb-20">

        {/* Eyebrow label */}
        <div
          className={`flex items-center gap-4 mb-6 transition-all duration-1000 delay-300 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <span className="block w-10 h-px bg-gold" />
          <span className="font-syne text-[9px] tracking-[0.5em] uppercase text-gold">
            Fotógrafa profesional · Bogotá
          </span>
        </div>

        {/* Giant name */}
        <h1
          className={`font-cormorant font-light leading-[0.88] mb-8 transition-all duration-1000 delay-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ fontSize: 'clamp(4.5rem, 12vw, 15rem)' }}
        >
          <span className="block text-cream">Valentina</span>
          <span
            className="block italic pl-[3vw]"
            style={{
              color: 'transparent',
              WebkitTextStroke: '1px rgba(240,237,230,0.35)',
            }}
          >
            Cruz
          </span>
        </h1>

        {/* Bottom row — tagline + CTA */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 transition-all duration-1000 delay-700 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="font-cormorant text-xl md:text-2xl italic text-cream/55 max-w-sm leading-relaxed">
            Capturando momentos que el tiempo no puede borrar
          </p>

          <button
            onClick={() => scrollTo('gallery')}
            className="group flex items-center gap-4 font-syne text-[10px] tracking-[0.35em] uppercase text-cream/60 hover:text-gold transition-colors duration-300 self-start md:self-auto"
          >
            Ver mi trabajo
            <span className="block w-8 h-px bg-current group-hover:w-14 transition-all duration-500" />
          </button>
        </div>
      </div>

      {/* Scroll indicator — right edge */}
      <div
        className={`absolute right-8 bottom-10 z-20 flex flex-col items-center gap-3 transition-all duration-1000 delay-1000 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span
          className="font-syne text-[8px] tracking-[0.45em] uppercase text-mist"
          style={{ writingMode: 'vertical-rl' }}
        >
          scroll
        </span>
        <div className="w-px h-14 bg-rim overflow-hidden">
          <div className="w-full h-1/3 bg-gold animate-scroll-line" />
        </div>
      </div>

      {/* Year badge — top right (below nav) */}
      <div
        className={`absolute top-24 right-8 z-20 transition-all duration-1000 delay-1200 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="font-syne text-[8px] tracking-[0.4em] uppercase text-mist">
          Est. 2016
        </span>
      </div>
    </section>
  );
};

export default Hero;
