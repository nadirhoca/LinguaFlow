import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, PhoneOff, Settings, Volume2, User, Bot, Loader2 } from 'lucide-react';
import { ProficiencyLevel, VoiceConfig, AVAILABLE_VOICES, ChatMessage } from '../types';
import { useLiveSession } from '../hooks/useLiveSession';

interface Props {
  level: ProficiencyLevel;
  onBack: () => void;
}

export const ConversationView: React.FC<Props> = ({ level, onBack }) => {
  const [selectedVoice, setSelectedVoice] = useState<VoiceConfig>(AVAILABLE_VOICES[0]);
  const [transcripts, setTranscripts] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleTranscript = (msg: ChatMessage) => {
    setTranscripts(prev => [...prev, msg]);
  };

  const {
    connect,
    disconnect,
    isConnected,
    isMuted,
    setIsMuted,
    error,
    volumeLevel
  } = useLiveSession({
    level,
    voice: selectedVoice,
    onTranscript: handleTranscript
  });

  // Auto-scroll to bottom of transcripts
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [transcripts]);

  // Initial connection
  useEffect(() => {
    connect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Connect once on mount

  return (
    <div className="flex flex-col h-full bg-slate-900 text-white relative">
      {/* Header */}
      <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center">
            <Bot size={24} className="text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-lg">AI Partner ({level})</h2>
            <p className="text-xs text-slate-400 flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></span>
              {isConnected ? 'Live Connected' : 'Disconnected'}
            </p>
          </div>
        </div>
        <button onClick={onBack} className="text-sm text-slate-400 hover:text-white transition">
          End Session
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        
        {/* Visualizer & Controls (Left/Top) */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
          
          {/* Voice Orb */}
          <div className="relative mb-8">
            <div 
              className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-100 ${
                isConnected ? 'bg-teal-500/20 shadow-[0_0_50px_rgba(20,184,166,0.3)]' : 'bg-slate-800'
              }`}
              style={{
                transform: `scale(${1 + volumeLevel * 0.5})`
              }}
            >
              <div className="w-24 h-24 rounded-full bg-teal-500 flex items-center justify-center relative z-10">
                 {isConnected ? <Volume2 size={40} className="text-white animate-pulse" /> : <Loader2 className="animate-spin" />}
              </div>
            </div>
            {/* Ripple Effects (Fake visualizer rings) */}
            {isConnected && (
               <>
                 <div className="absolute inset-0 rounded-full border border-teal-500/30 animate-[ping_2s_ease-out_infinite]"></div>
                 <div className="absolute inset-0 rounded-full border border-teal-500/20 animate-[ping_2s_ease-out_infinite_0.5s]"></div>
               </>
            )}
          </div>

          <div className="text-center mb-8">
             <h3 className="text-xl font-light mb-1">{selectedVoice.name}</h3>
             <p className="text-slate-400 text-sm">Active Voice</p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className={`p-4 rounded-full transition-all ${isMuted ? 'bg-red-500 hover:bg-red-600' : 'bg-slate-700 hover:bg-slate-600'}`}
            >
              {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
            </button>
            
            <button 
              onClick={() => { disconnect(); onBack(); }}
              className="p-4 rounded-full bg-red-500 hover:bg-red-600 transition-all"
            >
              <PhoneOff size={24} />
            </button>
          </div>

          {/* Settings Overlay */}
          <div className="mt-8 flex gap-2">
             <select 
               className="bg-slate-800 text-sm text-slate-300 px-3 py-2 rounded-lg outline-none focus:ring-1 focus:ring-teal-500"
               value={selectedVoice.name}
               onChange={(e) => {
                 const v = AVAILABLE_VOICES.find(v => v.name === e.target.value);
                 if (v) {
                   setSelectedVoice(v);
                   disconnect(); // Reconnect to switch voice
                   setTimeout(connect, 500); 
                 }
               }}
             >
               {AVAILABLE_VOICES.map(v => (
                 <option key={v.name} value={v.name}>{v.label}</option>
               ))}
             </select>
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded text-red-400 text-sm">
              {error}
            </div>
          )}
        </div>

        {/* Transcript Log (Right/Bottom) */}
        <div className="flex-1 bg-slate-950/50 border-l border-slate-800 flex flex-col h-[40vh] md:h-auto">
          <div className="p-3 border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Live Transcript
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide" ref={scrollRef}>
            {transcripts.length === 0 && (
              <p className="text-center text-slate-600 italic mt-10">Conversation will appear here...</p>
            )}
            {transcripts.map((msg) => (
              <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                  msg.role === 'user' ? 'bg-indigo-500' : 'bg-teal-500'
                }`}>
                  {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                </div>
                <div className={`p-3 rounded-2xl max-w-[80%] text-sm ${
                  msg.role === 'user' 
                    ? 'bg-indigo-500/10 text-indigo-100 rounded-tr-none' 
                    : 'bg-slate-800 text-slate-200 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
