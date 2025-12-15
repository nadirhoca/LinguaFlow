import React, { useState } from 'react';
import { Bot, MessageCircle, Book, BarChart3, GraduationCap } from 'lucide-react';
import { ProficiencyLevel, AppMode } from './types';
import { ConversationView } from './components/ConversationView';
import { ExerciseView } from './components/ExerciseView';

export default function App() {
  const [level, setLevel] = useState<ProficiencyLevel>(ProficiencyLevel.INTERMEDIATE);
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);

  if (mode === AppMode.CONVERSATION) {
    return <ConversationView level={level} onBack={() => setMode(AppMode.HOME)} />;
  }

  if (mode === AppMode.EXERCISE) {
    return <ExerciseView level={level} onBack={() => setMode(AppMode.HOME)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center p-4">
      
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
        <div className="flex flex-col md:flex-row">
          
          {/* Sidebar / Info */}
          <div className="md:w-1/3 bg-slate-900 p-8 flex flex-col justify-between text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500 rounded-full filter blur-[80px] opacity-20 translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center mb-6">
                <Bot size={28} className="text-white" />
              </div>
              <h1 className="text-3xl font-bold mb-2">LinguaFlow</h1>
              <p className="text-slate-400 mb-8">Master any language with your personal AI companion.</p>
              
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">
                    Your Proficiency
                  </label>
                  <div className="flex flex-col gap-2">
                    {Object.values(ProficiencyLevel).map((l) => (
                      <button
                        key={l}
                        onClick={() => setLevel(l)}
                        className={`text-left px-4 py-3 rounded-xl text-sm transition-all border ${
                          level === l 
                            ? 'bg-teal-500 border-teal-500 text-white font-medium shadow-lg shadow-teal-500/20' 
                            : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-slate-800 relative z-10">
               <div className="flex items-center gap-3 text-slate-400 text-sm">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                 Gemini 2.5 Live Enabled
               </div>
            </div>
          </div>

          {/* Main Actions */}
          <div className="md:w-2/3 p-8 md:p-12 flex flex-col justify-center">
             <div className="mb-8">
               <h2 className="text-2xl font-bold text-slate-800 mb-2">Welcome Back!</h2>
               <p className="text-slate-600">Ready to practice? Choose a mode to get started.</p>
             </div>

             <div className="grid gap-6">
               <button 
                 onClick={() => setMode(AppMode.CONVERSATION)}
                 className="group relative overflow-hidden bg-white hover:bg-slate-50 border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all text-left"
               >
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                   <MessageCircle size={80} className="text-teal-600" />
                 </div>
                 <div className="flex items-center gap-4 mb-3">
                   <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center">
                     <MessageCircle size={24} />
                   </div>
                   <h3 className="text-xl font-bold text-slate-800">Live Conversation</h3>
                 </div>
                 <p className="text-slate-600">Start a real-time voice chat with an AI native speaker tailored to your level.</p>
               </button>

               <button 
                 onClick={() => setMode(AppMode.EXERCISE)}
                 className="group relative overflow-hidden bg-white hover:bg-slate-50 border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all text-left"
               >
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                   <GraduationCap size={80} className="text-indigo-600" />
                 </div>
                 <div className="flex items-center gap-4 mb-3">
                   <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                     <Book size={24} />
                   </div>
                   <h3 className="text-xl font-bold text-slate-800">Exercises & Quizzes</h3>
                 </div>
                 <p className="text-slate-600">Generate custom reading, vocabulary, and grammar challenges.</p>
               </button>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
