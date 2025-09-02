import React, { useState } from 'react';
import './Mud.css';
const Mud = () => {
    const [Mood, setMood] = useState('👌');

    const Happy = () => setMood('😊');
    const Sad = () => setMood('😢');
    const LOL = () => setMood('😭');

    // Determine mood class
    let moodClass = '';
    if (Mood === '😊') moodClass = 'mood-happy';
    else if (Mood === '😢') moodClass = 'mood-sad';
    else if (Mood === '😂') moodClass = 'mood-neutral';

    return (
        <div className="mood-container">
            <h1 className="mood-title">
                Mood: <span className={moodClass}>{Mood}</span>
            </h1>
            <button className="mood-btn" onClick={Happy}>Happy</button>
            <button className="mood-btn" onClick={Sad}>Sad</button>
            <button className="mood-btn" onClick={LOL}>LOL</button>
        </div>
    );
}

export default Mud