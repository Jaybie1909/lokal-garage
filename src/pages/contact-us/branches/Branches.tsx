import { FakeAPIRespond } from "../../../assets/fakeAPI/FakeAPIRespond";
import { shopInterface } from "../../../assets/fakeAPI/interfaceFakeAPI";
import { FaPhone } from "react-icons/fa";
import { Link } from "react-router-dom";

const Branches = () => {
  const data: shopInterface[] = FakeAPIRespond.data.frontShop;
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black py-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(59,_130,_246,_0.1)_0%,_transparent_50%),_radial-gradient(circle_at_80%_80%,_rgba(139,_92,_246,_0.1)_0%,_transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[linear-gradient(45deg,_transparent_25%,_rgba(59,_130,_246,_0.02)_25%,_rgba(59,_130,_246,_0.02)_50%,_transparent_50%,_transparent_75%,_rgba(139,_92,_246,_0.02)_75%)]"></div>
      
      <div className="relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full px-6 py-3 backdrop-blur-sm border border-blue-500/30">
              <span className="text-blue-300 text-sm font-medium tracking-wide">🏢 OUR LOCATIONS</span>
            </div>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            Contact Us
          </h2>
          
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-full mx-auto mb-6"></div>
          
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Visit our branches and experience professional motorcycle services at convenient locations near you.
          </p>
        </div>

        {/* Cards Container */}
        <div className="flex flex-wrap justify-center items-stretch gap-8 px-6 max-w-7xl mx-auto">
          {data.map((item, index) => {
            return (
              <div
                key={item.phone}
                className="group w-full sm:max-w-[380px] lg:max-w-[350px] xl:max-w-[380px]"
              >
                <div className="relative bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl 
                               rounded-3xl shadow-2xl border border-slate-700/50 overflow-hidden h-full
                               hover:shadow-3xl hover:-translate-y-3 transition-all duration-500 ease-out
                               hover:border-blue-500/30 group-hover:bg-gradient-to-br group-hover:from-slate-800/95 group-hover:to-slate-900/95">
                  
                  {/* Glowing border effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm -z-10"></div>
                  
                  {/* Decorative corner elements */}
                  <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Image Section */}
                  <div className="relative overflow-hidden">
                    <Link to="#" className="block">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10"></div>
                      <img
                        className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700 ease-out filter brightness-90 group-hover:brightness-100"
                        src={`${item.url}`}
                        alt={item.alt}
                      />
                      
                      {/* Branch number badge */}
                      <div className="absolute top-4 left-4 z-20">
                        <div className="bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-bold border border-white/20">
                          Branch #{index + 1}
                        </div>
                      </div>
                      
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                    </Link>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div>
                      <Link to="#" className="block mb-4">
                        <h5 className="text-2xl font-bold text-white group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                          {item.name}
                        </h5>
                      </Link>
                      
                      <div className="mb-6">
                        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/30">
                          <p className="text-slate-300 text-base leading-relaxed italic">
                            "Where Your Ride Meets Expert Care.."
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Phone Button */}
                    <div className="mt-auto">
                      <Link
                        to={`#`}
                        className="nav-linker group/btn relative inline-flex items-center justify-center w-full px-6 py-4 
                                 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500
                                 rounded-2xl font-semibold text-white shadow-lg hover:shadow-xl 
                                 transition-all duration-300 transform hover:scale-105 active:scale-100
                                 border border-blue-500/30 hover:border-purple-500/50 overflow-hidden"
                      >
                        {/* Button glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300 rounded-2xl"></div>
                        
                        <div className="relative flex items-center gap-3">
                          <div className="p-2 bg-white/20 rounded-full group-hover/btn:scale-110 transition-transform duration-300">
                            <FaPhone className="text-sm" />
                          </div>
                          <span className="font-medium tracking-wide">{item.phone}</span>
                        </div>
                        
                        {/* Button shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000 ease-out"></div>
                      </Link>
                    </div>
                  </div>
                  
                  {/* Bottom gradient line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Bottom decorative elements */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 text-slate-400 text-sm">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-slate-600"></div>
            <span>Serving customers across all locations</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-slate-600"></div>
          </div>
        </div>
      </div>
      
      {/* Floating background elements */}
      <div className="absolute bottom-20 left-20 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
    </div>
  );
};

export default Branches;