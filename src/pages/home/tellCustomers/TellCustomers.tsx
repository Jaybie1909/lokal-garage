const TellCustomers = () => {
  return (
    <div className="relative h-[300px] bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 px-[5%] flex items-center justify-center overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-4 left-8 w-32 h-32 bg-blue-400 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-8 right-12 w-24 h-24 bg-purple-400 rounded-full blur-lg animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-cyan-400 rounded-full blur-md animate-bounce delay-500"></div>
      </div>
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_1px_1px,_rgba(255,255,255,0.5)_1px,_transparent_0)] bg-[length:32px_32px]"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="backdrop-blur-sm bg-white/10 rounded-2xl border border-white/20 p-8 shadow-2xl">
          <h2 className="text-center text-2xl font-black lg:text-4xl bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent mb-4 tracking-tight">
            Lokal Garage
          </h2>
          
          {/* Decorative line */}
          <div className="flex justify-center mb-6">
            <div className="h-1 w-20 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full shadow-lg shadow-blue-400/50"></div>
          </div>
          
          <div className="px-[5%] text-sm text-center sm:text-base lg:text-lg">
            <p className="text-blue-100 leading-relaxed font-medium tracking-wide">
              Lokal Garage is your trusted destination for quality motorcycle buying and selling. We offer top brands, fair prices, and excellent service—
              <span className="text-cyan-300 font-semibold"> fueling your ride with passion and reliability.</span>
            </p>
          </div>
          
          {/* Subtle call-to-action hint */}
          <div className="flex justify-center mt-6">
            <div className="flex items-center gap-2 text-blue-200 text-sm font-medium animate-pulse">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>Your Journey Starts Here</span>
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom glow effect */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-32 bg-gradient-to-t from-blue-600/20 to-transparent blur-xl"></div>
    </div>
  );
};

export default TellCustomers;