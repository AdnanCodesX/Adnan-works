import React from "react";

const skills = ["React", "Tailwind", "JavaScript", "Halal Finance", "Riba-Free Apps"];

const About = () => {
  return (
    <section className="relative bg-gray-50 py-20 px-6 md:px-20 overflow-hidden">
      
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-100 rounded-full blur-3xl opacity-50 -translate-x-20 -translate-y-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50 translate-x-20 translate-y-20"></div>

      <div className="container mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">

        {/* Left: Image + Floating Skill Badges */}
        <div className="w-full md:w-1/2 flex justify-center relative">
          <div className="relative w-full max-w-sm">
            
            {/* Gradient Frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400 via-green-400 to-indigo-500 rounded-2xl rotate-3 scale-105 opacity-20"></div>
            
            <div className="relative bg-white rounded-2xl p-4 shadow-2xl border border-gray-100">
              <img 
                src="https://i.ibb.co/M5DHQyZ2/your-image.jpg" 
                alt="Md Jobayer Adnan"
                className="rounded-xl w-full object-cover"
                onError={(e) => e.target.src="https://via.placeholder.com/400x500/10B981/FFFFFF?text=Md+Jobayer+Adnan"}
              />
            </div>

            {/* Floating Skill Badges */}
            {skills.map((skill, i) => (
              <span
                key={i}
                className={`absolute bg-[#10B981] text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg animate-bounce`}
                style={{
                  top: `${10 + i * 15}%`,
                  left: `${-10 + i * 20}%`,
                  animationDelay: `${i * 0.2}s`,
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Text */}
        <div className="w-full md:w-1/2 text-left">
          <h2 className="text-[#10B981] font-semibold uppercase tracking-wide mb-4 flex items-center">
            <span className="w-10 h-[2px] bg-[#10B981] mr-3"></span>
            About Me
          </h2>

          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Passionate Developer <br /> & Ethical Innovator
          </h1>

          <p className="text-gray-600 mb-6 leading-relaxed max-w-lg">
            Hello! I'm <span className="font-bold text-gray-800">Md Jobayer Adnan</span>, a React developer dedicated to building 
            <span className="text-indigo-600 font-medium"> modern, riba-free digital solutions</span>. 
            I combine cutting-edge technology with <span className="text-green-600 font-medium">Islamic finance principles</span> 
            to empower halal businesses and startups.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 max-w-lg">
            <div className="bg-white shadow-lg rounded-xl p-4 border-l-4 border-[#10B981]">
              <h3 className="text-sm font-bold text-gray-400 uppercase">Experience</h3>
              <p className="text-gray-800 font-semibold">2+ Years in Web Development</p>
            </div>
            <div className="bg-white shadow-lg rounded-xl p-4 border-l-4 border-indigo-500">
              <h3 className="text-sm font-bold text-gray-400 uppercase">Focus</h3>
              <p className="text-gray-800 font-semibold">Halal & Ethical Digital Solutions</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <a 
              href="#projects" 
              className="bg-[#10B981] text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-[#059669] transition duration-300"
            >
              View Projects
            </a>
            <a 
              href="#contact" 
              className="bg-white border-2 border-gray-200 text-gray-700 px-8 py-3 rounded-full font-bold hover:border-[#10B981] hover:text-[#10B981] transition duration-300"
            >
              Let's Connect
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
