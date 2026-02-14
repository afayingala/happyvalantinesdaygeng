import React from 'react';

export default function MomentsSection() {
  const moments = [
    {
      id: 1,
      image: "/happy.jpg",
      title: "You were so happy I just had to capture it"
    },
    {
      id: 2,
      image: "/ig.png",
      title: "Talking on every existing app😂"
    },
    {
      id: 2,
      image: "/call log.png",
      title: "To think i really don't pick calls😂"
    },
    
  ];

  return (
    <div>
      <h2 className="section-title">
        Our Little <span className="accent">Moments</span>
      </h2>
      <p className="section-subtitle">Distance core</p>
      
      <div className="moments-grid">
        {moments.map((moment) => (
          <div key={moment.id} className="moment-card">
            <img src={moment.image} alt={moment.title} />
            <div className="moment-overlay">
              <p className="moment-title">{moment.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
