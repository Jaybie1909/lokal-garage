// CompanyDetail.tsx
import CompanyCard from "../../../components/CompanyCard.component";

const CompanyDetail = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,_rgba(59,_130,_246,_0.1)_0%,_transparent_50%),_radial-gradient(circle_at_75%_75%,_rgba(139,_92,_246,_0.1)_0%,_transparent_50%)]"></div>
      
      <div className="relative z-10 flex flex-col lg:flex-row gap-8 justify-center items-center w-full min-h-screen px-6 py-12">
        
        {/* Company Info Section */}
        <div className="lg:w-[50%] w-full max-w-2xl">
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 lg:p-12 
                         shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-500
                         hover:bg-gradient-to-br hover:from-white/15 hover:to-white/10">
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
            
            <div className="relative z-10">
              <div className="mb-6">
                <div className="inline-block bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full px-4 py-2 mb-4">
                  <span className="text-blue-300 text-sm font-medium">🏪 About Our Company</span>
                </div>
              </div>
              
              <CompanyCard />
            </div>
          </div>
        </div>
        
        {/* Image Section */}
        <div className="lg:w-[50%] w-full max-w-2xl h-[400px] lg:h-[650px]">
          <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl group">
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-black/20 z-10"></div>
            
            {/* Glowing border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm -z-10"></div>
            
            <div className="relative w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 rounded-3xl overflow-hidden">
              <div 
                className="bg-[url('/images/logo.jpg')] bg-no-repeat bg-contain bg-center w-full h-full
                           group-hover:scale-105 transition-transform duration-700 ease-out
                           filter brightness-90 group-hover:brightness-100"
                style={{
                  backgroundSize: 'contain',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
              ></div>
              
              {/* Bottom gradient overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent z-20"></div>
              
              {/* Optional badge */}
              <div className="absolute top-4 right-4 z-30">
                <div className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                  📍 Our Garage
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default CompanyDetail;