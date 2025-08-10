// CompanyCard.tsx
import SocialMediaCard from "./SocialMediaCard.conponent";

const CompanyCard = () => {
  return (
    <div className="space-y-6">
      {/* Company Name */}
      <div className="space-y-2">
        <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent leading-tight">
          Lokal Garage
        </h2>
        <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
      </div>
      
      {/* Location */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full">
          <span className="text-xl">📍</span>
        </div>
        <span className="text-xl font-bold text-white/90">Bulacan</span>
      </div>
      
      {/* Motto */}
      <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-6 border border-slate-600/30 backdrop-blur-sm">
        <div className="flex items-start gap-4">
          <div className="text-3xl opacity-50">"</div>
          <span className="text-lg text-slate-200 italic leading-relaxed">
            Trusted Rides, Trusted Service.
          </span>
          <div className="text-3xl opacity-50 self-end">"</div>
        </div>
      </div>
      
      {/* Contact Info */}
      <div className="space-y-4">
        <div className="flex items-center gap-4 group">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full group-hover:scale-110 transition-transform duration-300">
            <span className="text-xl">📞</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-slate-400 font-medium">Phone</span>
            <span className="text-xl text-white font-semibold">0939 827 1916 / 0975 511 0683</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 group">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-full group-hover:scale-110 transition-transform duration-300">
            <span className="text-xl">✉️</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-slate-400 font-medium">Email</span>
            <span className="text-lg text-white font-semibold break-all">apostolraj@gmail.com</span>
          </div>
        </div>
      </div>
      
      {/* Social Media */}
      <div className="pt-4">
        <div className="mb-3">
          <span className="text-sm text-slate-400 font-medium">Follow Us</span>
        </div>
        <SocialMediaCard />
      </div>
    </div>
  );
};

export default CompanyCard;


