/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { 
  Cpu, 
  ShieldCheck, 
  Zap, 
  ExternalLink, 
  ChevronRight, 
  Terminal, 
  User, 
  MapPin, 
  Briefcase, 
  Globe,
  Wifi,
  Database,
  ArrowRight,
  Info,
  MessageSquare,
  Activity,
  Newspaper,
  Check,
  Save,
  Lock,
  Edit3,
  Download,
  Sun,
  Moon,
  FileJson,
  AlertTriangle,
  Fingerprint,
  EyeOff,
  RefreshCw
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { FuturisticLoader } from './components/FuturisticLoader';
import { VoltNeuralLink } from './components/VoltNeuralLink';
import { ScientificCalculator } from './components/ScientificCalculator';

// --- Types ---
interface UserData {
  name: string;
  role: string;
  location: string;
  whatsapp: string;
  accessKey?: string;
  profilePic?: string;
  age?: string;
}

interface TerminalLog {
  text: string;
  type: 'info' | 'error' | 'success' | 'command' | 'system';
  timestamp: string;
}

type ViewType = 'main' | 'news' | 'data' | 'profile' | 'mainframe';

enum AppStage {
  SPLASH = 'splash',
  INTRO_FORM = 'intro_form',
  VALIDATION_PROCEDURE = 'validation_procedure',
  CARD_REVEAL = 'card_reveal',
  DASHBOARD = 'dashboard',
  TERMINATED = 'terminated'
}

// --- Components ---

const PortalItem = ({ 
  title, 
  desc, 
  icon, 
  onClick, 
  locked = false 
}: { 
  title: string; 
  desc: string; 
  icon: React.ReactNode; 
  onClick?: () => void;
  locked?: boolean;
}) => (
  <div 
    onClick={locked ? undefined : onClick}
    className={`portal-card rounded-xl p-5 flex flex-col gap-3 relative overflow-hidden group cursor-pointer ${locked ? 'opacity-60 grayscale cursor-not-allowed' : ''}`}
  >
    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
      {!locked && <TechParticles count={8} />}
    </div>
    <div className="flex justify-between items-start relative z-10">
      <span className="text-[9px] font-mono font-bold tracking-widest px-2 py-0.5 bg-[#00f2ff] border border-[#00f2ff]/30 rounded text-black uppercase">
        VOLT
      </span>
      <div className="text-gray-500 group-hover:text-[#00f2ff] group-hover:scale-110 transition-all">
        {locked ? <Lock size={14} /> : icon}
      </div>
    </div>
    
    {/* Decorative HUD corners */}
    <div className="hud-line hud-h top-0 left-0" />
    <div className="hud-line hud-v top-0 left-0" />
    <div className="hud-line hud-h bottom-0 right-0" />
    <div className="hud-line hud-v bottom-0 right-0" />
    
    <div className="relative z-10">
      <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-[#00f2ff] transition-colors">
        {locked ? title : <GlitchText text={title} />}
      </h3>
      <p className="text-xs text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors">{desc}</p>
    </div>

    {/* Hover highlight line */}
    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#00f2ff] group-hover:w-full transition-all duration-500" />
  </div>
);

const FuturisticLogo = () => (
  <div id="logo-container" className="relative flex flex-col items-center gap-6">
    <div className="text-center relative">
      <motion.div 
        animate={{ 
          opacity: [0.5, 1, 0.5],
          scale: [0.98, 1, 0.98]
        }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute -inset-8 bg-[#00f2ff]/5 blur-3xl rounded-full" 
      />
      <div className="flex items-center justify-center gap-4 mb-2">
        <div className="h-px w-8 bg-gradient-to-r from-transparent to-[#00f2ff]/50" />
        <div className="w-2 h-2 rounded-full bg-[#00f2ff] shadow-[0_0_10px_#00f2ff]" />
        <div className="h-px w-8 bg-gradient-to-l from-transparent to-[#00f2ff]/50" />
      </div>
      <h1 className="text-6xl font-black tracking-tighter italic relative z-10">
        <GlitchText text="PORTAL" /><span className="text-[#00f2ff] drop-shadow-[0_0_15px_rgba(0,242,255,0.4)]">VOLT</span>
      </h1>
      <div className="mt-4 flex flex-col items-center gap-1">
        <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-[#00f2ff]/50 to-transparent" />
        <p className="text-[10px] font-mono tracking-[0.5em] text-[#00f2ff] opacity-50 uppercase">Neural Link Established</p>
      </div>
    </div>
  </div>
);

const DataPackets = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="data-packet"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: Math.random() * window.innerHeight,
            opacity: 0 
          }}
          animate={{ 
            x: [null, Math.random() * window.innerWidth],
            y: [null, Math.random() * window.innerHeight],
            opacity: [0, 0.8, 0]
          }}
          transition={{ 
            duration: Math.random() * 8 + 8, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 5
          }}
        />
      ))}
    </div>
  );
};

const TechParticles = ({ count = 20, color = "#00f2ff" }: { count?: number, color?: string }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: '50%', 
            y: '50%',
            scale: 0,
            opacity: 1
          }}
          animate={{ 
            x: `${Math.random() * 200 - 100}%`,
            y: `${Math.random() * 200 - 100}%`,
            scale: Math.random() * 2,
            opacity: 0
          }}
          transition={{ 
            duration: Math.random() * 2 + 1, 
            repeat: Infinity,
            ease: "easeOut",
            delay: Math.random() * 2
          }}
          style={{ backgroundColor: color }}
          className="absolute w-1 h-1 rounded-full blur-[1px]"
        />
      ))}
    </div>
  );
};

const GlitchText = ({ text }: { text: string }) => {
  return (
    <div className="relative group inline-block">
      <span className="relative z-10">{text}</span>
      <motion.span 
        className="absolute inset-0 text-red-500 z-0 opacity-0 group-hover:opacity-50 select-none pointer-events-none"
        animate={{ x: [-2, 2, -2], y: [1, -1, 1] }}
        transition={{ repeat: Infinity, duration: 0.1 }}
      >
        {text}
      </motion.span>
      <motion.span 
        className="absolute inset-0 text-blue-500 z-0 opacity-0 group-hover:opacity-50 select-none pointer-events-none"
        animate={{ x: [2, -2, 2], y: [-1, 1, -1] }}
        transition={{ repeat: Infinity, duration: 0.1, delay: 0.05 }}
      >
        {text}
      </motion.span>
    </div>
  );
};

const ScanningLine = () => (
  <motion.div 
    initial={{ top: '-10%' }}
    animate={{ top: '110%' }}
    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
    className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00f2ff]/30 to-transparent z-50 pointer-events-none shadow-[0_0_15px_rgba(0,242,255,0.5)]"
  />
);

const ViewContainer = ({ children, isActive }: { children: React.ReactNode, isActive: boolean }) => (
  <AnimatePresence mode="wait">
    {isActive && (
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.98 }}
        animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
        exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.02 }}
        transition={{ 
          duration: 0.5, 
          ease: [0.16, 1, 0.3, 1] 
        }}
        className="w-full h-full relative"
      >
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);

