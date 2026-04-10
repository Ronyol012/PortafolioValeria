import React, { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const TESTIMONIALS = [
  {
    name: 'María González',
    session: 'Sesión de Boda',
    text: 'Valentina capturó cada momento mágico de nuestro día especial. Su profesionalismo y calidez humana hicieron que nos sintiéramos completamente cómodos. Las fotografías superaron todas nuestras expectativas.',
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    name: 'Carlos Mendoza',
    session: 'Retrato Corporativo',
    text: 'Valentina entendió perfectamente la imagen que queríamos proyectar para nuestra empresa. Su atención al detalle y creatividad son verdaderamente impresionantes.',
    image: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    name: 'Ana Ruiz',
    session: 'Sesión Familiar',
    text: 'Una experiencia maravillosa. Valentina tiene un don especial para que los niños se sientan cómodos y naturales. Los resultados fueron espectaculares, cada foto cuenta una historia.',
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    name: 'Roberto Silva',
    session: 'Evento Corporativo',
    text: 'Profesionalismo de primer nivel. Valentina documentó nuestro evento con una perspectiva única y creativa. La recomendamos sin dudarlo a cualquier empresa.',
    image: 'https://images.pexels.com/photos/1644888/pexels-photo-1644888.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
];

const Testimonials: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCurrent(p => (p + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="bg-void py-24 md:py-36 border-t border-rim">
      <div className="max-w-3xl mx-auto px-8 md:px-16">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center mb-4">
            <span className="font-syne text-[9px] tracking-[0.5em] uppercase text-gold">
              Clientes
            </span>
          </div>

          {/* Giant decorative quote mark */}
          <div className="text-center leading-none select-none pointer-events-none">
            <span className="font-cormorant font-light text-rim" style={{ fontSize: 'clamp(8rem, 18vw, 15rem)', lineHeight: 1 }}>
              "
            </span>
          </div>

          {/* Slider */}
          <div className="overflow-hidden -mt-12 md:-mt-20">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="w-full flex-shrink-0 text-center">
                  <blockquote className="font-cormorant text-2xl md:text-[2rem] font-light italic text-cream leading-relaxed mb-12">
                    {t.text}
                  </blockquote>
                  <div className="flex items-center justify-center gap-4">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-11 h-11 rounded-full object-cover border border-rim"
                    />
                    <div className="text-left">
                      <p className="font-cormorant text-lg text-cream leading-tight">{t.name}</p>
                      <p className="font-syne text-[8px] tracking-[0.4em] uppercase text-gold mt-0.5">
                        {t.session}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Line-style dots */}
          <div className="flex justify-center items-center gap-3 mt-12">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-px transition-all duration-300 ${
                  current === i ? 'w-8 bg-gold' : 'w-3 bg-rim hover:bg-dust'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
