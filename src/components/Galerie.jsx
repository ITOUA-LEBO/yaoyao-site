import { motion } from 'framer-motion';

const MOTS = [
  { label: 'Douceur',      sub: 'Chaque geste, un soin' },
  { label: 'Éclat',        sub: 'La peau révélée' },
  { label: 'Raffinement',  sub: "L'art de la précision" },
  { label: 'Sérénité',     sub: 'Un espace rien qu\'à vous' },
  { label: 'Élégance',     sub: 'Une signature naturelle' },
  { label: 'Précision',    sub: 'Expertise & savoir-faire' },
];

const W = { maxWidth: 860, margin: '0 auto', padding: '0 2.5rem' };

export default function Galerie() {
  return (
    <section id="galerie" style={{ background: 'transparent', padding: '8rem 0' }}>
      <div style={W}>

        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.9 }}
          style={{ marginBottom: '4rem' }}
        >
          <p className="font-body" style={{ fontSize: '0.72rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(42,37,32,0.3)', marginBottom: '1rem' }}>
            Notre univers
          </p>
          <h2 className="font-script" style={{ fontSize: 'clamp(3.5rem, 9vw, 6rem)', color: '#2a2520', lineHeight: 0.9 }}>
            L'art de prendre soin
          </h2>
        </motion.div>

        {/* Grille 3×2 desktop / 2×3 mobile */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1px', background: 'rgba(42,37,32,0.08)' }}>
          {MOTS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.08 }}
              style={{ background: 'transparent', aspectRatio: '1/1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: 'clamp(0.75rem, 3vw, 1.5rem)', cursor: 'default' }}
            >
              <p className="font-display" style={{ fontSize: 'clamp(1rem, 4vw, 2rem)', fontWeight: 300, fontStyle: 'italic', color: 'rgba(42,37,32,0.75)', textAlign: 'center' }}>
                {m.label}
              </p>
              <p className="font-body" style={{ fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)', letterSpacing: '0.05em', color: 'rgba(42,37,32,0.50)', textAlign: 'center' }}>
                {m.sub}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Citation */}
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.3 }}
          style={{ marginTop: '4rem', textAlign: 'center' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: 36, height: 0.5, background: 'rgba(42,37,32,0.2)' }} />
            <div style={{ width: 4, height: 4, transform: 'rotate(45deg)', background: 'rgba(42,37,32,0.2)' }} />
            <div style={{ width: 36, height: 0.5, background: 'rgba(42,37,32,0.2)' }} />
          </div>
          <p className="font-display" style={{ fontSize: 'clamp(1.05rem, 2.2vw, 1.3rem)', fontWeight: 300, fontStyle: 'italic', color: 'rgba(42,37,32,0.4)', lineHeight: 1.8, maxWidth: 520, margin: '0 auto' }}>
            "Chaque visite est un moment pour soi — un rituel pensé avec attention et précision."
          </p>
        </motion.div>

      </div>
    </section>
  );
}
