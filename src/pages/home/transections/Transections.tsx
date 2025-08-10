import { scrollToTheTopOfThePage } from "../../../components/ScrollToTheTopOfThePage.hook";
import { Link } from "react-router-dom";

const Transections = () => {
  const transList = ["Booking", "Trade", "Sell", "Buy"];

  const getButtonIcon = (item: string) => {
    switch(item) {
      case "Booking": return "📋";
      case "Trade": return "🔄";
      case "Sell": return "💰";
      case "Buy": return "🛒";
      default: return "⚡";
    }
  };

  const getGradientColors = (index: number) => {
    const gradients = [
      "from-blue-500 to-cyan-400",      // Booking - Blue to Cyan
      "from-purple-500 to-pink-400",    // Trade - Purple to Pink
      "from-green-500 to-emerald-400",  // Sell - Green to Emerald
      "from-orange-500 to-yellow-400"   // Buy - Orange to Yellow
    ];
    return gradients[index % gradients.length];
  };

  const getHoverGradients = (index: number) => {
    const hoverGradients = [
      "hover:from-blue-600 hover:to-cyan-500",
      "hover:from-purple-600 hover:to-pink-500", 
      "hover:from-green-600 hover:to-emerald-500",
      "hover:from-orange-600 hover:to-yellow-500"
    ];
    return hoverGradients[index % hoverGradients.length];
  };

  return (
    <div className="relative min-h-[200px] bg-gradient-to-br from-orange-400 via-orange-500 to-red-500 py-8 overflow-hidden">
      
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        {/* Animated gradient orbs */}
        <div className="absolute top-0 left-0 w-48 h-48 bg-gradient-to-br from-yellow-400/20 to-orange-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-br from-red-400/20 to-pink-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-white/10 to-yellow-200/10 rounded-full blur-2xl animate-pulse delay-500"></div>
        
        {/* Floating particles */}
        <div className="absolute top-8 left-12 w-3 h-3 bg-white/40 rounded-full animate-bounce"></div>
        <div className="absolute top-16 right-16 w-2 h-2 bg-yellow-200/60 rounded-full animate-ping delay-300"></div>
        <div className="absolute bottom-12 left-1/4 w-2.5 h-2.5 bg-white/50 rounded-full animate-pulse delay-700"></div>
        <div className="absolute bottom-8 right-1/3 w-1.5 h-1.5 bg-orange-200/60 rounded-full animate-bounce delay-1000"></div>
      </div>

      {/* Top and bottom accent lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-300 via-white to-red-300"></div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-red-300 via-white to-yellow-300"></div>

      {/* Title Section */}
      <div className="relative text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-black text-white drop-shadow-lg tracking-tight">
          <span className="text-yellow-200">Our</span> Services
        </h2>
        <div className="w-24 h-1 bg-white/60 mx-auto mt-2 rounded-full animate-pulse"></div>
      </div>

      {/* Transaction Buttons Grid */}
      <div className="relative grid grid-cols-2 md:flex justify-evenly items-center gap-6 px-4">
        {transList.map((item, index) => (
          <Link
            onClick={scrollToTheTopOfThePage}
            to="/contact-us"
            className="group mx-auto"
            key={`transection-${index}`}
          >
            <div className="relative">
              {/* Button glow effect */}
              <div className={`absolute -inset-3 bg-gradient-to-r ${getGradientColors(index)} opacity-0 group-hover:opacity-30 rounded-3xl blur-xl transition-all duration-500`}></div>
              
              {/* Main button */}
              <button className={`
                relative w-[180px] h-[70px] text-white font-black text-xl rounded-2xl
                bg-gradient-to-r ${getGradientColors(index)} ${getHoverGradients(index)}
                transform hover:scale-110 active:scale-105 
                transition-all duration-300 ease-out
                shadow-2xl hover:shadow-3xl
                border-2 border-white/20 hover:border-white/40
                backdrop-blur-sm
                flex items-center justify-center gap-3
                group-hover:rotate-1 group-active:-rotate-1
              `}>
                
                {/* Button shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -skew-x-12 animate-pulse rounded-2xl"></div>
                
                {/* Icon */}
                <span className="text-3xl group-hover:animate-bounce relative z-10">
                  {getButtonIcon(item)}
                </span>
                
                {/* Text */}
                <span className="relative z-10 tracking-wide drop-shadow-sm">
                  {item}
                </span>

                {/* Corner accents */}
                <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-white/30 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-white/30 rounded-bl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              {/* Floating indicator */}
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
              </div>

              {/* Button reflection effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10 rounded-2xl pointer-events-none opacity-60"></div>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom decorative wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-8 fill-white/10">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" className="fill-white/20"></path>
        </svg>
      </div>
    </div>
  );
};

export default Transections;