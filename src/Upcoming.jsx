import React from "react";

const Upcoming = ({ isDarkMode }) => {
  const events = [
    {
      id: 1,
      date: "MAR 25",
      title: "MTN Kigali Marathon 2026",
      desc: "Join thousands of runners in the biggest marathon in Rwanda. Run for a cause!",
      location: "BK Arena - Kigali Heights",
      type: "Sports",
      color: "bg-yellow-400"
    },
    {
      id: 2,
      date: "APR 12",
      title: "MoMo Pay Summer Promo",
      desc: "Launch of the new cashback season. Win cars, phones, and cash prizes every week.",
      location: "Nationwide",
      type: "Promotion",
      color: "bg-blue-600"
    },
    {
      id: 3,
      date: "MAY 05",
      title: "Connect Rwanda Summit",
      desc: "A gathering of tech innovators discussing the future of 5G and AI in Rwanda.",
      location: "Kigali Convention Centre",
      type: "Tech",
      color: "bg-black"
    }
  ];

  return (
    <div className="animate-fadeIn pb-24 space-y-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b-4 border-yellow-400 pb-6">
        <div>
          <h1 className={`text-5xl font-black uppercase italic ${isDarkMode ? "text-white" : "text-black"}`}>
            Upcoming <br /> <span className="text-yellow-400">Events</span>
          </h1>
          <p className="text-xs font-bold uppercase mt-2 opacity-60 italic">Don't miss out on what's happening next.</p>
        </div>
        <div className="mt-4 md:mt-0">
          <span className="px-6 py-2 bg-black text-yellow-400 font-black rounded-full text-xs uppercase border-2 border-yellow-400">
            2026 Season
          </span>
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-6">
        {events.map((event) => (
          <div 
            key={event.id} 
            className={`group flex flex-col md:flex-row items-center rounded-[2.5rem] overflow-hidden border-2 transition-all hover:scale-[1.01] ${
              isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-slate-100 shadow-xl"
            }`}
          >
            {/* Date Box */}
            <div className={`w-full md:w-40 h-32 md:h-48 flex flex-col items-center justify-center text-white ${event.color}`}>
              <span className="text-4xl font-black italic">{event.date.split(' ')[1]}</span>
              <span className="text-sm font-bold uppercase tracking-widest">{event.date.split(' ')[0]}</span>
            </div>

            {/* Content */}
            <div className="flex-grow p-8">
              <div className="flex items-center space-x-2 mb-2">
                <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${isDarkMode ? "bg-zinc-800 text-yellow-400" : "bg-slate-100 text-black"}`}>
                  {event.type}
                </span>
                <span className="text-[10px] font-bold text-slate-400 flex items-center">
                   📍 {event.location}
                </span>
              </div>
              <h3 className={`text-2xl font-black uppercase italic mb-3 ${isDarkMode ? "text-white" : "text-black"}`}>
                {event.title}
              </h3>
              <p className="text-sm text-slate-500 font-bold leading-relaxed mb-6">
                {event.desc}
              </p>
              <button className={`px-8 py-3 rounded-xl font-black uppercase text-xs transition-all ${
                isDarkMode ? "bg-white text-black hover:bg-yellow-400" : "bg-black text-white hover:bg-yellow-400 hover:text-black"
              }`}>
                Set Reminder
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Newsletter / Stay Updated */}
      <div className="bg-yellow-400 p-10 rounded-[3rem] flex flex-col items-center text-center text-black border-4 border-black">
        <h3 className="text-3xl font-black uppercase italic mb-2">Never Miss an Update</h3>
        <p className="text-sm font-bold mb-8 uppercase opacity-80">Get notified about new events directly in your inbox.</p>
        <div className="flex w-full max-w-md bg-white p-2 rounded-2xl border-2 border-black">
          <input 
            type="email" 
            placeholder="Your Email" 
            className="flex-grow bg-transparent p-3 outline-none font-bold text-sm"
          />
          <button className="bg-black text-yellow-400 px-6 py-3 rounded-xl font-black uppercase text-xs">
            Join
          </button>
        </div>
      </div>
    </div>
  );
};

export default Upcoming;