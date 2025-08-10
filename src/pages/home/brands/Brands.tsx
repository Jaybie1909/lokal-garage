import { FakeAPIRespond } from "../../../assets/fakeAPI/FakeAPIRespond";
import { brandsInterface } from "../../../assets/fakeAPI/interfaceFakeAPI";
import { scrollToTheTopOfThePage } from "../../../components/ScrollToTheTopOfThePage.hook";
import { Link } from "react-router-dom";

const Brands = () => {
  const data: brandsInterface[] = FakeAPIRespond.data.brands;
  return (
    <div className="relative min-h-[500px] sm:min-h-[300px] lg:min-h-[200px] bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 dark:from-slate-800 dark:via-slate-700 dark:to-slate-900 py-12 overflow-hidden">
      
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        {/* Animated gradient orbs */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/3 w-48 h-48 bg-gradient-to-br from-purple-400/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400/10 to-orange-500/10 rounded-full blur-2xl animate-pulse delay-500"></div>
        
        {/* Floating particles */}
        <div className="absolute top-8 left-8 w-2 h-2 bg-cyan-400/60 rounded-full animate-bounce"></div>
        <div className="absolute top-16 right-12 w-1.5 h-1.5 bg-purple-400/60 rounded-full animate-ping delay-300"></div>
        <div className="absolute bottom-12 left-1/3 w-1 h-1 bg-pink-400/60 rounded-full animate-pulse delay-700"></div>
        <div className="absolute bottom-8 right-1/4 w-2.5 h-2.5 bg-yellow-400/60 rounded-full animate-bounce delay-1000"></div>
      </div>

      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"></div>

      {/* Title Section (optional, can be added) */}
      <div className="relative text-center mb-8 lg:mb-4">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-700 via-blue-600 to-purple-700 dark:from-slate-300 dark:via-blue-400 dark:to-purple-400 tracking-tight">
          Trusted Brands
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-2 rounded-full animate-pulse"></div>
      </div>

      {/* Brands Grid */}
      <div className="relative grid grid-cols-2 sm:grid-cols-4 lg:flex justify-evenly items-center h-full px-4">
        {data.map((item, index) => {
          return (
            <div 
              key={`${item.brandName}-brand`} 
              className="group m-auto relative"
              style={{ 
                animationDelay: `${index * 200}ms`,
                animation: 'fadeInUp 0.8s ease-out forwards'
              }}
            >
              {/* Brand container glow effect */}
              <div className="absolute -inset-6 bg-gradient-to-r from-cyan-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-cyan-500/20 group-hover:via-purple-500/10 group-hover:to-pink-500/20 rounded-2xl blur-xl transition-all duration-700"></div>
              
              {/* Brand card */}
              <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/40 dark:border-slate-600/40 transition-all duration-500 group-hover:scale-110 group-hover:shadow-2xl group-hover:bg-white/90 dark:group-hover:bg-slate-700/90">
                
                {/* Corner accents */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyan-400/60 rounded-tl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-purple-400/60 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-pink-400/60 rounded-bl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-yellow-400/60 rounded-br-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <Link 
                  to="/" 
                  onClick={scrollToTheTopOfThePage}
                  className="block relative overflow-hidden rounded-xl"
                >
                  {/* Image glow effect */}
                  <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400/0 via-purple-500/0 to-pink-500/0 group-hover:from-cyan-400/30 group-hover:via-purple-500/20 group-hover:to-pink-500/30 rounded-xl blur-sm transition-all duration-500"></div>
                  
                  <img
                    src={item.url}
                    alt={`${item.brandName}`}
                    className="relative h-[100px] w-auto mx-auto object-contain filter drop-shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-2xl group-hover:brightness-110"
                  />
                  
                  {/* Shine effect overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -skew-x-12 animate-pulse"></div>
                </Link>

                {/* Brand name overlay (appears on hover) */}
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="bg-gradient-to-r from-slate-800 to-slate-700 dark:from-white dark:to-slate-200 text-white dark:text-slate-800 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm shadow-lg">
                    {item.brandName}
                  </span>
                </div>
              </div>

              {/* Floating brand indicator */}
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom decorative line with animation */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-slate-400 dark:via-slate-600 to-transparent"></div>
      
      {/* Animated progress line */}
      <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 animate-pulse" style={{
        width: '100%',
        animation: 'progressLine 3s ease-in-out infinite'
      }}></div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes progressLine {
          0%, 100% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(0%);
          }
        }
      `}</style>
    </div>
  );
};

export default Brands;