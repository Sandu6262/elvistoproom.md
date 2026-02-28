import { beers } from '@/data/beers';
import BeerCard from './BeerCard';
import RevealWrapper from './RevealWrapper';

export default function BeersSection() {
  return (
    <section id="beers" className="beers-section">
      <RevealWrapper className="beers-header">
        <div>
          <p className="section-label">La robinet azi</p>
          <h2 className="section-title">
            Beri
            <br />
            Craft
          </h2>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', maxWidth: '300px', textAlign: 'right' }}>
          Selecția noastră se schimbă des. Vino să descoperi ce e proaspăt la robinet.
        </p>
      </RevealWrapper>

      <RevealWrapper className="beers-grid">
        {beers.map((beer) => (
          <BeerCard key={beer.id} beer={beer} />
        ))}
      </RevealWrapper>
    </section>
  );
}
