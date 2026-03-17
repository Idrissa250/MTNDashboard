import React from "react";

const Services = ({ isDarkMode }) => {
  const allServices = [
    { 
      category: "Mobile Money", 
      items: [
        { title: "MoMo Pay", desc: "Pay merchants easily", icon: "🛒", code: "*182*8*1*-----#" },
        { title: "Send Money", desc: "Send to all networks", icon: "💸", code: "*182*1#" },
        { title: "Mokash", desc: "Save and get loans", icon: "🏦", code: "*182*5#" }
      ]
    },
    { 
      category: "Internet & Data", 
      items: [
        { title: "Yolo Packs", desc: "Best deals for youth", icon: "🔥", code: "*154#" },
        { title: "Monthly Data", desc: "Stay connected longer", icon: "🌐", code: "*311#" },
        { title: "MTN Home", desc: "Fast 4G/5G for home", icon: "🏠", code: "Fiber" }
      ]
    },
    { 
      category: "Other Services", 
      items: [
        { title: "Ikosora+", desc: "Upgrade your phone", icon: "✨", code: "*182*12#" },
        { title: "Macye Macye", desc: "Pay in installments", icon: "📱", code: "*182*12#" },
        { title: "XtraTime", desc: "Borrow airtime", icon: "⏳", code: "*151#" },
        { title: "Kavance", desc: "Pay With No Money", icon: "💸", code: "*182*5*4#"},
        { title: "Insuarence", desc: "Pay Insuarence Services With MTN", icon: "👥", code: "*182#" },
        { title: "Pay Blls", desc: "Pay Bills Easy and Fast.", icon: "🏦", code: "*182#" }
      ]
    }
  ];

  return (
    <div className="animate-fadeIn pb-24 space-y-12">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-[3rem] bg-yellow-400 p-10 text-black shadow-2xl border-4 border-black">
        <div className="relative z-10">
          <h1 className="text-4xl font-black uppercase italic leading-none">MTN Rwanda<br/>Service Center</h1>
          <p className="mt-4 font-bold text-sm uppercase opacity-70 italic tracking-widest">EVERY WHERE YOU GO.</p>
        </div>
        <div className="absolute -right-10 -bottom-10 opacity-20 transform rotate-12">
           <div className="text-[12rem] font-black italic">MTN</div>
        </div>
      </div>

      {/* Services Grid */}
      {allServices.map((section, idx) => (
        <div key={idx} className="space-y-6">
          <h2 className={`text-xl font-black uppercase flex items-center ${isDarkMode ? "text-yellow-400" : "text-black"}`}>
            <span className="w-12 h-1.5 bg-yellow-400 mr-4 rounded-full"></span>
            {section.category}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {section.items.map((item, i) => (
              <div 
                key={i} 
                className={`group p-8 rounded-[2.5rem] border-2 transition-all hover:scale-105 shadow-xl ${
                  isDarkMode 
                    ? "bg-zinc-900 border-zinc-800 hover:border-yellow-400" 
                    : "bg-yellow-400 border-slate-100 hover:border-black"
                }`}
              >
                <div className="text-5xl mb-6 transform group-hover:rotate-12 transition-transform">{item.icon}</div>
                <h3 className={`text-lg font-black uppercase italic ${isDarkMode ? "text-white" : "text-black"}`}>
                  {item.title}
                </h3>
                <p className="text-xs font-bold text-slate-500 mt-2 mb-6">{item.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="px-4 py-1.5 bg-yellow-400 text-black text-[10px] font-black rounded-full shadow-md">
                    {item.code}
                  </span>
                  <button className={`text-[10px] font-black uppercase underline ${isDarkMode ? "text-white" : "text-black"}`}>
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Services;