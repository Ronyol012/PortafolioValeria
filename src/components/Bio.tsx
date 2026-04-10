import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const STATS = [
  { value: '8+',   label: 'Años de experiencia' },
  { value: '500+', label: 'Sesiones realizadas' },
  { value: '30+',  label: 'Bodas documentadas' },
];

const Bio: React.FC = () => {
  const { ref: statsRef, isVisible: statsVis } = useScrollAnimation();
  const { ref: bodyRef,  isVisible: bodyVis  } = useScrollAnimation();

  return (
    <section id="bio" className="bg-void">

      {/* ── Stats strip ──────────────────────────── */}
      <div
        ref={statsRef}
        className={`border-t border-b border-rim transition-all duration-1000 ${
          statsVis ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 md:px-16 grid grid-cols-3 divide-x divide-rim">
          {STATS.map((s, i) => (
            <div key={i} className="py-10 px-4 md:px-12 text-center">
              <p className="font-cormorant text-5xl md:text-7xl font-light text-cream mb-1">
                {s.value}
              </p>
              {/* text-dust passes contrast on bg-void */}
              <p className="font-syne text-[9px] tracking-[0.35em] uppercase text-dust py-4">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Main Bio ─────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-24 md:py-36">
        <div
          ref={bodyRef}
          className={`grid md:grid-cols-2 gap-16 md:gap-28 items-start transition-all duration-1000 delay-200 ${
            bodyVis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Left — text */}
          <div>
            <span className="font-syne text-[9px] tracking-[0.5em] uppercase text-gold mb-8 block">
              Sobre mí
            </span>

            <blockquote className="font-cormorant text-3xl md:text-[2.6rem] font-light italic text-cream leading-[1.2] mb-10">
              "Cada imagen es una conversación entre la luz y el alma"
            </blockquote>

            <div className="w-10 h-px bg-gold mb-10" />

            {/* Both paragraphs use text-dust for legible contrast on bg-void */}
            <p className="font-syne text-xs text-dust leading-7 mb-5">
              Soy Valentina Cruz, fotógrafa profesional con más de 8 años capturando
              momentos únicos. Mi pasión nació durante mis viajes por Latinoamérica,
              donde descubrí el poder de una imagen para contar historias profundas.
            </p>
            <p className="font-syne text-xs text-dust leading-7">
              Especializada en retratos, bodas y eventos corporativos, combino
              una perspectiva clásica con sensibilidad contemporánea. Creo
              firmemente que la mejor fotografía no se busca — se espera.
            </p>
          </div>

          {/* Right — image */}
          <div className="relative">
            <div className="absolute -top-5 -left-5 w-full h-full border border-rim pointer-events-none" />

            <div className="relative overflow-hidden">
              <img
                src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
                alt="Valentina Cruz — fotógrafa profesional"
                className="w-full h-[560px] object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-void/80 to-transparent px-6 py-5">
                <p className="font-syne text-[8px] tracking-[0.45em] uppercase text-gold/80">
                  Bogotá, Colombia
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-5 w-20 h-20 border border-gold/25 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bio;
