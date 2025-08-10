import { useState } from "react";
import { brandList, versionList, year, typeOfBike } from "./searchList";
const bgImage = '/images/shop/relative/1.webp';

type FilterType = {
  brand: string;
  version: string;
  year: string;
  type: string;
};

interface SearchBarProps {
  onFilterChange: React.Dispatch<React.SetStateAction<FilterType>>;
}

const SearchBar = ({ onFilterChange }: SearchBarProps) => {
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedVersion, setSelectedVersion] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const handleChange = (type: string, value: string) => {
    if (type === "brand") setSelectedBrand(value);
    if (type === "version") setSelectedVersion(value);
    if (type === "year") setSelectedYear(value);
    if (type === "type") setSelectedType(value);

    onFilterChange((prev: FilterType) => ({
      ...prev,
      [type]: value, // ✅ Dynamically update the right filter
    }));
  };

  return (
    <div 
      className="relative min-h-[280px] flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark overlay for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
      
      {/* Animated background pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-cyan-600/20 animate-pulse"></div>
      
      {/* Main content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Find Your Perfect Ride
          </h2>
          <p className="text-slate-300 text-lg">Filter and discover the bike of your dreams</p>
        </div>
        
        <form className="backdrop-blur-md bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Brand */}
            <div className="group">
              <label className="block text-sm font-medium text-white mb-2 opacity-90">
                🏷️ Brand
              </label>
              <div className="relative">
                <select
                  className="w-full bg-gradient-to-r from-slate-800/90 to-slate-700/90 backdrop-blur-sm 
                           font-semibold capitalize border border-slate-600/50 text-white text-sm 
                           rounded-2xl p-4 pr-10 appearance-none cursor-pointer
                           hover:from-slate-700/90 hover:to-slate-600/90 hover:border-blue-400/50
                           focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400
                           transition-all duration-300 shadow-lg hover:shadow-xl"
                  value={selectedBrand}
                  onChange={(e) => handleChange("brand", e.target.value)}
                >
                  <option value="" className="bg-slate-800 text-white">All Brands</option>
                  {brandList.map((item, index) => (
                    <option key={index} value={item} className="bg-slate-800 text-white">
                      {item}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-slate-300 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            {/* Version */}
            <div className="group">
              <label className="block text-sm font-medium text-white mb-2 opacity-90">
                🔧 Version
              </label>
              <div className="relative">
                <select
                  className="w-full bg-gradient-to-r from-slate-800/90 to-slate-700/90 backdrop-blur-sm 
                           font-semibold capitalize border border-slate-600/50 text-white text-sm 
                           rounded-2xl p-4 pr-10 appearance-none cursor-pointer
                           hover:from-slate-700/90 hover:to-slate-600/90 hover:border-blue-400/50
                           focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400
                           transition-all duration-300 shadow-lg hover:shadow-xl"
                  value={selectedVersion}
                  onChange={(e) => handleChange("version", e.target.value)}
                >
                  <option value="" className="bg-slate-800 text-white">All Brands</option>
                  {versionList.map((item, index) => (
                    <option key={index} value={item.version} className="bg-slate-800 text-white">
                      {item.version}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-slate-300 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>



            {/* Year */}
            <div className="group">
              <label className="block text-sm font-medium text-white mb-2 opacity-90">
                📅 Year
              </label>
              <div className="relative">
                <select
                  className="w-full bg-gradient-to-r from-slate-800/90 to-slate-700/90 backdrop-blur-sm 
                           font-semibold capitalize border border-slate-600/50 text-white text-sm 
                           rounded-2xl p-4 pr-10 appearance-none cursor-pointer
                           hover:from-slate-700/90 hover:to-slate-600/90 hover:border-green-400/50
                           focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-400
                           transition-all duration-300 shadow-lg hover:shadow-xl"
                  value={selectedYear}
                  onChange={(e) => handleChange("year", e.target.value)}
                >
                  <option value="" className="bg-slate-800 text-white">All Years</option>
                  {year.map((item, index) => (
                    <option key={index} value={item} className="bg-slate-800 text-white">
                      {item}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-slate-300 group-hover:text-green-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Type */}
            <div className="group">
              <label className="block text-sm font-medium text-white mb-2 opacity-90">
                🏍️ Type
              </label>
              <div className="relative">
                <select
                  className="w-full bg-gradient-to-r from-slate-800/90 to-slate-700/90 backdrop-blur-sm 
                           font-semibold capitalize border border-slate-600/50 text-white text-sm 
                           rounded-2xl p-4 pr-10 appearance-none cursor-pointer
                           hover:from-slate-700/90 hover:to-slate-600/90 hover:border-cyan-400/50
                           focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400
                           transition-all duration-300 shadow-lg hover:shadow-xl"
                  value={selectedType}
                  onChange={(e) => handleChange("type", e.target.value)}
                >
                  <option value="" className="bg-slate-800 text-white">All Types</option>
                  {typeOfBike.map((item, index) => (
                    <option key={index} value={item} className="bg-slate-800 text-white">
                      {item}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-slate-300 group-hover:text-cyan-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            
          </div>
          
          {/* Clear filters button */}
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => {
                setSelectedBrand("");
                setSelectedVersion("");
                setSelectedYear("");
                setSelectedType("");
                onFilterChange({ brand: "", version: "", year: "", type: "" });
              }}
              className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-red-500/80 to-pink-500/80 
                       text-white text-sm font-medium rounded-full hover:from-red-500 hover:to-pink-500 
                       transition-all duration-300 backdrop-blur-sm border border-red-400/30
                       hover:scale-105 active:scale-95 shadow-lg hover:shadow-red-500/25"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Clear All Filters
            </button>
          </div>
        </form>
        
        {/* Decorative elements */}
        <div className="absolute top-4 left-4 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-4 right-4 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>
    </div>
  );
};

export default SearchBar;