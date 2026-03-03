import { useEffect, useState } from 'react';
import { Palette, Feather, Droplet } from 'lucide-react';
import { motion } from 'framer-motion';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <>
      <nav className={`nav-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">
            <span className="text-accent">RYU</span> STUDIO
          </div>
          <div className="nav-links">
            <a href="#about">SOBRE</a>
            <a href="#services">SERVIÇOS</a>
            <a href="#gallery">GALERIA</a>
            <a href="#contact">CONTATO</a>
          </div>
        </div>
      </nav>

      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="hero-title">
            Ryu Studio
            <div className="hanko-stamp">龍</div>
          </div>
          <div className="hero-subtitle">Tattoo Oriental Moderna</div>
          <button className="btn btn-primary">Agende seu Horário!</button>
        </motion.div>
      </section>

      <div className="container">
        <section id="services" className="section">
          <motion.h2
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Nosso forte
          </motion.h2>

          <motion.div
            className="features-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div className="feature-card" variants={fadeIn}>
              <Palette className="feature-icon" />
              <h3 className="feature-title">Tradição</h3>
              <p className="feature-desc">Com raízes fortes em Irezumi e artes orientais, criadas com precisão.</p>
            </motion.div>

            <motion.div className="feature-card" variants={fadeIn}>
              <Feather className="feature-icon" />
              <h3 className="feature-title">Modernidade</h3>
              <p className="feature-desc">Misturando costumes antigos com estilo minimalista contemporâneo.</p>
            </motion.div>

            <motion.div className="feature-card" variants={fadeIn}>
              <Droplet className="feature-icon" />
              <h3 className="feature-title">Tintas</h3>
              <p className="feature-desc">As melhores tintas orgânicas e veganas feitas para durar.</p>
            </motion.div>
          </motion.div>
        </section>

        <section id="gallery" className="section">
          <motion.h2
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Galeria
          </motion.h2>
          <motion.div
            className="gallery-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <motion.div key={item} className="gallery-item" variants={fadeIn}>
                <span className="gallery-placeholder">龍</span>
              </motion.div>
            ))}
          </motion.div>
          <div className="text-center mt-8" style={{ marginTop: '40px' }}>
            <button className="btn">Ver Arquitetura</button>
          </div>
        </section>

        <footer id="contact" className="footer">
          <p>RYU STUDIO © 2026. Todos os direitos reservados.</p>
        </footer>
      </div>
    </>
  );
}

export default App;
