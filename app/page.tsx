 'use client';

import { useState, useRef, useEffect } from 'react';
import Balloon from '@/components/Balloon';
import Confetti from '@/components/Confetti';

export default function Home() {
  const [showBalloons, setShowBalloons] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const yesButtonRef = useRef<HTMLButtonElement>(null);
  const controlsRef = useRef<HTMLDivElement | null>(null);

  // Move the No button to a random point on the viewport, far from the cursor
  const handleNoHover = (e?: MouseEvent | any) => {
    const buttonW = 160;
    const buttonH = 60;
    const mouseX = e?.clientX ?? window.innerWidth / 2;
    const mouseY = e?.clientY ?? window.innerHeight / 2;

    // choose a random point at least `minDistance` away from the cursor
    const minDistance = Math.min(900, Math.max(window.innerWidth, window.innerHeight) * 0.7);
    const maxAttempts = 30;
    let nextX = 0;
    let nextY = 0;

    for (let i = 0; i < maxAttempts; i++) {
      nextX = Math.floor(Math.random() * (window.innerWidth - buttonW));
      nextY = Math.floor(Math.random() * (window.innerHeight - buttonH));
      const dx = nextX + buttonW / 2 - mouseX;
      const dy = nextY + buttonH / 2 - mouseY;
      if (dx * dx + dy * dy >= minDistance * minDistance) break;
    }

    // clamp to viewport
    nextX = Math.max(8, Math.min(window.innerWidth - buttonW - 8, nextX));
    nextY = Math.max(8, Math.min(window.innerHeight - buttonH - 8, nextY));

    setNoButtonPos({ x: nextX, y: nextY });
  };

  // Initialize No button beside the Yes button on first render
  useEffect(() => {
    const placeBesideYes = () => {
      const yesEl = yesButtonRef.current;
      const buttonW = 160;
      const buttonH = 60;
      const gap = 12;
      if (!yesEl) {
        // fallback to center-right
        const initialX = Math.round(window.innerWidth * 0.7);
        const initialY = Math.round(window.innerHeight * 0.45);
        setNoButtonPos({ x: Math.max(8, Math.min(window.innerWidth - buttonW - 8, initialX)), y: Math.max(8, Math.min(window.innerHeight - buttonH - 8, initialY)) });
        return;
      }

      const rect = yesEl.getBoundingClientRect();
      let left = Math.round(rect.right + gap);
      let top = Math.round(rect.top + (rect.height - buttonH) / 2);

      // If there's no room to the right, place to the left of the Yes button
      if (left + buttonW > window.innerWidth - 8) {
        left = Math.round(rect.left - gap - buttonW);
      }

      // clamp to viewport
      left = Math.max(8, Math.min(window.innerWidth - buttonW - 8, left));
      top = Math.max(8, Math.min(window.innerHeight - buttonH - 8, top));

      setNoButtonPos({ x: left, y: top });
    };

    const raf = requestAnimationFrame(placeBesideYes);
    return () => cancelAnimationFrame(raf);
  }, []);

  const [showConfetti, setShowConfetti] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const handleYes = () => {
    setShowBalloons(true);
    setShowConfetti(true);
    // delay the modal so balloons/confetti start first and the message appears gracefully
    setTimeout(() => setShowMessage(true), 800);
    setTimeout(() => setShowBalloons(false), 5000);
    setTimeout(() => setShowConfetti(false), 2600);
  };

  return (
    <div className="page">
      <div className="absolute bg-blob-1 blob" />
      <div className="absolute bg-blob-2 blob delay" />

      {showBalloons && (
        <>
          {Array.from({ length: 100 }).map((_, i) => (
            <Balloon key={i} color={Math.random() > 0.5 ? 'red' : 'pink'} delay={Math.random() * 2} />
          ))}
        </>
      )}

      {showConfetti && <Confetti />}

      <div className="center">
        <h1 className="kris">CHRISTABEL CYRACUS</h1>
        <h1 className="heading">Will you be my</h1>
        <h2 className="subheading">Valentine?</h2>

        <div className="controls" ref={controlsRef} style={{ position: 'relative' }}>
          <button ref={yesButtonRef} onClick={handleYes} className="btn btn-yes">Yes ❤️</button>

          <span
            className="no-wrap"
            style={{
              position: 'fixed',
              left: `${noButtonPos.x}px`,
              top: `${noButtonPos.y}px`,
              zIndex: 30,
              transition: 'left 0.6s cubic-bezier(.2,.9,.2,1), top 0.6s cubic-bezier(.2,.9,.2,1)',
            }}
          >
            <button
              ref={noButtonRef}
              onMouseEnter={(e) => handleNoHover(e)}
              onClick={(e) => handleNoHover(e)}
              className="btn btn-no"
            >
              No 🏃
            </button>
          </span>
        </div>

        <div className="decor">
          <span className="emoji">💕</span>
          <span className="emoji">💝</span>
          <span className="emoji">💖</span>
          <span className="emoji">💗</span>
          <span className="emoji">💓</span>
        </div>
      </div>
      {showMessage && (
        <div
          className="modal-overlay"
          onClick={() => setShowMessage(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowMessage(false)}>✕</button>
            <div className="modal-content">
              <p>Happy Valentine’s Day, my love ❤️</p>
              <p>Every day with you feels like a blessing I never knew I needed. You bring peace to my heart, laughter to my soul, and meaning to my world. Loving you comes so naturally, and choosing you is the easiest decision I make every single day. Thank you for being my safe place, my joy, and my forever person. I love you Christabel more than words can ever fully say 💕</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
