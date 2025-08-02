import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; motion
import './MoodSongs.css';

const MoodSongs = ({ songs }) => {
    const [currentPlaying, setCurrentPlaying] = useState(null);

    const handlePlayPause = (index) => {
        const audioElement = document.getElementById(`audio-${index}`);

        if (audioElement.paused) {
            if (currentPlaying !== null && currentPlaying !== index) {
                const prevAudio = document.getElementById(`audio-${currentPlaying}`);
                prevAudio.pause();
            }
            audioElement.play();
            setCurrentPlaying(index);
        } else {
            audioElement.pause();
            setCurrentPlaying(null);
        }
    };

    return (
        <div className="mood-songs">
            <h2>Recommended Songs</h2>
            <AnimatePresence>
                {songs.map((song, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="song"
                    >
                        <div className="title">
                            <h3>{song.title}</h3>
                            <p>{song.artist}</p>
                        </div>
                        <div className="play-pause-button">
                            <button onClick={() => handlePlayPause(index)}>
                                {currentPlaying === index ? 'Pause' : 'Play'}
                            </button>
                            <audio id={`audio-${index}`} src={song.audio}></audio>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
            {songs.length === 0 && (
                <p style={{ textAlign: 'center', marginTop: '1rem', color: 'gray' }}>
                    Detect Mood to see recommendations.
                </p>
            )}
        </div>
    );
};

export default MoodSongs;
