import { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { PlayerContext } from "../context/PlayerContext";

const Player = () => {
  const {
    seekBar, seekBg, playStatus, play, pause, track, time, previous, next, seekSong,
    shuffle, toggleShuffle, repeat, toggleRepeat, volume, changeVolume
  } = useContext(PlayerContext);
  const [isMuted, setIsMuted] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [previousVolume, setPreviousVolume] = useState(70);

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    changeVolume(newVolume);
    setIsMuted(newVolume === "0");
  };

  const toggleMute = () => {
    if (isMuted) {
      changeVolume(previousVolume);
      setIsMuted(false);
    } else {
      setPreviousVolume(volume);
      changeVolume(0);
      setIsMuted(true);
    }
  };

  const formatTime = (minute, second) => {
    return `${minute}:${second < 10 ? '0' + second : second}`;
  };

  return (
    <div className="h-[10%] bg-gradient-to-t from-black to-[#181818] flex justify-between items-center text-white px-4 border-t border-gray-800 backdrop-blur-lg">
      {/* Left Section - Track Info */}
      <div className="hidden lg:flex items-center gap-4 w-[30%] min-w-[180px]">
        <img
          className="w-14 h-14 rounded-md shadow-lg hover:scale-105 transition-transform duration-300"
          src={track.image}
          alt={track.name}
        />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm truncate hover:underline cursor-pointer">
            {track.name}
          </p>
          <p className="text-xs text-gray-400 truncate hover:underline cursor-pointer">
            {track.desc}
          </p>
        </div>
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="hover:scale-110 transition-transform duration-300"
        >
          <svg
            className={`w-5 h-5 ${isLiked ? 'fill-green-500 text-green-500' : 'text-gray-400 hover:text-white'}`}
            fill={isLiked ? "currentColor" : "none"}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Center Section - Player Controls */}
      <div className="flex flex-col items-center gap-2 flex-1 max-w-[722px]">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleShuffle}
            className={`w-8 h-8 flex items-center justify-center hover:scale-110 transition-transform duration-300 ${shuffle ? 'text-green-500' : ''}`}
          >
            <img
              className={`w-4 transition-opacity ${shuffle ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
              src={assets.shuffle_icon}
              alt="Shuffle"
              style={shuffle ? {filter: 'brightness(0) saturate(100%) invert(64%) sepia(98%) saturate(451%) hue-rotate(76deg) brightness(91%) contrast(86%)'} : {}}
            />
          </button>
          <button
            onClick={previous}
            className="w-8 h-8 flex items-center justify-center hover:scale-110 transition-transform duration-300"
          >
            <img className="w-4 opacity-60 hover:opacity-100 transition-opacity" src={assets.prev_icon} alt="Previous" />
          </button>

          {/* Play/Pause Button */}
          <button
            onClick={playStatus ? pause : play}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {playStatus ? (
              <img className="w-4 h-4" src={assets.pause_icon} alt="Pause" />
            ) : (
              <img className="w-4 h-4 ml-0.5" src={assets.play_icon} alt="Play" />
            )}
          </button>

          <button
            onClick={next}
            className="w-8 h-8 flex items-center justify-center hover:scale-110 transition-transform duration-300"
          >
            <img className="w-4 opacity-60 hover:opacity-100 transition-opacity" src={assets.next_icon} alt="Next" />
          </button>
          <button
            onClick={toggleRepeat}
            className={`w-8 h-8 flex items-center justify-center hover:scale-110 transition-transform duration-300 ${repeat ? 'text-green-500' : ''}`}
          >
            <img
              className={`w-4 transition-opacity ${repeat ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
              src={assets.loop_icon}
              alt="Loop"
              style={repeat ? {filter: 'brightness(0) saturate(100%) invert(64%) sepia(98%) saturate(451%) hue-rotate(76deg) brightness(91%) contrast(86%)'} : {}}
            />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-3 w-full">
          <p className="text-xs text-gray-400 min-w-[40px] text-right">
            {formatTime(time.currentTime.minute, time.currentTime.second)}
          </p>
          <div
            ref={seekBg}
            onClick={seekSong}
            className="w-full h-1 bg-gray-600 rounded-full cursor-pointer group relative"
          >
            <div
              ref={seekBar}
              className="h-full bg-white rounded-full relative transition-all group-hover:bg-green-500"
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"></div>
            </div>
          </div>
          <p className="text-xs text-gray-400 min-w-[40px]">
            {formatTime(time.totalTime.minute, time.totalTime.second)}
          </p>
        </div>
      </div>

      {/* Right Section - Volume & Other Controls */}
      <div className="hidden lg:flex items-center gap-3 w-[30%] justify-end">
        <button className="hover:scale-110 transition-transform duration-300">
          <img className="w-4 opacity-60 hover:opacity-100 transition-opacity" src={assets.plays_icon} alt="Now Playing" />
        </button>
        <button className="hover:scale-110 transition-transform duration-300">
          <img className="w-4 opacity-60 hover:opacity-100 transition-opacity" src={assets.mic_icon} alt="Lyrics" />
        </button>
        <button className="hover:scale-110 transition-transform duration-300">
          <img className="w-4 opacity-60 hover:opacity-100 transition-opacity" src={assets.queue_icon} alt="Queue" />
        </button>
        <button className="hover:scale-110 transition-transform duration-300">
          <img className="w-4 opacity-60 hover:opacity-100 transition-opacity" src={assets.speaker_icon} alt="Connect" />
        </button>

        {/* Volume Control */}
        <div className="flex items-center gap-2 group">
          <button onClick={toggleMute} className="hover:scale-110 transition-transform duration-300">
            <img
              className="w-4 opacity-60 hover:opacity-100 transition-opacity"
              src={isMuted || volume === "0" ? assets.speaker_icon : assets.volume_icon}
              alt="Volume"
            />
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-24 h-1 bg-gray-600 rounded-full appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, white ${isMuted ? 0 : volume}%, #4b5563 ${isMuted ? 0 : volume}%)`
            }}
          />
        </div>

        <button className="hover:scale-110 transition-transform duration-300">
          <img className="w-4 opacity-60 hover:opacity-100 transition-opacity" src={assets.mini_player_icon} alt="Mini Player" />
        </button>
        <button className="hover:scale-110 transition-transform duration-300">
          <img className="w-4 opacity-60 hover:opacity-100 transition-opacity" src={assets.zoom_icon} alt="Full Screen" />
        </button>
      </div>
    </div>
  );
};

export default Player;
