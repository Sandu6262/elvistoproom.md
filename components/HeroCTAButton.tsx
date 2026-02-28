'use client';

import { useModal } from '@/context/ModalContext';

export default function HeroCTAButton() {
  const { openModal } = useModal();
  return (
    <button className="btn-hero-reserve" onClick={openModal}>
      Rezervă Masă
    </button>
  );
}
