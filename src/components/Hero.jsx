import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const titleY  = useTransform(scrollYProgress, [0, 1], ['0px', '-60px']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section id="accueil" ref={ref} style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: 'transparent' }}>

      {/* Cercles décoratifs */}
      {[700, 520, 340].map((size, i) => (
        <div key={size} style={{
          position: 'absolute', borderRadius: '50%',
          width: `min(${size}px, ${size / 10}vw * 10)`,
          height: `min(${size}px, ${size / 10}vw * 10)`,
          border: `1px solid rgba(42,37,32,${0.05 - i * 0.012})`,
          top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }} />
      ))}

      {/* Ligne horizontale */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'absolute', top: '50%', left: '5%', right: '5%', height: '0.5px', background: 'rgba(42,37,32,0.055)', transformOrigin: 'center', pointerEvents: 'none' }}
      />

      {/* Contenu */}
      <motion.div style={{ y: titleY, opacity, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '0 1.5rem', position: 'relative', zIndex: 1 }}>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.3 }}
          className="font-body" style={{ fontSize: '0.72rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'rgba(42,37,32,0.38)', marginBottom: '2rem' }}>
          Institut de beauté · Ivry-sur-Seine
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-script" style={{ fontSize: 'clamp(5rem, 20vw, 11rem)', color: '#2a2520', lineHeight: 0.88 }}>
          Yaoyao
        </motion.h1>

        <motion.div initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '1.75rem 0' }}>
          <div style={{ width: 32, height: '0.5px', background: 'rgba(42,37,32,0.22)' }} />
          <div style={{ width: 5, height: 5, transform: 'rotate(45deg)', background: 'rgba(42,37,32,0.22)' }} />
          <div style={{ width: 32, height: '0.5px', background: 'rgba(42,37,32,0.22)' }} />
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="font-display" style={{ fontSize: 'clamp(1.2rem, 3.5vw, 1.7rem)', fontWeight: 300, fontStyle: 'italic', color: 'rgba(42,37,32,0.70)', letterSpacing: '0.05em' }}>
          L'art du soin, au naturel
        </motion.p>

        <motion.a href="#contact" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.4 }}
          className="font-body"
          style={{ marginTop: '3rem', fontSize: '0.72rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(42,37,32,0.60)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
          <span style={{ width: 24, height: '0.5px', background: 'currentColor', display: 'block' }} />
          Prendre rendez-vous
          <span style={{ width: 24, height: '0.5px', background: 'currentColor', display: 'block' }} />
        </motion.a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}
        style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }}>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '0.5px', height: 40, background: 'linear-gradient(to bottom, transparent, rgba(42,37,32,0.3))' }} />
      </motion.div>
    </section>
  );
}
