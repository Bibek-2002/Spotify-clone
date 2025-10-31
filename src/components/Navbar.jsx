import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("All");

  return (
    <>
      <div className="w-full flex justify-between items-center font-semibold animate-fadeIn">
        <div className="flex items-center gap-2">
          <button
            className="w-9 h-9 bg-black/70 backdrop-blur-md p-2 rounded-full cursor-pointer hover:bg-black/90 transition-all duration-300 hover:scale-110 shadow-lg"
            onClick={()=>navigate(-1)}
            aria-label="Go back"
          >
            <img
              className="w-full h-full"
              src={assets.arrow_left}
              alt="Back"
            />
          </button>
          <button
            className="w-9 h-9 bg-black/70 backdrop-blur-md p-2 rounded-full cursor-pointer hover:bg-black/90 transition-all duration-300 hover:scale-110 shadow-lg"
            onClick={()=>navigate(+1)}
            aria-label="Go forward"
          >
            <img
              className="w-full h-full"
              src={assets.arrow_right}
              alt="Forward"
            />
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-white text-black text-[14px] font-bold px-6 py-2 rounded-full hidden md:block cursor-pointer hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
            Explore Premium
          </button>
          <button className="bg-black/80 backdrop-blur-md py-2 px-4 rounded-full text-[14px] font-bold cursor-pointer hover:bg-black transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-lg border border-gray-700">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8.5 1.5A1.5 1.5 0 0 0 7 0h-2a1.5 1.5 0 0 0-1.5 1.5v13A1.5 1.5 0 0 0 5 16h6a1.5 1.5 0 0 0 1.5-1.5v-13A1.5 1.5 0 0 0 11 0H9a1.5 1.5 0 0 0-1.5 1.5v1h1v-1a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v13a.5.5 0 0 1-.5.5H5a.5.5 0 0 1-.5-.5v-13a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v1h1v-1z"/>
            </svg>
            <span className="hidden sm:inline">Install App</span>
          </button>
          <button className="bg-gradient-to-br from-purple-500 to-pink-500 text-white w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-purple-500/50 font-bold text-sm">
            B
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-6 animate-fadeIn">
        {["All", "Music", "Podcasts"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-[14px] font-semibold transition-all duration-300 ${
              activeTab === tab
                ? "bg-white text-black shadow-lg"
                : "bg-[#232323] text-white hover:bg-[#2a2a2a] hover:scale-105"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </>
  );
};

export default Navbar;
