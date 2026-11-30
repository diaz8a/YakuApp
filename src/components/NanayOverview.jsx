import { useState } from 'react';
import { NANAY_IMAGES } from '../data/nanayData';
import { AlertCircle, Eye, ExternalLink, Image as ImageIcon, MapPin, Sparkles } from 'lucide-react';

export default function NanayOverview() {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [activeModalImage, setActiveModalImage] = useState(null);

  const categories = ['Todas', 'Ecosistema', 'Uso Comunitario', 'Amenaza'];

  const filteredImages = selectedCategory === 'Todas'
    ? NANAY_IMAGES
    : NANAY_IMAGES.filter(img => 
        selectedCategory === 'Ecosistema' 
          ? img.category === 'Ecosistema' || img.category === 'Área Natural Protegida'
          : selectedCategory === 'Uso Comunitario'
          ? img.category === 'Uso Comunitario y Recreativo' || img.category === 'Transporte y Poblaciones'
          : img.category === 'Amenaza Crítica' || img.category === 'Impacto Urbano'
      );

  return (
    <section id="diagnostico" className="section-container">
      <div className="section-header">
        <span className="section-tag">Contexto Ambiental de Loreto</span>
        <h2 className="section-title">El Ecosistema Único del Río Nanay</h2>
        <p className="section-subtitle">
          El río Nanay es uno de los pocos ríos de <em>aguas negras</em> ("blackwater") de la cuenca amazónica. Sus aguas oscuras, producto de la descomposición de materia orgánica vegetal en suelos de arena blanca, albergan una de las mayores diversidades de peces de agua dulce y protegen la Reserva Nacional Allpahuayo Mishana.
        </p>
      </div>

      {/* The 3 Threats Grid */}
      <div className="threats-grid">
        <div className="threat-card critical-border">
          <div className="threat-tag tag-critical">Amenaza Crítica N° 1</div>
          <h3 className="threat-title">Dragas y Minería Aurífera Ilegal</h3>
          <p className="threat-desc">
            En la cuenca alta (Pucaurco, Diamante Azul), embarcaciones artesanales clandestinas utilizan motores diésel de alta potencia para succionar el lecho del río. Utilizan <strong>mercurio líquido</strong> para aglomerar el oro aluvial, arrojando metilmercurio directamente al caudal, el cual se bioacumula en la cadena alimenticia de peces y pobladores.
          </p>
          <div className="threat-footer">
            <span className="threat-metric">8x superior a norma ECA-Agua</span>
          </div>
        </div>

        <div className="threat-card high-border">
          <div className="threat-tag tag-high">Amenaza N° 2</div>
          <h3 className="threat-title">Aguas Residuales e Hidrocarburos</h3>
          <p className="threat-desc">
            En los puertos comerciales de <strong>Bellavista Nanay</strong> y embarcaderos ribereños, botes a motor (peke-pekes) y talleres descargan aceites usados, combustibles y vísceras directamente al agua, sumado a las descargas directas de desagües domiciliarios no tratados de la ciudad de Iquitos.
          </p>
          <div className="threat-footer">
            <span className="threat-metric">Coliformes fecales elevados</span>
          </div>
        </div>

        <div className="threat-card warning-border">
          <div className="threat-tag tag-warning">Amenaza N° 3</div>
          <h3 className="threat-title">Contaminación por Plásticos y Turismo</h3>
          <p className="threat-desc">
            Durante la temporada de vaciante (junio a noviembre), las playas de <strong>Santa Clara y Pampachica</strong> reciben miles de bañistas. Toneladas de plásticos de un solo uso, envases de tecnopor y botellas de cerveza quedan abandonadas, descomponiéndose en microplásticos letales para la fauna dulceacuícola.
          </p>
          <div className="threat-footer">
            <span className="threat-metric">Riesgo a captación Sedaloreto</span>
          </div>
        </div>
      </div>

      {/* Real Images Gallery Section */}
      <div className="gallery-section">
        <div className="gallery-header">
          <div>
            <div className="gallery-badge">
              <ImageIcon size={16} />
              <span>Registro Fotográfico Real</span>
            </div>
            <h3 className="gallery-title">Galería del Río Nanay y Zonas de Impacto</h3>
            <p className="gallery-subtitle">
              Fotografías reales documentadas de la cuenca del Nanay, sus comunidades y las evidencias de la explotación minera en la Amazonía peruana.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="gallery-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Image Grid */}
        <div className="images-grid">
          {filteredImages.map(img => (
            <div 
              key={img.id} 
              className="image-card"
              onClick={() => setActiveModalImage(img)}
            >
              <div className="image-wrapper">
                <img 
                  src={img.url} 
                  alt={img.title} 
                  loading="lazy"
                  className="real-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                <div className="image-overlay">
                  <div className="overlay-badge">
                    <Eye size={14} />
                    <span>Ver detalle</span>
                  </div>
                </div>
              </div>

              <div className="image-details">
                <div className="image-meta">
                  <span className="image-cat-badge">{img.category}</span>
                  <span className="image-location">
                    <MapPin size={12} />
                    {img.location}
                  </span>
                </div>
                <h4 className="image-title">{img.title}</h4>
                <p className="image-caption">{img.description}</p>
                <div className="image-credit-box">
                  <span className="credit-label">Fuente:</span>
                  <span className="credit-value">{img.credits}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Modal Lightbox */}
      {activeModalImage && (
        <div className="modal-backdrop" onClick={() => setActiveModalImage(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <button 
              className="modal-close"
              onClick={() => setActiveModalImage(null)}
              aria-label="Cerrar modal"
            >
              &times;
            </button>
            <div className="modal-body">
              <div className="modal-img-container">
                <img 
                  src={activeModalImage.url} 
                  alt={activeModalImage.title}
                  className="modal-img" 
                />
              </div>
              <div className="modal-info">
                <span className="modal-badge">{activeModalImage.category}</span>
                <h3 className="modal-title">{activeModalImage.title}</h3>
                <p className="modal-location">
                  <MapPin size={16} /> {activeModalImage.location}
                </p>
                <p className="modal-desc">{activeModalImage.description}</p>
                <div className="modal-credits">
                  <strong>Créditos y Licencia:</strong> {activeModalImage.credits}
                </div>
                <a 
                  href={activeModalImage.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-modal-open"
                >
                  <ExternalLink size={16} />
                  <span>Ver imagen original en alta resolución</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
