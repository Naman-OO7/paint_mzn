import React, { useState } from 'react';
import { MessageCircle, Phone, Sparkles, X, Send, MapPin, ShieldCheck } from 'lucide-react';
import { STORE_INFO } from '../data/mockData';

interface FloatingWidgetsProps {
  onOpenSiteVisit: () => void;
}

export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({
  onOpenSiteVisit,
}) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [userMsg, setUserMsg] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    {
      sender: 'bot',
      text: 'Namaste! Welcome to Gupta Marble & Paints House (Muzaffarnagar). How can we assist you with Asian Paints, Berger, or waterproofing today?',
    },
  ]);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userMsg.trim()) return;

    const q = userMsg;
    setChatMessages((prev) => [...prev, { sender: 'user', text: q }]);
    setUserMsg('');

    setTimeout(() => {
      let reply = 'Thank you for reaching out! Our Muzaffarnagar store supervisor is available right now. You can also chat directly on WhatsApp at ' + STORE_INFO.phone + ' for instant shade recommendations or order dispatch.';
      if (q.toLowerCase().includes('price') || q.toLowerCase().includes('cost')) {
        reply = 'We offer up to 50% discount on MRP for top paint brands including Asian Paints, Berger, and Wembley. Book a free site laser measurement or contact our store desk!';
      } else if (q.toLowerCase().includes('visit') || q.toLowerCase().includes('book')) {
        reply = 'We provide 100% Free On-Site Inspection & Laser Measurement in Muzaffarnagar! Click "Book Free Site Visit" above to lock in your appointment.';
      }
      setChatMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 600);
  };

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(
        'Hello Gupta Marble & Paints House, I am visiting your website and have a query regarding paints/services.'
      )}`,
      '_blank'
    );
  };

  return (
    <>
      {/* 1. WhatsApp Button (Bottom Left as seen in screenshot) */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col items-center gap-2 font-nav">
        <button
          onClick={handleWhatsApp}
          className="group relative w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white flex items-center justify-center shadow-2xl transition-all hover:scale-105 cursor-pointer"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
          <span className="absolute left-full ml-3 px-3 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Chat on WhatsApp
          </span>
        </button>
      </div>

      {/* 2. Consultation Floating Widget (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end font-nav">
        {chatOpen ? (
          <div className="w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border-2 border-[#c5a059]/50 overflow-hidden mb-3 animate-in fade-in slide-in-from-bottom-2 duration-200 flex flex-col h-[420px]">
            {/* Header */}
            <div className="bg-[#071e16] text-[#e5c57a] p-4 flex items-center justify-between border-b border-[#c5a059]/30">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#0b2e23] border border-[#c5a059] flex items-center justify-center font-bold text-sm text-[#d4af37]">
                  P
                </div>
                <div>
                  <h4 className="text-xs font-bold leading-tight font-luxury text-[#f3e5ab]">Gupta Paints Store Desk</h4>
                  <div className="text-[10px] text-[#c5a059] flex items-center gap-1">
                    <span>Muzaffarnagar Experience Lounge</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#f3e5ab] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Action Badges */}
            <div className="bg-[#faf7f2] px-3 py-2 border-b border-[#ece4d6] flex items-center gap-2 overflow-x-auto text-[11px] no-scrollbar">
              <button
                onClick={onOpenSiteVisit}
                className="px-2.5 py-1 bg-white hover:bg-[#0f382c] hover:text-[#f3e5ab] border border-[#c5a059]/40 rounded-md font-semibold text-[#0b2e23] whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>Book Free Visit</span>
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-3.5 overflow-y-auto space-y-2.5 text-xs bg-white">
              {chatMessages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[#0f382c] text-[#f3e5ab] rounded-tr-none'
                        : 'bg-[#faf7f2] text-gray-800 rounded-tl-none border border-[#ece4d6]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendChat} className="p-2.5 bg-[#faf7f2] border-t border-[#ece4d6] flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask about rates, shades, seepage..."
                value={userMsg}
                onChange={(e) => setUserMsg(e.target.value)}
                className="flex-1 px-3 py-2 text-xs bg-white border border-[#c5a059]/40 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#0f382c]"
              />
              <button
                type="submit"
                className="p-2 bg-[#0f382c] hover:bg-[#07261c] text-[#d4af37] border border-[#c5a059]/40 rounded-xl shadow-xs cursor-pointer transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        ) : null}

        {/* Toggle Button "Store Desk" in Royal Green & Gold */}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="group bg-[#0f382c] hover:bg-[#07261c] active:scale-95 text-[#f3e5ab] px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2.5 border-2 border-[#c5a059] transition-all hover:scale-105 cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
          <span className="text-xs font-bold tracking-wider uppercase font-nav">Store Desk</span>
        </button>
      </div>
    </>
  );
};
