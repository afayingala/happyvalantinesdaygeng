import React from 'react';

export default function ValentineSection() {
  const valentineVideos = [
    {
      id: 1,
      video: "/ayuk and afa v1.mp4",
      alt: "Valentine moment 1"
    },
  ];

  return (
    <div className="valentine-section">
      <h2 className="section-title">
        More <span className="accent">Moments</span>
      </h2>

      <h3 className="section-title" style={{ fontSize: '28px', marginTop: '-40px' }}>
        Happy Valentine's Day! Sweetheart
      </h3>

      <p className="section-subtitle">
       Ayuk what were you singing like this😂
      </p>

      <div className="valentine-grid">
        {valentineVideos.map((video) => (
          <div key={video.id} className="valentine-card">
            <video
              src={video.video}
              controls
              className="w-full rounded-2xl shadow-xl"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
