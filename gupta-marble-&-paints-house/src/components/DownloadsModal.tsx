import React, { useState } from 'react';
import { X, FileText, Download, Check, BookOpen } from 'lucide-react';
import { DOWNLOAD_ITEMS } from '../data/mockData';

interface DownloadsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadsModal: React.FC<DownloadsModalProps> = ({ isOpen, onClose }) => {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDownload = (id: string, title: string) => {
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
      const blob = new Blob([`Gupta Marble & Paints House - Official Brochure: ${title}`], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs font-nav animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-2 border-[#c5a059]/40 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header in Royal Green */}
        <div className="bg-[#071e16] text-[#e5c57a] p-6 flex items-center justify-between border-b border-[#c5a059]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0b2e23] border border-[#c5a059] text-[#d4af37] flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-luxury text-[#f3e5ab]">Downloads &amp; Technical Shade Books</h3>
              <p className="text-xs text-[#c5a059]">
                Official digital shade cards, product guides &amp; technical specification data sheets
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#f3e5ab] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-3.5">
          {DOWNLOAD_ITEMS.map((item) => (
            <div
              key={item.id}
              className="p-4 bg-[#faf7f2] rounded-2xl border border-[#ece4d6] hover:border-[#c5a059] hover:bg-white transition-all flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#0b2e23] text-[#d4af37] border border-[#c5a059]/40 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-[#0b2e23] font-luxury truncate">{item.title}</h4>
                  <div className="text-[11px] text-gray-500">
                    <span className="font-semibold text-[#14493a]">{item.brand}</span> • {item.type} • {item.size} • {item.pages}
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleDownload(item.id, item.title)}
                disabled={downloadingId === item.id}
                className="px-4 py-2 bg-[#0f382c] hover:bg-[#07261c] border border-[#c5a059] active:scale-95 text-[#f3e5ab] text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 flex-shrink-0 transition-all cursor-pointer"
              >
                {downloadingId === item.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Downloading...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Download</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#faf7f2] border-t border-[#ece4d6] flex items-center justify-between text-xs text-gray-500">
          <span>Printed physical shade cards can also be collected free at our Muzaffarnagar lounge.</span>
          <button onClick={onClose} className="px-4 py-2 text-xs font-bold text-gray-700 hover:text-black cursor-pointer">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
