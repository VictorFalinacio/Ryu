import { useEffect, useState } from 'react';
import { Palette, Feather, Droplet, PenTool, Sparkles, Layers, MessageCircle, Instagram, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("hashchange", () => {
      window.history.pushState("", document.title, window.location.pathname);
    }, false);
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
          <a href="#hero" className="logo">
            <span className="text-accent">RYU</span> STUDIO
          </a>
          <div className="nav-links">
            <a href="#about">SOBRE</a>
            <a href="#services">SERVIÇOS</a>
            <a href="#gallery">GALERIA</a>
            <a href="#contact">CONTATO</a>
            <a href="#location">LOCAL</a>
          </div>
        </div>
      </nav>

      <section id="hero" className="hero">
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
        <section id="about" className="section text-center">
          <motion.h2
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Sobre o Estúdio
          </motion.h2>
          <motion.p
            className="text-muted"
            style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem', lineHeight: '1.8' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            O Ryu Studio é um ponto de encontro entre a tradição milenar das artes orientais e a estética contemporânea e minimalista. Nossos trabalhos são meticulosamente pensados para fluir com a anatomia do corpo, entregando peças exclusivas que refletem tanto a nossa dedicação à arte de tatuar, quanto a essência única de cada cliente. Acreditamos que a tinta na pele é uma marca projetada para a vida toda.
          </motion.p>
        </section>

        <motion.div
          className="studio-image-wrapper"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <img src="/Studio.jpg" alt="Ryu Studio Interior" className="studio-image" />
        </motion.div>

        <section id="expertise" className="section">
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

        <section id="services" className="section">
          <motion.h2
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Serviços
          </motion.h2>

          <motion.div
            className="features-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div className="feature-card" variants={fadeIn}>
              <PenTool className="feature-icon" />
              <h3 className="feature-title">Trabalhos Exclusivos</h3>
              <p className="feature-desc">Artes desenhadas do zero para o seu corpo, garantindo peças únicas e alinhamento anatômico perfeito.</p>
            </motion.div>

            <motion.div className="feature-card" variants={fadeIn}>
              <Sparkles className="feature-icon" />
              <h3 className="feature-title">Flash Tattoos</h3>
              <p className="feature-desc">Desenhos autorais prontos desenvolvidos por nossos artistas, ideais para quem busca estilo sem complicação.</p>
            </motion.div>

            <motion.div className="feature-card" variants={fadeIn}>
              <Layers className="feature-icon" />
              <h3 className="feature-title">Cover-up</h3>
              <p className="feature-desc">Cobertura experiente e restauração de tatuagens antigas usando técnicas profundas de arte oriental.</p>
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
            {['/um.png', '/2.png', '/3.png', '/4.png', '/5.png', '/6.png'].map((imgSrc, index) => (
              <motion.div key={index} className="gallery-item" variants={fadeIn}>
                <img src={imgSrc} alt={`Tattoo Portfolio ${index + 1}`} className="gallery-img" />
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section id="contact" className="section">
          <motion.h2
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Contato
          </motion.h2>

          <motion.div
            className="features-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.a href="#" className="feature-card" variants={fadeIn}>
              <MessageCircle className="feature-icon" style={{ strokeWidth: 1.5 }} />
              <h3 className="feature-title">WhatsApp</h3>
              <p className="feature-desc">Agendamento de horários, orçamentos rápidos e dúvidas gerais.</p>
            </motion.a>

            <motion.a href="#" className="feature-card" variants={fadeIn}>
              <Instagram className="feature-icon" style={{ strokeWidth: 1.5 }} />
              <h3 className="feature-title">Instagram</h3>
              <p className="feature-desc">Siga para acompanhar os trabalhos diários do estúdio e flashs disponíveis.</p>
            </motion.a>

            <motion.a href="mailto:contato@ryustudio.com.br" className="feature-card" variants={fadeIn}>
              <Mail className="feature-icon" style={{ strokeWidth: 1.5 }} />
              <h3 className="feature-title">E-mail</h3>
              <p className="feature-desc">Para parcerias, orçamentos detalhados de projetos grandes ou imprensa.</p>
            </motion.a>
          </motion.div>
        </section>

        <section id="location" className="section">
          <motion.h2
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Aonde nos encontrar
          </motion.h2>

          <motion.div
            className="location-container"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="map-wrapper">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197500589139!2d-46.66100222464183!3d-23.56133936158223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div className="location-info mt-8 text-center text-muted" style={{ marginTop: '30px' }}>
              <p>Av. Paulista, 1000 - Bela Vista</p>
              <p>São Paulo - SP, 01311-200</p>
            </div>
          </motion.div>
        </section>

        <footer className="footer">
          <p>RYU STUDIO © 2026. Todos os direitos reservados.</p>
        </footer>
      </div>
    </>
  );
}

export default App;
