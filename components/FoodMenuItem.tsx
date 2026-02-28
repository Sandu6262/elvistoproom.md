import { MenuItem } from '@/data/food';

export default function FoodMenuItem({ item }: { item: MenuItem }) {
  return (
    <div className="menu-item">
      {item.tag && <div className="menu-tag">{item.tag}</div>}
      <div className="menu-item-header">
        <p className="menu-item-name">{item.name}</p>
        <p className="menu-item-price">{item.price}</p>
      </div>
      <p className="menu-item-desc">{item.desc}</p>
    </div>
  );
}
