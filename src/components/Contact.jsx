import { motion } from 'framer-motion';
import { Phone, MapPin, Clock } from 'lucide-react';

const INFO = [
  { Icon: Phone,  label: 'Téléphone', value: '01 87 36 85 77',                                      href: 'tel:0187368577' },
  { Icon: MapPin, label: 'Adresse',   value: '50 Bd Paul Vaillant Couturier\n94200 Ivry-sur-Seine', href: 'https://maps.google.com/?q=50+Bd+Paul+Vaillant+Couturier+94200+Ivry-sur-Seine' },
  { Icon: Clock,  label: 'Horaires',  value: 'Lundi – Samedi\n9h – 19h',                            href: null },
];

const W = { maxWidth: 860, margin: '0 auto', padding: '0 2.5rem' };

export default function Contact() {
  return (
    <section id="contact" style={{ background: 'transparent', padding: '8rem 0' }}>
      <div style={W}>

        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.9 }}
          style={{ marginBottom: '4rem' }}
        >
          <p className="font-body" style={{ fontSize: '0.72rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(42,37,32,0.3)', marginBottom: '1rem' }}>
            Nous trouver
          </p>
          <h2 className="font-script" style={{ fontSize: 'clamp(3.5rem, 9vw, 6rem)', color: '#2a2520', lineHeight: 0.9 }}>
            Venez nous voir
          </h2>
        </motion.div>

        {/* 3 infos en ligne */}
        <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
          {INFO.map(({ Icon, label, value, href }, i) => {
            const inner = (
              <motion.div
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.1 }}
                style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
              >
                <div style={{ width: 36, height: 36, borderRadius: '50%', border: '0.5px solid rgba(42,37,32,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={12} strokeWidth={1.5} color="rgba(42,37,32,0.4)" />
                </div>
                <p className="font-body" style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(42,37,32,0.42)' }}>
                  {label}
                </p>
                <p className="font-display" style={{ fontSize: '1.2rem', fontWeight: 300, fontStyle: 'italic', color: 'rgba(42,37,32,0.78)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                  {value}
                </p>
              </motion.div>
            );
            return href
              ? <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>{inner}</a>
              : <div key={label}>{inner}</div>;
          })}
        </div>

        {/* Séparateur */}
        <div style={{ height: 0.5, background: 'rgba(42,37,32,0.07)', margin: '2rem 0' }} />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}
          style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }}
        >
          <a href="tel:0187368577" className="font-body"
            style={{ fontSize: '0.78rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(42,37,32,0.60)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1rem' }}
          >
            <span style={{ width: 24, height: 0.5, background: 'currentColor', display: 'block' }} />
            Appeler pour réserver
            <span style={{ width: 24, height: 0.5, background: 'currentColor', display: 'block' }} />
          </a>
        </motion.div>

        {/* Footer */}
        <p className="font-body" style={{ fontSize: '0.5rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(42,37,32,0.18)', textAlign: 'center', marginTop: '5rem' }}>
          © 2025 Yaoyao · Institut de beauté · Ivry-sur-Seine
        </p>

      </div>
    </section>
  );
}
