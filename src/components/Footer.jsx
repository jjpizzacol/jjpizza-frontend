import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = '+573182126305';
  const whatsappMessage = 'Hola! Me gustaría hacer un pedido';

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">JJ PIZZA 🍕</h3>
            <p className="footer-text">
              Las mejores pizzas de la ciudad, preparadas con ingredientes frescos y mucho amor.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Contacto</h4>
            <ul className="footer-links">
              <li>
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                  📱 WhatsApp 3182126305
                </a>
              </li>
              <li>
                <a href="mailto:jjpizzacol@gmail.com">
                  ✉️ jjpizzacol@gmail.com
                </a>
              </li>
              <li>
                <span>📍 Dirección: Calle 69a #4c-92</span>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Síguenos</h4>
            <ul className="footer-links">
              <li>
                <a href="https://facebook.com/jjpizza" target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://instagram.com/jjpizza" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://tiktok.com/@jjpizza" target="_blank" rel="noopener noreferrer">
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
