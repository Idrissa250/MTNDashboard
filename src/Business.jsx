import React from "react";

const Business = ({ isDarkMode }) => {
  // Amakarita 9 ya MTN Rwanda Services
  const boxes = [
    { id: 1, title: "MoMo Pay", icon: "💰" },
    { id: 2, title: "Macye Macye", icon: "📱" },
    { id: 3, title: "MTN Home", icon: "🏠" },
    { id: 4, title: "Ikosora +", icon: "✨" },
    { id: 5, title: "Yolo Pack", icon: "😎" },
    { id: 6, title: "Prepaid", icon: "💳" },
    { id: 7, title: "Postpaid", icon: "📄" },
    { id: 8, title: "Roaming", icon: "✈️" },
    { id: 9, title: "Help Center", icon: "🎧" }
  ];

  return (
    <div className="animate-fadeIn space-y-6 pb-20 overflow-hidden">
      {/* Header */}
      <div className="bg-yellow-400 p-8 rounded-[2.5rem] text-black shadow-xl border-b-8 border-black transform -rotate-1">
        <h2 className="text-2xl font-black uppercase italic tracking-tighter">MTN Business Solutions</h2>
        <p className="text-[10px] font-bold uppercase opacity-80">Empowering Rwanda's Enterprises</p>
      </div>

      {/* MARQUEE SECTION */}
      <div className="relative flex overflow-hidden py-8">
        <div className="flex animate-marquee-cards gap-6 min-w-full">
          {/* Loop ya mbere */}
          {boxes.map((box) => (
            <div 
              key={box.id} 
              className={`flex-shrink-0 w-44 h-48 flex flex-col items-center justify-center rounded-[2.5rem] border-4 shadow-2xl transition-all hover:scale-110 hover:-rotate-3 ${
                isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-slate-100 text-black"
              }`}
            >
              <div className="text-5xl mb-3 drop-shadow-md">{box.icon}</div>
              <h3 className="text-xs font-black uppercase tracking-widest text-center px-2">
                {box.title}
              </h3>
              <div className="mt-4 w-10 h-1.5 bg-yellow-400 rounded-full"></div>
            </div>
          ))}

          {/* Duplicate kugira ngo marquee igume izenguruka */}
          {boxes.map((box) => (
            <div 
              key={`dup-${box.id}`} 
              className={`flex-shrink-0 w-44 h-48 flex flex-col items-center justify-center rounded-[2.5rem] border-4 shadow-2xl ${
                isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-slate-100 text-black"
              }`}
            >
              <div className="text-5xl mb-3">{box.icon}</div>
              <h3 className="text-xs font-black uppercase tracking-widest text-center px-2">
                {box.title}
              </h3>
              <div className="mt-4 w-10 h-1.5 bg-yellow-400 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Animations CSS */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee-cards {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-176px * 9 - 1.5rem * 9)); }
        }
        .animate-marquee-cards {
          animation: marquee-cards 30s linear infinite;
        }
        .animate-marquee-cards:hover {
          animation-play-state: paused;
        }
      `}} />
    </div>
  );
};

export default Business;