import { FakeAPIRespond } from "../../../assets/fakeAPI/FakeAPIRespond";
import { relativePicInterface } from "../../../assets/fakeAPI/interfaceFakeAPI";

const RelativeStories = () => {
  const data: relativePicInterface[] = FakeAPIRespond.data.relativePic;
  return (
    <div className="mb-12 py-8 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {data.map((item, index) => {
        const isEven = index % 2 === 0;
        return (
          <div
            key={`relative-key-${index}`}
            className={`relative grid lg:gap-16 md:gap-8 gap-6 lg:grid-cols-2 w-full px-[5%] mt-8 mb-16 group ${
              isEven ? 'lg:grid-flow-col' : 'lg:grid-flow-col-dense'
            }`}
          >
            {/* Background decorative element */}
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/10 via-purple-500/5 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out blur-xl"></div>
            
            {/* Image container */}
            <div className={`relative w-full h-full ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
              <div className="relative overflow-hidden rounded-3xl shadow-2xl transform group-hover:scale-105 transition-all duration-700 ease-out">
                {/* Image glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-700 blur-sm"></div>
                
                {/* Main image */}
                <div className="relative bg-white rounded-3xl overflow-hidden">
                  <img
                    src={`${item.url}`}
                    alt={`${item.alt}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  
                  {/* Image overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-4 right-4 w-8 h-8 border-2 border-white/30 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 animate-pulse"></div>
                  <div className="absolute bottom-4 left-4 w-6 h-6 border-2 border-white/20 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-700 animate-ping"></div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-cyan-400/60 rounded-tl-3xl opacity-60 group-hover:opacity-100 group-hover:border-cyan-400 transition-all duration-500"></div>
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-purple-400/60 rounded-br-3xl opacity-60 group-hover:opacity-100 group-hover:border-purple-400 transition-all duration-500"></div>
              </div>
            </div>

            {/* Text container */}
            <div className={`relative w-full h-full flex items-center ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
              <div className="relative w-full p-8 lg:p-12">
                {/* Background card */}
                <div className="absolute -inset-6 bg-gradient-to-br from-white/80 via-slate-50/70 to-white/80 dark:from-slate-800/80 dark:via-slate-700/70 dark:to-slate-800/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 dark:border-slate-600/20 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Decorative quote mark */}
                  <div className="absolute -top-4 -left-2 text-6xl text-cyan-400/30 font-serif select-none">"</div>
                  
                  {/* Main text */}
                  <div className="relative">
                    <p className="text-lg md:text-xl lg:text-2xl font-semibold leading-relaxed text-slate-700 dark:text-slate-200 transform group-hover:translate-y-0 transition-all duration-500">
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 font-bold text-2xl md:text-3xl">
                        We
                      </span>{" "}
                      also offer flexible financing options, trade-ins, and after-sales support to make your experience as smooth as possible. Our goal is to make motorcycle ownership{" "}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 font-bold">
                        accessible and stress-free
                      </span>
                      , whether you're commuting daily or{" "}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600 dark:from-yellow-400 dark:to-orange-400 font-bold">
                        chasing adventure
                      </span>{" "}
                      on the weekends.
                    </p>

                    {/* Decorative elements */}
                    <div className="absolute -bottom-2 left-0 w-24 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 delay-300"></div>
                    
                    {/* Side accent line */}
                    <div className={`absolute top-0 ${isEven ? '-left-6' : '-right-6'} w-1 h-full bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500 rounded-full transform scale-y-0 group-hover:scale-y-100 transition-transform duration-700 delay-200`}></div>
                  </div>

                  {/* Floating particles */}
                  <div className="absolute top-8 right-4 w-2 h-2 bg-cyan-400/60 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 animate-bounce delay-100"></div>
                  <div className="absolute bottom-12 right-8 w-1 h-1 bg-purple-400/60 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 animate-pulse delay-300"></div>
                  <div className="absolute top-1/2 left-4 w-1.5 h-1.5 bg-pink-400/60 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-600 animate-ping delay-500"></div>
                </div>

                {/* Bottom decorative closing quote */}
                <div className="absolute -bottom-2 right-2 text-4xl text-purple-400/30 font-serif select-none transform rotate-180">"</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RelativeStories;