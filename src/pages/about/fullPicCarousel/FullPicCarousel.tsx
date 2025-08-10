import { useEffect, useState } from "react";
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";
import { GoDot } from "react-icons/go";
import { FakeAPIRespond } from "../../../assets/fakeAPI/FakeAPIRespond";
import { shopInterface } from "../../../assets/fakeAPI/interfaceFakeAPI";
import { Link } from "react-router-dom";
import { scrollToTheTopOfThePage } from "../../../components/ScrollToTheTopOfThePage.hook";

const FullPicCarousel = () => {
  const data: shopInterface[] = FakeAPIRespond.data.maintenanceShop;
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextPic = () => {
    if (current === data.length - 1) {
      setCurrent(0);
    } else setCurrent(current + 1);
  };
  
  const prePic = () => {
    if (current === 0) {
      setCurrent(data.length - 1);
    } else setCurrent(current - 1);
  };

  useEffect(() => {
    if (!isHovered) {
      const interval_id = setInterval(nextPic, 5000);
      return () => {
        clearInterval(interval_id);
      };
    }
  }, [current, isHovered]);

  return (
    <div 
      className="w-full m-auto overflow-hidden rounded-2xl shadow-2xl relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-[70vh] min-h-[500px]">
        {/* Background gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 z-10 pointer-events-none" />
        
        {/* Image carousel */}
        <div
          className="flex items-center transition-all duration-700 ease-out h-full"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {data.map((item, index) => {
            return (
              <Link
                onClick={scrollToTheTopOfThePage}
                to="/"
                key={`cover-link-key-${index}`}
                className="min-w-full h-full relative group/image"
              >
                <img
                  src={item.url}
                  alt={item.alt}
                  key={`cover-key-${index}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/image:scale-105"
                />
                {/* Subtle shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover/image:opacity-100 group-hover/image:animate-pulse transition-opacity duration-500" />
              </Link>
            );
          })}
        </div>

        {/* Enhanced content overlay */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-20 w-full px-4">
          <div className="backdrop-blur-md bg-gradient-to-r from-slate-900/80 via-slate-800/70 to-slate-900/80 rounded-3xl p-8 mx-auto max-w-4xl shadow-2xl border border-white/20">
            {/* Animated title with gradient text */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-6 leading-tight animate-pulse">
              Beyond just buying and selling
            </h1>
            
            {/* Styled paragraph with better typography */}
            <div className="relative">
              <p className="text-lg md:text-xl lg:text-2xl font-medium text-white/90 leading-relaxed max-w-3xl mx-auto">
                <span className="text-cyan-400 font-bold text-2xl">We</span> aim to build a community of riders who share the same passion for two wheels. Our commitment to integrity, transparency, and personalized service sets us apart. When you choose Philip Moto Garage, you're not just getting a machine—
                <span className="text-yellow-400 font-bold"> you're joining a family that rides together.</span>
              </p>
              
              {/* Decorative elements */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-cyan-400 rounded-tl-lg opacity-60"></div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-purple-400 rounded-br-lg opacity-60"></div>
            </div>
          </div>
        </div>

        {/* Enhanced pagination dots */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30">
          <div className="bg-black/40 backdrop-blur-lg rounded-full px-4 py-2 border border-white/20 shadow-lg">
            <div className="flex gap-3 items-center">
              {data.map((item, index) => {
                return (
                  <button
                    onClick={() => setCurrent(index)}
                    className={`relative transition-all duration-300 ease-out transform hover:scale-125 ${
                      current === index 
                        ? "text-cyan-400 scale-110" 
                        : "text-white/60 hover:text-white/80"
                    }`}
                    key={item.url}
                  >
                    <GoDot className="text-xl" />
                    {current === index && (
                      <div className="absolute inset-0 bg-cyan-400/30 rounded-full animate-ping"></div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stylish navigation arrows */}
        <button
          onClick={prePic}
          className="absolute top-1/2 left-4 transform -translate-y-1/2 z-30 bg-black/30 backdrop-blur-md hover:bg-black/50 text-white rounded-full p-4 border border-white/20 shadow-xl transition-all duration-300 ease-out hover:scale-110 hover:shadow-2xl group/btn opacity-0 group-hover:opacity-100"
        >
          <MdArrowBackIos className="text-2xl group-hover/btn:animate-bounce" />
        </button>
        
        <button
          onClick={nextPic}
          className="absolute top-1/2 right-4 transform -translate-y-1/2 z-30 bg-black/30 backdrop-blur-md hover:bg-black/50 text-white rounded-full p-4 border border-white/20 shadow-xl transition-all duration-300 ease-out hover:scale-110 hover:shadow-2xl group/btn opacity-0 group-hover:opacity-100"
        >
          <MdArrowForwardIos className="text-2xl group-hover/btn:animate-bounce" />
        </button>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <div className="h-1 bg-white/20">
            <div 
              className="h-full bg-gradient-to-r from-cyan-400 to-purple-600 transition-all duration-300 ease-out"
              style={{ width: `${((current + 1) / data.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Corner decorative elements */}
        <div className="absolute top-4 left-4 z-20">
          <div className="w-12 h-12 border-t-2 border-l-2 border-cyan-400/60 rounded-tl-2xl animate-pulse"></div>
        </div>
        <div className="absolute top-4 right-4 z-20">
          <div className="w-12 h-12 border-t-2 border-r-2 border-purple-400/60 rounded-tr-2xl animate-pulse"></div>
        </div>
        <div className="absolute bottom-4 left-4 z-20">
          <div className="w-12 h-12 border-b-2 border-l-2 border-yellow-400/60 rounded-bl-2xl animate-pulse"></div>
        </div>
        <div className="absolute bottom-4 right-4 z-20">
          <div className="w-12 h-12 border-b-2 border-r-2 border-pink-400/60 rounded-br-2xl animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default FullPicCarousel;