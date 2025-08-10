import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Circle, Play, Pause } from "lucide-react";

// Mock data for demonstration
const mockData = [
  {
    url: "/images/posters/1.jpg",
    tags: ["Scooters / Daily Ride"],
    title: "Scooters / Daily Ride",
    description: "Everyday Freedom — Smooth, Stylish, and Reliable."
  },
  {
    url: "/images/posters/2.jpg",
    tags: ["Motorcycle Service & Support"],
    title: "Motorcycle Service & Support",
    description: "Your Journey, Our Care — Trusted Service Since Day One."
  },
  {
    url: "/images/posters/3.webp",
    tags: ["Adventure / Touring Bikes"],
    title: "Adventure / Touring Bikes",
    description: "Journey through ancient forests"
  },
  {
    url: "/images/posters/4.avif",
    tags: ["Sport Bikes"],
    title: "Sport Bikes",
    description: "Feel the Power — Precision Meets Performance."
  }
];

const CarouselPictureShow = () => {
  const data = mockData;
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const nextPic = () => {
    setCurrent(prev => prev === data.length - 1 ? 0 : prev + 1);
  };

  const prePic = () => {
    setCurrent(prev => prev === 0 ? data.length - 1 : prev - 1);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (!isPlaying || isHovered) return;
    
    const interval_id = setInterval(nextPic, 4000);
    return () => clearInterval(interval_id);
  }, [current, isPlaying, isHovered]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div 
        className="relative group rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-slate-900 to-slate-800"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Main carousel container */}
        <div className="relative h-[500px] overflow-hidden">
          <div
            className="flex transition-all duration-700 ease-out h-full"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {data.map((item, index) => (
              <div
                key={`slide-${index}`}
                className="min-w-full relative"
              >
                <img
                  src={item.url}
                  alt={item.tags[0]}
                  className="w-full h-full object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Content overlay */}
                <div className="absolute bottom-4 left-0 right-0 p-8 text-white">
                  <div className="transform transition-all duration-500 translate-y-0 opacity-100">
                    <h2 className="text-3xl font-bold mb-2 tracking-wide">
                      {item.title}
                    </h2>
                    <p className="text-lg opacity-90 max-w-md">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prePic}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full p-3 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 shadow-lg"
          aria-label="Previous image"
        >
          <ChevronLeft size={24} />
        </button>
        
        <button
          onClick={nextPic}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full p-3 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 shadow-lg"
          aria-label="Next image"
        >
          <ChevronRight size={24} />
        </button>

        {/* Play/Pause button */}
        <button
          onClick={togglePlayPause}
          className="absolute top-4 right-4 bg-black/30 backdrop-blur-sm hover:bg-black/50 text-white rounded-full p-2 transition-all duration-300 opacity-0 group-hover:opacity-100"
          aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm rounded-full px-4 py-2">
            {data.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className="transition-all duration-300 hover:scale-125"
                aria-label={`Go to slide ${index + 1}`}
              >
                <Circle 
                  size={12} 
                  className={`transition-all duration-300 ${
                    current === index 
                      ? "fill-white text-white scale-125" 
                      : "text-white/60 hover:text-white/80"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <div 
            className="h-full bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-100 ease-linear"
            style={{ 
              width: isPlaying && !isHovered ? `${((current + 1) / data.length) * 100}%` : `${((current + 1) / data.length) * 100}%`,
              opacity: isHovered ? 0.5 : 1
            }}
          />
        </div>
      </div>

      {/* Slide counter */}
      <div className="flex justify-center mt-6">
        <div className="bg-slate-100 dark:bg-slate-800 rounded-full px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          {current + 1} / {data.length}
        </div>
      </div>
    </div>
  );
};

export default CarouselPictureShow;