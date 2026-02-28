export default function Footer() {
  return (
    <footer id="contact">
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="#" className="nav-logo">ELVIS</a>
          <p className="footer-tagline">
            Craft Brewery &amp; Taproom. Bere artizanală cu suflet, muzică bună și oameni faini.
          </p>
        </div>
        <div>
          <p className="footer-heading">Navigare</p>
          <ul className="footer-links">
            <li><a href="#about">Despre noi</a></li>
            <li><a href="#beers">Beri</a></li>
            <li><a href="#food">Meniu food</a></li>
            <li><a href="#events">Evenimente</a></li>
          </ul>
        </div>
        <div>
          <p className="footer-heading">Orar</p>
          <div className="footer-info">
            Luni–Joi: 14:00–24:00<br />
            Vineri: 14:00–02:00<br />
            Sâmbătă: 12:00–02:00<br />
            Duminică: 12:00–22:00
          </div>
        </div>
        <div>
          <p className="footer-heading">Contact</p>
          <div className="footer-info">
            📍 Adresa Ta, Oraș<br />
            📞 +40 7XX XXX XXX<br />
            ✉ hello@elvistaproom.ro
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">© 2026 ELVIS Craft Brewery Taproom. Toate drepturile rezervate.</p>
        <div className="social-links">
          <a href="https://instagram.com/elvis_taproom" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="#">Facebook</a>
        </div>
      </div>
    </footer>
  );
}
