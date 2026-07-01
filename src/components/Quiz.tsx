import { useState } from 'react';
import { quizQuestions } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const question = quizQuestions[currentIdx];

  const handleAnswer = (idx: number) => {
    if (isAnswered) return;
    setSelectedAnswer(idx);
    setIsAnswered(true);
    
    if (idx === question.answerIndex) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx(c => c + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const restart = () => {
    setCurrentIdx(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  return (
    <section id="quiz" className="py-24 px-6 max-w-4xl mx-auto relative z-10 bg-white">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-slate-900">Test Your Knowledge</h2>
        <p className="text-xl text-slate-600">
          Prove your Web3 mastery in this interactive challenge.
        </p>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_10px_50px_rgba(0,0,0,0.1)] border border-slate-200 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-verse-blue/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="relative z-10"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">
                  Question {currentIdx + 1} / {quizQuestions.length}
                </span>
                <span className="text-sm font-bold text-verse-gold bg-amber-50 px-4 py-1.5 rounded-full border border-amber-100 shadow-sm">
                  Score: {score}
                </span>
              </div>
              
              <div className="w-full bg-slate-100 h-3 rounded-full mb-10 overflow-hidden shadow-inner">
                <motion.div 
                  className="h-full bg-gradient-to-r from-verse-blue to-verse-gold"
                  initial={{ width: `${(currentIdx / quizQuestions.length) * 100}%` }}
                  animate={{ width: `${((currentIdx + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>

              <h3 className="text-2xl md:text-3xl font-display font-bold mb-10 leading-tight text-slate-900">
                {question.question}
              </h3>

              <div className="space-y-4">
                {question.options.map((opt, idx) => {
                  const isCorrect = idx === question.answerIndex;
                  const isSelected = idx === selectedAnswer;
                  
                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      disabled={isAnswered}
                      className={cn(
                        "w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 flex items-center justify-between text-lg",
                        !isAnswered 
                          ? "border-slate-200 bg-white text-slate-700 hover:border-verse-gold hover:bg-amber-50 hover:text-verse-blue hover:shadow-sm"
                          : isSelected
                            ? isCorrect 
                              ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm"
                              : "border-red-500 bg-red-50 text-red-700 shadow-sm"
                            : isCorrect
                              ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm"
                              : "border-slate-100 bg-slate-50 text-slate-400 opacity-70"
                      )}
                    >
                      <span className="font-medium">{opt}</span>
                      {isAnswered && isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-500" />}
                      {isAnswered && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-red-500" />}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-10 flex justify-end"
                >
                  <button
                    onClick={nextQuestion}
                    className="px-8 py-4 bg-verse-blue text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:border-verse-gold hover:-translate-y-1 border border-transparent"
                  >
                    {currentIdx === quizQuestions.length - 1 ? "View Final Results" : "Next Question"}
                  </button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 relative z-10"
            >
              <div className="w-32 h-32 mx-auto bg-amber-100 text-amber-500 rounded-full flex items-center justify-center mb-8 shadow-md border-4 border-white ring-4 ring-amber-50">
                <Trophy className="w-16 h-16" />
              </div>
              <h3 className="text-5xl font-display font-bold mb-4 text-slate-900">Quiz Completed!</h3>
              <div className="text-2xl font-bold text-verse-blue mb-6">Score: {score} / {quizQuestions.length}</div>
              <p className="text-lg text-slate-600 mb-10 max-w-md mx-auto leading-relaxed">
                {score === quizQuestions.length 
                  ? "Flawless victory. You are a true Web3 master. Welcome to the future." 
                  : score >= quizQuestions.length / 2 
                    ? "Great job! You have a solid grasp on the fundamentals." 
                    : "Good try! Time to head back to the modules and level up your knowledge."}
              </p>
              
              <button
                onClick={restart}
                className="inline-flex items-center px-8 py-4 bg-verse-blue text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:border-verse-gold hover:-translate-y-1 border border-transparent"
              >
                <RotateCcw className="w-5 h-5 mr-3" />
                Retry Challenge
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
