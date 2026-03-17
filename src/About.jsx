import React from "react";

const About = ({ isDarkMode }) => {
  const stats = [
    { label: "Subscribers", value: "7M+", icon: "👥" },
    { label: "MoMo Users", value: "4M+", icon: "💛" },
    { label: "4G Coverage", value: "99%", icon: "📡" },
    { label: "Years in Rwanda", value: "25+", icon: "🇷🇼" },
  ];

  return (
    <div className="animate-fadeIn pb-24 space-y-16">
      {/* Hero Section */}
      <div className={`relative p-12 rounded-[3rem] overflow-hidden border-4 ${isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-slate-100 shadow-2xl"}`}>
        <div className="relative z-10 max-w-2xl">
          <h1 className={`text-5xl font-black uppercase italic leading-none ${isDarkMode ? "text-yellow-400" : "text-black"}`}>
            Everywhere <br /> You Go.
          </h1>
          <p className="mt-6 text-sm font-bold text-slate-500 leading-relaxed uppercase tracking-wide">
            MTN Rwanda is the leading telecommunications company in the country. 
            Since 1998, we have been committed to connecting Rwandans and driving digital 
            inclusion through innovative mobile and financial services.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-yellow-400 transform skew-x-12 translate-x-10 hidden lg:block"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-yellow-400 p-8 rounded-[2.5rem] text-black text-center shadow-lg border-b-8 border-black transform hover:-translate-y-2 transition-transform">
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-3xl font-black italic">{stat.value}</div>
            <div className="text-[10px] font-bold uppercase opacity-70">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Vision & Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className={`p-10 rounded-[3rem] border-2 ${isDarkMode ? "bg-black border-zinc-800" : "bg-slate-100 border-transparent"}`}>
          <h2 className="text-2xl font-black uppercase italic mb-4 flex items-center">
            <span className="w-8 h-1 bg-yellow-400 mr-3"></span> Our Vision
          </h2>
          <p className="text-sm font-bold text-slate-500 leading-relaxed">
            To lead the delivery of a bold, new digital world to our customers. 
            We believe that everyone deserves the benefits of a modern connected life.
          </p>
        </div>
        <div className={`p-10 rounded-[3rem] border-2 ${isDarkMode ? "bg-black border-zinc-800" : "bg-slate-100 border-transparent"}`}>
          <h2 className="text-2xl font-black uppercase italic mb-4 flex items-center text-blue-700">
            <span className="w-8 h-1 bg-blue-700 mr-3"></span> Our Values
          </h2>
          <p className="text-sm font-bold text-slate-500 leading-relaxed">
            Leadership, Integrity, Relationship, Innovation, and a Can-Do attitude. 
            These are the pillars that guide our service to the Rwandan community.
          </p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-black p-12 rounded-[3rem] text-center border-4 border-yellow-400">
        <h3 className="text-yellow-400 text-3xl font-black uppercase italic mb-6">Want to Join the Team?</h3>
        <p className="text-white text-xs font-bold uppercase mb-8 opacity-60">Check out our latest career opportunities and be part of the yellow family.</p>
        <button className="px-12 py-4 bg-yellow-400 text-black font-black rounded-full uppercase hover:scale-110 transition-transform">
          View Careers
        </button>
      </div>
    </div>
  );
};

export default About;