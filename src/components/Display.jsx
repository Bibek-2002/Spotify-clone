import { Route, Routes, useLocation } from "react-router-dom"
import DisplayHome from "./DisplayHome"
import DisplayAlbum from "./DisplayAlbum"
import { useEffect, useRef } from "react"
import { albumsData } from "../assets/assets"

const Display = () => {
  const displayRef = useRef();
  const location = useLocation();
  const isAlbum = location.pathname.includes("album");
  const albumId = isAlbum ? location.pathname.slice(-1) : "";
  const bgColor = isAlbum ? albumsData[Number(albumId)]?.bgColor : "#121212";

  useEffect(()=>{
    if(isAlbum && albumsData[Number(albumId)]) {
      displayRef.current.style.background = `linear-gradient(${bgColor} 0%, ${bgColor}dd 15%, #121212 50%)`;
      displayRef.current.style.transition = "background 0.5s ease-in-out";
    }
    else{
      displayRef.current.style.background = "#121212";
      displayRef.current.style.transition = "background 0.5s ease-in-out";
    }
  }, [isAlbum, bgColor, albumId])

  return (
    <div
      ref={displayRef}
      className="w-[100%] m-2 px-6 pt-4 rounded-lg bg-[#121212] text-white overflow-auto lg:w-[75%] lg:ml-0 shadow-2xl"
    >
        <Routes>
            <Route path="/" element={<DisplayHome/>}/>
            <Route path="/album/:id" element={<DisplayAlbum/>}/>
        </Routes>
    </div>
  )
}

export default Display