import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";
import CarouselBottom from "./CarouselBottom.component";
import { Link } from "react-router-dom";
import { scrollToTheTopOfThePage } from "../ScrollToTheTopOfThePage.hook";

const Footer = () => {
  return (
    <>
      <CarouselBottom />
      <div className="relative bg-gradient-to-br from-slate-900 via-black to-slate-800 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10"></div>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"></div>
          
          {/* Floating particles */}
          <div className="absolute top-4 left-1/4 w-1 h-1 bg-cyan-400/60 rounded-full animate-pulse"></div>
          <div className="absolute top-8 right-1/3 w-1.5 h-1.5 bg-purple-400/40 rounded-full animate-ping"></div>
          <div className="absolute bottom-4 left-1/3 w-1 h-1 bg-pink-400/50 rounded-full animate-bounce"></div>
        </div>

        <div className="relative h-20 lg:h-24 flex flex-col sm:flex-row justify-between items-center px-[5%] py-4 backdrop-blur-sm">
          
          {/* Copyright section */}
          <div className="flex-1 flex items-center">
            <div className="relative group">
              {/* Glow effect on hover */}
              <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400/0 via-purple-500/0 to-pink-500/0 group-hover:from-cyan-400/20 group-hover:via-purple-500/10 group-hover:to-pink-500/20 rounded-lg blur-sm transition-all duration-500"></div>
              
              <span className="relative text-slate-300 font-medium text-sm lg:text-base transition-all duration-300 group-hover:text-white">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 font-bold">
                  Copyright ©
                </span>{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 font-bold hover:animate-pulse">
                  Lokal Garage
                </span>{" "}
                <span className="block sm:inline-block text-slate-400 text-xs lg:text-sm mt-1 sm:mt-0">
                  All Rights Reserved
                </span>
              </span>
              
              {/* Decorative underline */}
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 group-hover:w-full transition-all duration-700 ease-out"></div>
            </div>
          </div>

          {/* Social media icons */}
          <div className="flex items-center mt-2 sm:mt-0">
            <div className="flex gap-4 lg:gap-6">
              
              {/* Facebook */}
              <Link
                to="https://www.facebook.com/share/1BFVqW8AXJ/"
                target="_blank"
                onClick={scrollToTheTopOfThePage}
                className="group relative"
              >
                <div className="absolute -inset-3 bg-gradient-to-r from-blue-600/0 to-blue-400/0 group-hover:from-blue-600/30 group-hover:to-blue-400/20 rounded-full blur-lg transition-all duration-500"></div>
                <div className="relative p-2 rounded-full border border-slate-600/50 group-hover:border-blue-400/60 bg-slate-800/50 group-hover:bg-blue-500/20 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-500/25">
                  <FaFacebook className="text-2xl lg:text-3xl text-slate-400 group-hover:text-blue-400 transition-all duration-300 group-hover:animate-bounce" />
                </div>
              </Link>

              {/* Instagram */}
              <Link
                to="https://www.instagram.com"
                target="_blank"
                onClick={scrollToTheTopOfThePage}
                className="group relative"
              >
                <div className="absolute -inset-3 bg-gradient-to-r from-red-600/0 to-red-400/0 group-hover:from-red-600/30 group-hover:to-red-400/20 rounded-full blur-lg transition-all duration-500"></div>
                <div className="relative p-2 rounded-full border border-slate-600/50 group-hover:border-red-400/60 bg-slate-800/50 group-hover:bg-red-500/20 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-red-500/25">
                  <FaInstagram className="text-2xl lg:text-3xl text-slate-400 group-hover:text-red-400 transition-all duration-300 group-hover:animate-bounce" />
                </div>
              </Link>

              {/* TikTok */}
              <Link
                to="https://www.tiktok.com/@lokal.garage?_t=ZS-8yipaE7QY8w&_r=1"
                target="_blank"
                onClick={scrollToTheTopOfThePage}
                className="group relative"
              >
                <div className="absolute -inset-3 bg-gradient-to-r from-green-600/0 to-green-400/0 group-hover:from-green-600/30 group-hover:to-green-400/20 rounded-full blur-lg transition-all duration-500"></div>
                <div className="relative p-2 rounded-full border border-slate-600/50 group-hover:border-green-400/60 bg-slate-800/50 group-hover:bg-green-500/20 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-green-500/25">
                  <FaTiktok className="text-2xl lg:text-3xl text-slate-400 group-hover:text-green-400 transition-all duration-300 group-hover:animate-bounce" />
                </div>
              </Link>
            </div>

            {/* Decorative separator */}
            <div className="hidden sm:block ml-4 w-px h-8 bg-gradient-to-b from-transparent via-slate-600 to-transparent"></div>
          </div>
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent"></div>
        
        {/* Corner decorative elements */}
        <div className="absolute bottom-2 left-4 w-6 h-6 border-b-2 border-l-2 border-cyan-400/30 rounded-bl-lg"></div>
        <div className="absolute bottom-2 right-4 w-6 h-6 border-b-2 border-r-2 border-purple-400/30 rounded-br-lg"></div>
      </div>
    </>
  );
};

export default Footer;