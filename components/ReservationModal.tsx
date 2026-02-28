'use client';

import { useEffect, useRef, useState } from 'react';
import { useModal } from '@/context/ModalContext';

const FIELDS = ['r-name', 'r-phone', 'r-date', 'r-time', 'r-guests'] as const;
type FieldId = (typeof FIELDS)[number];

export default function ReservationModal() {
  const { isOpen, closeModal } = useModal();
  const [errors, setErrors] = useState<Record<FieldId, boolean>>({
    'r-name': false,
    'r-phone': false,
    'r-date': false,
    'r-time': false,
    'r-guests': false,
  });
  const [success, setSuccess] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLSelectElement>(null);
  const guestsRef = useRef<HTMLSelectElement>(null);
  const notesRef = useRef<HTMLTextAreaElement>(null);

  // Set today as min date and default date when modal opens
  useEffect(() => {
    if (isOpen && dateRef.current) {
      const today = new Date().toISOString().split('T')[0];
      dateRef.current.min = today;
      if (!dateRef.current.value) {
        dateRef.current.value = today;
      }
    }
  }, [isOpen]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeModal]);

  const getRef = (id: FieldId) => {
    const map: Record<FieldId, React.RefObject<HTMLInputElement | HTMLSelectElement | null>> = {
      'r-name': nameRef,
      'r-phone': phoneRef,
      'r-date': dateRef,
      'r-time': timeRef,
      'r-guests': guestsRef,
    };
    return map[id];
  };

  const handleSubmit = () => {
    const newErrors = {} as Record<FieldId, boolean>;
    let valid = true;
    FIELDS.forEach((id) => {
      const el = getRef(id).current;
      if (!el || !el.value.trim()) {
        newErrors[id] = true;
        valid = false;
      } else {
        newErrors[id] = false;
      }
    });
    setErrors(newErrors);
    if (!valid) {
      setTimeout(() => setErrors({ 'r-name': false, 'r-phone': false, 'r-date': false, 'r-time': false, 'r-guests': false }), 2000);
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      if (nameRef.current) nameRef.current.value = '';
      if (phoneRef.current) phoneRef.current.value = '';
      if (dateRef.current) dateRef.current.value = '';
      if (timeRef.current) timeRef.current.value = '';
      if (guestsRef.current) guestsRef.current.value = '';
      if (notesRef.current) notesRef.current.value = '';
      closeModal();
    }, 4000);
  };

  return (
    <div
      className={`modal-overlay${isOpen ? ' open' : ''}`}
      onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
    >
      <div className="modal">
        <button className="modal-close" onClick={closeModal}>✕</button>
        <h2 className="modal-title">Rezervă</h2>
        <p className="modal-sub">O masă la ELVIS Taproom</p>

        {!success ? (
          <div id="reservationForm">
            <div className="form-row">
              <div className="form-group">
                <label>Nume complet</label>
                <input
                  ref={nameRef}
                  type="text"
                  placeholder="Ion Popescu"
                  className={errors['r-name'] ? 'field-error' : ''}
                />
              </div>
              <div className="form-group">
                <label>Telefon</label>
                <input
                  ref={phoneRef}
                  type="tel"
                  placeholder="+373 69 XXX XXX"
                  className={errors['r-phone'] ? 'field-error' : ''}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Data</label>
                <input
                  ref={dateRef}
                  type="date"
                  className={errors['r-date'] ? 'field-error' : ''}
                />
              </div>
              <div className="form-group">
                <label>Ora</label>
                <select
                  ref={timeRef}
                  className={errors['r-time'] ? 'field-error' : ''}
                >
                  <option value="">Selectează ora</option>
                  {['14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30',
                    '18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30','22:00'].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Număr persoane</label>
              <select
                ref={guestsRef}
                className={errors['r-guests'] ? 'field-error' : ''}
              >
                <option value="">Câte persoane?</option>
                <option>1 persoană</option>
                <option>2 persoane</option>
                <option>3 persoane</option>
                <option>4 persoane</option>
                <option>5 persoane</option>
                <option>6 persoane</option>
                <option>7–10 persoane</option>
                <option>Grup mare (10+)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Ocazie specială sau mențiuni</label>
              <textarea
                ref={notesRef}
                placeholder="Zi de naștere, alergii alimentare, cereri speciale..."
              />
            </div>
            <button className="form-submit" onClick={handleSubmit}>
              Confirmă Rezervarea
            </button>
          </div>
        ) : (
          <div className="form-success">
            <div className="checkmark">🍺</div>
            <h3>Rezervat cu Succes!</h3>
            <p>
              Te așteptăm la ELVIS Taproom.
              <br />
              Vei primi o confirmare pe telefon în scurt timp.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
