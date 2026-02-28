import HeroCTAButton from './HeroCTAButton';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-line" />
      <div className="hero-line" />
      <div className="hero-line" />

      <p className="hero-tag">Craft Brewery &amp; Taproom · Est. 2020</p>
      <h1 className="hero-title">
        <span className="outline">CRAFT</span>
        <span className="gold">ELVIS</span>
        <span className="outline">BEER</span>
      </h1>
      <p className="hero-sub">Bere artizanală · Taproom · Muzică live</p>
      <div className="hero-cta">
        <a href="#beers" className="btn-outline">Vedere Beri</a>
        <a href="#food" className="btn-outline">Meniu Food</a>
        <HeroCTAButton />
      </div>
      <div className="scroll-hint">Scroll</div>
    </section>
  );
}
