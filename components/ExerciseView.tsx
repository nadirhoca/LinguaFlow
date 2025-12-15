import React, { useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle, RefreshCcw, Type, Brain } from 'lucide-react';
import { ProficiencyLevel, ExerciseType, ExerciseData } from '../types';
import { generateExercise } from '../services/genai';

interface Props {
  level: ProficiencyLevel;
  onBack: () => void;
}

export const ExerciseView: React.FC<Props> = ({ level, onBack }) => {
  const [selectedType, setSelectedType] = useState<ExerciseType | null>(null);
  const [data, setData] = useState<ExerciseData | null>(null);
  const [loading, setLoading] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const loadExercise = async (type: ExerciseType) => {
    setSelectedType(type);
    setLoading(true);
    setData(null);
    setShowResults(false);
    setUserAnswers({});
    
    try {
      const result = await generateExercise(level, type);
      setData(result);
    } catch (e) {
      console.error(e);
      // Fallback or error toast could go here
    } finally {
      setLoading(false);
    }
  };

  const calculateScore = () => {
    if (!data) return 0;
    let correct = 0;
    data.questions.forEach(q => {
      if (userAnswers[q.id] === q.answer) correct++;
    });
    return Math.round((correct / data.questions.length) * 100);
  };

  if (!selectedType) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition">
          <ArrowLeft size={20} /> Back to Home
        </button>
        
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Practice Exercises</h2>
        <p className="text-slate-600 mb-8">Selected Level: <span className="font-semibold text-teal-600">{level}</span></p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { type: ExerciseType.READING, icon: BookOpen, desc: "Improve comprehension with AI-generated stories." },
            { type: ExerciseType.VOCABULARY, icon: Type, desc: "Learn new words in context." },
            { type: ExerciseType.GRAMMAR, icon: Brain, desc: "Refine your sentence structures." }
          ].map((item) => (
            <button
              key={item.type}
              onClick={() => loadExercise(item.type)}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-slate-100 transition-all text-left group"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <item.icon size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-800 mb-2">{item.type}</h3>
              <p className="text-slate-500 text-sm">{item.desc}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-slate-50">
      <div className="p-4 bg-white border-b border-slate-200 sticky top-0 z-10 flex justify-between items-center">
        <button onClick={() => setSelectedType(null)} className="flex items-center gap-2 text-slate-600 font-medium">
          <ArrowLeft size={18} /> Choose Exercise
        </button>
        <span className="font-bold text-slate-800">{selectedType}</span>
        <div className="w-20"></div> {/* Spacer */}
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 gap-4">
              <div className="w-12 h-12 border-4 border-teal-200 border-t-teal-600 rounded-full animate-spin"></div>
              <p className="text-slate-500 animate-pulse">Generating custom exercise for you...</p>
            </div>
          ) : data ? (
            <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                <h1 className="text-2xl font-bold text-slate-800 mb-4">{data.title}</h1>
                <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
                  {data.content.split('\n').map((p, i) => <p key={i} className="mb-2">{p}</p>)}
                </div>
              </div>

              <div className="space-y-6">
                {data.questions.map((q, idx) => {
                  const isCorrect = userAnswers[q.id] === q.answer;
                  return (
                    <div key={q.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                      <p className="font-medium text-slate-800 mb-4 flex gap-2">
                        <span className="text-teal-600 font-bold">{idx + 1}.</span>
                        {q.question}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((opt) => (
                          <button
                            key={opt}
                            disabled={showResults}
                            onClick={() => setUserAnswers(prev => ({ ...prev, [q.id]: opt }))}
                            className={`w-full text-left p-3 rounded-lg border transition-all ${
                              showResults
                                ? opt === q.answer
                                  ? 'bg-green-50 border-green-200 text-green-700'
                                  : opt === userAnswers[q.id]
                                  ? 'bg-red-50 border-red-200 text-red-700'
                                  : 'bg-white border-slate-100 text-slate-400'
                                : userAnswers[q.id] === opt
                                ? 'bg-teal-50 border-teal-200 text-teal-800 ring-1 ring-teal-200'
                                : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <div className="flex justify-between items-center">
                              <span>{opt}</span>
                              {showResults && opt === q.answer && <CheckCircle size={18} className="text-green-600" />}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {showResults ? (
                <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Total Score</p>
                    <p className="text-3xl font-bold">{calculateScore()}%</p>
                  </div>
                  <button 
                    onClick={() => loadExercise(selectedType)}
                    className="flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-white rounded-xl font-medium transition"
                  >
                    <RefreshCcw size={18} /> Try Another
                  </button>
                </div>
              ) : (
                <button
                  disabled={Object.keys(userAnswers).length !== data.questions.length}
                  onClick={() => setShowResults(true)}
                  className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Submit Answers
                </button>
              )}
            </div>
          ) : (
            <div className="text-center text-red-500">Failed to load exercise. Please try again.</div>
          )}
        </div>
      </div>
    </div>
  );
};
