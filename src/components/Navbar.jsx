import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Soins',   href: '#soins'   },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Contact', href: '#contact' },
];

const W = { maxWidth: 860, margin: '0 auto', padding: '0 1.5rem' };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); };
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
        <div style={{ ...W, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <a href="#accueil" className="font-script"
            style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)', color: '#2a2520', textDecoration: 'none', lineHeight: 1 }}
          >
            Yaoyao
          </a>

          {/* Nav desktop */}
          {!isMobile && (
            <nav style={{ display: 'flex', gap: '2rem' }}>
              {LINKS.map(({ label, href }) => (
                <a key={label} href={href} className="font-body"
                  style={{ fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(42,37,32,0.60)', textDecoration: 'none' }}
                >
                  {label}
                </a>
              ))}
            </nav>
          )}

          {/* Burger mobile */}
          {isMobile && (
            <button
              onClick={() => setOpen(v => !v)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', display: 'flex', flexDirection: 'column', gap: 5 }}
              aria-label="Menu"
            >
              <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }} transition={{ duration: 0.28 }}
                style={{ display: 'block', width: 22, height: 1, background: '#2a2520' }} />
              <motion.span animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 0.2 }}
                style={{ display: 'block', width: 22, height: 1, background: '#2a2520' }} />
              <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }} transition={{ duration: 0.28 }}
                style={{ display: 'block', width: 22, height: 1, background: '#2a2520' }} />
            </button>
          )}
        </div>
      </motion.header>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(250,249,247,0.98)', backdropFilter: 'blur(24px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2.5rem' }}
          >
            {LINKS.map(({ label, href }, i) => (
              <motion.a
                key={label} href={href} onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="font-display"
                style={{ fontSize: 'clamp(2rem, 10vw, 3rem)', fontWeight: 300, fontStyle: 'italic', color: 'rgba(42,37,32,0.75)', textDecoration: 'none' }}
              >
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
