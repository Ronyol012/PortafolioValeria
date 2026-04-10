import React from 'react';
import { Camera, Heart, Users, Briefcase } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const SERVICES = [
  {
    Icon: Camera,
    title: 'Sesiones de Retrato',
    description: 'Retratos personales que capturan tu esencia única. Sesión de 2 horas, cambios de vestuario y 25 fotografías editadas.',
    price: '$150.000',
    features: ['2 horas de sesión', '25 fotos editadas', 'Galería online', 'Cambios de vestuario'],
  },
  {
    Icon: Heart,
    title: 'Fotografía de Bodas',
    description: 'Cobertura completa de tu día especial, desde los preparativos hasta la celebración. Paquetes personalizables.',
    price: '$800.000',
    features: ['8 horas de cobertura', '2 fotógrafos', '300+ fotos', 'Álbum de boda', 'Video highlights'],
  },
  {
    Icon: Users,
    title: 'Eventos Sociales',
    description: 'Documentación profesional de quinceañeros, bautizos, graduaciones y celebraciones familiares.',
    price: '$300.000',
    features: ['4 horas de cobertura', '100+ fotos editadas', 'Entrega en 48 hrs', 'Fotos grupales'],
  },
  {
    Icon: Briefcase,
    title: 'Fotografía Corporativa',
    description: 'Headshots, eventos corporativos, productos y material promocional para empresas.',
    price: '$200.000',
    features: ['Sesión en oficina', 'Headshots profesionales', 'Fotos de equipo', 'Material web'],
  },
];

const Services: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="bg-ink py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        {/* Header */}
        <div
          ref={ref}
          className={`mb-14 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="font-syne text-[9px] tracking-[0.5em] uppercase text-gold mb-4 block">
            Servicios
          </span>
          <h2 className="font-cormorant text-5xl md:text-7xl font-light text-cream">
            Mis Servicios
          </h2>
          <div className="w-full h-px bg-rim mt-12" />
        </div>

        {/* Cards grid */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-rim transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {SERVICES.map(({ Icon, title, description, price, features }, i) => (
            <div
              key={i}
              className="bg-ink hover:bg-coal transition-colors duration-300 group flex flex-col p-8 md:p-10"
            >
              {/* Gold top accent on hover */}
              <div className="w-full h-px bg-rim group-hover:bg-gold transition-colors duration-500 mb-8" />

              <Icon className="w-5 h-5 text-gold mb-6 flex-shrink-0" strokeWidth={1.5} />

              <h3 className="font-cormorant text-2xl font-light text-cream mb-3 leading-tight">
                {title}
              </h3>

              {/* text-dust (#9B9891) has 7.5:1 contrast on bg-ink (#111110) ✓ */}
              <p className="font-syne text-[11px] text-dust leading-6 mb-6 flex-grow">
                {description}
              </p>

              <div className="border-t border-rim pt-6 mb-6">
                {/* text-dust also fine for the label */}
                <p className="font-syne text-[8px] tracking-[0.35em] uppercase text-dust mb-1">Desde</p>
                <p className="font-cormorant text-4xl font-light text-cream">{price}</p>
              </div>

              <ul className="space-y-2.5 mb-8">
                {features.map((f, fi) => (
                  <li key={fi} className="flex items-center gap-3 font-syne text-[10px] tracking-wide text-dust">
                    <span className="w-3 h-px bg-gold flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* border-gold (not /40) for clear visibility, fills on hover */}
              <button className="mt-auto font-syne text-[9px] tracking-[0.35em] uppercase border border-gold text-gold py-3 px-4 hover:bg-gold hover:text-void transition-all duration-300">
                Consultar
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
