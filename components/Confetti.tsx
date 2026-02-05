'use client';

import { useEffect, useState } from 'react';

const COLORS = ['#ef4444', '#f472b6', '#f97316', '#f59e0b', '#fb7185'];

export default function Confetti({ count = 28 }: { count?: number }) {
  const [pieces, setPieces] = useState<Array<{ left: number; delay: number; color: string }>>([]);

  useEffect(() => {
    const generated = Array.from({ length: count }).map(() => ({
      left: Math.random() * 100,
      delay: Math.random() * 800,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
    setPieces(generated);

    const cleanup = setTimeout(() => setPieces([]), 2600);
    return () => clearTimeout(cleanup);
  }, [count]);

  return (
    <>
      {pieces.map((p, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{ left: `${p.left}vw`, background: p.color, animationDelay: `${p.delay}ms` }}
        />
      ))}
    </>
  );
}
