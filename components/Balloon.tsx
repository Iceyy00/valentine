'use client';

import { useEffect, useState } from 'react';

interface BalloonProps {
  color: 'red' | 'pink';
  delay: number;
}

export default function Balloon({ color, delay }: BalloonProps) {
  const [x, setX] = useState(0);

  useEffect(() => {
    const startX = Math.random() * Math.max(0, window.innerWidth - 40);
    setX(startX);
  }, []);

  const bg = color === 'red' ? '#ef4444' : '#f472b6';

  return (
    <div
      className="balloon float"
      style={{
        left: `${x}px`,
        bottom: `-60px`,
        animationDelay: `${delay}s`,
      }}
    >
      <div className="balloon-shape" style={{ background: bg }}>
        <div style={{ position: 'absolute', top: 4, left: 4, width: 6, height: 6, background: 'rgba(255,255,255,0.75)', borderRadius: 6 }} />
      </div>
      <div className="balloon-string" />
    </div>
  );
}
