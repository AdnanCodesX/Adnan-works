import React from 'react';

const Hero = () => {
  const imageUrl = "https://i.ibb.co/M5DHQyZ2/your-image.jpg"; // আপনার image URL দিন
  
  return (
    <div className="relative min-h-screen flex items-center bg-[#F9FAFB] px-6 md:px-20 overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-50 -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-50 -ml-20 -mb-20"></div>

      <div className="container mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
        
        {/* Left Side: Image with Professional Border */}
        <div className="w-full md:w-1/2 flex justify-center items-center">
          <div className="relative w-full">
            {/* The Golden/Green Gradient Frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500 via-green-500 to-indigo-500 rounded-[2rem] rotate-3 scale-105 opacity-20"></div>
            
            <div className="relative bg-white p-4 md:p-6 rounded-[2rem] shadow-2xl border border-gray-100">
              <img 
                src={imageUrl}
                alt="Md Jobayer Adnan"
                className="rounded-[1.5rem] w-full max-w-[300px] md:max-w-[400px] h-auto object-cover"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/600x700/10B981/FFFFFF?text=Md+Jobayer+Adnan";
                }}
              />
              
              {/* Badge Overlay */}
              <div className="absolute bottom-8 left-[-20px] bg-white px-6 py-3 rounded-xl shadow-xl border-l-4 border-[#10B981]">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">My Vision</p>
                <p className="text-sm font-extrabold text-gray-800">100% Riba-Free Vision</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Text Content */}
        <div className="w-full md:w-1/2 text-left">
          <h2 className="text-[#10B981] font-semibold tracking-wide uppercase mb-4 flex items-center">
            <span className="w-10 h-[2px] bg-[#10B981] mr-3"></span>
            React Developer & Ethical Consultant
          </h2>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
            Crafting <span className="text-indigo-700">Ethical</span> <br /> 
            Digital Solutions
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
            Hi, I'm <span className="font-bold text-gray-800">Md Jobayer Adnan</span>. 
            I build modern web applications with <span className="text-indigo-600 font-medium">React</span>, 
            guided by the principles of <span className="text-green-600 font-medium">Islamic Finance</span>. 
            Dedicated to riba-free innovation and helping halal businesses scale.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-[#10B981] text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-[#059669] transition duration-300">
              View My Projects
            </button>
            <button className="bg-white border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-full font-bold hover:border-[#10B981] hover:text-[#10B981] transition duration-300">
              Halal Business Inquiry
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;
