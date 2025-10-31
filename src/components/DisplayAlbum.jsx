import { useParams } from "react-router-dom";
import Navbar from "./Navbar";
import { albumsData, assets, songsData } from "../assets/assets";
import { useContext, useState } from "react";
import { PlayerContext } from "../context/PlayerContext";

const DisplayAlbum = () => {
  const { id } = useParams();
  const albumData = albumsData[id]
  const {playWithId, track} = useContext(PlayerContext)
  const [hoveredSong, setHoveredSong] = useState(null)

  return (
    <div className="animate-fadeIn">
      <Navbar />

      {/* Album Header */}
      <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end animate-scaleIn">
        <div className="relative group">
          <img
            className="w-48 h-48 rounded-lg shadow-2xl transition-transform duration-300 group-hover:scale-105"
            src={albumData.image}
            alt={albumData.name}
          />
          <div className="absolute inset-0 bg-black/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold uppercase tracking-wider">Playlist</p>
          <h2 className="text-5xl font-black mb-4 md:text-7xl lg:text-8xl leading-tight hover:text-green-400 transition-colors cursor-default">
            {albumData.name}
          </h2>
          <h4 className="text-gray-300 text-base">{albumData.desc}</h4>
          <div className="flex items-center gap-2 mt-2 text-sm">
            <img className="w-6 h-6" src={assets.spotify_logo} alt="Spotify" />
            <b className="hover:underline cursor-pointer">Spotify</b>
            <span>•</span>
            <span className="text-gray-400">1,232,123 saves</span>
            <span>•</span>
            <b>{songsData.length} songs,</b>
            <span className="text-gray-400">about 2hr 30 min</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-6 mt-8 mb-6">
        <button
          onClick={() => playWithId(0)}
          className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center hover:scale-110 hover:bg-green-400 transition-all duration-300 shadow-2xl hover:shadow-green-500/50"
        >
          <img className="w-6 h-6 ml-1" src={assets.play_icon} alt="Play" />
        </button>
        <button className="w-10 h-10 flex items-center justify-center hover:scale-110 transition-transform duration-300">
          <svg className="w-8 h-8 text-gray-400 hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
        <button className="w-10 h-10 flex items-center justify-center hover:scale-110 transition-transform duration-300">
          <svg className="w-7 h-7 text-gray-400 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 16 16">
            <path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>
          </svg>
        </button>
      </div>

      {/* Song List Header */}
      <div className="grid grid-cols-3 sm:grid-cols-4 mt-8 mb-2 px-4 text-sm text-gray-400 border-b border-gray-800 pb-2">
        <p className="flex items-center gap-4">
          <span className="w-4 text-center">#</span>
          <span>Title</span>
        </p>
        <p>Album</p>
        <p className="hidden sm:block">Date Added</p>
        <div className="flex justify-end pr-4">
          <img className="w-4 opacity-70" src={assets.clock_icon} alt="Duration" />
        </div>
      </div>

      {/* Songs List */}
      <div className="pb-20">
        {songsData.map((item, index) => (
          <div
            onClick={() => playWithId(item.id)}
            onMouseEnter={() => setHoveredSong(index)}
            onMouseLeave={() => setHoveredSong(null)}
            key={item.id}
            className={`grid grid-cols-3 sm:grid-cols-4 gap-2 px-4 py-3 rounded-md items-center text-gray-400 hover:bg-[#2a2a2a] cursor-pointer transition-all duration-200 group ${track.id === item.id ? 'bg-[#2a2a2a] text-green-400' : ''}`}
          >
            <div className="flex items-center gap-4 text-white">
              <div className="w-4 text-center">
                {hoveredSong === index || track.id === item.id ? (
                  <img className="w-4 h-4 inline" src={track.id === item.id ? assets.pause_icon : assets.play_icon} alt="Play" />
                ) : (
                  <span className="text-gray-400 text-sm">{index + 1}</span>
                )}
              </div>
              <img className="w-11 h-11 rounded" src={item.image} alt={item.name} />
              <div className="flex flex-col">
                <p className={`text-[15px] font-medium truncate max-w-[200px] ${track.id === item.id ? 'text-green-400' : 'group-hover:text-white'}`}>
                  {item.name}
                </p>
                <p className="text-[13px] text-gray-400 truncate max-w-[200px]">{item.desc}</p>
              </div>
            </div>
            <p className="text-[14px] group-hover:text-white transition-colors">{albumData.name}</p>
            <p className="text-[14px] hidden sm:block group-hover:text-white transition-colors">5 days ago</p>
            <div className="flex items-center justify-end gap-4 pr-4">
              <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-4 h-4 hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
              <p className="text-[14px] w-12 text-right">{item.duration}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DisplayAlbum;
