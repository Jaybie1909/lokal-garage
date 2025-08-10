import { bikeDataInterface } from "../../../assets/fakeAPI/interfaceFakeAPI";
import { scrollToTheTopOfThePage } from "../../../components/ScrollToTheTopOfThePage.hook";
import { Link } from "react-router-dom";

// ✅ Accept products prop
const ProductCard = ({ products }: { products: bikeDataInterface[] }) => {
  return (
    <div className="flex flex-wrap justify-center items-start gap-6 p-6 my-8 transition-all duration-300 ease-in-out">
      {products.map((item, index) => {
        return (
          <div
            key={`product-card-${index}`}
            className="group flex-1 min-w-[100%] sm:max-w-[45%] sm:min-w-[45%] lg:max-w-[30%] lg:min-w-[30%] xl:min-w-[384px] xl:max-w-sm 
                     rounded-3xl shadow-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-black 
                     p-1 sm:min-h-[500px] hover:shadow-3xl hover:-translate-y-2 
                     transition-all duration-500 ease-out overflow-hidden relative
                     before:absolute before:inset-0 before:bg-gradient-to-br before:from-blue-500/20 before:via-purple-500/10 before:to-cyan-500/20 
                     before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100"
          >
            {/* Glowing border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10"></div>
            
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-3 relative z-10 h-full">
              <Link
                to={`/product-detail/${index}`}
                onClick={scrollToTheTopOfThePage}
                className="block relative overflow-hidden rounded-2xl group-hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10"></div>
                <img
                  className="w-full h-48 object-cover rounded-2xl group-hover:scale-110 transition-transform duration-700"
                  src={item.pictures[0]}
                  alt={item.tags[0]}
                />
                <div className="absolute top-3 right-3 z-20">
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md border ${
                      item.isAvailable === "Available"
                        ? "bg-green-500/80 text-white border-green-400/50 shadow-green-500/25"
                        : item.isAvailable === "Booked"
                        ? "bg-yellow-500/80 text-black border-yellow-400/50 shadow-yellow-500/25"
                        : "bg-red-500/80 text-white border-red-400/50 shadow-red-500/25"
                    } shadow-lg`}
                  >
                    {item.isAvailable}
                  </div>
                </div>
              </Link>
              
              <div className="px-2 pt-4 text-white">
                <div className="flex justify-between flex-wrap items-center mb-3">
                  <div className="font-bold text-xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    {`${item.brand} ${item.version}`}
                  </div>
                  <div className="text-sm text-slate-300 bg-slate-700/50 px-2 py-1 rounded-full">
                    Y.{item.year}
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                    ₱{item.price}
                  </div>
                  
                  <div className="flex items-center gap-4 text-slate-300">
                    <span className="bg-slate-700/50 px-3 py-1 rounded-full text-sm">
                      {item.cc} cc
                    </span>
                  </div>
                  
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 border border-slate-700/50">
                    <span className="text-sm text-slate-300">Down Payment:</span>
                    <div className="text-lg font-semibold text-orange-400">
                      ₱{(Number(item.price.replace(/[^\d.]/g, "")) * 0.3).toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="pt-2">
                    <button
                      className={`w-full py-3 rounded-xl font-semibold text-white transition-all duration-300 transform
                        ${item.isAvailable === "Available"
                          ? "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105 active:scale-100"
                          : "bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 shadow-lg shadow-slate-500/25"
                        }`}
                    >
                      {item.isAvailable === "Available" ? "🚀 Book Now" : "📋 More Details"}
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="px-3 pt-4 pb-2">
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, tagIndex) => {
                    return (
                      <Link 
                        key={`tag-${tag}-${tagIndex}`}
                        to="#"
                        className="inline-block bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500
                                 rounded-full px-3 py-1 text-xs font-medium text-slate-200 
                                 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-slate-500/25
                                 border border-slate-600/50 backdrop-blur-sm"
                      >
                        #{tag}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductCard;