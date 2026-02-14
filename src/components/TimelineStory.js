import React from 'react';

export default function TimelineStory() {
  const stories = [
    {
      id: 1,
      chapter: "Chapter 1: The Beginning",
      image: "/firstdiscuss.png",
      text: "Lowkey I was confused when you texted me after telling me how you are not going to listen to the rest of my vn I was like merdeeeeeee",
      reverse: false
      
    },
    {
      id: 2,
      image: "/AAcimfest.jpg",
      text: "First time we ever met in person, i was sooo surprised that you were pulling up and did not tell me yoooooo. Mehnnn i was so happy to see you i was lowkey scared because why does this stranger make me so happy😂, Quite literarily clung to you the whole night, Beautiful experience",
      reverse: true,
      polaroid: true
    },
    {
      id: 3,
      text: "My clingy ass that day even though you were working😂. I just wanted to be in physical contact with you not going to lieee😂",
      image: "/working.jpg",
      
      reverse: false,
      polaroid: true,
      pinkFrame: true
    },
    {
      id: 4,
      chapter: "Chapter 2: The real collapsing in love 😂",
      image: "/4hours.png",
      text: "What have we been saying for 4 hours?😂. At this point eh otilo i was goneeee. taking to you makes things make a little more sense 💖 ",
      reverse: true
    },
    {
      id: 3,
      text: "The way i am normarlly shy durring these VCs eh oh chim but you made me comfortable enough to actually vc you Ws in da chattttt.You were gaming this day and that ya sasse man was around 😂",
      image: "/vc.png",
      reverse: false,
      polaroid: true,
      pinkFrame: true
    },
    {
      id: 4,
      chapter: "",
      image: "/ayuk and afap1.jpeg",
      text: "My favorite picture of us at  the moment .You pulled up to support me in an endeavour that felt heavy, we love a man that come with a solution😍. Little did they know they would start dating the next day. Every moment with you feels like the beginning of something beautiful. I thank God we crossed paths💖",
      reverse: true
    },
  ];

  return (
    <div>
      <h2 className="section-title">
        Our <span className="accent">Story</span>
      </h2>
      
      <div className="timeline-container">
        <h3 className="section-title" style={{ fontSize: '36px' }}>
          How It <span className="accent">Started</span>
        </h3>
        <p className="section-subtitle">very intresting</p>

        {stories.map((story) => (
          <div 
            key={story.id} 
            className={`timeline-story ${story.reverse ? 'reverse' : ''}`}
          >
            <div className={`story-image ${story.polaroid ? 'polaroid' : ''} ${story.pinkFrame ? 'pink-frame' : ''}`}>
              <img src={story.image} alt={story.chapter || 'Story moment'} />
            </div>
            <div className="story-content">
              {story.chapter && (
                <div className="story-chapter">{story.chapter}</div>
              )}
              {story.text && (
                <p className="story-text" style={story.reverse ? { textAlign: 'right' } : {}}>
                  {story.text}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