const AccessCard = ({ user }: { user: UserData }) => {
  const isOwner = user.role === 'OWNER';
  return (
    <motion.div
      id="access-card-export"
      layoutId="access-card"
      className={`relative w-80 h-[480px] rounded-2xl p-6 overflow-hidden glass select-none shadow-2xl ${isOwner ? 'owner-glow border-[#9d00ff]/30' : 'border-white/20'}`}
      initial={{ rotateY: 90, opacity: 0 }}
      animate={{ rotateY: 0, opacity: 1 }}
      transition={{ duration: 0.8, type: "spring" }}
    >
      {/* Circuit background pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M10 10 L90 10 M10 50 L50 50 L50 90" stroke="white" fill="transparent" />
            <circle cx="10" cy="10" r="2" fill="white" />
            <circle cx="50" cy="90" r="2" fill="white" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
      </div>

      <div className="relative z-10 h-full flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] text-[#00f2ff] font-mono tracking-widest uppercase">Community ID</p>
            <h3 className="text-xl font-bold tracking-tighter">VOLT // MEMBER</h3>
          </div>
          <Zap className="text-[#00f2ff]" size={24} />
        </div>

        <div className="flex flex-col items-center mt-8">
          <div className="w-24 h-24 rounded-full border-2 border-[#00f2ff]/50 p-1 bg-black/40 relative">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center overflow-hidden">
               {user.profilePic ? (
                 <img src={user.profilePic} alt="Avatar" className="w-full h-full object-cover" />
               ) : (
                 <User size={48} className="text-gray-500" />
               )}
            </div>
            <motion.div 
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -bottom-1 -right-1 bg-[#00f2ff] px-2 py-0.5 rounded text-[8px] font-bold text-black"
            >
              VERIFIED
            </motion.div>
          </div>
          <h2 className="mt-4 text-2xl font-bold tracking-tight uppercase">{user.name || 'ANONYMOUS'}</h2>
          <p className="text-[#00f2ff] font-mono text-xs">{user.whatsapp || 'NO CONTACT'}</p>
        </div>

        <div className="mt-8 space-y-4 font-mono">
          <div className="flex items-center gap-3">
            <Briefcase size={14} className="text-gray-400" />
            <div>
              <p className="text-[8px] uppercase text-gray-500">Classification</p>
              <p className="text-[12px] uppercase">{user.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin size={14} className="text-gray-400" />
            <div>
              <p className="text-[8px] uppercase text-gray-500">Sector</p>
              <p className="text-[12px] uppercase">{user.location}</p>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-white/10 flex items-end justify-between">
          <div className="space-y-1">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full ${i <= 3 ? 'bg-[#00f2ff]' : 'bg-gray-700'}`} />
              ))}
            </div>
            <p className="text-[8px] text-gray-400 font-mono tracking-widest uppercase">Security Level 03</p>
          </div>
          <div className="text-right">
             <div className="text-[10px] font-mono text-white/40">EXP: NULL</div>
             <div className="w-16 h-4 bg-white/10 rounded mt-1 overflow-hidden">
                <motion.div 
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  className="w-full h-full bg-gradient-to-r from-transparent via-[#00f2ff]/30 to-transparent"
                />
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [stage, setStage] = useState<AppStage>(() => {
    const isBanned = localStorage.getItem('volt_terminated');
    if (isBanned === 'true') return AppStage.TERMINATED;
    const savedStage = localStorage.getItem('volt_stage');
    return (savedStage as AppStage) || AppStage.SPLASH;
  });

  const [userData, setUserData] = useState<UserData>(() => {
    const savedData = localStorage.getItem('volt_user_data');
    return savedData ? JSON.parse(savedData) : {
      name: '',
      role: '',
      location: '',
      whatsapp: '',
      accessKey: '',
      age: ''
    };
  });
  const [time, setTime] = useState(new Date());
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [activeView, setActiveView] = useState<ViewType>('main');
  const [profileTab, setProfileTab] = useState<'identity' | 'data'>('identity');
  const [isSaving, setIsSaving] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [validationQuestion, setValidationQuestion] = useState('');
  const [userAnswer, setUserAnswer] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [aiGreeting, setAiGreeting] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [lastSavedData, setLastSavedData] = useState<UserData>(userData);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [theme, setTheme] = useState<'default' | 'dark'>(() => {
    return (localStorage.getItem('volt_theme') as 'default' | 'dark') || 'default';
  });

  const [terminalLogs, setTerminalLogs] = useState<TerminalLog[]>(() => {
    const savedLogs = localStorage.getItem('volt_logs');
    return savedLogs ? JSON.parse(savedLogs) : [];
  });

  const [isAutoSaving, setIsAutoSaving] = useState(false);

  // Auto-save & Victor Bot Sentinel logic
  useEffect(() => {
    const saveToDisk = () => {
      setIsAutoSaving(true);
      localStorage.setItem('volt_user_data', JSON.stringify(userData));
      localStorage.setItem('volt_stage', stage);
      localStorage.setItem('volt_logs', JSON.stringify(terminalLogs));
      
      // Visual feedback timing
      setTimeout(() => setIsAutoSaving(false), 800);
    };

    const timer = setTimeout(saveToDisk, 1000);
    return () => clearTimeout(timer);
  }, [userData, stage, terminalLogs]);

  // Victor Bot Background Sentinel
  useEffect(() => {
    if (stage !== AppStage.DASHBOARD) return;

    const sentinelInterval = setInterval(() => {
      const messages = [
        "VICTOR_BOT: Scanning neural pathways...",
        "VICTOR_BOT: Optimizing kernel buffer...",
        "VICTOR_BOT: Neutralizing minor data debris.",
        "VICTOR_BOT: Encryption levels verified.",
        "VICTOR_BOT: 24/7 Guardian protocol steady."
      ];
      
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      setTerminalLogs(prev => [
        ...prev, 
        { text: randomMsg, type: 'system', timestamp: new Date().toLocaleTimeString() }
      ].slice(-50));
    }, 45000); // Every 45 seconds Victor Bot posts a status update

    return () => clearInterval(sentinelInterval);
  }, [stage]);

  const handleCommand = (cmd: string) => {
    const command = cmd.toLowerCase().trim();
    if (!command) return;

    const newLogs: TerminalLog[] = [
      ...terminalLogs,
      { text: `OWNER@VLT:~$ ${cmd}`, type: 'command', timestamp: new Date().toLocaleTimeString() }
    ];

    if (command === 'help') {
      newLogs.push({ text: "AVAILABLE COMMANDS: HELP, STATUS, LOCKDOWN, WIPE, SCAN, ROTATE, CLEAR, VICTOR", type: 'info', timestamp: new Date().toLocaleTimeString() });
    } else if (command === 'victor') {
      newLogs.push({ text: "VICTOR_BOT: Guardian protocol v4.0 is fully operational. I am watching the mainframe. No errors pending.", type: 'success', timestamp: new Date().toLocaleTimeString() });
    } else if (command === 'status') {
      newLogs.push({ text: "SYSTEM STATUS: NOMINAL // QUANTUM CORE: 92.4% // ALL NODES ACTIVE", type: 'success', timestamp: new Date().toLocaleTimeString() });
    } else if (command === 'lockdown') {
      newLogs.push({ text: "CRITICAL: LOCKDOWN COMMAND RECEIVED. ISOLATING KERNEL...", type: 'error', timestamp: new Date().toLocaleTimeString() });
    } else if (command === 'clear') {
      setTerminalLogs([]);
      return;
    } else if (command === 'wipe') {
      newLogs.push({ text: "WIPING LOCAL LOG BUFFERS...", type: 'info', timestamp: new Date().toLocaleTimeString() });
    } else if (command === 'scan') {
      newLogs.push({ text: "SCANNING GLOBAL NODES... NO ANOMALIES DETECTED", type: 'success', timestamp: new Date().toLocaleTimeString() });
    } else if (command === 'rotate') {
       newLogs.push({ text: "ENCRYPTION KEYS ROTATED. NEW SIGNATURE GENERATED.", type: 'success', timestamp: new Date().toLocaleTimeString() });
    } else {
      newLogs.push({ text: `COMMAND NOT RECOGNIZED: ${command}`, type: 'error', timestamp: new Date().toLocaleTimeString() });
    }

    setTerminalLogs(newLogs.slice(-50)); // Keep more history
  };

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalLogs]);

  useEffect(() => {
    const isDifferent = JSON.stringify(userData) !== JSON.stringify(lastSavedData);
    setHasUnsavedChanges(isDifferent);
  }, [userData, lastSavedData]);

  useEffect(() => {
    localStorage.setItem('volt_theme', theme);
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [theme]);

  const handleExportCard = async () => {
    const cardElement = document.getElementById('access-card-export');
    if (!cardElement) return;

    setIsExporting(true);
    try {
      // Small delay to ensure any animations are finished
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const dataUrl = await toPng(cardElement, {
        cacheBust: true,
        backgroundColor: '#0a0a0a',
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left',
          margin: '0',
        },
      });

      const link = document.createElement('a');
      link.download = `VOLT-IDENTITY-${userData.name.replace(/\s+/g, '-').toUpperCase()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export failed:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportData = () => {
    const accessCardData = {
      accessToken: `VLT-${(userData.name || 'ANON').substring(0,3).toUpperCase()}-${Math.abs(userData.name?.length || 0) * 7}${Math.abs(userData.whatsapp?.length || 0) * 3}`,
      networkNode: `ID-${(userData.location || 'GLOBAL').substring(0,3).toUpperCase()}-NODE-01`,
      clearanceLevel: (userData.role === 'OWNER' || userData.role === 'ADMIN') ? 'TOP SECRET // LEVEL 04' : 'STANDARD // LEVEL 02',
      lastLogin: time.toLocaleDateString('en-GB') + ' @ ' + time.toLocaleTimeString('en-GB', { hour12: false }),
    };

    const exportData = {
      operative_profile: {
        designation: userData.name,
        sector: userData.location,
        neural_link: userData.whatsapp,
        chronological_age: userData.age,
      },
      system_signature: accessCardData,
      timestamp: new Date().toISOString(),
      encryption: "AES-256-QUANTUM-SIMULATED"
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `VOLT-DATA-SIG-${userData.name.replace(/\s+/g, '-').toUpperCase()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (stage === AppStage.INTRO_FORM && !aiGreeting) {
      const fetchGreeting = async () => {
        try {
          const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
          const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: "You are the PORTAL-VOLT Central Intelligence. Provide a very short, futuristic, and encouraging 1-sentence welcome message for a new operative entering their details. Do not use the word AI or Assistant. Use a mix of Indonesian and English.",
            config: { temperature: 1 }
          });
          setAiGreeting(response.text || "Welcome, operative. Initialize your identity core.");
        } catch (e) {
          console.error("AI Greeting Error:", e);
          setAiGreeting("Welcome, operative. Initialize your identity core.");
        }
      };
      fetchGreeting();
    }
  }, [stage]);

  useEffect(() => {
    localStorage.setItem('volt_stage', stage);
  }, [stage]);

  useEffect(() => {
    localStorage.setItem('volt_user_data', JSON.stringify(userData));
  }, [userData]);

  const handleStart = () => {
    setStage(AppStage.INTRO_FORM);
  };

  const generateValidationQuestion = async () => {
    setIsValidating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Generate a simple but interesting educational fun fact question for a technology portal. The question should be in Indonesian and have a clear factual answer. Provide ONLY the question text.",
        config: { 
          systemInstruction: "You are the PORTAL-VOLT Logic Core. Generate a concise educational fun fact question about science, technology, or history.",
          temperature: 0.9 
        }
      });
      setValidationQuestion(response.text || "Siapa penemu World Wide Web (WWW)?");
      setStage(AppStage.VALIDATION_PROCEDURE);
    } catch (error) {
      console.error("Question Generation Error:", error);
      setValidationQuestion("Sebutkan satu nama perusahaan teknologi besar di dunia.");
      setStage(AppStage.VALIDATION_PROCEDURE);
    } finally {
      setIsValidating(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Secret Key Override Logic
    let finalRole = userData.role;
    let isSpecialClearance = false;

    if (userData.accessKey === '1205' || userData.accessKey === 'VOLT-OWNER') {
      finalRole = 'OWNER';
      isSpecialClearance = true;
    } else if (userData.accessKey === '1204' || userData.accessKey === 'VOLT-CO-OWNER') {
      finalRole = 'CO OWNER';
      isSpecialClearance = true;
    } else if (userData.accessKey === '1200' || userData.accessKey === 'VOLT-ADMIN') {
      finalRole = 'ADMIN';
      isSpecialClearance = true;
    }

    const ageValue = parseInt(userData.age || '0');
    
    // Age restriction check (Silent)
    if (ageValue < 13 && !isSpecialClearance) {
      localStorage.setItem('volt_terminated', 'true');
      setStage(AppStage.TERMINATED);
      return;
    }

    setUserData(prev => ({ ...prev, role: finalRole }));

    if (isSpecialClearance) {
      setStage(AppStage.CARD_REVEAL);
      setTimeout(() => {
        setStage(AppStage.DASHBOARD);
      }, 4000);
    } else {
      generateValidationQuestion();
    }
  };

  const handleValidationSubmit = async () => {
    setIsValidating(true);
    setValidationError('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Question: "${validationQuestion}"\nUser Answer: "${userAnswer}"\nIs this answer basically correct or educational? Answer ONLY with 'true' or 'false'.`,
      });
      
      if (response.text?.toLowerCase().includes('true')) {
        setStage(AppStage.CARD_REVEAL);
        setTimeout(() => {
          setStage(AppStage.DASHBOARD);
        }, 4000);
      } else {
        setValidationError('Jawaban Anda tidak valid atau kurang tepat. Silakan coba lagi.');
      }
    } catch (error: any) {
      console.error("Validation Error:", error);
      if (userAnswer.length > 2) {
        // Fallback for network/quota issues if user provided a reasonable answer
        setStage(AppStage.CARD_REVEAL);
        setTimeout(() => setStage(AppStage.DASHBOARD), 4000);
      } else {
        let errorMsg = 'Gagal memverifikasi jawaban. Coba jawaban yang lebih lengkap.';
        if (error?.message?.includes('quota') || error?.message?.includes('429')) {
          errorMsg = 'Sistem sibuk (Quota Exceeded). Silakan coba lagi sebentar lagi.';
        } else if (error?.message?.includes('safety')) {
          errorMsg = 'Jawaban mengandung konten yang tidak diizinkan oleh sistem keamanan.';
        }
        setValidationError(errorMsg);
      }
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <div id="app-root" className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-4 selection:bg-[#00f2ff]/30 relative overflow-hidden">
      
      {/* Visual Tech Overlays */}
      <div className="cyber-noise" />
      <div className="body-grid" />
      <div className="circuit-bg" />
      <div className="scanline" />
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <TechParticles count={30} />
      </div>
      <DataPackets />
      
      {/* Auto Save Indicator */}
      <motion.div 
        animate={{ opacity: isAutoSaving ? 1 : 0 }}
        className="fixed top-4 right-1/2 translate-x-1/2 z-[100] px-3 py-1 rounded-full bg-[#00f2ff]/10 border border-[#00f2ff]/30 flex items-center gap-2 pointer-events-none"
      >
        <RefreshCw size={10} className="animate-spin text-[#00f2ff]" />
        <span className="text-[9px] font-mono text-[#00f2ff] uppercase tracking-tighter">Syncing to Grid...</span>
      </motion.div>
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#00f2ff]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#00f2ff]/5 rounded-full blur-[150px]" />
        
        {/* Floating Tech Decorative Bits */}
        <div className="absolute top-1/4 left-10 w-24 h-24 border border-white/5 rounded-full animate-[spin_20s_linear_infinite] opacity-20">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-3 bg-[#00f2ff]" />
        </div>
        <div className="absolute bottom-1/4 right-10 w-32 h-32 border border-white/5 rounded-full animate-[spin_30s_linear_infinite_reverse] opacity-20">
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-3 bg-[#9d00ff]" />
        </div>
        
        {/* Neon Strips */}
        <div className="neon-strip top-4 [animation-delay:0s]" />
        <div className="neon-strip top-1/2 [animation-delay:2s]" />
        <div className="neon-strip bottom-4 [animation-delay:1s]" />
        
        {/* Scanline Effect */}
        <div className="scanline" />

        {/* Animated Particles */}
        {stage === AppStage.SPLASH && [...Array(30)].map((_, i) => (
          <div 
            key={i} 
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `-20px`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${10 + Math.random() * 15}s`
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        
        {stage === AppStage.SPLASH && (
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center"
          >
            <FuturisticLogo />
            <motion.button
              id="initiate-sequence"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              onClick={handleStart}
              className="mt-12 px-8 py-3 rounded-full glass border-[#00f2ff]/30 hover:border-[#00f2ff] hover:bg-[#00f2ff]/10 transition-all duration-300 group flex items-center gap-2"
            >
              <span className="text-sm font-bold tracking-widest uppercase">Initiate Sequence</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        )}

        {stage === AppStage.INTRO_FORM && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md"
          >
            <div className="mb-8 flex items-center gap-3">
              <ShieldCheck className="text-[#00f2ff]" size={32} />
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Identity Registration</h2>
                <p className="text-gray-400 text-sm">Define your presence in the VOLT network.</p>
              </div>
            </div>

            {aiGreeting && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-center"
              >
                <p className="text-[10px] font-mono text-[#00f2ff] leading-relaxed italic">
                  <span className="opacity-50 mr-2">{"// CORE_LINK:"}</span>
                  {aiGreeting}
                </p>
              </motion.div>
            )}

            <form id="registration-form" onSubmit={handleFormSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-[#00f2ff] font-mono">Full Legal Name</label>
                <input
                  required
                  type="text"
                  placeholder="EX: VICTOR VOLT"
                  value={userData.name || ''}
                  onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#00f2ff]/50 transition-colors placeholder:text-gray-600 uppercase font-mono text-sm"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#00f2ff] font-mono">Contact Identifier</label>
                  <input
                    required
                    type="tel"
                    placeholder="+62 812..."
                    value={userData.whatsapp || ''}
                    onChange={(e) => setUserData({ ...userData, whatsapp: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#00f2ff]/50 transition-colors placeholder:text-gray-600 font-mono text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#00f2ff] font-mono">Chronological Age</label>
                  <input
                    required
                    type="number"
                    placeholder="EX: 24"
                    value={userData.age || ''}
                    onChange={(e) => setUserData({ ...userData, age: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#00f2ff]/50 transition-colors placeholder:text-gray-600 font-mono text-sm"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#00f2ff] font-mono">Core Specialization</label>
                  <select
                    required
                    value={userData.role || ''}
                    onChange={(e) => setUserData({ ...userData, role: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-[14px] focus:outline-none focus:border-[#00f2ff]/50 transition-colors font-mono text-sm appearance-none"
                  >
                    <option value="" disabled className="bg-[#0a0a0a]">SELECT DISCIPLINE</option>
                    <option value="CYBERSEC" className="bg-[#0a0a0a]">CYBERSEC OPERATIVE</option>
                    <option value="HARDWARE" className="bg-[#0a0a0a]">HARDWARE ARCHITECT</option>
                    <option value="NEURAL RESEARCH" className="bg-[#0a0a0a]">NEURAL RESEARCHER</option>
                    <option value="DESIGNER" className="bg-[#0a0a0a]">SYSTEM DESIGNER</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#00f2ff] font-mono">Geographic Sector</label>
                  <input
                    required
                    type="text"
                    placeholder="EX: SECTOR 7G"
                    value={userData.location || ''}
                    onChange={(e) => setUserData({ ...userData, location: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#00f2ff]/50 transition-colors placeholder:text-gray-600 font-mono text-sm uppercase"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#00f2ff] font-mono">Encryption Key (Admin)</label>
                  <input
                    type="password"
                    placeholder="****"
                    value={userData.accessKey || ''}
                    onChange={(e) => setUserData({ ...userData, accessKey: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#00f2ff]/50 transition-colors placeholder:text-gray-600 font-mono text-sm"
                  />
                </div>
              </div>

              <motion.button
                id="generate-card-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-lg bg-green-500 text-black font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all flex items-center justify-center gap-2"
              >
                Synthesize Identity <Cpu size={18} />
              </motion.button>
            </form>
          </motion.div>
        )}

        {stage === AppStage.VALIDATION_PROCEDURE && (
          <motion.div
            key="validation"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md glass p-8 rounded-3xl border-white/5 bg-white/[0.02] relative"
          >
            <div className="flex flex-col items-center mb-8">
              <div className="w-16 h-16 rounded-full bg-[#00f2ff]/10 flex items-center justify-center mb-4 border border-[#00f2ff]/30">
                <ShieldCheck size={32} className="text-[#00f2ff] animate-pulse" />
              </div>
              <h2 className="text-2xl font-bold tracking-tighter uppercase">Security Checkpoint</h2>
              <p className="text-[10px] font-mono text-gray-500 tracking-widest mt-2">Knowledge Verification Required</p>
            </div>

            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-black/40 border border-[#00f2ff]/20">
                <p className="text-sm font-mono text-[#00f2ff] italic mb-1">VICTOR SENTINEL CORE:</p>
                <p className="text-sm leading-relaxed">{validationQuestion || 'VICTOR is analyzing sectors...'}</p>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-mono">Your Answer</label>
                <textarea
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Type your verification here..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#00f2ff]/50 transition-colors placeholder:text-gray-600 font-mono text-sm h-24"
                />
              </div>

              {validationError && (
                <p className="text-red-500 text-[10px] font-mono uppercase tracking-wide text-center">{validationError}</p>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleValidationSubmit}
                disabled={isValidating}
                className="w-full py-4 rounded-lg bg-[#00f2ff] text-black font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_20px_rgba(0,242,255,0.4)] transition-all flex items-center justify-center gap-2"
              >
                {isValidating ? 'Verifying Neural Pattern...' : 'Transmit Verification'} 
                {!isValidating && <Zap size={18} />}
              </motion.button>
            </div>
          </motion.div>
        )}

        {stage === AppStage.TERMINATED && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-lg text-center space-y-8"
          >
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-red-500/10 flex items-center justify-center mb-6 border border-red-500/30 relative">
                <div className="absolute inset-0 rounded-full border-2 border-red-500 animate-ping opacity-20" />
                <Lock size={48} className="text-red-500" />
              </div>
              <h1 className="text-6xl font-bold tracking-tighter text-red-500 uppercase glitch" data-text="TERMINATED">TERMINATED</h1>
              <p className="text-sm font-mono text-gray-500 tracking-[0.5em] mt-4 uppercase">Clearance Level: Ineligible</p>
            </div>

            <div className="p-8 glass rounded-3xl border-red-500/20 bg-red-500/[0.02]">
              <p className="text-lg font-light text-gray-400 leading-relaxed italic">
                Sistem mendeteksi inkonsistensi pada profil biologis Anda. Akses ke PORTAL-VOLT telah diblokir secara permanen.
              </p>
            </div>

            <p className="text-[10px] font-mono text-gray-700 uppercase tracking-widest">
              Security Protocol v9.4 - Error 0x80040005
            </p>
          </motion.div>
        )}

        {stage === AppStage.CARD_REVEAL && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            <motion.div
              initial={{ scale: 0.5, rotateY: 180 }}
              animate={{ scale: 1, rotateY: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <AccessCard user={userData} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 text-center"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-2 justify-center text-[#00f2ff] font-mono">
                  <div className="relative">
                    <motion.div 
                      animate={{ rotate: 360 }} 
                      transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                      className="absolute inset-[-4px] border border-[#00f2ff]/30 rounded-full border-dashed"
                    />
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}>
                      <Database size={16} />
                    </motion.div>
                  </div>
                  <motion.span 
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-[10px] tracking-[0.3em] uppercase"
                  >
                    Syncing with Mainframe...
                  </motion.span>
                </div>
                <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="w-full h-full bg-gradient-to-r from-transparent via-[#00f2ff] to-transparent"
                  />
                </div>
              </div>
              <h2 className="text-xl font-bold mt-4">IDENTITY VERIFIED</h2>
            </motion.div>
          </motion.div>
        )}

        {stage === AppStage.DASHBOARD && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full min-h-screen flex flex-col bg-[#070708]"
          >
            {/* Top Marquee */}
            <div className="marquee-container py-2">
              <div className="marquee-content text-[10px] uppercase font-mono tracking-widest text-gray-400">
                • WELCOME TO PORTAL VOLT • EXPERIENCE LATEST FEATURES • COMMUNITY REGISTRATION OPEN • CHECK DATA CENTER FOR SATELLITE UPDATES • SECURE CONNECTION ESTABLISHED • 
              </div>
            </div>

            <div className="container mx-auto px-4 py-8 flex flex-col items-center">
              {/* Header Status */}
              <div className="flex items-center justify-between w-full max-w-4xl mb-12">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-mono tracking-[0.3em] text-green-500 uppercase">System Status: Optimal</span>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setTheme(theme === 'default' ? 'dark' : 'default')}
                  className="glass p-2 rounded-lg border-white/5 hover:border-[#00f2ff]/30 transition-all flex items-center gap-2 group"
                >
                  <div className="relative w-5 h-5">
                    <AnimatePresence mode="wait">
                      {theme === 'default' ? (
                        <motion.div
                          key="sun"
                          initial={{ opacity: 0, rotate: -90 }}
                          animate={{ opacity: 1, rotate: 0 }}
                          exit={{ opacity: 0, rotate: 90 }}
                          className="absolute inset-0 text-[#00f2ff]"
                        >
                          <Sun size={20} />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="moon"
                          initial={{ opacity: 0, rotate: -90 }}
                          animate={{ opacity: 1, rotate: 0 }}
                          exit={{ opacity: 0, rotate: 90 }}
                          className="absolute inset-0 text-[#ff9d00]"
                        >
                          <Moon size={20} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 group-hover:text-white transition-colors">
                    {theme === 'default' ? 'CYAN CORE' : 'ORANGE CORE'}
                  </span>
                </motion.button>
              </div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="mb-6 flex flex-col items-center gap-1"
              >
                <h1 className="text-2xl font-black tracking-tighter italic">
                   <span className="text-white/40">PORTAL</span><span className="text-[#00f2ff]">VOLT</span>
                </h1>
                <div className="h-[1px] w-12 bg-white/10" />
              </motion.div>

              <div className="text-center mb-8">
                <p className="text-sm font-light text-gray-400">
                  Welcome back, <span className="text-[#9d00ff] font-bold">{userData.name}</span>
                </p>
              </div>

              {/* Time and Icon */}
              <div className="flex flex-col items-center gap-4 mb-12">
                <div className="px-4 py-2 bg-black/40 rounded-lg border border-white/5 font-mono text-xs tracking-widest text-yellow-500/80">
                  {time.toLocaleTimeString([], { hour12: false })} // VOLT-TIME
                </div>
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400">
                  <Lock size={16} />
                </div>
              </div>

              {/* Hero Image Section */}
              <div className="w-full max-w-2xl mb-12 group cursor-pointer">
                <div className="relative aspect-[21/9] rounded-2xl overflow-hidden glass border-white/5">
                  <img 
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000" 
                    alt="Cyber Tech Background" 
                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <p className="text-[#00f2ff] font-mono text-[10px] font-bold tracking-widest mb-1 uppercase">TECH INSIGHT:</p>
                    <p className="text-xs text-white/80 font-medium">Neural Network Synchronization v4.2 Stable</p>
                  </div>
                </div>
              </div>

              {/* Search Bar Simulation */}
              <div className="w-full max-w-sm relative mb-16">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                   <Terminal size={14} />
                </div>
                <input 
                  type="text" 
                  placeholder="Query system menus..." 
                  className="w-full bg-white/5 border border-white/5 rounded-full py-3 px-12 text-xs focus:outline-none focus:border-[#00f2ff]/30 transition-all font-mono"
                />
              </div>

              {/* Portal Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl pb-12">
                <PortalItem 
                  title="User Profile" 
                  desc="Access identity core and update personal clearance data." 
                  icon={<User size={18} />}
                  onClick={() => setActiveView('profile')}
                />
                <PortalItem 
                  title="WhatsApp Channel" 
                  desc="Join official broadcast channel for direct intelligence updates." 
                  icon={<Zap size={18} />}
                  onClick={() => window.open('https://whatsapp.com/channel/0029Vb89ADp5PO0wEj7J1n2W', '_blank')}
                />
                <PortalItem 
                  title="Tech Chronicle" 
                  desc="Daily updates on Neural Networks, Hardware, and global Cyber Security trends." 
                  icon={<Newspaper size={18} />}
                  onClick={() => setActiveView('news')}
                />
                <PortalItem 
                  title="Community Hub" 
                  desc="Primary recruitment gateway for new VOLT system operatives." 
                  icon={<User size={18} />}
                  onClick={() => window.open('https://chat.whatsapp.com/KDE77imDJsp2jLBe2TOUMI', '_blank')}
                />
                <PortalItem 
                  title="Data Center (Monolith)" 
                  desc="Monitor network stability and traffic throughput in real-time." 
                  icon={<Activity size={18} />}
                  onClick={() => setActiveView('data')}
                />
                <PortalItem 
                  title="Victor Neural Link" 
                  desc="Neural-link chatbot guarded by Victor. Ready for technical and coding inquiries." 
                  icon={<MessageSquare size={18} />}
                  onClick={() => setIsChatOpen(true)}
                />
                <PortalItem 
                  title="Lab Calculator" 
                  desc="Scientific math tools and high-precision binary conversion." 
                  icon={<Terminal size={18} />}
                  onClick={() => setIsCalcOpen(true)}
                />
                
                <PortalItem 
                  title="Mainframe Override" 
                  desc="EXCLUSIVE // Remote node control, traffic rerouting, and system kernel access." 
                  icon={<ShieldCheck size={18} className="text-[#9d00ff]" />}
                  onClick={() => setActiveView('mainframe')}
                />

                <PortalItem 
                  title="Mainframe Info" 
                  desc="Deep dive into the mission and architecture of PORTAL-VOLT." 
                  icon={<Info size={18} />}
                  onClick={() => handleCommand('STATUS')}
                />
              </div>

              {/* Neural Socials Section */}
              <div className="w-full max-w-4xl mb-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#00f2ff]/20" />
                  <h3 className="text-[10px] font-mono tracking-[0.5em] text-[#00f2ff] uppercase">Neural Network Socials</h3>
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#00f2ff]/40" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <a 
                    href="https://tiktok.com/@lazetech12" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#00f2ff]/30 hover:bg-[#00f2ff]/5 transition-all group"
                  >
                    <div className="p-3 rounded-lg bg-black/40 border border-white/5 group-hover:text-[#00f2ff] group-hover:border-[#00f2ff]/30 transition-all">
                      <Zap size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white group-hover:text-[#00f2ff]">LAZE // DEV_CORE</p>
                      <p className="text-[10px] text-gray-500 font-mono italic">Primary system architect</p>
                    </div>
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight size={14} className="text-[#00f2ff]" />
                    </div>
                  </a>

                  <a 
                    href="https://tiktok.com/@novaedukasi" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#00f2ff]/30 hover:bg-[#00f2ff]/5 transition-all group"
                  >
                    <div className="p-3 rounded-lg bg-black/40 border border-white/5 group-hover:text-[#00f2ff] group-hover:border-[#00f2ff]/30 transition-all">
                      <Activity size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white group-hover:text-[#00f2ff]">VOLT // NOVA_EDUKASI</p>
                      <p className="text-[10px] text-gray-500 font-mono italic">Official education node</p>
                    </div>
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight size={14} className="text-[#00f2ff]" />
                    </div>
                  </a>
                </div>
              </div>

              {/* Functional Overlays */}
              <VoltNeuralLink isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      <ScientificCalculator isOpen={isCalcOpen} onClose={() => setIsCalcOpen(false)} />

              {/* Futuristic Loading Overlay */}
              <AnimatePresence>
                {isSaving && <FuturisticLoader />}
              </AnimatePresence>
              {/* News/Data Views */}
              <AnimatePresence mode="wait">
                {activeView !== 'main' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    className="fixed inset-x-0 bottom-0 top-20 z-40 bg-[#0a0a0a] border-t border-white/5 p-6 overflow-y-auto"
                  >
                    <ScanningLine />
                    <div className="container mx-auto max-w-4xl relative">
                      <button 
                        onClick={() => setActiveView('main')}
                        className="mb-8 flex items-center gap-2 text-gray-500 hover:text-white transition-colors uppercase font-mono text-[10px] tracking-widest group"
                      >
                        <motion.div
                          animate={{ x: [0, -4, 0] }}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                        >
                          <ArrowRight size={14} className="rotate-180" />
                        </motion.div>
                        <span>Kembali ke Dashboard</span>
                        <div className="h-px w-0 group-hover:w-full bg-[#00f2ff] transition-all duration-300" />
                      </button>

                      <ViewContainer isActive={activeView === 'profile'}>
                        <div className="space-y-12">
                          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <h2 className="text-4xl font-bold tracking-tighter">AGENT // PROFILE</h2>
                            
                            <div className="flex p-1 bg-white/5 rounded-xl border border-white/10">
                              <button 
                                onClick={() => setProfileTab('identity')}
                                className={`px-4 py-2 rounded-lg text-[10px] font-mono tracking-widest uppercase transition-all ${profileTab === 'identity' ? 'bg-[#00f2ff] text-black shadow-[0_0_15px_rgba(0,242,255,0.3)]' : 'text-gray-500 hover:text-white'}`}
                              >
                                Identity
                              </button>
                              <button 
                                onClick={() => setProfileTab('data')}
                                className={`px-4 py-2 rounded-lg text-[10px] font-mono tracking-widest uppercase transition-all ${profileTab === 'data' ? 'bg-[#00f2ff] text-black shadow-[0_0_15px_rgba(0,242,255,0.3)]' : 'text-gray-500 hover:text-white'}`}
                              >
                                My Data
                              </button>
                            </div>
                          </div>
                          
                          <div className="flex flex-col lg:flex-row gap-12 items-start justify-center">
                            <div className="flex-shrink-0 w-full lg:w-auto flex flex-col items-center gap-6">
                              <AccessCard user={userData} />
                              
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleExportCard}
                                disabled={isExporting}
                                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-mono text-[10px] tracking-[0.2em] uppercase transition-all border ${
                                  isExporting 
                                    ? 'bg-white/5 border-white/10 text-gray-500 cursor-not-allowed' 
                                    : 'bg-white/5 border-[#00f2ff]/30 text-[#00f2ff] hover:bg-[#00f2ff]/10 hover:border-[#00f2ff]'
                                }`}
                              >
                                {isExporting ? (
                                  <>
                                    <div className="w-3 h-3 border-2 border-[#00f2ff]/30 border-t-[#00f2ff] rounded-full animate-spin" />
                                    Capturing...
                                  </>
                                ) : (
                                  <>
                                    <Download size={14} />
                                    Export Identity Card
                                  </>
                                )}
                              </motion.button>
                            </div>
                            
                            <div className="flex-1 w-full">
                              <AnimatePresence mode="wait">
                                {profileTab === 'identity' ? (
                                  <motion.div 
                                    key="identity-tab"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="space-y-8 glass p-8 rounded-3xl border-white/5 bg-white/[0.02] relative border-l-2 border-l-[#00f2ff]/30"
                                  >
                                    <div className="flex items-center justify-between mb-2">
                                      <div className="flex items-center gap-3">
                                        <div className="p-2 bg-[#00f2ff]/10 rounded-lg">
                                          <Edit3 size={18} className="text-[#00f2ff]" />
                                        </div>
                                        <div>
                                          <h3 className="text-sm font-mono tracking-widest text-[#00f2ff] uppercase">Bio-Metric Identity</h3>
                                          <p className="text-[8px] font-mono text-gray-500 uppercase">Interactive Modification Mode Active</p>
                                        </div>
                                      </div>
                                      <div className="flex gap-1">
                                        {[...Array(3)].map((_, i) => (
                                          <div key={i} className="w-1 h-1 bg-[#00f2ff] rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                                        ))}
                                      </div>
                                    </div>

                                    {/* Profile Pic Section */}
                                    <div className="relative group p-6 rounded-2xl bg-gradient-to-r from-black/60 to-transparent border border-white/5 overflow-hidden">
                                      <div className="absolute top-0 right-0 p-2 opacity-20">
                                        <User size={40} className="text-[#00f2ff]" />
                                      </div>
                                      
                                      <div className="flex flex-col md:flex-row items-center gap-6">
                                        <div className="w-24 h-24 rounded-full border-2 border-[#00f2ff]/30 p-1 relative z-10">
                                          <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center overflow-hidden">
                                            {userData.profilePic ? (
                                              <img src={userData.profilePic} alt="Avatar" className="w-full h-full object-cover" />
                                            ) : (
                                              <User size={32} className="text-white/20" />
                                            )}
                                          </div>
                                          
                                          {/* Local Generation Overlay */}
                                          <AnimatePresence>
                                            {isGenerating && (
                                              <motion.div 
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/85 backdrop-blur-sm rounded-full overflow-hidden"
                                              >
                                                {/* Pulsating Core Ambient Glow */}
                                                <motion.div 
                                                  animate={{ 
                                                    scale: [1, 1.4, 1],
                                                    opacity: [0.1, 0.3, 0.1]
                                                  }}
                                                  transition={{ duration: 1.5, repeat: Infinity }}
                                                  className="absolute inset-0 bg-[#00f2ff] rounded-full"
                                                />
                                                
                                                <div className="relative w-14 h-14">
                                                  <motion.div 
                                                    animate={{ rotate: 360 }}
                                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                                    className="absolute inset-0 border-2 border-t-[#00f2ff] border-r-transparent border-b-transparent border-l-transparent rounded-full"
                                                  />
                                                  <motion.div 
                                                    animate={{ rotate: -360 }}
                                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                                    className="absolute inset-2 border border-t-transparent border-r-[#9d00ff] border-b-transparent border-l-transparent rounded-full" 
                                                  />
                                                  <div className="absolute inset-0 flex items-center justify-center">
                                                    <motion.div
                                                      animate={{ opacity: [0.4, 1, 0.4] }}
                                                      transition={{ duration: 1, repeat: Infinity }}
                                                    >
                                                      <Cpu size={18} className="text-[#00f2ff]" />
                                                    </motion.div>
                                                  </div>
                                                </div>

                                                <div className="flex flex-col items-center mt-1">
                                                  <span className="text-[6px] font-mono text-[#00f2ff] tracking-[0.2em] animate-pulse">SYNTHESIZING</span>
                                                  <div className="flex gap-0.5 mt-0.5">
                                                    {[...Array(3)].map((_, i) => (
                                                      <motion.div 
                                                        key={i}
                                                        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                                                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                                                        className="w-0.5 h-0.5 bg-[#00f2ff] rounded-full"
                                                      />
                                                    ))}
                                                  </div>
                                                </div>
                                              </motion.div>
                                            )}
                                          </AnimatePresence>
                                        </div>

                                        <div className="flex-1 space-y-4">
                                          <div>
                                            <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2">Visual ID Signature</h4>
                                            <div className="flex flex-wrap gap-2">
                                              <label className="px-3 py-1.5 rounded-lg bg-[#00f2ff]/10 border border-[#00f2ff]/20 text-[10px] font-mono text-[#00f2ff] cursor-pointer hover:bg-[#00f2ff]/20 transition-all flex items-center gap-2">
                                                <Terminal size={12} />
                                                UPLOAD IMAGE
                                                <input 
                                                  type="file" 
                                                  className="hidden" 
                                                  accept="image/*"
                                                  onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                      const reader = new FileReader();
                                                      reader.onloadend = () => setUserData({...userData, profilePic: reader.result as string});
                                                      reader.readAsDataURL(file);
                                                    }
                                                  }}
                                                />
                                              </label>
                                              <button 
                                                onClick={() => {
                                                  setIsGenerating(true);
                                                  const seed = Math.floor(Math.random() * 1000);
                                                  setTimeout(() => {
                                                    setUserData({...userData, profilePic: `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${seed}`});
                                                    setIsGenerating(false);
                                                  }, 1500);
                                                }}
                                                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono text-white hover:border-[#00f2ff] transition-all"
                                              >
                                                GENERATE AVATAR
                                              </button>
                                              {userData.profilePic && (
                                                <button 
                                                  onClick={() => setUserData({...userData, profilePic: undefined})}
                                                  className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-[10px] font-mono text-red-500 hover:bg-red-500/20"
                                                >
                                                  RESET
                                                </button>
                                              )}
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    
                                    <div className="grid gap-6">
                                      {[
                                        { label: 'Operative Designation', key: 'name', type: 'text' },
                                        { label: 'Neural Link Contact (WA)', key: 'whatsapp', type: 'text' },
                                        { label: 'Deployment Sector', key: 'location', type: 'text' },
                                        { label: 'Chronological Age', key: 'age', type: 'number' }
                                      ].map((field) => (
                                        <div key={field.key} className="space-y-2 group">
                                          <div className="flex justify-between items-center px-1">
                                            <div className="flex items-center gap-2">
                                              <label className="text-[10px] uppercase font-mono text-gray-500 tracking-[0.2em]">{field.label}</label>
                                              <span className="text-[7px] font-mono bg-[#00f2ff]/10 text-[#00f2ff] px-1.5 py-0.5 rounded border border-[#00f2ff]/20 uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">Editable</span>
                                            </div>
                                            <div className="w-1.5 h-1.5 bg-[#00f2ff] rounded-full scale-0 group-focus-within:scale-100 transition-transform shadow-[0_0_8px_#00f2ff]" />
                                          </div>
                                          <div className="relative">
                                            <input 
                                              type={field.type}
                                              value={(userData as any)[field.key] || ''}
                                              onChange={(e) => setUserData({...userData, [field.key]: e.target.value})}
                                              className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-5 text-sm font-mono focus:border-[#00f2ff]/40 focus:bg-black/70 focus:shadow-[0_0_20px_rgba(0,242,255,0.08)] outline-none transition-all uppercase placeholder:opacity-20 text-white selection:bg-[#00f2ff]/20"
                                              placeholder={`INPUT ${field.label}...`}
                                            />
                                            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none opacity-10 group-focus-within:opacity-100 group-focus-within:text-[#00f2ff] transition-all group-focus-within:scale-110">
                                              <Edit3 size={14} />
                                            </div>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                    <div className="pt-4 space-y-4">
                                      <AnimatePresence>
                                        {hasUnsavedChanges && !saveSuccess && (
                                          <motion.div
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 5 }}
                                            className="flex items-center justify-center gap-2 text-[8px] font-mono text-amber-500 uppercase tracking-widest bg-amber-500/5 py-1 rounded-full border border-amber-500/10"
                                          >
                                            <div className="w-1 h-1 rounded-full bg-amber-500 animate-pulse" />
                                            Pending changes detected // Unsychronized buffer
                                          </motion.div>
                                        )}
                                      </AnimatePresence>

                                      <motion.button
                                        whileHover={{ scale: 1.01 }}
                                        whileTap={{ scale: 0.99 }}
                                        onClick={() => {
                                          setIsSaving(true);
                                          setTimeout(() => {
                                            setIsSaving(false);
                                            setSaveSuccess(true);
                                            setLastSavedData(userData);
                                            setTimeout(() => setSaveSuccess(false), 3000);
                                          }, 1000);
                                        }}
                                        disabled={isSaving}
                                        className={`w-full py-5 rounded-2xl font-bold uppercase tracking-[0.3em] text-xs flex items-center justify-center gap-3 transition-all ${
                                          saveSuccess 
                                            ? 'bg-green-500 text-white shadow-[0_0_30px_rgba(34,197,94,0.3)]' 
                                            : hasUnsavedChanges
                                              ? 'bg-gradient-to-r from-[#00f2ff] to-[#9d00ff] text-black hover:shadow-[0_0_25px_rgba(0,242,255,0.4)]'
                                              : 'bg-white/10 text-white/40 border border-white/5'
                                        }`}
                                      >
                                        {isSaving ? (
                                          <>
                                            <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                            UPLOADING BUFFER
                                          </>
                                        ) : saveSuccess ? (
                                          <motion.div 
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            className="flex items-center gap-3"
                                          >
                                            <Check size={16} />
                                            TRANSMISSION SUCCESS
                                          </motion.div>
                                        ) : (
                                          <>
                                            <Save size={16} />
                                            {hasUnsavedChanges ? 'COMMIT CHANGES' : 'ALREADY SYNCED'}
                                          </>
                                        )}
                                      </motion.button>
                                      <p className="mt-4 text-[9px] text-center font-mono text-gray-600 uppercase tracking-widest">Modified data will be synchronized across local nodes.</p>
                                    </div>
                                  </motion.div>
                                ) : (
                                  <motion.div 
                                    key="data-tab"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="space-y-8 glass p-8 rounded-3xl border-white/5 bg-white/[0.02] relative border-l-2 border-l-[#9d00ff]/30"
                                  >
                                    <div className="absolute -right-12 -top-12 w-64 h-64 bg-[#9d00ff]/5 rounded-full blur-[100px] pointer-events-none" />
                                    
                                    <div className="flex items-center justify-between mb-4">
                                      <div className="flex items-center gap-3">
                                        <div className="p-2 bg-[#9d00ff]/10 rounded-lg">
                                          <Lock size={18} className="text-[#9d00ff]" />
                                        </div>
                                        <div>
                                          <h3 className="text-sm font-mono tracking-widest text-[#9d00ff] uppercase">Core Data Signatures</h3>
                                          <p className="text-[8px] font-mono text-gray-500 uppercase">System Immutable State // Read-Only Access</p>
                                        </div>
                                      </div>
                                      <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-[#9d00ff]/50" />
                                    </div>

                                    <div className="grid gap-4 relative">
                                      {[
                                        { 
                                          label: 'Access Token', 
                                          val: `VLT-${(userData.name || 'ANON').substring(0,3).toUpperCase()}-${Math.abs(userData.name?.length || 0) * 7}${Math.abs(userData.whatsapp?.length || 0) * 3}`,
                                          icon: <Cpu size={14} /> 
                                        },
                                        { 
                                          label: 'Network Node', 
                                          val: `ID-${(userData.location || 'GLOBAL').substring(0,3).toUpperCase()}-NODE-01`,
                                          icon: <Zap size={14} />
                                        },
                                        { 
                                          label: 'Clearance Level', 
                                          val: (userData.role === 'OWNER' || userData.role === 'ADMIN') ? 'TOP SECRET // LEVEL 04' : 'STANDARD // LEVEL 02',
                                          icon: <ShieldCheck size={14} />
                                        },
                                        { 
                                          label: 'Last Login', 
                                          val: time.toLocaleDateString('en-GB') + ' @ ' + time.toLocaleTimeString('en-GB', { hour12: false }),
                                          icon: <Activity size={14} />
                                        }
                                      ].map((item, i) => (
                                        <div key={i} className="flex justify-between items-center p-6 rounded-2xl bg-black/80 border border-white/5 relative overflow-hidden group shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
                                          {/* Static background grid for read-only feel */}
                                          <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:10px_10px] pointer-events-none" />
                                          
                                          {/* Decorative corners */}
                                          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#9d00ff]/20 transition-colors" />
                                          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#9d00ff]/20 transition-colors" />
                                          
                                          <div className="flex items-center gap-5 relative z-10">
                                            <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-600 transition-all">
                                              {item.icon}
                                            </div>
                                            <div>
                                              <div className="flex items-center gap-2 mb-1">
                                                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-[0.25em] block">{item.label}</span>
                                                <span className="text-[6px] font-mono text-gray-700 border border-white/5 px-1 rounded uppercase">System_Data</span>
                                              </div>
                                              <span className="text-sm font-mono text-[#9d00ff] tracking-tight font-bold">{item.val}</span>
                                            </div>
                                          </div>
                                          <div className="flex items-center gap-2 text-[9px] font-mono text-[#9d00ff]/60 uppercase font-black relative z-10 bg-black/40 px-3 py-1 rounded-full border border-[#9d00ff]/20">
                                            <Lock size={12} className="animate-pulse" />
                                            PROTECTED
                                          </div>
                                        </div>
                                      ))}
                                    </div>

                                    <div className="p-6 rounded-2xl bg-gradient-to-br from-[#9d00ff]/5 via-black/40 to-black/60 border border-[#9d00ff]/10 shadow-inner">
                                       <div className="flex items-center justify-between mb-6">
                                         <h4 className="text-[10px] font-mono text-[#9d00ff] uppercase tracking-widest">Mainframe Link Integrity</h4>
                                         <div className="flex items-center gap-2">
                                           <span className="text-[10px] font-mono text-green-500 uppercase">Secure</span>
                                           <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                                         </div>
                                       </div>
                                       
                                       <div className="space-y-5">
                                          <div className="space-y-2">
                                            <div className="flex justify-between text-[8px] font-mono text-gray-500 uppercase tracking-widest">
                                              <span>Bio-Encryption Matrix</span>
                                              <span className="text-[#9d00ff]">94.8% OPTIMIZED</span>
                                            </div>
                                            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden p-[1px]">
                                              <motion.div 
                                                initial={{ width: 0 }}
                                                animate={{ width: '94.8%' }}
                                                transition={{ duration: 2, ease: "easeOut" }}
                                                className="h-full bg-gradient-to-r from-[#9d00ff] to-[#00f2ff] rounded-full"
                                              />
                                            </div>
                                          </div>
                                          
                                          <div className="grid grid-cols-2 gap-4">
                                            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                                              <p className="text-[7px] font-mono text-gray-600 uppercase">Encryption Algo</p>
                                              <p className="text-[10px] font-mono text-gray-400">AES-256-QUANTUM</p>
                                            </div>
                                            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                                              <p className="text-[7px] font-mono text-gray-600 uppercase">Node Signature</p>
                                              <p className="text-[10px] font-mono text-gray-400">RSA-VLT-PRO</p>
                                            </div>
                                          </div>
                                       </div>
                                    </div>

                                    <div className="text-center space-y-6">
                                      <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={handleExportData}
                                        className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-[#9d00ff]/10 border border-[#9d00ff]/30 text-[#9d00ff] font-mono text-[10px] tracking-[0.2em] uppercase hover:bg-[#9d00ff]/20 transition-all"
                                      >
                                        <FileJson size={14} />
                                        Export Profile Data (.JSON)
                                      </motion.button>
                                      
                                      <p className="text-[8px] font-mono text-gray-700 uppercase tracking-[0.5em] flex items-center justify-center gap-4">
                                        <span className="h-px w-8 bg-gray-800" />
                                        End of Data Stream 00110
                                        <span className="h-px w-8 bg-gray-800" />
                                      </p>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </div>
                      </ViewContainer>

                      <ViewContainer isActive={activeView === 'news'}>
                        <div className="space-y-12">
                          <div className="flex items-center justify-between">
                            <h2 className="text-4xl font-bold tracking-tighter">TECH // CHRONICLE</h2>
                            <div className="flex gap-2">
                               <div className="w-2 h-2 rounded-full bg-[#00f2ff] animate-ping" />
                               <span className="text-[10px] font-mono text-[#00f2ff]">LIVE FEED</span>
                            </div>
                          </div>
                          <div className="grid gap-8">
                            {[
                              { date: 'MAY 08', title: 'Neural Networks Reach New Frontiers', content: 'Teknologi cerdas kini mampu memecahkan masalah matematika kompleks dengan akurasi 98%.' },
                              { date: 'MAY 07', title: 'Quantum Computing Stable Run', content: 'Peneliti berhasil menjaga kestabilan qubit selama 10 menit dalam suhu ruangan.' },
                              { date: 'MAY 06', title: 'New Cybersecurity Protocol v5', content: 'Protokol enkripsi terbaru diklaim tidak dapat ditembus oleh serangan brute-force masa kini.' }
                            ].map((news, i) => (
                              <div key={i} className="flex gap-6 border-b border-white/5 pb-8 group">
                                <div className="text-[#00f2ff] font-mono text-sm pt-1 group-hover:scale-110 transition-transform">{news.date}</div>
                                <div className="space-y-2">
                                  <h3 className="text-xl font-bold group-hover:text-[#00f2ff] transition-colors cursor-pointer">{news.title}</h3>
                                  <p className="text-gray-400 text-sm leading-relaxed">{news.content}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </ViewContainer>

                      <ViewContainer isActive={activeView === 'data'}>
                        <div className="space-y-12">
                          <div className="flex items-center justify-between">
                            <h2 className="text-4xl font-bold tracking-tighter">DATA // HUB</h2>
                            <div className="px-3 py-1 rounded bg-red-500/10 border border-red-500/20">
                               <span className="text-[8px] font-mono text-red-500 tracking-[0.3em]">SECURE CHANNEL 01</span>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {[
                              { label: 'Uplink Speed', value: '850 Mbps', status: 'Optimal' },
                              { label: 'Cloud Latency', value: '12ms', status: 'Secure' },
                              { label: 'Core Temp', value: '42°C', status: 'Stable' }
                            ].map((stat, i) => (
                              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 scale-100 hover:scale-[1.02] transition-transform">
                                <p className="text-[10px] uppercase tracking-widest text-[#00f2ff] font-mono mb-2">{stat.label}</p>
                                <p className="text-3xl font-bold mb-1">{stat.value}</p>
                                <p className="text-[9px] text-green-500 font-mono tracking-widest">{stat.status}</p>
                              </div>
                            ))}
                          </div>
                          <div className="p-8 rounded-2xl bg-[#00f2ff]/5 border border-[#00f2ff]/20 h-64 flex flex-col items-center justify-center relative overflow-hidden">
                             <div className="absolute inset-0 opacity-10 pointer-events-none">
                               <div className="w-full h-full animate-pulse bg-[radial-gradient(circle,white_1px,transparent_0)] bg-[size:20px_20px]" />
                             </div>
                             <Activity className="text-[#00f2ff] mb-4 animate-bounce" size={48} />
                             <p className="text-lg font-bold tracking-widest">REAL-TIME TRAFFIC MONITOR</p>
                             <p className="text-[10px] text-gray-500 mt-2 font-mono">ENCRYPTED DATA STREAM ACTIVE</p>
                          </div>
                        </div>
                      </ViewContainer>

                      <ViewContainer isActive={activeView === 'mainframe' && userData.role === 'OWNER'}>
                        <div className="space-y-10">
                          {/* Header Section */}
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#9d00ff]/20 pb-8">
                            <div className="flex items-center gap-4">
                              <div className="p-4 rounded-2xl bg-[#9d00ff]/10 border border-[#9d00ff]/30 shadow-[0_0_20px_rgba(157,0,255,0.1)]">
                                <ShieldCheck size={32} className="text-[#9d00ff]" />
                              </div>
                              <div>
                                <h2 className="text-4xl font-black tracking-tighter text-[#9d00ff] uppercase italic italic">
                                  <GlitchText text="ADMIN" /> <span className="text-white">COMMAND</span>
                                </h2>
                                <p className="text-[10px] font-mono text-[#9d00ff] tracking-[0.4em] uppercase">Kernel Level // Authorization Verified</p>
                              </div>
                            </div>
                            
                            <div className="flex gap-3">
                              <div className="glass px-6 py-4 rounded-2xl border-[#9d00ff]/20 flex flex-col items-center">
                                <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest mb-1">Quantum Load</span>
                                <span className="text-xl font-black text-[#9d00ff]">92.4%</span>
                              </div>
                              <div className="p-1 rounded-2xl bg-[#9d00ff]/10 border border-[#9d00ff]/20 hidden sm:block">
                                <div className="h-full px-6 flex items-center gap-3">
                                  <div className="w-2 h-2 rounded-full bg-[#9d00ff] animate-pulse" />
                                  <span className="text-[10px] font-mono text-[#9d00ff] uppercase tracking-widest">Master Node: Active</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Dashboard Grid */}
                          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                            
                            {/* Left Column: Resource Monitoring */}
                            <div className="space-y-6">
                              <h3 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest px-2">Core Telemetry</h3>
                              
                              {[
                                { label: 'CPU Cluster alpha', value: 45, color: 'bg-[#9d00ff]' },
                                { label: 'Memory Buffer', value: 82, color: 'bg-[#00f2ff]' },
                                { label: 'Neural Throughput', value: 31, color: 'bg-green-500' },
                                { label: 'Packet Integrity', value: 99, color: 'bg-yellow-500' }
                              ].map((stat, i) => (
                                <div key={i} className="p-4 rounded-xl glass border-white/5 bg-black/40">
                                  <div className="flex justify-between items-center mb-3">
                                    <span className="text-[10px] font-mono text-white/60 uppercase">{stat.label}</span>
                                    <span className="text-xs font-bold text-white tracking-widest">{stat.value}%</span>
                                  </div>
                                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                    <motion.div 
                                      initial={{ width: 0 }}
                                      animate={{ width: `${stat.value}%` }}
                                      className={`h-full ${stat.color} shadow-[0_0_10px_rgba(157,0,255,0.5)]`}
                                    />
                                  </div>
                                </div>
                              ))}

                              {/* Emergency Lockdown */}
                              <motion.button
                                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(239, 68, 68, 0.4)' }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 font-black text-xs tracking-[0.3em] uppercase group overflow-hidden relative shadow-[inset_0_0_20px_rgba(239,68,68,0.1)]"
                                onClick={() => {
                                  if(confirm('INITIATE SECURITY LOCKDOWN? All node traffic will be routed to null buffer.')) {
                                    alert('TOTAL SYSTEM LOCKDOWN INITIATED. Kernel isolation active.');
                                  }
                                }}
                              >
                                <div className="absolute inset-0 bg-red-500 opacity-0 group-hover:opacity-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                <div className="flex items-center justify-center gap-2 relative z-10">
                                  <AlertTriangle size={16} />
                                  <span>System Lockdown</span>
                                </div>
                              </motion.button>
                            </div>

                            {/* Middle Column: Global Visualization */}
                            <div className="lg:col-span-2 space-y-6">
                              <div className="p-8 rounded-3xl glass border-[#9d00ff]/20 bg-black/60 relative overflow-hidden h-full min-h-[400px]">
                                <h3 className="text-sm font-mono text-[#9d00ff] uppercase tracking-widest mb-6">Global Node Synchronization</h3>
                                
                                <div className="relative h-64 bg-black/40 rounded-xl border border-white/5 overflow-hidden group">
                                  {/* Scanning Effect */}
                                  <motion.div 
                                    className="absolute inset-x-0 h-1 bg-[#9d00ff]/20 z-10"
                                    animate={{ top: ['0%', '100%', '0%'] }}
                                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                                  />
                                  
                                  {/* Grid Lines */}
                                  <div className="absolute inset-0 grid grid-cols-12 grid-rows-8 opacity-10">
                                    {[...Array(96)].map((_, i) => (
                                      <div key={i} className="border-[0.5px] border-white/10" />
                                    ))}
                                  </div>

                                  {/* Pulsating Map Points */}
                                  {[
                                    { x: '15%', y: '25%', name: 'US-WEST-01', load: 'LOW' },
                                    { x: '45%', y: '40%', name: 'EU-CENT-04', load: 'CRITICAL' },
                                    { x: '75%', y: '15%', name: 'AS-PAC-09', load: 'STABLE' },
                                    { x: '35%', y: '75%', name: 'SA-EAST-02', load: 'STABLE' },
                                    { x: '85%', y: '65%', name: 'AU-SYD-11', load: 'STABLE' }
                                  ].map((node, i) => (
                                    <motion.div 
                                      key={i}
                                      style={{ left: node.x, top: node.y }}
                                      className="absolute group/node"
                                      initial={{ scale: 0 }}
                                      animate={{ scale: 1 }}
                                      transition={{ delay: i * 0.2 }}
                                    >
                                      <div className={`w-4 h-4 ${node.load === 'CRITICAL' ? 'bg-red-500' : 'bg-[#9d00ff]'} rounded-full animate-ping opacity-40`} />
                                      <div className={`w-2.5 h-2.5 ${node.load === 'CRITICAL' ? 'bg-red-500' : 'bg-[#9d00ff]'} rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/20`} />
                                      
                                      {/* Node Tag */}
                                      <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover/node:opacity-100 transition-opacity bg-black/80 border border-white/10 p-2 rounded text-[8px] font-mono whitespace-nowrap z-50">
                                        <span className="block text-[#00f2ff]">{node.name}</span>
                                        <span className={`block font-bold ${node.load === 'CRITICAL' ? 'text-red-500' : 'text-green-500'}`}>{node.load}</span>
                                      </div>
                                    </motion.div>
                                  ))}

                                  {/* Dynamic Connection Paths */}
                                  <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                                    <motion.path 
                                      d="M 15% 25% Q 30% 30% 45% 40% L 75% 15% Q 80% 40% 85% 65%" 
                                      stroke="#9d00ff" 
                                      strokeWidth="0.5" 
                                      fill="none" 
                                      strokeDasharray="4 4"
                                      initial={{ pathLength: 0 }}
                                      animate={{ pathLength: 1 }}
                                      transition={{ duration: 5, repeat: Infinity }}
                                    />
                                    <motion.path 
                                      d="M 45% 40% L 35% 75% L 85% 65%" 
                                      stroke="#00f2ff" 
                                      strokeWidth="0.5" 
                                      fill="none" 
                                      strokeDasharray="4 4"
                                      initial={{ pathLength: 0 }}
                                      animate={{ pathLength: 1 }}
                                      transition={{ duration: 7, repeat: Infinity, delay: 1 }}
                                    />
                                  </svg>
                                </div>

                                {/* Node Activity Feed */}
                                <div className="mt-6 grid grid-cols-2 gap-4">
                                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
                                    <span className="text-[8px] font-mono text-gray-500 uppercase block mb-2">Total Node Bandwidth</span>
                                    <div className="flex items-baseline gap-2">
                                      <span className="text-2xl font-black text-white">4.2</span>
                                      <span className="text-[10px] font-mono text-[#9d00ff]">PB/S</span>
                                    </div>
                                  </div>
                                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
                                    <span className="text-[8px] font-mono text-gray-500 uppercase block mb-2">Encryption Entropy</span>
                                    <div className="flex items-baseline gap-2">
                                      <span className="text-2xl font-black text-white">99.9%</span>
                                      <span className="text-[10px] font-mono text-green-500">MAX</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Right Column: System Parameters */}
                            <div className="space-y-6">
                              <h3 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest px-2">Master Controls</h3>
                              
                              {[
                                { label: 'Quantum Overclock', icon: <Cpu size={14}/>, color: 'text-[#9d00ff]', state: true },
                                { label: 'Bio-Sync Relay', icon: <Fingerprint size={14}/>, color: 'text-[#00f2ff]', state: true },
                                { label: 'Traffic Shredder', icon: <Terminal size={14}/>, color: 'text-yellow-500', state: false },
                                { label: 'Stealth Protocol', icon: <EyeOff size={14}/>, color: 'text-green-500', state: true },
                                { label: 'Kernel Deep Clean', icon: <RefreshCw size={14}/>, color: 'text-red-400', state: false }
                              ].map((ctrl, i) => (
                                <motion.div 
                                  key={i} 
                                  whileHover={{ x: 5 }}
                                  className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-[#9d00ff]/5 transition-all"
                                >
                                  <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg bg-black/40 ${ctrl.color} group-hover:scale-110 transition-transform`}>
                                      {ctrl.icon}
                                    </div>
                                    <span className="text-[9px] font-mono uppercase tracking-[0.2em]">{ctrl.label}</span>
                                  </div>
                                  <div className={`w-8 h-4 rounded-full relative p-0.5 transition-colors ${ctrl.state ? 'bg-[#9d00ff]/50' : 'bg-white/10'}`}>
                                    <motion.div 
                                      className="w-3 h-3 bg-white rounded-full shadow-[0_0_5px_rgba(255,255,255,0.5)]"
                                      animate={{ x: ctrl.state ? 16 : 0 }}
                                    />
                                  </div>
                                </motion.div>
                              ))}

                              {/* System Log Mini */}
                              <div className="p-4 rounded-2xl glass border-white/5 bg-black/80 h-40 overflow-y-auto font-mono text-[8px] space-y-1 opacity-60 custom-scrollbar">
                                {terminalLogs.slice(-10).map((log, i) => (
                                  <p key={i} className={
                                    log.type === 'error' ? 'text-red-500' : 
                                    log.type === 'success' ? 'text-green-500' : 
                                    log.type === 'command' ? 'text-[#00f2ff]' :
                                    log.type === 'system' ? 'text-[#9d00ff]' : 
                                    'text-white'
                                  }>
                                    {`[${log.type.toUpperCase()}] ${log.text}`}
                                  </p>
                                ))}
                                <div className="mt-2 animate-pulse">_ Waiting for input...</div>
                              </div>
                            </div>

                          </div>

                          {/* Terminal Floor Panel */}
                          <div className="p-8 rounded-3xl glass border-[#9d00ff]/20 bg-black/80 relative font-mono overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                              <ShieldCheck size={120} />
                            </div>
                            
                            <div className="flex items-center gap-3 mb-6">
                              <Terminal size={18} className="text-[#9d00ff]" />
                              <h3 className="text-xs uppercase tracking-[0.4em] font-black">System Terminal // Kernel V4.2</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              <div className="space-y-2 max-h-32 overflow-y-auto pr-4 text-[10px] text-gray-400 custom-scrollbar">
                                {terminalLogs.map((log, i) => (
                                  <p key={i} className={
                                    log.type === 'error' ? 'text-red-500 opacity-100' : 
                                    log.type === 'success' ? 'text-green-500 opacity-100' : 
                                    log.type === 'command' ? 'text-[#00f2ff] opacity-100' :
                                    log.type === 'system' ? 'text-[#9d00ff] opacity-100' : 
                                    'opacity-60'
                                  }>
                                     <span className="text-[8px] opacity-30 mr-2">{log.timestamp}</span>
                                     {log.text}
                                  </p>
                                ))}
                                <div ref={terminalEndRef} />
                              </div>

                              <div className="flex flex-col gap-4">
                                <div className="flex items-center gap-3 p-4 rounded-xl bg-black border border-white/5 group focus-within:border-[#9d00ff]/50 transition-all">
                                  <span className="text-[#9d00ff] font-bold text-[10px]">OWNER@VLT:~$</span>
                                  <input 
                                    type="text"
                                    className="bg-transparent border-none outline-none flex-1 text-[#00f2ff] font-mono text-[10px] placeholder:text-gray-700"
                                    placeholder="Execute administrative command..."
                                    onKeyDown={(e) => {
                                      if(e.key === 'Enter') {
                                        handleCommand((e.target as HTMLInputElement).value);
                                        (e.target as HTMLInputElement).value = '';
                                      }
                                    }}
                                  />
                                </div>
                                <div className="flex gap-4">
                                  <button 
                                    onClick={() => handleCommand('wipe')}
                                    className="text-[8px] font-mono text-[#9d00ff] underline uppercase tracking-widest hover:text-white transition-colors"
                                  >WIPE_LOGS</button>
                                  <button 
                                    onClick={() => handleCommand('status')}
                                    className="text-[8px] font-mono text-[#9d00ff] underline uppercase tracking-widest hover:text-white transition-colors"
                                  >SYSTEM_STATUS</button>
                                  <button 
                                    onClick={() => handleCommand('rotate')}
                                    className="text-[8px] font-mono text-[#9d00ff] underline uppercase tracking-widest hover:text-white transition-colors"
                                  >ROTATE_KEYS</button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </ViewContainer>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* QR Code Section */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mt-12 p-8 rounded-3xl glass border-white/10 flex flex-col items-center max-w-sm w-full"
              >
                <h3 className="text-xs font-mono tracking-[0.4em] text-[#00f2ff] uppercase mb-6">Quick Access QR</h3>
                <div className="p-4 bg-white rounded-2xl mb-6 shadow-[0_0_30px_rgba(255,255,255,0.1)] relative group">
                   <div className="absolute inset-0 border-2 border-[#00f2ff] rounded-2xl animate-pulse group-hover:scale-105 transition-transform" />
                   <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://whatsapp.com/channel/0029Vb89ADp5PO0wEj7J1n2W`} 
                    alt="Channel QR" 
                    className="w-32 h-32 relative z-10"
                   />
                </div>
                <p className="text-[10px] text-gray-500 font-mono text-center uppercase tracking-widest leading-relaxed">
                  Scan to connect directly<br/>to the official mainframe channel
                </p>
              </motion.div>

              {/* Status Footer */}
              <div className="mt-8 py-6 text-[10px] font-mono text-gray-600 tracking-[0.4em] uppercase text-center border-t border-white/5 w-full">
                PORTAL-VOLT SYSTEM // SECURE CONNECTION STABLE
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
