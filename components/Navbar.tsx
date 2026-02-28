'use client';

import { useModal } from '@/context/ModalContext';

export default function Navbar() {
  const { openModal } = useModal();

  return (
    <nav>
      <a href="#" className="nav-logo">ELVIS</a>
      <ul className="nav-links">
        <li><a href="#beers">Beri</a></li>
        <li><a href="#food">Meniu</a></li>
        <li><a href="#events">Evenimente</a></li>
        <li><a href="#contact">Contact</a></li>
        <li>
          <button className="nav-reserve-btn" onClick={openModal}>
            Rezervă Masă
          </button>
        </li>
      </ul>
    </nav>
  );
}
