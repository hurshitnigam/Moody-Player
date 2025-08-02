import React from 'react'
import './MoodSongs.css'

const MoodSongs = ({songs}) => {


    return (
        <div className="mood-songs">
            <h2>Recommended Songs</h2>

            {songs.map((songs, index) => (
                <div className='song' key={index}>
                    <div className="title">
                        <h3>{songs.title}</h3>
                        <p>{songs.artist}</p>
                    </div>
                    <div className="play-pause-button">
                        <audio src={songs.audio} controls></audio>
                        <i className="ri-pause-line"></i>
                        <i className="ri-play-line"></i>
                    </div>
                </div>
            ))}



        </div>
    )
}

export default MoodSongs;
