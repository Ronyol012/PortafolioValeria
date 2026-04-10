import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const CallToAction: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative py-32 md:py-52 overflow-hidden bg-void">
      {/* Background — desaturated + dimmed so vivid beach colors don't clash */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url("https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1920")',
          backgroundSize: 'cover',
          backgroundPosition: 'center 60%',
          filter: 'grayscale(100%) brightness(0.28)',
        }}
      />
      {/* Overlay — reinforces depth, removes any residual warmth */}
      <div className="absolute inset-0 z-10 bg-void/70" />

      <div className="relative z-20 max-w-4xl mx-auto px-8 md:px-16 text-center">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="font-syne text-[9px] tracking-[0.5em] uppercase text-gold mb-10 block">
            ¿Listo para comenzar?
          </span>

          <h2
            className="font-cormorant font-light text-cream leading-[1.0] mb-8"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 7rem)' }}
          >
            Cada momento merece<br />
            <em
              className="italic"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1px rgba(240,237,230,0.35)',
              }}
            >
              ser recordado
            </em>
          </h2>

          <div className="w-12 h-px bg-gold mx-auto mb-10" />

          <p className="font-syne text-xs text-cream/70 leading-7 max-w-md mx-auto mb-14">
            No dejes que los recuerdos más importantes se desvanezcan.
            Permíteme contar tu historia a través de mi lente.
          </p>

          <button
            onClick={() =>
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="group inline-flex items-center gap-5 font-syne text-[10px] tracking-[0.35em] uppercase border border-gold text-gold px-12 py-4 hover:bg-gold hover:text-void transition-all duration-300"
          >
            Reservar mi sesión
            <span className="w-4 h-px bg-current group-hover:w-8 transition-all duration-500" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
