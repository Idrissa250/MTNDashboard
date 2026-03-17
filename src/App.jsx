import { useState, useEffect } from "react";
import axios from "axios";
import Business from "./Business";
import Services from "./Services";
import About from "./About";
import Upcoming from "./Upcoming";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [view, setView] = useState("personal");
  const [showSms, setShowSms] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [transferData, setTransferData] = useState({ phone: "", amount: "", pin: "" });
  const [recipientName, setRecipientName] = useState("");
  const [smsMessage, setSmsMessage] = useState("");

  const [userData, setUserData] = useState({
    username: "SICK BOY",
    airtime: 5000,
    data_gb: 100,
    momo_balance: 1250000,
  });

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleTransfer = () => {
    setTransferData({ phone: "", amount: "", pin: "" });
    setRecipientName("");
    setShowTransferModal(true);
  };

  const handleFinalTransfer = async () => {
    const { phone, amount, pin } = transferData;
    if (!phone || !amount || !pin) return alert("Uzuza neza amadata yose!");
    try {
      const res = await axios.post("http://localhost:5000/transfer", {
        fromUser: "SICK BOY",
        toPhone: phone,
        amount: Number(amount),
        pin: pin
      });
      if (res.data.msg === "Success") {
        setUserData(prev => ({ ...prev, momo_balance: res.data.newBalance }));
        setShowTransferModal(false);
        const transactionId = Math.floor(Math.random() * 1000000000);
        setSmsMessage(`Y'ello! Transaction of ${Number(amount).toLocaleString()} RWF to ${recipientName || phone} was successful. Ref: ${transactionId}. New Balance: ${res.data.newBalance.toLocaleString()} RWF.`);
        setShowSms(true);
      }
    } catch (error) {
      alert("Error: " + (error.response?.data?.msg || "Server Error!"));
    }
  };

  const handleAction = (type) => {
    const amount = Number(prompt(`Andika amafaranga kuri ${type}:`));
    if (amount > 0 && amount <= userData.momo_balance) {
      setUserData((prev) => ({
        ...prev,
        momo_balance: prev.momo_balance - amount,
        airtime: type === "Top Up" ? prev.airtime + amount : prev.airtime,
      }));
      alert(`${type} Successful!`);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border-4 border-yellow-400">
          <div className="flex flex-col items-center mb-8 text-black">
            <div className="bg-yellow-400 w-24 h-12 rounded-full flex items-center justify-center font-black text-2xl italic">MTN</div>
            <h1 className="text-2xl font-black uppercase mt-4 italic">Welcome Back</h1>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full p-4 border-2 rounded-2xl font-bold outline-none text-black" placeholder="Username" required />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-4 border-2 rounded-2xl font-bold outline-none text-black" placeholder="Password" required />
            <button type="submit" className="w-full py-4 bg-yellow-400 font-black uppercase rounded-2xl text-black shadow-lg">Sign In</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans flex flex-col transition-all duration-500 ${isDarkMode ? "bg-zinc-950 text-white" : "bg-slate-50 text-slate-900"}`}>
      
      {/* TRANSFER MODAL */}
      {showTransferModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-yellow-400 w-full max-w-md rounded-[40px] border-4 border-black overflow-hidden shadow-2xl animate-fadeIn">
            <div className="bg-black p-6 text-yellow-400 flex justify-between items-center">
              <h2 className="font-black italic uppercase text-xl italic">MoMo Transfer</h2>
              <button onClick={() => setShowTransferModal(false)} className="text-3xl font-bold">×</button>
            </div>
            <div className="p-8 space-y-4 text-black">
              <input type="text" placeholder="Recipient Phone" className="w-full p-4 rounded-2xl border-2 border-black font-bold outline-none" onChange={(e) => setTransferData({...transferData, phone: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <input type="number" placeholder="Amount" className="w-full p-4 rounded-2xl border-2 border-black font-bold outline-none" onChange={(e) => setTransferData({...transferData, amount: e.target.value})} />
                <input type="password" maxLength="4" placeholder="PIN" className="w-full p-4 rounded-2xl border-2 border-black font-bold outline-none text-center" onChange={(e) => setTransferData({...transferData, pin: e.target.value})} />
              </div>
              <button onClick={handleFinalTransfer} className="w-full py-5 bg-black text-yellow-400 font-black rounded-3xl uppercase border-2 border-white">Confirm Transfer</button>
            </div>
          </div>
        </div>
      )}

      {/* SMS POPUP */}
      {showSms && (
        <div className="fixed top-24 right-5 z-50 w-80 animate-bounce">
          <div className="bg-yellow-400 text-black p-4 rounded-lg shadow-2xl border-2 border-black">
            <div className="flex justify-between items-center mb-2">
              <span className="font-black text-xs uppercase">MTN MoMo Notification</span>
              <button onClick={() => setShowSms(false)} className="font-bold text-lg">×</button>
            </div>
            <p className="font-mono text-[11px] italic leading-tight">{smsMessage}</p>
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <nav className="bg-yellow-400 h-20 flex items-center justify-between px-6 lg:px-12 shadow-md sticky top-0 z-50 text-black">
        <div className="flex items-center space-x-6">
          <div className="bg-black text-yellow-400 font-black text-2xl px-4 py-1 rounded-full italic border-2 border-white">MTN</div>
          <div className="hidden lg:flex space-x-4">
            {["personal", "business", "services", "about", "upcoming"].map((m) => (
              <button key={m} onClick={() => setView(m)} className={`font-black text-[10px] uppercase px-3 py-1 rounded ${view === m ? "bg-black text-yellow-400 shadow-lg" : "text-black"}`}>{m}</button>
            ))}
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="w-16 h-8 rounded-full bg-white border-2 border-black flex items-center p-1">
            <div className={`w-6 h-6 rounded-full bg-black transition-transform ${isDarkMode ? "translate-x-8" : "translate-x-0"}`}></div>
          </button>
          <div className="text-right hidden sm:block">
            <p className="text-[9px] font-black uppercase opacity-60 italic leading-none">Welcome Back</p>
            <p className="text-sm font-black italic uppercase leading-none">{username || "SICK BOY"}</p>
          </div>
          <button onClick={() => setIsLoggedIn(false)} className="w-12 h-12 bg-black border-2 border-white rounded-full flex items-center justify-center text-yellow-400 font-black italic shadow-lg">SB</button>
        </div>
      </nav>

      {/* MAIN */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-6 lg:p-10">
        {view === "personal" && (
          <div className="animate-fadeIn">
            {/* Header Video */}
            <div className="mb-10 overflow-hidden rounded-[40px] shadow-2xl bg-black aspect-video relative border-4 border-yellow-400">
              <iframe className="w-full h-full" src="https://www.youtube.com/embed/ZIPhJ7AGgg8?autoplay=1&mute=1&loop=1" frameBorder="0" allowFullScreen></iframe>
            </div>

            {/* Balances */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className={`p-8 rounded-[35px] border-b-[10px] border-yellow-400 ${isDarkMode ? "bg-zinc-900 text-white" : "bg-white text-black shadow-xl"}`}>
                <h3 className="text-[10px] font-black uppercase opacity-50 italic mb-2">Total Airtime</h3>
                <p className="text-4xl font-black italic">{userData.airtime.toLocaleString()} RWF</p>
                <button onClick={() => handleAction("Top Up")} className="mt-6 w-full py-3 bg-yellow-400 text-black font-black uppercase text-[10px] rounded-2xl">Top Up</button>
              </div>
              <div className="bg-black text-white p-8 rounded-[35px] border-b-[10px] border-zinc-800 shadow-2xl">
                <h3 className="text-[10px] font-black uppercase opacity-40 italic mb-2">Data Balance</h3>
                <p className="text-4xl font-black text-yellow-400 italic">{userData.data_gb} GB</p>
              </div>
              <div className="bg-blue-700 text-white p-8 rounded-[35px] border-b-[10px] border-blue-900 shadow-2xl">
                <h3 className="text-[10px] font-black uppercase opacity-50 italic mb-2">MoMo Balance</h3>
                <p className="text-4xl font-black italic">{userData.momo_balance.toLocaleString()} RWF</p>
                <div className="grid grid-cols-2 gap-3 mt-6">
                  <button onClick={handleTransfer} className="py-3 bg-white/20 rounded-2xl text-[10px] font-black uppercase">Transfer</button>
                  <button onClick={() => handleAction("Withdraw")} className="py-3 bg-black/40 rounded-2xl text-[10px] font-black uppercase">Withdraw</button>
                </div>
              </div>
            </div>

            {/* MOMO PAY SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              <div className="rounded-[35px] overflow-hidden bg-black shadow-2xl aspect-video border-2 border-yellow-400">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/0gAfkUZINKk" frameBorder="0" allowFullScreen></iframe>
              </div>
              <div className="bg-yellow-400 p-10 rounded-[35px] flex flex-col justify-center items-center text-center text-black border-4 border-black shadow-2xl">
                <div className="w-20 h-20 bg-black rounded-3xl mb-6 flex items-center justify-center font-black text-yellow-400 text-2xl italic rotate-3 shadow-xl">MoMo</div>
                <h3 className="text-4xl font-black italic uppercase mb-4 tracking-tighter">MoMo Pay</h3>
                <p className="font-bold text-sm mb-8 uppercase opacity-80 tracking-widest leading-relaxed">
                  Safe, Cashless & Easy.<br />Pay any Merchant instantly with No Extra Charges!
                </p>
                <button className="px-12 py-4 bg-black text-yellow-400 font-black rounded-full uppercase text-xs border-2 border-white hover:scale-105 transition-transform">Pay Now</button>
              </div>
            </div>
            {/* SECTION TITLE FOR ADS */}
<div className="mb-8 border-l-8 border-yellow-400 pl-6">
  <h2 className="text-3xl font-black italic uppercase tracking-tighter text-black dark:text-yellow-400">
    Exclusive Offers & Promotions
  </h2>
  <p className="text-[10px] font-bold uppercase opacity-60 tracking-[0.2em]">
    Discover the best deals from MTN Rwandacell tailored for you
  </p>
</div>

{/* ADVERTISE CARDS (Ya grid yawe isanzwe) */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10 text-black">
  {/* ... (Code y'amakarita 6 nkurangiye guha hejuru) */}
</div>

            {/* ADVERTISE CARDS (6 CARDS) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10 text-black">
              {[
                { title: "IKOSORA +", desc: "4G smartphone in installments. Own it today!", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400" },
                { title: "TUNGA TACI", desc: "Go Digital With New MTN TACI. Connect faster.", img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400" },
                { title: "MTN MIFI", desc: "Fast 4G internet for office and home use.", img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400" },
                { title: "MACYE MACYE", desc: "Own a phone now, pay small small daily.", img: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=400" },
                { title: "MOMO PAY", desc: "Safe and cashless payments at any merchant.", img: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=400" },
                { title: "DATA DEALS", desc: "Triple your bundles now with Gwa mo'n.", img: "https://images.unsplash.com/photo-1540655037529-dec987208707?w=400" },
              ].map((item, idx) => (
                <div key={idx} className={`rounded-[35px] overflow-hidden shadow-2xl border-2 hover:-translate-y-2 transition-all duration-300 ${isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-slate-100"}`}>
                  <img src={item.img} className="w-full h-44 object-cover" alt={item.title} />
                  <div className="p-8">
                    <h3 className="text-xl font-black italic uppercase">{item.title}</h3>
                    <p className="text-slate-500 text-[10px] font-bold mt-2 mb-6 uppercase leading-relaxed">{item.desc}</p>
                    <button className="w-full py-3 bg-black text-yellow-400 font-black rounded-2xl uppercase text-[10px] hover:bg-yellow-400 hover:text-black transition-all">View Details</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "business" && <Business isDarkMode={isDarkMode} />}
        {view === "services" && <Services isDarkMode={isDarkMode} />}
        {view === "about" && <About isDarkMode={isDarkMode} />}
        {view === "upcoming" && <Upcoming isDarkMode={isDarkMode} />}
      </main>

      {/* FOOTER */}
      <footer className="bg-black text-yellow-400 h-20 flex items-center overflow-hidden border-t-4 border-white mt-auto">
        <div className="flex animate-marquee whitespace-nowrap font-black uppercase text-2xl italic">
          {["Triple Data Reward", "Pay With MoMo Pay", "MTN Ikosora +", "MTN Rwandacell", "EVERY WHERE YOU GO."].map((s, i) => (
            <span key={i} className="mx-16">{s}</span>
          ))}
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 30s linear infinite; }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}} />
    </div>
  );
}