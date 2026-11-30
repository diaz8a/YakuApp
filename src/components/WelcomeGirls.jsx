import { useState } from 'react';
import { Sparkles, Heart, Droplets, ArrowRight } from 'lucide-react';

export default function WelcomeGirls() {
  const [greeted, setGreeted] = useState(false);
  const [activeSpeech, setActiveSpeech] = useState(0);

  const messages = [
    "¡Hola! Somos Cameron y Pria 🌿💧 Te damos la bienvenida a YakuApp. Juntas creamos esta plataforma para proteger las aguas de nuestro querido Río Nanay de la minería ilegal y los plásticos.",
    "¿Sabías que el 100% del agua potable de Iquitos proviene de la bocatoma del río Nanay? Por eso cada acción para conservarlo protege la salud de más de medio millón de personas.",
    "¡Explora nuestro mapa interactivo de zonas afectadas abajo para conocer los puntos críticos y descubre cómo sumarte como Guardián del Nanay!"
  ];

  const handleNextMessage = () => {
    setActiveSpeech((prev) => (prev + 1) % messages.length);
  };

  return (
    <div className="welcome-hero-banner">
      {/* Ambient water sparkles and droplets around the welcoming section */}
      <div className="welcome-droplet drop-pos-1"></div>
      <div className="welcome-droplet drop-pos-2"></div>
      <div className="welcome-droplet drop-pos-3"></div>
      <div className="welcome-droplet drop-pos-4"></div>

      <div className="welcome-girls-glass-card">
        {/* Animated Girls Image and Showcase */}
        <div className="girls-showcase-box">
          <div className="girls-image-glow-ring">
            <img 
              src="/cameron_pria_welcome.jpg" 
              alt="Cameron y Pria dando la bienvenida estilo animado" 
              className="girls-anime-img"
              loading="eager"
            />
            {/* Animated Waving Hand Badge */}
            <div className="waving-float-badge" title="¡Hola! Bienvenida/o">
              <span className="waving-hand-emoji">👋</span>
            </div>
            
            {/* Water Droplet Badge */}
            <div className="droplet-float-badge">
              <Droplets size={16} />
            </div>
          </div>

          <div className="girls-identity-pill">
            <span className="name-badge-cameron">✨ Cameron</span>
            <span className="name-badge-separator">&</span>
            <span className="name-badge-pria">✨ Pria</span>
          </div>
          <span className="girls-subtitle-tag">Creadoras • Code Queens Loreto</span>
        </div>

        {/* Welcome Dialogue Bubble */}
        <div className="welcome-dialogue-content">
          <div className="dialogue-header">
            <div className="welcome-pill">
              <Sparkles size={14} className="sparkle-spin" />
              <span>Bienvenida a YakuApp</span>
            </div>
            <div className="dialogue-step-dots">
              {messages.map((_, i) => (
                <span 
                  key={i} 
                  className={`step-dot ${activeSpeech === i ? 'active' : ''}`}
                  onClick={() => setActiveSpeech(i)}
                ></span>
              ))}
            </div>
          </div>

          <h3 className="dialogue-heading">
            ¡Hola! Te damos la bienvenida a nuestra plataforma 🌊
          </h3>

          <p className="dialogue-body-text">
            {messages[activeSpeech]}
          </p>

          <div className="dialogue-actions-bar">
            <button 
              className="btn-next-dialogue" 
              onClick={handleNextMessage}
            >
              <span>{activeSpeech === messages.length - 1 ? 'Volver al primer mensaje' : 'Siguiente mensaje'}</span>
              <ArrowRight size={15} />
            </button>

            <button 
              className={`btn-greet-girls ${greeted ? 'is-greeted' : ''}`}
              onClick={() => setGreeted(true)}
            >
              <Heart size={15} className={greeted ? 'heart-beating' : ''} />
              <span>{greeted ? '¡Bienvenida/o a bordo!' : '¡Hola Cameron y Pria! 👋'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
