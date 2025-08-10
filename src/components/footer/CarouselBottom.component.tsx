import { useState } from "react";
import { Link } from "react-router-dom"; // ✅ import Link
import { FakeAPIRespond } from "../../assets/fakeAPI/FakeAPIRespond";
import { bikeDataInterface } from "../../assets/fakeAPI/interfaceFakeAPI";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CarouselBottom = () => {
  const data: bikeDataInterface[] = FakeAPIRespond.data.bikeData;
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const totalSlides = Math.ceil(data.length / 4); // Show 4 items at once

  const preSlide = () => {
    setCurrent(current >= 1 ? current - 1 : totalSlides - 1);
  };

  const nextSlide = () => {
    setCurrent(current < totalSlides - 1 ? current + 1 : 0);
  };

  const goToSlide = (index: number) => {
    setCurrent(index);
  };

  // ✅ Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto">
      {/* Main carousel container */}
      <div
        className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 rounded-2xl shadow-2xl"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>

        {/* Carousel track */}
        <div className="relative h-72 lg:h-80 p-8">
          <div
            className="flex gap-6 h-full transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
              <div key={slideIndex} className="flex gap-6 min-w-full">
                {data
                  .slice(slideIndex * 4, (slideIndex + 1) * 4)
                  .map((item, itemIndex) => {
                    const globalIndex = slideIndex * 4 + itemIndex;
                    return (
                      <Link
                        key={globalIndex}product-detail
                        to={`/product-detail/${globalIndex}`}
                        onClick={scrollToTop} // ✅ scrolls to top on click
                        className="group flex-1 cursor-pointer"
                      >
                        <div className="relative h-full bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:bg-white/10 hover:border-white/20 hover:shadow-2xl">
                          {/* Shimmer effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

                          {/* Image container */}
                          <div className="flex items-center justify-center h-full p-4">
                            <img
                              src={item.pictures[0]}
                              alt={`Product ${globalIndex + 1}`}
                              className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>

                          {/* Overlay gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                      </Link>
                    );
                  })}
              </div>
            ))}
          </div>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={preSlide}
          className={`absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:bg-white/20 hover:scale-110 hover:shadow-lg ${
            isHovered
              ? "translate-x-0 opacity-100"
              : "-translate-x-2 opacity-60"
          }`}
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={nextSlide}
          className={`absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:bg-white/20 hover:scale-110 hover:shadow-lg ${
            isHovered
              ? "translate-x-0 opacity-100"
              : "translate-x-2 opacity-60"
          }`}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center mt-6 gap-2">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === current
                ? "bg-blue-500 scale-125 shadow-lg shadow-blue-500/30"
                : "bg-gray-400 hover:bg-gray-300 hover:scale-110"
            }`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="mt-4 w-full bg-gray-200 rounded-full h-1 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-700 ease-out rounded-full"
          style={{
            width: `${((current + 1) / totalSlides) * 100}%`,
          }}
        />
      </div>
    </div>
  );
};

export default CarouselBottom;
