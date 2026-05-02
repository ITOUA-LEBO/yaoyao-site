import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Soins',   href: '#soins'   },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Contact', href: '#contact' },
];

const W = { maxWidth: 860, margin: '0 auto', padding: '0 2.5rem' };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          background: scrolled ? 'rgba(250,249,247,0.94)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(42,37,32,0.05)' : 'none',
          transition: 'all 0.6s ease',
        }}
      >
        <div style={{ ...W, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="#accueil" className="font-script" style={{ fontSize: '2rem', color: '#2a2520', textDecoration: 'none', lineHeight: 1 }}>
            Yaoyao
          </a>
          <nav style={{ display: 'flex', gap: '2.5rem' }}>
            {LINKS.map(({ label, href }) => (
              <a key={label} href={href} className="font-body"
                style={{ fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(42,37,32,0.60)', textDecoration: 'none' }}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(250,249,247,0.98)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}
          >
            {LINKS.map(({ label, href }) => (
              <a key={label} href={href} onClick={() => setOpen(false)} className="font-display"
                style={{ fontSize: '2.5rem', fontWeight: 300, fontStyle: 'italic', color: 'rgba(42,37,32,0.7)', textDecoration: 'none' }}
              >
                {label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
