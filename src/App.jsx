import ShaderBg from './components/ShaderBg';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesScroll from './components/ServicesScroll';
import Services from './components/Services';
import Galerie from './components/Galerie';
import Contact from './components/Contact';

export default function App() {
  return (
    <div style={{ position: 'relative', color: '#2a2520' }}>
      <ShaderBg />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        <Hero />
        <ServicesScroll />
        <Services />
        <Galerie />
        <Contact />
      </div>
    </div>
  );
}
