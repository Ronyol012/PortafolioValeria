import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const IMAGES = [
  { src: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Retratos',    title: 'Retrato íntimo' },
  { src: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Bodas',       title: 'Momento especial' },
  { src: 'https://images.pexels.com/photos/1252983/pexels-photo-1252983.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Retratos',    title: 'Expresión natural' },
  { src: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Eventos',     title: 'Celebración' },
  { src: 'https://images.pexels.com/photos/1024994/pexels-photo-1024994.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Bodas',       title: 'Amor verdadero' },
  { src: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Retratos',    title: 'Mirada profunda' },
  { src: 'https://images.pexels.com/photos/1644888/pexels-photo-1644888.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Corporativo', title: 'Profesionalismo' },
  { src: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Eventos',     title: 'Momentos únicos' },
  { src: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Retratos',    title: 'Belleza natural' },
  { src: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Bodas',       title: 'Felicidad compartida' },
  { src: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Corporativo', title: 'Elegancia ejecutiva' },
  { src: 'https://images.pexels.com/photos/1043475/pexels-photo-1043475.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Eventos',     title: 'Conexión humana' },
];

const CATEGORIES = ['Todos', 'Retratos', 'Bodas', 'Eventos', 'Corporativo'];

const Gallery: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [activeCat, setActiveCat]     = useState('Todos');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const filtered =
    activeCat === 'Todos' ? IMAGES : IMAGES.filter(i => i.category === activeCat);

  const openLightbox = (idx: number) => {
    setSelectedIdx(idx);
    document.body.style.overflow = 'hidden';
  };
  const closeLightbox = () => {
    setSelectedIdx(null);
    document.body.style.overflow = '';
  };
  const navigate = (dir: 'prev' | 'next') => {
    if (selectedIdx === null) return;
    const len = filtered.length;
    setSelectedIdx(dir === 'prev' ? (selectedIdx - 1 + len) % len : (selectedIdx + 1) % len);
  };

  return (
    <section id="gallery" className="bg-ink py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        {/* Header */}
        <div
          ref={ref}
          className={`mb-14 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
            <div>
              <span className="font-syne text-[9px] tracking-[0.5em] uppercase text-gold mb-4 block">
                Portafolio
              </span>
              <h2 className="font-cormorant text-5xl md:text-7xl font-light text-cream">
                Mi Trabajo
              </h2>
            </div>

            {/* Category filters — inactive uses text-dust for legibility */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCat(cat)}
                  className={`font-syne text-[9px] tracking-[0.28em] uppercase px-4 py-2 border transition-all duration-300 ${
                    activeCat === cat
                      ? 'border-gold bg-gold/10 text-gold'
                      : 'border-rim text-dust hover:border-gold/50 hover:text-cream'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="w-full h-px bg-rim" />
        </div>

        {/* Masonry grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-3">
          {filtered.map((img, idx) => (
            <div
              key={img.src + idx}
              className="break-inside-avoid mb-3 group cursor-pointer relative overflow-hidden"
              onClick={() => openLightbox(idx)}
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/85 via-void/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-5">
                <p className="font-cormorant text-xl italic text-cream translate-y-3 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {img.title}
                </p>
                <p className="font-syne text-[8px] tracking-[0.4em] uppercase text-gold translate-y-3 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  {img.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-void/97 backdrop-blur-sm flex items-center justify-center p-6 md:p-12"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-5 right-5 text-dust hover:text-cream transition-colors z-10 p-1"
            onClick={closeLightbox}
          >
            <X className="w-5 h-5" />
          </button>
          <button
            className="absolute left-5 top-1/2 -translate-y-1/2 text-dust hover:text-cream transition-colors z-10 p-1"
            onClick={e => { e.stopPropagation(); navigate('prev'); }}
          >
            <ChevronLeft className="w-7 h-7" />
          </button>
          <button
            className="absolute right-5 top-1/2 -translate-y-1/2 text-dust hover:text-cream transition-colors z-10 p-1"
            onClick={e => { e.stopPropagation(); navigate('next'); }}
          >
            <ChevronRight className="w-7 h-7" />
          </button>
          <img
            src={filtered[selectedIdx].src}
            alt={filtered[selectedIdx].title}
            className="max-h-[82vh] max-w-full object-contain"
            onClick={e => e.stopPropagation()}
          />
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center">
            <p className="font-cormorant text-xl italic text-cream mb-0.5">
              {filtered[selectedIdx].title}
            </p>
            <p className="font-syne text-[8px] tracking-[0.45em] uppercase text-gold">
              {filtered[selectedIdx].category}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
