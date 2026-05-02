import { motion } from 'framer-motion';

const ITEMS = [
  { title: 'Soins visage',   img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80&fit=crop' },
  { title: 'Épilation',      img: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80&fit=crop' },
  { title: 'Manucure',       img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&fit=crop' },
  { title: 'Maquillage',     img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80&fit=crop' },
  { title: 'Soins corps',    img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80&fit=crop' },
  { title: 'Cils & Sourcils',img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80&fit=crop' },
];

/* On duplique pour le loop infini */
const TRACK = [...ITEMS, ...ITEMS];

export default function ServicesScroll() {
  return (
    <section style={{ padding: '5rem 0', overflow: 'hidden', position: 'relative' }}>

      {/* Label */}
      <p className="font-body" style={{
        fontSize: '0.6rem', letterSpacing: '0.35em', textTransform: 'uppercase',
        color: 'rgba(42,37,32,0.3)', marginBottom: '2rem', paddingLeft: '2.5rem',
      }}>
        Nos services
      </p>

      {/* Bande auto-scroll */}
      <div style={{ overflow: 'hidden' }}>
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
          style={{ display: 'flex', gap: '1.2rem', width: 'max-content' }}
        >
          {TRACK.map((item, i) => (
            <div
              key={i}
              style={{
                flexShrink: 0,
                width: 'clamp(180px, 20vw, 280px)',
                opacity: 0.72,
                filter: 'saturate(0.7)',
                transition: 'opacity 0.4s, filter 0.4s',
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.filter = 'saturate(1)'; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '0.72'; e.currentTarget.style.filter = 'saturate(0.7)'; }}
            >
              {/* Image */}
              <div style={{ width: '100%', aspectRatio: '3/4', borderRadius: 12, overflow: 'hidden' }}>
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              {/* Titre */}
              <p className="font-display" style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.4rem)', fontWeight: 300, fontStyle: 'italic', color: 'rgba(42,37,32,0.88)', marginTop: '0.75rem' }}>
                {item.title}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}
