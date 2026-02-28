import { Beer } from '@/data/beers';

export default function BeerCard({ beer }: { beer: Beer }) {
  return (
    <div className="beer-card">
      <span className="beer-number">{beer.number}</span>
      <p className="beer-type">{beer.type}</p>
      <h3 className="beer-name">{beer.name}</h3>
      <p className="beer-desc">{beer.desc}</p>
      <div className="beer-meta">
        <span className="beer-abv">{beer.abv}</span>
        <span className="beer-ibu">{beer.ibu}</span>
        <span className="beer-price">{beer.price}</span>
      </div>
    </div>
  );
}
