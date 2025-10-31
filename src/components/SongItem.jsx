import { useContext, useState } from "react"
import { PlayerContext } from "../context/PlayerContext"
import { assets } from "../assets/assets"

const SongItem = ({name,image,desc,id}) => {
  const {playWithId} = useContext(PlayerContext)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      onClick={()=> playWithId(id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="min-w-[180px] p-3 rounded-lg cursor-pointer transition-all duration-300 hover:bg-[#282828] group animate-scaleIn relative"
    >
      <div className="relative mb-4 rounded-lg overflow-hidden shadow-lg">
        <img
          className="rounded-lg w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-105"
          src={image}
          alt={name}
        />
        {/* Play Button Overlay */}
        <div className={`absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'} hover:scale-110 hover:bg-green-400`}>
          <img className="w-5 h-5 ml-0.5" src={assets.play_icon} alt="Play" />
        </div>
      </div>
      <p className="font-bold text-[15px] mt-2 mb-1 truncate group-hover:text-white transition-colors">{name}</p>
      <p className="text-gray-400 text-[13px] line-clamp-2 leading-relaxed">{desc}</p>
    </div>
  )
}

export default SongItem