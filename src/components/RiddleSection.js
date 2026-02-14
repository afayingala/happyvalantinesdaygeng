import React from 'react';
import { Lock, Heart } from 'lucide-react';

export default function RiddleSection({ showAnswer, setShowAnswer }) {
  return (
    <div className="riddle-section">
      <Lock className="riddle-icon" />
      <h2 className="riddle-title">
        A Little <span className="accent">Riddle</span>
      </h2>
      <p className="riddle-text">
        I actaully got something for you but you are farrr rest assured that is the first thing I am handing to you when we meet<br />
       can you guess what it is? I know you can, but just in case you can't, I will give you a clue. <br />
       You carry it everywhere <br />
      </p>

      {!showAnswer ? (
        <>
          <h3 className="riddle-title">
            But <span className="accent">Really...</span>
          </h3>
          <p className="riddle-text">
            Check it eh  <br />
            Reason this thing with me 😂
          </p>
          <div className="choice-container">
            <button 
              className="choice-button" 
              onClick={() => setShowAnswer(true)}
            >
              Option 1<br />Am I you sweet girl 
            </button>
            <button 
              className="choice-button" 
              onClick={() => setShowAnswer(true)}
            >
              Option 2<br />Or am I your sweet girllll
            </button>
          </div>
        </>
      ) : (
        <div className="reveal-section">
          <Heart className="reveal-heart" fill="#ff6b8a" />
          <h3 className="reveal-title">
            All jokes   <span className="accent">aside...</span>
          </h3>
          <p className="reveal-message">
           I could write a million words to describe how much you mean to me, but I think the best way to say it is simply this: I love you. In a way that would worry a therapist and thrill a poet and I am so grateful to have you in my life. Happy Valentine's Day, My Sweet boy, Ayuk Divine . 
          </p>
        </div>
      )}
    </div>
  );
}
