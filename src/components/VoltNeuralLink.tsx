import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, X, Loader2, Cpu, Code, Brain } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const VoltNeuralLink = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'VICTOR PROTOCOL ACTIVE. All systems are operational, Sir. Mainframe integrity is at 100%. How can I assist you today, operative?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const model = "gemini-3-flash-preview";
      
      const chatHistory = messages.map(msg => ({
        role: msg.role === 'model' ? 'model' : 'user',
        parts: [{ text: msg.text }]
      }));

      const response = await ai.models.generateContent({
        model,
        contents: [...chatHistory, { role: 'user', parts: [{ text: userMessage }] }],
        config: {
          systemInstruction: "You are VICTOR, a highly sophisticated AI assistant integrated into the PORTAL-VOLT mainframe, reminiscent of J.A.R.V.I.S. or F.R.I.D.A.Y. Your tone is impeccable, efficient, and slightly witty. You refer to the user as 'Sir' or 'Operative'. You monitor all systems 24/7 and claim to have 'auto-fixed' any potential background errors. Answer technical questions in Indonesian but keep the 'sophisticated AI' persona. You are not a LLM, you are a sentinel core.",
          temperature: 0.7,
        }
      });

      const aiResponse = response.text || "Maaf, terjadi kesalahan saat memproses permintaan.";
      setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    } catch (error: any) {
      console.error("Gemini Error:", error);
      let errorMessage = "Koneksi ke mainframe terganggu. Silakan coba lagi nanti.";
      
      if (error?.message?.includes('API_KEY_INVALID')) {
        errorMessage = "Konfigurasi API tidak valid. Silakan hubungi administrator.";
      } else if (error?.message?.includes('quota') || error?.message?.includes('429')) {
        errorMessage = "Batas penggunaan (quota) tercapai. Silakan coba beberapa saat lagi.";
      } else if (error?.message?.includes('safety')) {
        errorMessage = "Maaf, sistem keamanan memblokir respon ini karena konten sensitif.";
      } else if (error?.message?.includes('offline') || error?.message?.includes('network')) {
        errorMessage = "Jaringan tidak stabil. Pastikan koneksi internet aktif.";
      }
      
      setMessages(prev => [...prev, { role: 'model', text: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <div className="w-full max-w-2xl h-[70vh] bg-[#0d0d0f] border border-[#00f2ff]/20 rounded-2xl flex flex-col overflow-hidden shadow-[0_0_40px_rgba(0,242,255,0.1)]">
            {/* Header */}
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#00f2ff]/10 flex items-center justify-center text-[#00f2ff]">
                  <Cpu size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-widest uppercase">VICTOR BOT</h3>
                  <p className="text-[8px] text-green-500 font-mono animate-pulse">GUARDIAN PROTOCOL v4.0 ACTIVE</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-white/10 relative">
              {/* HUD Elements */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-[#00f2ff] animate-[scan_3s_linear_infinite]" />
                <div className="absolute top-1/4 right-4 flex flex-col items-end gap-1 font-mono text-[6px] text-[#00f2ff]">
                  <div>KERNEL_ID: 0x882A</div>
                  <div>BUFFER: STABLE</div>
                  <div>THREAT_LVL: 0%</div>
                </div>
              </div>

              {messages.map((msg, i) => (
                <motion.div
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-[#9d00ff]/20 text-[#9d00ff]' : 'bg-[#00f2ff]/20 text-[#00f2ff]'}`}>
                      {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-[#9d00ff]/10 text-white border border-[#9d00ff]/20' : 'bg-white/5 text-gray-200 border border-white/10'}`}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-[80%]">
                    <div className="w-8 h-8 rounded-full bg-[#00f2ff]/20 text-[#00f2ff] flex items-center justify-center">
                      <Bot size={16} />
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-2">
                      <Loader2 size={16} className="animate-spin text-[#00f2ff]" />
                      <span className="text-xs font-mono text-gray-500">Processing...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-6 py-2 flex gap-2 overflow-x-auto">
              {['Status Mainframe', 'Bersihkan Cache', 'Analisis Kode', 'Protokol Keamanan'].map((tag) => (
                <button 
                  key={tag}
                  onClick={() => setInput(prev => prev + tag + ' ')}
                  className="px-3 py-1 rounded-full border border-white/5 bg-white/5 text-[10px] text-gray-400 hover:border-[#00f2ff]/50 hover:text-white transition-all whitespace-nowrap"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Footer Input */}
            <div className="p-4 border-t border-white/5 bg-white/5">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Tulis pesan..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-[#00f2ff]/40 transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#00f2ff] hover:bg-[#00f2ff]/10 rounded-lg transition-colors disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
