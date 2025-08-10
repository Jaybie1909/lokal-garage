const ProfessionalUsedCarVendor = () => {
  return (
    <div className="px-[5%] py-12">
      <div className="lg:relative w-full lg:h-[350px] h-[380px] overflow-hidden">
        {/* Background decorative element with gradient */}
        <div className="lg:absolute hidden lg:flex top-[8%] left-[2%] w-[94%] h-[220px] z-10 bg-gradient-to-br from-slate-800/30 via-blue-900/20 to-purple-900/30 backdrop-blur-sm rounded-3xl border border-white/10 shadow-2xl">
          {/* Animated background pattern */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
          
          {/* Corner accents */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cyan-400/60 rounded-tl-xl"></div>
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-purple-400/60 rounded-tr-xl"></div>
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-yellow-400/60 rounded-bl-xl"></div>
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-pink-400/60 rounded-br-xl"></div>
        </div>

        {/* Main content container */}
        <div className="lg:absolute lg:bottom-[20px] lg:right-[2%] w-full lg:w-[94%] h-[280px] flex lg:z-20 m-auto bg-gradient-to-r from-slate-900/95 via-slate-800/90 to-slate-900/95 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl overflow-hidden">
          
          {/* Animated background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10"></div>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"></div>
          
          {/* Title Section */}
          <div className="relative px-6 sm:px-8 lg:w-[35%] flex items-center justify-center bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm">
            <div className="flex flex-col justify-center space-y-2 text-center lg:text-left">
              <div className="space-y-1">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 text-4xl lg:text-5xl font-black tracking-tight transform hover:scale-105 transition-transform duration-300">
                  Professional
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 text-4xl lg:text-5xl font-black tracking-tight transform hover:scale-105 transition-transform duration-300">
                  Used Motor
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 text-4xl lg:text-5xl font-black tracking-tight transform hover:scale-105 transition-transform duration-300">
                  Vendor
                </span>
              </div>
              
              {/* Decorative line */}
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto lg:mx-0 rounded-full mt-4 animate-pulse"></div>
            </div>
            
            {/* Side accent */}
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-24 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full hidden lg:block"></div>
          </div>

          {/* Stats Section */}
          <div className="relative w-full lg:w-[65%] flex justify-evenly items-center p-4">
            
            {/* Years Experience */}
            <div className="group hover:scale-110 transition-all duration-500 ease-out">
              <div className="h-[200px] w-[140px] relative flex flex-col items-center justify-center bg-gradient-to-br from-slate-700/30 to-slate-800/30 rounded-2xl border border-white/10 shadow-lg backdrop-blur-sm hover:shadow-2xl hover:border-cyan-400/30 transition-all duration-300">
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/0 to-purple-500/0 group-hover:from-cyan-400/10 group-hover:to-purple-500/10 rounded-2xl transition-all duration-500"></div>
                
                <div className="relative z-10 text-center">
                  <div className="font-black text-[120px] leading-none text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 filter drop-shadow-lg animate-pulse">
                    5
                  </div>
                  <div className="font-bold text-xl text-cyan-300 mt-1 animate-bounce">
                    Years
                  </div>
                  <div className="font-bold text-2xl text-white/90 mt-1 tracking-wide">
                    Experience
                  </div>
                </div>
                
                {/* Corner accent */}
                <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-cyan-400/60 rounded-tr-lg group-hover:border-cyan-400 transition-colors duration-300"></div>
              </div>
            </div>

            {/* Branch */}
            <div className="group hover:scale-110 transition-all duration-500 ease-out">
              <div className="h-[200px] w-[140px] relative flex flex-col items-center justify-center bg-gradient-to-br from-slate-700/30 to-slate-800/30 rounded-2xl border border-white/10 shadow-lg backdrop-blur-sm hover:shadow-2xl hover:border-purple-400/30 transition-all duration-300">
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/0 to-pink-500/0 group-hover:from-purple-400/10 group-hover:to-pink-500/10 rounded-2xl transition-all duration-500"></div>
                
                <div className="relative z-10 text-center">
                  <div className="font-black text-[120px] leading-none text-transparent bg-clip-text bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 filter drop-shadow-lg animate-pulse">
                    1
                  </div>
                  <div className="font-bold text-xl text-purple-300 mt-1 animate-bounce">
                    Branch
                  </div>
                  <div className="font-bold text-2xl text-white/90 mt-1 tracking-wide">
                    In Navotas
                  </div>
                </div>
                
                {/* Corner accent */}
                <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-purple-400/60 rounded-tl-lg group-hover:border-purple-400 transition-colors duration-300"></div>
              </div>
            </div>

            {/* Warranty */}
            <div className="group hover:scale-110 transition-all duration-500 ease-out">
              <div className="h-[200px] w-[140px] relative flex flex-col items-center justify-center bg-gradient-to-br from-slate-700/30 to-slate-800/30 rounded-2xl border border-white/10 shadow-lg backdrop-blur-sm hover:shadow-2xl hover:border-yellow-400/30 transition-all duration-300">
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-orange-500/0 group-hover:from-yellow-400/10 group-hover:to-orange-500/10 rounded-2xl transition-all duration-500"></div>
                
                <div className="relative z-10 text-center">
                  <div className="font-black text-[120px] leading-none text-transparent bg-clip-text bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 filter drop-shadow-lg animate-pulse">
                    1
                  </div>
                  <div className="font-bold text-lg text-yellow-300 mt-1 animate-bounce">
                    Month
                  </div>
                  <div className="font-bold text-2xl text-white/90 mt-1 tracking-wide">
                    Warranty
                  </div>
                </div>
                
                {/* Corner accent */}
                <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-yellow-400/60 rounded-br-lg group-hover:border-yellow-400 transition-colors duration-300"></div>
              </div>
            </div>
          </div>

          {/* Floating particles effect */}
          <div className="absolute top-4 left-1/4 w-2 h-2 bg-cyan-400/60 rounded-full animate-ping"></div>
          <div className="absolute bottom-8 right-1/3 w-1 h-1 bg-purple-400/60 rounded-full animate-pulse"></div>
          <div className="absolute top-1/2 right-8 w-1.5 h-1.5 bg-yellow-400/60 rounded-full animate-ping"></div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalUsedCarVendor;