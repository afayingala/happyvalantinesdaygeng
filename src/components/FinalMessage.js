import React from 'react';
import { Heart } from 'lucide-react';

export default function FinalMessage() {
  return (
    <div className="final-message">
      <Heart className="final-heart" fill="#ff6b8a" />
      <h2 className="final-title">Happy Valentine's Day</h2>
      <p className="final-date">FEBRUARY 14 2026 • ♥</p>
    </div>
  );
}
