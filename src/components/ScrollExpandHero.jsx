import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const ScrollExpandHero = ({
  mediaSrc,
  bgImageSrc,
  title,
  subtitle,
  scrollToExpand,
  children,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState(false);
  const [touchStartY, setTouchStartY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setScrollProgress(0);
    setShowContent(false);
    setMediaFullyExpanded(false);
  }, []);

  useEffect(() => {
    const handleWheel = (e) => {
      if (mediaFullyExpanded && e.deltaY < 0 && window.scrollY <= 5) {
        setMediaFullyExpanded(false);
        e.preventDefault();
      } else if (!mediaFullyExpanded) {
        e.preventDefault();
        const scrollDelta = e.deltaY * 0.0009;
        const newProgress = Math.min(Math.max(scrollProgress + scrollDelta, 0), 1);
        setScrollProgress(newProgress);
        if (newProgress >= 1) { setMediaFullyExpanded(true); setShowContent(true); }
        else if (newProgress < 0.75) setShowContent(false);
      }
    };

    const handleTouchStart = (e) => setTouchStartY(e.touches[0].clientY);

    const handleTouchMove = (e) => {
      if (!touchStartY) return;
      const deltaY = touchStartY - e.touches[0].clientY;
      if (mediaFullyExpanded && deltaY < -20 && window.scrollY <= 5) {
        setMediaFullyExpanded(false);
        e.preventDefault();
      } else if (!mediaFullyExpanded) {
        e.preventDefault();
        const scrollFactor = deltaY < 0 ? 0.008 : 0.005;
        const newProgress = Math.min(Math.max(scrollProgress + deltaY * scrollFactor, 0), 1);
        setScrollProgress(newProgress);
        if (newProgress >= 1) { setMediaFullyExpanded(true); setShowContent(true); }
        else if (newProgress < 0.75) setShowContent(false);
        setTouchStartY(e.touches[0].clientY);
      }
    };

    const handleTouchEnd = () => setTouchStartY(0);
    const handleScroll = () => { if (!mediaFullyExpanded) window.scrollTo(0, 0); };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [scrollProgress, mediaFullyExpanded, touchStartY]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const mediaWidth  = 300 + scrollProgress * (isMobile ? 650 : 1250);
  const mediaHeight = 400 + scrollProgress * (isMobile ? 200 : 400);
  const textShift   = scrollProgress * (isMobile ? 180 : 150);

  const firstWord = title ? title.split(' ')[0] : '';
  const restTitle = title ? title.split(' ').slice(1).join(' ') : '';

  return (
    <div id="accueil" style={{ overflowX: 'hidden' }}>
      <section style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', minHeight: '100dvh' }}>
        <div style={{ position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100dvh' }}>

          {/* Fond qui disparaît en scrollant */}
          <motion.div
            style={{ position: 'absolute', inset: 0, zIndex: 0, height: '100%' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 - scrollProgress }}
            transition={{ duration: 0.1 }}
          >
            <img src={bgImageSrc} alt="" style={{ width: '100vw', height: '100vh', objectFit: 'cover', objectPosition: 'center' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.08)' }} />
          </motion.div>

          {/* Conteneur principal */}
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', position: 'relative', zIndex: 10, maxWidth: 1280, margin: '0 auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100dvh', position: 'relative' }}>

              {/* Image qui s'expand */}
              <div style={{
                position: 'absolute', zIndex: 0, top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: `${mediaWidth}px`, height: `${mediaHeight}px`,
                maxWidth: '95vw', maxHeight: '85vh',
                boxShadow: '0 0 50px rgba(0,0,0,0.25)',
                borderRadius: `${(1 - scrollProgress) * 28}px`,
                overflow: 'hidden',
                transition: 'none',
              }}>
                <img src={mediaSrc} alt="Yaoyao Institut" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <motion.div
                  style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)', borderRadius: 'inherit' }}
                  animate={{ opacity: 0.7 - scrollProgress * 0.4 }}
                  transition={{ duration: 0.2 }}
                />
              </div>

              {/* Texte "scroll to expand" */}
              {scrollToExpand && (
                <div style={{ position: 'relative', zIndex: 10, marginTop: '0', textAlign: 'center' }}>
                  <p className="font-body" style={{
                    fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.5)',
                    transform: `translateX(${textShift}vw)`,
                    transition: 'none',
                    marginTop: `calc(${mediaHeight / 2}px + 1.5rem)`,
                  }}>
                    {scrollToExpand}
                  </p>
                </div>
              )}

              {/* Titre en deux parties qui s'écartent */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '0.25rem', width: '100%', position: 'relative', zIndex: 10 }}>
                <h1 className="font-script"
                  style={{
                    fontSize: 'clamp(4rem, 16vw, 9rem)', color: '#fff', lineHeight: 0.9,
                    textShadow: '0 4px 24px rgba(0,0,0,0.3)',
                    transform: `translateX(-${textShift}vw)`,
                    transition: 'none',
                  }}
                >
                  {firstWord}
                </h1>
                {restTitle && (
                  <h1 className="font-script"
                    style={{
                      fontSize: 'clamp(4rem, 16vw, 9rem)', color: '#fff', lineHeight: 0.9,
                      textShadow: '0 4px 24px rgba(0,0,0,0.3)',
                      transform: `translateX(${textShift}vw)`,
                      transition: 'none',
                    }}
                  >
                    {restTitle}
                  </h1>
                )}
                {subtitle && (
                  <p className="font-display"
                    style={{
                      fontSize: 'clamp(0.95rem, 2.5vw, 1.35rem)', fontWeight: 300, fontStyle: 'italic',
                      color: 'rgba(255,255,255,0.70)', letterSpacing: '0.06em', marginTop: '1rem',
                      transform: `translateX(${textShift}vw)`,
                      transition: 'none',
                    }}
                  >
                    {subtitle}
                  </p>
                )}
              </div>

            </div>

            {/* Contenu après expansion */}
            <motion.section
              style={{ width: '100%', padding: '0' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: showContent ? 1 : 0 }}
              transition={{ duration: 0.7 }}
            >
              {children}
            </motion.section>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScrollExpandHero;
