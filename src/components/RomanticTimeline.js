import React, { useState } from 'react';
import HeroSection from './HeroSection';
import MomentsSection from './MomentsSection';
import TimelineStory from './TimelineStory';
import ValentineSection from './ValentineSection';
import RiddleSection from './RiddleSection';
import FinalMessage from './FinalMessage';
import './RomanticTimeline.css';

export default function RomanticTimeline() {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="romantic-timeline">
      <HeroSection />
      
      <MomentsSection />
      
      <div className="timeline-divider"></div>
      
      <TimelineStory />
      
      <ValentineSection />
      
      <RiddleSection 
        showAnswer={showAnswer} 
        setShowAnswer={setShowAnswer} 
      />
      
      <FinalMessage />
    </div>
  );
}
