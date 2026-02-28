'use client';

import { useRef, useState } from 'react';
import RevealWrapper from './RevealWrapper';

export default function About() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <section id="about" style={{ padding: '7rem 4rem' }}>
      <RevealWrapper className="about">
        <div className="about-visual">
          <div className="about-box main">
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              onCanPlay={() => setVideoLoaded(true)}
              onError={() => setVideoLoaded(false)}
            >
              <source src="/animatin-beer.mp4" type="video/mp4" />
            </video>
            {!videoLoaded && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--mid)',
                  gap: '1rem',
                }}
              >
                <div style={{ fontSize: '4rem', opacity: 0.15 }}>🍺</div>
                <p
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    textAlign: 'center',
                    padding: '0 2rem',
                  }}
                >
                  Animație 3D
                  <br />
                  Beer
                </p>
              </div>
            )}
          </div>
          <div className="about-box accent">
            TAPROOM
            <br />
            SINCE
            <br />
            2020
          </div>
        </div>

        <div className="about-text">
          <p className="section-label">Povestea noastră</p>
          <h2 className="section-title">
            Bere cu
            <br />
            suflet
          </h2>
          <div className="divider" />
          <p>
            ELVIS Craft Brewery Taproom este locul unde pasiunea pentru berea artizanală se întâlnește cu atmosfera
            caldă a unui taproom autentic. Fiecare bere este elaborată cu grijă, folosind ingrediente selectate și
            tehnici de fabricare tradiționale.
          </p>
          <p>
            Vino să descoperi o lume de arome — de la lageruri crispy la IPA-uri intense, stout-uri catifelate și beri
            cu fructe de sezon. La noi, fiecare pahar spune o poveste.
          </p>
          <div className="about-stats">
            <div className="stat">
              <div className="stat-num">16+</div>
              <div className="stat-label">Beri la robinet</div>
            </div>
            <div className="stat">
              <div className="stat-num">100%</div>
              <div className="stat-label">Craft &amp; Local</div>
            </div>
            <div className="stat">
              <div className="stat-num">4★</div>
              <div className="stat-label">Rating mediu</div>
            </div>
            <div className="stat">
              <div className="stat-num">∞</div>
              <div className="stat-label">Bună dispoziție</div>
            </div>
          </div>
        </div>
      </RevealWrapper>
    </section>
  );
}
