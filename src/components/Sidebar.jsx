import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const Sidebar = () => {
  const navigate = useNavigate();
  return (
    <div className="w-[25%] h-full p-2 flex-col gap-2 text-white hidden lg:flex animate-slideIn">
      <div className="bg-[#121212] h-[15%] rounded-lg flex flex-col justify-around shadow-lg">
        <div
          onClick={()=>navigate('/')}
          className="flex items-center gap-3 pl-8 cursor-pointer py-3 rounded-lg mx-2 transition-all duration-300 hover:bg-[#282828] group"
        >
          <img className="w-6 transition-transform duration-300 group-hover:scale-110" src={assets.home_icon} alt="" />
          <p className="font-bold text-[15px] group-hover:text-white transition-colors">Home</p>
        </div>
        <div className="flex items-center gap-3 pl-8 cursor-pointer py-3 rounded-lg mx-2 transition-all duration-300 hover:bg-[#282828] group">
          <img className="w-6 transition-transform duration-300 group-hover:scale-110" src={assets.search_icon} alt="" />
          <p className="font-bold text-[15px] group-hover:text-white transition-colors">Search</p>
        </div>
      </div>
      <div className="bg-[#121212] h-[85%] rounded-lg overflow-auto shadow-lg">
        <div className="p-4 flex items-center justify-between sticky top-0 bg-[#121212] z-10">
          <div className="flex items-center gap-3 cursor-pointer group">
            <img className="w-8 transition-transform duration-300 group-hover:scale-110" src={assets.stack_icon} alt="stack_icon" />
            <p className="font-semibold text-[15px] group-hover:text-white transition-colors">Your Library</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#282828] transition-all duration-300 cursor-pointer group">
              <img className="w-5 transition-transform duration-300 group-hover:scale-110" src={assets.plus_icon} alt="plus_icon" />
            </div>
            <div className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#282828] transition-all duration-300 cursor-pointer group">
              <img className="w-5 transition-transform duration-300 group-hover:scale-110" src={assets.arrow_icon} alt="arrow_icon" />
            </div>
          </div>
        </div>

        {/* Create Playlist Card */}
        <div className="p-5 bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] m-2 rounded-xl font-semibold flex flex-col items-start justify-start gap-2 pl-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border border-[#333]">
            <h1 className="text-[15px] font-bold">Create your first playlist</h1>
            <p className="font-light text-sm text-gray-400">It&apos;s easy, we&apos;ll help you</p>
            <button className="px-5 py-2 bg-white text-[14px] font-bold text-black rounded-full mt-3 hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl">
              Create Playlist
            </button>
        </div>

        {/* Podcasts Card */}
        <div className="p-5 bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] m-2 rounded-xl font-semibold flex flex-col items-start justify-start gap-2 pl-4 mt-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border border-[#333]">
            <h1 className="text-[15px] font-bold">Let&apos;s find some podcasts to follow</h1>
            <p className="font-light text-sm text-gray-400">We&apos;ll keep you updated on new episodes</p>
            <button className="px-5 py-2 bg-white text-[14px] font-bold text-black rounded-full mt-3 hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl">
              Browse Podcasts
            </button>
        </div>

        {/* Legal Links */}
        <div className="p-4 mt-6 text-xs text-gray-400 space-y-2">
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <a href="#" className="hover:text-white transition-colors">Legal</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Center</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <a href="#" className="hover:text-white transition-colors">About Ads</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
          <a href="#" className="hover:text-white transition-colors block mt-4">Cookies</a>
        </div>

        {/* Language Button */}
        <div className="p-4">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-600 rounded-full hover:border-white transition-all duration-300 group">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0ZM5.78 8.58a6.96 6.96 0 0 0 4.44 0l.35.66a7.62 7.62 0 0 1-5.14 0l.35-.66Zm-.84-1.58h6.12c.05-.33.08-.66.08-1s-.03-.67-.08-1H4.94c-.05.33-.08.66-.08 1s.03.67.08 1Zm.28-2h5.56a6.96 6.96 0 0 0-2.78-2.78 6.96 6.96 0 0 0-2.78 2.78Zm-.28 5h6.12a6.96 6.96 0 0 1-2.78 2.78 6.96 6.96 0 0 1-2.78-2.78Z"/>
            </svg>
            <span className="text-sm font-bold group-hover:text-white transition-colors">English</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
