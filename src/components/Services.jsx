import { motion } from 'framer-motion';

const SOINS = [
  { num: '01', name: 'Soins visage',        desc: 'Rituels purifiants, hydratants et éclat — chaque soin est adapté à votre peau.' },
  { num: '02', name: 'Épilation',           desc: 'Cire tiède ou froide, fil traditionnel, résultats durables et peau douce.' },
  { num: '03', name: 'Manucure & Pédicure', desc: 'Modelage, pose de vernis semi-permanent ou gel, soin des cuticules.' },
  { num: '04', name: 'Maquillage',          desc: 'Mise en beauté naturelle ou sophistiquée pour toutes vos occasions.' },
  { num: '05', name: 'Soins corps',         desc: 'Gommages, enveloppements et massages relaxants pour un bien-être profond.' },
  { num: '06', name: 'Cils & Sourcils',     desc: 'Extensions, lifting, teinture et architecture de sourcils sur mesure.' },
];

const W = { maxWidth: 860, margin: '0 auto', padding: '0 2.5rem' };

export default function Services() {
  return (
    <section id="soins" style={{ background: 'transparent', padding: '8rem 0' }}>
      <div style={W}>

        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.9 }}
          style={{ marginBottom: '4rem' }}
        >
          <p className="font-body" style={{ fontSize: '0.72rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(42,37,32,0.3)', marginBottom: '1rem' }}>
            Nos prestations
          </p>
          <h2 className="font-script" style={{ fontSize: 'clamp(3.5rem, 9vw, 6rem)', color: '#2a2520', lineHeight: 0.9 }}>
            Soins & beauté
          </h2>
        </motion.div>

        {/* Liste */}
        <div style={{ borderTop: '1px solid rgba(42,37,32,0.07)' }}>
          {SOINS.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.06 }}
              style={{ display: 'flex', alignItems: 'flex-start', gap: '2rem', padding: '1.75rem 0', borderBottom: '1px solid rgba(42,37,32,0.07)' }}
            >
              <div style={{ flex: 1 }}>
                <h3 className="font-display" style={{ fontSize: 'clamp(1.25rem, 3vw, 1.65rem)', fontWeight: 300, fontStyle: 'italic', color: 'rgba(42,37,32,0.92)', marginBottom: '0.4rem' }}>
                  {s.name}
                </h3>
                <p className="font-body" style={{ fontSize: '0.92rem', lineHeight: 1.7, color: 'rgba(42,37,32,0.58)' }}>
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
