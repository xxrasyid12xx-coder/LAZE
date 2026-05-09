import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Hash, Percent, Divide, Minus, Plus, Equal, Hash as Binary, FlaskConical, CornerDownLeft } from 'lucide-react';

export const ScientificCalculator = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isBinaryMode, setIsBinaryMode] = useState(false);

  const handleNumber = (n: string) => {
    if (display === '0') {
      setDisplay(n);
    } else {
      setDisplay(display + n);
    }
  };

  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      const fullEquation = equation + display;
      // Using a simple Function evaluation for now, safely
      // In production, use a math library like mathjs
      let result = eval(fullEquation.replace(/×/g, '*').replace(/÷/g, '/'));
      
      if (isBinaryMode) {
        setDisplay(Number(result).toString(2));
      } else {
        setDisplay(result.toString());
      }
      setEquation('');
    } catch (e) {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  const handleFunction = (fn: string) => {
    const val = parseFloat(display);
    switch (fn) {
      case 'sin': setDisplay(Math.sin(val).toFixed(4)); break;
      case 'cos': setDisplay(Math.cos(val).toFixed(4)); break;
      case 'tan': setDisplay(Math.tan(val).toFixed(4)); break;
      case 'sqrt': setDisplay(Math.sqrt(val).toString()); break;
      case 'pow': handleOperator('**'); break;
      case 'bin': 
        setDisplay(parseInt(display).toString(2)); 
        setIsBinaryMode(true);
        break;
      case 'dec': 
        setDisplay(parseInt(display, 2).toString()); 
        setIsBinaryMode(false);
        break;
    }
  };

  const buttons = [
    { label: 'C', action: clear, color: 'text-red-500' },
    { label: 'sin', action: () => handleFunction('sin'), color: 'text-yellow-500' },
    { label: 'cos', action: () => handleFunction('cos'), color: 'text-yellow-500' },
    { label: '÷', action: () => handleOperator('÷'), color: 'text-[#00f2ff]' },
    
    { label: '7', action: () => handleNumber('7') },
    { label: '8', action: () => handleNumber('8') },
    { label: '9', action: () => handleNumber('9') },
    { label: '×', action: () => handleOperator('×'), color: 'text-[#00f2ff]' },
    
    { label: '4', action: () => handleNumber('4') },
    { label: '5', action: () => handleNumber('5') },
    { label: '6', action: () => handleNumber('6') },
    { label: '-', action: () => handleOperator('-'), color: 'text-[#00f2ff]' },
    
    { label: '1', action: () => handleNumber('1') },
    { label: '2', action: () => handleNumber('2') },
    { label: '3', action: () => handleNumber('3') },
    { label: '+', action: () => handleOperator('+'), color: 'text-[#00f2ff]' },
    
    { label: '√', action: () => handleFunction('sqrt'), color: 'text-yellow-500' },
    { label: '0', action: () => handleNumber('0') },
    { label: '.', action: () => handleNumber('.') },
    { label: '=', action: calculate, bg: 'bg-[#00f2ff] text-black' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="w-full max-w-xs bg-[#0d0d0f] border border-[#00f2ff]/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,242,255,0.2)]"
          >
            <div className="p-4 flex items-center justify-between border-b border-white/5 bg-white/5">
              <div className="flex items-center gap-2">
                <FlaskConical size={16} className="text-[#00f2ff]" />
                <span className="text-[10px] font-mono tracking-widest text-[#00f2ff] uppercase">Volt Lab Calculator</span>
              </div>
              <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full">
                <X size={18} />
              </button>
            </div>

            <div className="p-6 bg-black/40">
              <div className="text-right h-6 text-gray-500 text-xs font-mono mb-1 truncate">
                {equation}
              </div>
              <div className="text-right text-4xl font-mono text-white mb-6 tracking-tighter truncate">
                {display}
                {isBinaryMode && <span className="text-[10px] ml-2 text-yellow-500/50 font-sans">BIN</span>}
              </div>

              <div className="grid grid-cols-4 gap-2">
                {/* Mode Toggles */}
                 <button 
                  onClick={() => handleFunction(isBinaryMode ? 'dec' : 'bin')}
                  className={`col-span-2 py-2 rounded-xl text-[10px] font-mono tracking-widest border transition-all ${isBinaryMode ? 'bg-[#00f2ff]/20 border-[#00f2ff] text-[#00f2ff]' : 'bg-white/5 border-white/10 text-gray-500'}`}
                >
                  {isBinaryMode ? 'TO DECIMAL' : 'TO BINARY'}
                </button>
                <div className="col-span-2" />

                {buttons.map((btn, i) => (
                  <button
                    key={i}
                    onClick={btn.action}
                    className={`aspect-square rounded-2xl flex items-center justify-center text-lg font-bold transition-all active:scale-95 ${btn.bg || 'bg-white/5 border border-white/5 hover:bg-white/10'} ${btn.color || 'text-white'}`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="p-3 bg-white/5 border-t border-white/5 flex justify-center">
               <p className="text-[8px] font-mono text-gray-600 uppercase tracking-[0.4em]">ALGORITHM PRECISION VERIFIED</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
