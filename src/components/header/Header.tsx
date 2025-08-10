import { useState } from "react";
import { Link } from "react-router-dom";

function Header() {
  const navList = [
    ["Home", "/"],
    ["About", "/about-us"],
    ["Products", "/products"],
    ["Contact Us", "/contact-us"],
  ];

  const [isOpen, setIsOpen] = useState(false);
  //const [searchFocused, setSearchFocused] = useState(false);
  const handleClick = () => setIsOpen(!isOpen);

  const scrollToTheTopOfThePage = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="relative">
        {/* Main Header */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 shadow-2xl relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-2 right-20 w-20 h-20 bg-blue-400 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-4 left-16 w-16 h-16 bg-purple-400 rounded-full blur-lg animate-pulse delay-1000"></div>
          </div>
          
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_1px_1px,_rgba(255,255,255,0.3)_1px,_transparent_0)] bg-[length:24px_24px]"></div>
          
          <div className="flex items-center justify-between max-w-[1536px] mx-auto lg:h-[100px] h-[70px] py-[20px] px-[5%] relative z-10">
            {/* Logo Section - Text Logo */}
            <div className="sm:w-[250px] lg:w-[280px] xl:w-[320px] flex items-center justify-center">
              <Link
                onClick={scrollToTheTopOfThePage}
                to="/"
                className="cursor-pointer group relative"
              >
                <div className="relative">
                  {/* Glowing background effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/30 to-cyan-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-500 scale-95 group-hover:scale-100"></div>
                  
                  {/* Main text container */}
                  <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl px-4 py-2 border border-white/20 group-hover:border-blue-400/50 transition-all duration-300">
                    <div className="flex flex-col items-center">
                      {/* Main brand name */}
                      <h1 className="text-xl lg:text-2xl xl:text-3xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent transition-all duration-300 group-hover:from-cyan-300 group-hover:via-blue-300 group-hover:to-purple-400 tracking-tight">
                        Lokal
                      </h1>
                      
                      {/* Subtitle */}
                      <span className="text-sm lg:text-base xl:text-lg font-semibold bg-gradient-to-r from-slate-300 to-slate-400 bg-clip-text text-transparent group-hover:from-blue-200 group-hover:to-cyan-200 transition-all duration-300 tracking-wide">
                        Garage
                      </span>
                      
                      {/* Decorative underline */}
                      <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent mt-1 opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                  
                  {/* Motorcycle icon */}
                  <div className="absolute -top-1 -right-2 text-blue-400 group-hover:text-cyan-300 transition-colors duration-300 animate-bounce">
                    <span className="text-sm lg:text-base">🏍️</span>
                  </div>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden sm:flex items-center gap-2 absolute left-1/2 -translate-x-1/2">
              {navList.map(([title, url], index) => (
                <Link
                  onClick={scrollToTheTopOfThePage}
                  key={index}
                  to={url}
                  className="relative xl:w-[132px] lg:w-[110px] w-[80px] text-center font-bold text-white xl:text-[16px] lg:text-[14px] text-[12px] mx-1 px-4 py-2 rounded-full transition-all duration-300 ease-out group overflow-hidden cursor-pointer"
                >
                  {/* Animated background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 scale-0 group-hover:scale-100"></div>
                  
                  {/* Backdrop blur effect */}
                  <div className="absolute inset-0 backdrop-blur-sm bg-white/10 rounded-full border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                  
                  <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                    {title}
                  </span>
                  
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg shadow-blue-500/50"></div>
                </Link>
              ))}
            </nav>


            {/* Desktop Search */}
            {/* <div className="hidden sm:w-[185px] sm:flex justify-center">
              <div className={`relative transition-all duration-500 ease-out ${
                searchFocused ? 'lg:w-[200px] md:w-[140px] w-[120px]' : 'lg:w-[50px] w-[50px]'
              } h-[50px] rounded-full overflow-hidden group`}>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/20 rounded-full"></div>
                
                <input
                  type="text"
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  placeholder="Search..."
                  className="absolute top-0 left-0 w-full h-full py-3 pl-4 pr-14 text-sm text-white placeholder-blue-200 bg-transparent rounded-full border-none outline-none transition-all duration-300"
                />
                
                <button
                  type="button"
                  className="absolute top-1/2 right-3 transform -translate-y-1/2 w-8 h-8 flex items-center justify-center text-white hover:text-blue-300 transition-all duration-300 hover:scale-110 rounded-full hover:bg-white/10"
                >
                  🔍
                </button>
              </div>
            </div> */}

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="sm:hidden relative w-12 h-12 flex items-center justify-center text-white rounded-full backdrop-blur-sm bg-white/10 border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-110"
              onClick={handleClick}
            >
              {isOpen ? (
                <span className="text-2xl transition-transform duration-300 rotate-90">✕</span>
              ) : (
                <span className="text-2xl transition-transform duration-300">☰</span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`sm:hidden transition-all duration-300 ease-out overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-gradient-to-b from-slate-800 to-slate-900 backdrop-blur-lg border-t border-white/10">
            {/* Mobile Navigation */}
            <div className="flex flex-col py-4 px-[5%] space-y-2">
              {navList.map(([title, url], index) => (
                <Link
                  onClick={scrollToTheTopOfThePage}
                  key={index}
                  to={url}
                  className="relative py-3 px-4 text-center font-semibold text-white text-lg rounded-xl transition-all duration-300 hover:bg-white/10 hover:backdrop-blur-sm hover:scale-105 group overflow-hidden cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/20 group-hover:to-cyan-500/20 rounded-xl transition-all duration-300"></div>
                  <span className="relative z-10">{title}</span>
                </Link>
              ))}
            </div>

            {/* Mobile Search */}
            {/* <div className="px-[5%] pb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/20 rounded-full"></div>
                
                <input
                  type="text"
                  placeholder="Search here..."
                  className="w-full py-4 pl-6 pr-16 text-white placeholder-blue-200 bg-transparent rounded-full border-none outline-none"
                />
                
                <button 
                  type="button" 
                  className="absolute top-1/2 right-4 transform -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white hover:text-blue-300 transition-all duration-300 hover:scale-110 rounded-full hover:bg-white/10"
                >
                  <span className="text-2xl">→</span>
                </button>
              </div>
            </div> */}
          </div>
        </div>

        {/* Bottom glow effect */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-8 bg-gradient-to-t from-blue-900/30 to-transparent blur-xl pointer-events-none"></div>
      </header>
    </>
  );
}

export default Header;