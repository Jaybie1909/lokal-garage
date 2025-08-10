import { FakeAPIRespond } from "../../../assets/fakeAPI/FakeAPIRespond";
import { showroomInterface } from "../../../assets/fakeAPI/interfaceFakeAPI";
import { scrollToTheTopOfThePage } from "../../../components/ScrollToTheTopOfThePage.hook";
import { Link } from "react-router-dom";

const AboutUs = () => {
  const data: showroomInterface[] = FakeAPIRespond.data.showroom;
  
  return (
    <section className="min-h-[500px] lg:h-[600px] py-16 lg:py-20 px-6 lg:px-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div
  className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.03\'%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'2\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"
/>



      
      <div className="container mx-auto max-w-7xl h-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16 h-full">
          
          {/* Image Section */}
          <div className="flex-1 flex justify-center items-center">
            <div className="relative group">
              {/* Glowing background effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/20 via-red-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              
              {/* Image container */}
              <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 shadow-2xl">
                <img
                  src={data[0].url}
                  alt={data[0].showroomName}
                  className="max-w-full max-h-[350px] lg:max-h-[400px] rounded-xl object-cover shadow-lg transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-1 text-white space-y-6 lg:pr-8">
            {/* Header */}
            <div className="space-y-4">
              <h2 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent leading-tight">
                About Us
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"></div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <p className="text-lg lg:text-xl leading-relaxed text-gray-300 font-medium">
                At <span className="text-orange-400 font-bold">Lokal Garage</span>, we believe that every rider deserves a bike that matches their style, needs, and budget.
              </p>
              
              <p className="text-base lg:text-lg leading-relaxed text-gray-400">
                Whether you're a first-time buyer, a seasoned enthusiast, or looking to upgrade, our team is here to guide you through every step—from selection to final ride. We carefully inspect every motorcycle to ensure performance, safety, and satisfaction.
              </p>
            </div>

            {/* Call to Action */}
            <div className="pt-6">
              <Link to="/about-us" onClick={scrollToTheTopOfThePage}>
                <button className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold text-lg rounded-full shadow-lg transform hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden">
                  {/* Button glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  
                  {/* Button content */}
                  <span className="relative flex items-center gap-2">
                    Learn More
                    <svg 
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom decorative gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500"></div>
    </section>
  );
};

export default AboutUs;