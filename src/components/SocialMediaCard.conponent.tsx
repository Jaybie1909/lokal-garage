// SocialMediaCard.tsx
import { Link } from "react-router-dom";
import { scrollToTheTopOfThePage } from "./ScrollToTheTopOfThePage.hook";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

const SocialMediaCard = () => {
  return (
    <div className="flex gap-4">
      <Link
        to="https://www.facebook.com/share/1BFVqW8AXJ/"
        target="_blank"
        onClick={scrollToTheTopOfThePage}
        className="group relative"
      >
        <div className="absolute inset-0 bg-blue-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
        <div className="relative flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 
                       rounded-2xl shadow-lg hover:shadow-blue-500/25 transform hover:scale-110 hover:-translate-y-1 
                       transition-all duration-300 border border-blue-500/30">
          <FaFacebook className="text-white text-2xl" />
        </div>
      </Link>
      
      <Link
        to="https://www.instagram.com/"
        target="_blank"
        onClick={scrollToTheTopOfThePage}
        className="group relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
        <div className="relative flex items-center justify-center w-14 h-14 bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 
                       rounded-2xl shadow-lg hover:shadow-purple-500/25 transform hover:scale-110 hover:-translate-y-1 
                       transition-all duration-300 border border-purple-500/30">
          <FaInstagram className="text-white text-2xl" />
        </div>
      </Link>
      
      <Link
        to="https://www.tiktok.com/@lokal.garage?_t=ZS-8yipaE7QY8w&_r=1"
        target="_blank"
        onClick={scrollToTheTopOfThePage}
        className="group relative"
      >
        <div className="absolute inset-0 bg-black rounded-2xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
        <div className="relative flex items-center justify-center w-14 h-14 bg-gradient-to-br from-black to-gray-900 
                       rounded-2xl shadow-lg hover:shadow-gray-500/25 transform hover:scale-110 hover:-translate-y-1 
                       transition-all duration-300 border border-gray-700/50">
          <FaTiktok className="text-white text-2xl" />
        </div>
      </Link>
    </div>
  );
};

export default SocialMediaCard;