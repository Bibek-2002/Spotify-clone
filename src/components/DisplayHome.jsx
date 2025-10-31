import Navbar from "./Navbar"
import { albumsData } from "../assets/assets"
import AlbumItem from "./AlbumItem"
import { songsData } from "../assets/assets"
import SongItem from "./SongItem"

const DisplayHome = () => {
  const currentHour = new Date().getHours()
  const greeting = currentHour < 12 ? "Good morning" : currentHour < 18 ? "Good afternoon" : "Good evening"

  return (
    <>
      <Navbar/>

      {/* Greeting Section */}
      <div className="mb-6 mt-6 animate-fadeIn">
        <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          {greeting}
        </h1>
      </div>

      {/* Featured Charts Section */}
      <div className="mb-8 animate-fadeIn">
        <div className="flex items-center justify-between mb-5">
          <h1 className="font-bold text-2xl hover:underline cursor-pointer transition-all">
            Featured Charts
          </h1>
          <button className="text-sm font-bold text-gray-400 hover:text-white transition-colors">
            Show all
          </button>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
          {albumsData.map((item,index)=>(
            <AlbumItem
              key={index}
              name={item.name}
              desc={item.desc}
              id={item.id}
              image={item.image}
            />
          ))}
        </div>
      </div>

      {/* Today's Biggest Hits Section */}
      <div className="mb-8 animate-fadeIn">
        <div className="flex items-center justify-between mb-5">
          <h1 className="font-bold text-2xl hover:underline cursor-pointer transition-all">
            Today&apos;s biggest hits
          </h1>
          <button className="text-sm font-bold text-gray-400 hover:text-white transition-colors">
            Show all
          </button>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
          {songsData.map((item,index)=>(
            <SongItem
              key={index}
              name={item.name}
              desc={item.desc}
              id={item.id}
              image={item.image}
            />
          ))}
        </div>
      </div>

      {/* Recommended Section */}
      <div className="mb-8 animate-fadeIn">
        <div className="flex items-center justify-between mb-5">
          <h1 className="font-bold text-2xl hover:underline cursor-pointer transition-all">
            Recommended for you
          </h1>
          <button className="text-sm font-bold text-gray-400 hover:text-white transition-colors">
            Show all
          </button>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
          {songsData.slice(0, 5).map((item,index)=>(
            <SongItem
              key={index}
              name={item.name}
              desc={item.desc}
              id={item.id}
              image={item.image}
            />
          ))}
        </div>
      </div>

      {/* Footer Spacing */}
      <div className="h-20"></div>
    </>
  )
}

export default DisplayHome