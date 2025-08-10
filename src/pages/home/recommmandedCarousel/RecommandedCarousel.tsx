import { FakeAPIRespond } from "../../../assets/fakeAPI/FakeAPIRespond";
import { bikeDataInterface } from "../../../assets/fakeAPI/interfaceFakeAPI";
import { scrollToTheTopOfThePage } from "../../../components/ScrollToTheTopOfThePage.hook";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const RecommendedCarousel = () => {
  const data: bikeDataInterface[] = FakeAPIRespond.data.bikeData;
  const [current, setCurrent] = useState(0);
  const [isOver, setIsOver] = useState(false);

  const fwCarousel = () => {
    if (current >= data.length / 10) {
      setCurrent(0);
    } else setCurrent(current + 0.03);
  };

  const mouseLeave = () => {
    setIsOver(false);
    setCurrent(current + 0.03);
  };

  const moseOver = () => {
    setIsOver(true);
  };

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    
    if (!isOver) {
      intervalId = setInterval(fwCarousel, 1000);
    }

    return () => {
      clearInterval(intervalId);
    };
  }, [current, isOver, fwCarousel]);

  return (
    <div className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-1/4 w-32 h-32 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/3 w-48 h-48 bg-gradient-to-br from-purple-400/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-10 w-24 h-24 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      {/* Title Section */}
      <div className="relative text-center mb-12">
        <div className="inline-block relative group">
          {/* Title glow effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          
          <h2 className="relative text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-800 via-blue-600 to-purple-700 dark:from-slate-200 dark:via-blue-400 dark:to-purple-400 tracking-tight">
            Recommended Motor
          </h2>
          
          {/* Decorative underline */}
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full animate-pulse"></div>
          
          {/* Corner accents */}
          <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-cyan-400/60 rounded-tl-xl"></div>
          <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-purple-400/60 rounded-tr-xl"></div>
        </div>
      </div>

      {/* Carousel Container */}
      <div
        onMouseOver={moseOver}
        onMouseLeave={mouseLeave}
        className="relative overflow-hidden px-4"
      >
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-slate-50 via-slate-50/50 to-transparent dark:from-slate-900 dark:via-slate-900/50 dark:to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-slate-50 via-slate-50/50 to-transparent dark:from-slate-900 dark:via-slate-900/50 dark:to-transparent z-10 pointer-events-none"></div>
        
        <div
          className="flex gap-6 transition-all duration-1000 ease-linear"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {data.map((item, index) => {
            return (
              <div
                key={`product-card-${index}`}
                className="min-w-[400px] group relative"
              >
                {/* Card glow effect */}
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-cyan-500/20 group-hover:via-purple-500/10 group-hover:to-pink-500/20 rounded-3xl blur-xl transition-all duration-700"></div>
                
                {/* Main Card */}
                <div className="relative min-h-[580px] bg-gradient-to-br from-white via-slate-50 to-blue-50 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800 rounded-3xl shadow-2xl border border-white/20 dark:border-slate-600/30 backdrop-blur-sm overflow-hidden transform group-hover:scale-105 transition-all duration-500">
                  
                  {/* Top gradient accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"></div>
                  
                  {/* Image Section */}
                  <div className="relative p-4 pb-2">
                    <Link
                      to={`/product-detail/${index}`}
                      onClick={scrollToTheTopOfThePage}
                      className="block relative overflow-hidden rounded-2xl"
                    >
                      {/* Image glow */}
                      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/0 via-purple-500/0 to-pink-500/0 group-hover:from-cyan-400/30 group-hover:via-purple-500/20 group-hover:to-pink-500/30 rounded-2xl blur-sm transition-all duration-500"></div>
                      
                      <img
                        className="relative w-full rounded-2xl transform group-hover:scale-110 transition-transform duration-700"
                        src={item.pictures[0]}
                        alt={item.tags[0]}
                      />
                      
                      {/* Image overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                    </Link>
                  </div>

                  {/* Content Section */}
                  <div className="px-6 pb-4">
                    {/* Header with status */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="font-black text-xl text-slate-800 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-purple-600 transition-all duration-300">
                          {`${item.brand} ${item.version}`}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-300 font-semibold">Y.{item.year}</p>
                      </div>
                      
                      {/* Status Badge */}
                      <div className={`px-3 py-1 rounded-full text-sm font-bold backdrop-blur-sm border transition-all duration-300 ${
                        item.isAvailable === "Available"
                          ? "bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30 shadow-green-500/20"
                          : item.isAvailable === "Booked"
                          ? "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/30 shadow-yellow-500/20"
                          : "bg-red-500/20 text-red-700 dark:text-red-400 border-red-500/30 shadow-red-500/20"
                      } shadow-lg`}>
                        {item.isAvailable}
                      </div>
                    </div>

                    {/* Price Section */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400">
                          ₱{item.price}
                        </span>
                        <span className="text-slate-600 dark:text-slate-400 font-semibold">PHP</span>
                      </div>
                      
                      <div className="text-slate-700 dark:text-slate-300 font-medium">
                        <span className="text-purple-600 dark:text-purple-400 font-bold">Mile:</span> {item.mile}
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center p-2 bg-slate-100 dark:bg-slate-600 rounded-lg">
                          <span className="text-slate-700 dark:text-slate-300 font-semibold">Down Payment:</span>
                          <span className="text-blue-600 dark:text-blue-400 font-bold">₱{Number(item.price.replace(/[^0-9.]/g, "")) * 0.3}</span>
                        </div>
                        
                        {/* <div className="flex justify-between items-center p-2 bg-slate-100 dark:bg-slate-600 rounded-lg">
                          <span className="text-slate-700 dark:text-slate-300 font-semibold">Monthly:</span>
                          <span className="text-orange-600 dark:text-orange-400 font-bold">₱{item.monthlyPayment}/mo</span>
                        </div> */}
                      </div>
                    </div>

                    {/* Action Button */}
                    <button className={`w-full py-3 px-6 rounded-2xl font-bold text-white transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg ${
                      item.isAvailable === "Available"
                        ? "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-green-500/25"
                        : "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-blue-500/25"
                    }`}>
                      {item.isAvailable === "Available" ? "📞 Book Now" : "📋 More Details"}
                    </button>
                  </div>

                  {/* Tags Section */}
                  <div className="px-6 pb-6">
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag, tagIndex) => {
                        return (
                          <Link 
                            key={`tag-${tag}-${tagIndex}`}
                            to="#"
                            className="inline-block bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-700 hover:from-cyan-200 hover:to-purple-200 dark:hover:from-cyan-800 dark:hover:to-purple-800 rounded-full px-3 py-1 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition-all duration-300 transform hover:scale-105 shadow-sm"
                          >
                            #{tag}
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Corner decorative elements */}
                  <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-cyan-400/60 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-purple-400/60 rounded-bl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* More Bikes Button */}
      <div className="flex items-center justify-center mt-12">
        <div className="relative group">
          {/* Button glow effect */}
          <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-pink-500/30 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <Link 
            to="/product-detail" 
            onClick={scrollToTheTopOfThePage}
            className="relative block"
          >
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:from-cyan-600 hover:via-purple-600 hover:to-pink-600 text-white font-black text-xl rounded-full shadow-2xl transform hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-white/20">
              <span className="flex items-center gap-3">
                <span className="text-2xl animate-bounce">🏍️</span>
                More Bikes
                <span className="text-2xl animate-bounce delay-100">🏍️</span>
              </span>
            </button>
          </Link>

          {/* Decorative elements around button */}
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-cyan-400/60 rounded-full animate-ping"></div>
          <div className="absolute -bottom-2 -right-2 w-3 h-3 bg-purple-400/60 rounded-full animate-pulse delay-500"></div>
        </div>
      </div>
    </div>
  );
};

export default RecommendedCarousel;