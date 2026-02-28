'use client';

import { useState } from 'react';
import { foodCategories } from '@/data/food';
import FoodMenuItem from './FoodMenuItem';
import RevealWrapper from './RevealWrapper';

export default function FoodSection() {
  const [activeTab, setActiveTab] = useState('starters');

  const activeCategory = foodCategories.find((c) => c.id === activeTab);

  return (
    <section id="food" style={{ padding: '7rem 4rem' }}>
      <RevealWrapper className="food-section">
        <p className="section-label">Meniu</p>
        <h2 className="section-title">Kitchen</h2>

        <div className="menu-tabs">
          {foodCategories.map((cat) => (
            <button
              key={cat.id}
              className={`tab${activeTab === cat.id ? ' active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {activeCategory && (
          <div className="menu-panel active">
            <div className="menu-items">
              {activeCategory.items.map((item, i) => (
                <FoodMenuItem key={i} item={item} />
              ))}
            </div>
            {activeCategory.note && (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '1.5rem', padding: '0 0.5rem' }}>
                {activeCategory.note}
              </p>
            )}
          </div>
        )}
      </RevealWrapper>
    </section>
  );
}
