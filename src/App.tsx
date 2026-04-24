import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bold, 
  Italic, 
  Copy, 
  Trash2, 
  Smile, 
  Type, 
  List, 
  Eye, 
  SquarePen,
  ChevronRight,
  Sparkles,
  Share2,
  Check,
  AlertCircle,
  ExternalLink,
  Hash,
  RefreshCw,
  Zap,
  Loader2,
  User,
  Mail,
  Linkedin,
  Info,
  LayoutDashboard
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { GoogleGenAI } from "@google/genai";
import { getAllVariations, transformText, EMOJIS, cn, StylizedVariation } from './lib/utils';

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  const [text, setText] = useState('');
  const [variations, setVariations] = useState<StylizedVariation[]>([]);
  const [showEmojis, setShowEmojis] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [isGeneratingHashtags, setIsGeneratingHashtags] = useState(false);
  const [hashtagsCopied, setHashtagsCopied] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const CHAR_LIMIT = 3000;
  const charsCount = text.length;

  useEffect(() => {
    setVariations(getAllVariations(text || 'Start typing to see magic...'));
  }, [text]);

  const handleCopy = async (content: string, id: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#0077B5', '#00a0dc', '#ffffff']
      });
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  const generateHashtags = async () => {
    if (!text || text.length < 10) return;
    
    setIsGeneratingHashtags(true);
    setHashtagsCopied(false);
    
    try {
      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `I am writing a LinkedIn post. Based on the content below, generate between 5 and 15 highly relevant, impactful, and trending hashtags. Return ONLY the hashtags, separated by spaces.
        
        POST CONTENT:
        ${text}`,
      });
      
      const resText = response.text || "";
      const matches = resText.match(/#[a-zA-Z0-9_]+/g);
      if (matches) {
        setHashtags(matches.slice(0, 15));
      }
    } catch (error) {
      console.error("Error generating hashtags:", error);
    } finally {
      setIsGeneratingHashtags(false);
    }
  };

  const copyHashtags = async () => {
    if (hashtags.length === 0) return;
    try {
      await navigator.clipboard.writeText(hashtags.join(' '));
      setHashtagsCopied(true);
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#2563eb', '#6366f1']
      });
      setTimeout(() => setHashtagsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy hashtags!', err);
    }
  };

  const insertEmoji = (emoji: string) => {
    const start = textareaRef.current?.selectionStart || 0;
    const end = textareaRef.current?.selectionEnd || 0;
    const newText = text.substring(0, start) + emoji + text.substring(end);
    setText(newText);
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(start + emoji.length, start + emoji.length);
      }
    }, 0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-blue-100 font-sans">
      <header className="gradient-header py-16 px-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="absolute rounded-full blur-3xl animate-pulse" style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: 'white',
              animationDelay: `${i * 0.5}s`
            }} />
          ))}
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center font-display">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold tracking-widest mb-6 border border-white/30 uppercase">
              <Sparkles className="w-4 h-4 text-yellow-300 fill-yellow-300" />
              <span>AI-Powered LinkedIn Tool</span>
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6 drop-shadow-lg">
              Content Booster <span className="text-blue-200 underline decoration-blue-400/50 underline-offset-4">Pro</span>
            </h1>
            <p className="text-blue-50 max-w-2xl text-xl opacity-90 leading-relaxed font-light mx-auto font-sans">
              Dynamic styling and AI-generated hashtags in one place. 
              Built to make your professional posts stand out and reach further.
            </p>
          </motion.div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto w-full px-4 -mt-12 pb-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Input & Results */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Input Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
            >
              <div className="p-5 border-b bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
                    <SquarePen className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="font-bold text-slate-800 text-lg font-display">Craft Your Post</h2>
                </div>
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "text-xs font-bold px-2 py-1 rounded bg-slate-200 text-slate-500",
                    charsCount > CHAR_LIMIT && "bg-red-100 text-red-600"
                  )}>
                    {charsCount} / {CHAR_LIMIT}
                  </div>
                  <button 
                    onClick={() => setText('')}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    title="Clear All"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="relative">
                <textarea 
                  ref={textareaRef}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Paste your LinkedIn content here to see 18+ styles and generate hashtags..."
                  className="w-full min-h-[220px] p-8 resize-none focus:outline-none text-slate-800 placeholder:text-slate-300 text-xl md:text-2xl leading-relaxed italic font-light font-sans"
                />
                
                {/* Emoji Bar */}
                <div className="px-6 py-4 border-t bg-slate-50 flex items-center justify-between">
                   <div className="flex flex-wrap gap-2">
                     {EMOJIS.slice(0, 10).map(e => (
                       <button key={e} onClick={() => insertEmoji(e)} className="text-xl hover:scale-125 transition-transform p-1">{e}</button>
                     ))}
                     <div className="relative inline-block">
                        <button 
                          onClick={() => setShowEmojis(!showEmojis)}
                          className={cn("p-1.5 rounded-lg text-slate-400 hover:bg-slate-200", showEmojis && "bg-blue-600 text-white")}
                        >
                          <Smile className="w-6 h-6" />
                        </button>
                        <AnimatePresence>
                          {showEmojis && (
                            <motion.div 
                              initial={{ opacity: 0, y: -10 }} 
                              animate={{ opacity: 1, y: 0 }} 
                              exit={{ opacity: 0, y: -10 }}
                              className="absolute bottom-full mb-3 left-0 bg-white shadow-2xl rounded-2xl p-4 border w-72 grid grid-cols-6 gap-3 z-50"
                            >
                              {EMOJIS.map(e => (
                                <button key={e} onClick={() => insertEmoji(e)} className="text-xl hover:scale-125 transition-transform">{e}</button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                     </div>
                   </div>
                </div>
              </div>
            </motion.div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {variations.map((v, idx) => (
                <motion.div 
                  key={v.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-50 transition-all flex flex-col gap-4 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 bg-slate-50 px-2 py-1 rounded">
                      {v.name}
                    </span>
                    <button 
                      onClick={() => handleCopy(v.text, v.id)}
                      className={cn(
                        "flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-all",
                        copiedId === v.id ? "bg-green-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white"
                      )}
                    >
                      {copiedId === v.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      {copiedId === v.id ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="text-lg text-slate-800 break-words leading-relaxed min-h-[3rem] line-clamp-3">
                    {v.text}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: AI Hashtag Generator */}
          <div className="lg:col-span-4 sticky top-6">
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
             >
                <div className="p-5 border-b bg-slate-50 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200">
                         <Hash className="w-5 h-5 text-white" />
                      </div>
                      <h2 className="font-bold text-slate-800 font-display">AI Hashtags</h2>
                   </div>
                   {hashtags.length > 0 && (
                     <button 
                       onClick={generateHashtags}
                       disabled={isGeneratingHashtags || text.length < 10}
                       className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-200"
                       title="Regenerate"
                     >
                       <RefreshCw className={cn("w-4 h-4", isGeneratingHashtags && "animate-spin")} />
                     </button>
                   )}
                </div>
                
                <div className="p-6">
                   {hashtags.length === 0 ? (
                      <div className="text-center py-8">
                         <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Zap className="w-8 h-8 text-indigo-500" />
                         </div>
                         <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                            Generate impactful hashtags optimized for maximum reach and trend relevance.
                         </p>
                         <button 
                            onClick={generateHashtags}
                            disabled={isGeneratingHashtags || text.length < 10}
                            className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 disabled:opacity-50"
                         >
                            {isGeneratingHashtags ? (
                               <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</>
                            ) : (
                               <>Generate Hashtags</>
                            )}
                         </button>
                         {text.length < 10 && <p className="text-[10px] text-slate-400 mt-2 italic font-bold">Type at least 10 characters</p>}
                      </div>
                   ) : (
                      <div className="flex flex-col gap-6">
                         <div className="flex flex-wrap gap-2">
                            <AnimatePresence>
                               {hashtags.map((tag, i) => (
                                  <motion.span 
                                     key={i}
                                     initial={{ opacity: 0, scale: 0.8 }}
                                     animate={{ opacity: 1, scale: 1 }}
                                     transition={{ delay: i * 0.05 }}
                                     className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-semibold border border-indigo-100"
                                  >
                                     {tag}
                                  </motion.span>
                               ))}
                            </AnimatePresence>
                         </div>

                         <button 
                            onClick={copyHashtags}
                            className={cn(
                               "w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95",
                               hashtagsCopied ? "bg-green-500 text-white shadow-green-100" : "bg-slate-900 text-white shadow-slate-200 hover:bg-black"
                            )}
                         >
                            {hashtagsCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                            {hashtagsCopied ? 'Copied All!' : 'Copy All Hashtags'}
                         </button>

                         <div className="p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                            <p className="text-[11px] text-slate-500 leading-relaxed font-medium italic">
                               These hashtags are generated specifically for your content to maximize search ranking and user engagement.
                            </p>
                         </div>
                      </div>
                   )}
                </div>
             </motion.div>

             <div className="mt-8 grid grid-cols-2 gap-4">
               <FeatureHighlight title="AI Trendy" text="High reach tags" />
               <FeatureHighlight title="Mix Mode" text="Engagement focus" />
             </div>
          </div>

        </div>

        {/* About Section */}
        <div className="mt-16 flex flex-col items-center gap-8">
          <button 
            onClick={() => setShowAbout(!showAbout)}
            className="px-10 py-4 rounded-full bg-white text-blue-600 font-bold shadow-xl hover:shadow-2xl transition-all relative group overflow-hidden border-2 border-blue-50/50"
          >
             <div className="absolute inset-0 rounded-full p-[2px] bg-linear-to-br from-blue-400 via-indigo-500 to-purple-500 opacity-70 group-hover:opacity-100 transition-opacity" style={{ mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', maskComposite: 'exclude' }} />
             <span className="flex items-center gap-3 relative z-10">
               <User className="w-5 h-5" />
               About
             </span>
          </button>

          <AnimatePresence>
            {showAbout && (
              <motion.div 
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 w-full max-w-md flex flex-col gap-6 relative"
              >
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Name</p>
                    <p className="text-xl font-bold text-slate-900">NAZMUL HAIDER</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email</p>
                    <a href="mailto:nhs69mkt@gmail.com" className="text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors">nhs69mkt@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-700 group-hover:bg-blue-700 group-hover:text-white transition-all">
                    <ExternalLink className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Profiles</p>
                    <div className="flex items-center gap-4">
                      <a href="https://www.linkedin.com/in/nhshihab69" target="_blank" rel="noopener noreferrer" className="text-base font-bold text-slate-900 hover:text-blue-600 transition-colors">LinkedIn</a>
                      <a href="https://www.fiverr.com/s/zWDA9Vb" target="_blank" rel="noopener noreferrer" className="text-base font-bold text-slate-900 hover:text-blue-600 transition-colors">Fiverr</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all flex-shrink-0 mt-1">
                    <LayoutDashboard className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Services</p>
                    <p className="text-[13px] font-bold text-slate-800 leading-relaxed">
                      E-commerce, Agency & Professional Service Websites, School, Clinic, & SME Websites, 
                      ERP Software, Project Management, Invoice Generator, Inventory Management, 
                      and various types of websites and web apps.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function FeatureHighlight({ title, text }: { title: string, text: string }) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
       <h4 className="text-[10px] font-black text-slate-900 uppercase mb-1 tracking-wider">{title}</h4>
       <p className="text-slate-400 text-[9px] uppercase font-bold">{text}</p>
    </div>
  );
}
