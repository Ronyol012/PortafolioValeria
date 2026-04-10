import React from 'react';
import { Instagram, Facebook } from 'lucide-react';

const SERVICES = [
  'Sesiones de Retrato',
  'Fotografía de Bodas',
  'Eventos Sociales',
  'Fotografía Corporativa',
];

const Footer: React.FC = () => (
  <footer className="bg-ink border-t border-rim">
    <div className="max-w-7xl mx-auto px-8 md:px-16 pt-16 pb-10">

      {/* Main grid */}
      <div className="grid md:grid-cols-3 gap-12 mb-14">

        {/* Brand */}
        <div>
          <p className="font-cormorant text-3xl font-light text-cream mb-1">
            Valentina Cruz
          </p>
          <p className="font-syne text-[8px] tracking-[0.5em] uppercase text-gold mb-6">
            Captura con alma
          </p>
          {/* text-dust for legible body copy on bg-ink */}
          <p className="font-syne text-[11px] text-dust leading-6 max-w-xs">
            Fotógrafa profesional especializada en capturar momentos
            únicos con alma y pasión. Cada imagen cuenta una historia.
          </p>
        </div>

        {/* Services */}
        <div>
          <p className="font-syne text-[8px] tracking-[0.5em] uppercase text-gold mb-6">
            Servicios
          </p>
          <ul className="space-y-3">
            {SERVICES.map(s => (
              <li key={s}>
                {/* text-dust base, hover to cream — clear contrast chain */}
                <a
                  href="#services"
                  className="font-syne text-[11px] text-dust hover:text-cream transition-colors duration-200"
                >
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social + contact */}
        <div>
          <p className="font-syne text-[8px] tracking-[0.5em] uppercase text-gold mb-6">
            Sígueme
          </p>
          <div className="flex gap-3 mb-8">
            {[
              { href: 'https://instagram.com/valentinacruz_photo', Icon: Instagram },
              { href: 'https://facebook.com/valentinacruz.photo',  Icon: Facebook  },
            ].map(({ href, Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-rim flex items-center justify-center text-dust hover:border-gold hover:text-gold transition-all duration-300"
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </a>
            ))}
          </div>
          {/* text-dust for readable contact info */}
          <div className="space-y-2 font-syne text-[11px] text-dust">
            <p>hello@valentinacruz.com</p>
            <p>+57 300 123 4567</p>
            <p>Bogotá, Colombia</p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-rim mb-8" />

      {/* Bottom bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="font-syne text-[10px] text-dust tracking-wide">
          © {new Date().getFullYear()} Valentina Cruz. Todos los derechos reservados.
        </p>
        <p className="font-syne text-[10px] text-dust tracking-wide">
          Hecho con pasión en República Dominicana.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
