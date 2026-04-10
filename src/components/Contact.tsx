import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Contact: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [form, setForm] = useState({ name: '', email: '', sessionType: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 900));
    setSubmitting(false);
    setSubmitted(true);
    setForm({ name: '', email: '', sessionType: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const openWhatsApp = () => {
    const msg = encodeURIComponent('Hola Valentina, me interesa conocer más sobre tus servicios fotográficos.');
    window.open(`https://wa.me/573001234567?text=${msg}`, '_blank');
  };

  // text-cream for typed content, text-dust for placeholder — both legible on bg-void
  const fieldClass =
    'w-full bg-transparent border-b border-rim text-cream font-syne text-sm py-3 focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-dust/60';

  return (
    <section id="contact" className="bg-void py-24 md:py-32 border-t border-rim">
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        {/* Header */}
        <div
          ref={ref}
          className={`mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="font-syne text-[9px] tracking-[0.5em] uppercase text-gold mb-4 block">
            Contacto
          </span>
          <h2 className="font-cormorant text-5xl md:text-7xl font-light text-cream">
            Hablemos
          </h2>
          <div className="w-full h-px bg-rim mt-12" />
        </div>

        <div
          className={`grid lg:grid-cols-2 gap-16 md:gap-28 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* ── Left: contact info ──────────────────── */}
          <div className="space-y-12">
            {/* Cormorant italic subhead — text-dust legible as secondary */}
            <p className="font-cormorant text-2xl italic text-dust leading-relaxed">
              ¿Listo para capturar tus momentos especiales?<br />
              Conversemos sobre tu proyecto.
            </p>

            <div className="space-y-8">
              {[
                { Icon: Mail,   label: 'Email',     value: 'hello@valentinacruz.com' },
                { Icon: Phone,  label: 'Teléfono',  value: '+57 300 123 4567' },
                { Icon: MapPin, label: 'Ubicación', value: 'Bogotá, Colombia' },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="flex items-start gap-5">
                  <div className="w-10 h-10 border border-rim flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-syne text-[8px] tracking-[0.4em] uppercase text-dust mb-1">{label}</p>
                    {/* Values in cream — highest contrast */}
                    <p className="font-syne text-sm text-cream">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={openWhatsApp}
              className="group flex items-center gap-3 font-syne text-[9px] tracking-[0.3em] uppercase text-cream border border-rim hover:border-[#25D366] px-6 py-4 transition-all duration-300 hover:bg-[#25D366]/8"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" strokeWidth={1.5} />
              Escribir por WhatsApp
              <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </button>
          </div>

          {/* ── Right: form ─────────────────────────── */}
          <div>
            {submitted ? (
              <div className="border border-gold/30 bg-gold/5 p-10 text-center">
                <p className="font-cormorant text-3xl italic text-gold mb-2">¡Gracias!</p>
                <p className="font-syne text-xs text-dust tracking-wide">
                  Te contactaré muy pronto.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label className="font-syne text-[8px] tracking-[0.4em] uppercase text-dust block mb-3">
                    Nombre completo
                  </label>
                  <input
                    type="text" name="name" value={form.name}
                    onChange={handleChange} required
                    className={fieldClass} placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label className="font-syne text-[8px] tracking-[0.4em] uppercase text-dust block mb-3">
                    Email
                  </label>
                  <input
                    type="email" name="email" value={form.email}
                    onChange={handleChange} required
                    className={fieldClass} placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label className="font-syne text-[8px] tracking-[0.4em] uppercase text-dust block mb-3">
                    Tipo de sesión
                  </label>
                  <select
                    name="sessionType" value={form.sessionType}
                    onChange={handleChange} required
                    className={fieldClass + ' bg-void'}
                  >
                    <option value="" className="bg-void text-dust">Selecciona una opción</option>
                    <option value="retrato" className="bg-void text-cream">Sesión de Retrato</option>
                    <option value="boda" className="bg-void text-cream">Fotografía de Boda</option>
                    <option value="evento" className="bg-void text-cream">Evento Social</option>
                    <option value="corporativo" className="bg-void text-cream">Fotografía Corporativa</option>
                    <option value="otro" className="bg-void text-cream">Otro</option>
                  </select>
                </div>
                <div>
                  <label className="font-syne text-[8px] tracking-[0.4em] uppercase text-dust block mb-3">
                    Mensaje
                  </label>
                  <textarea
                    name="message" value={form.message}
                    onChange={handleChange} required rows={4}
                    className={fieldClass + ' resize-none'}
                    placeholder="Cuéntame sobre tu proyecto..."
                  />
                </div>
                <button
                  type="submit" disabled={submitting}
                  className="w-full font-syne text-[9px] tracking-[0.35em] uppercase border border-gold text-gold py-4 hover:bg-gold hover:text-void transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Enviando...' : 'Enviar mensaje'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
