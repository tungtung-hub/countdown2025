
import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { QUESTIONS, COLORS } from './constants';
import { ViewState, AnswerMap } from './types';
import { generateRelationshipInsight } from './services/geminiService';

const App: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [view, setView] = useState<ViewState>('START');
  const [aiInsight, setAiInsight] = useState<string>('');
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];

  const handleStart = () => {
    setView('QUIZ');
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setView('FINISH');
      triggerRomanticPetals();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: e.target.value
    }));
  };

  const triggerRomanticPetals = () => {
    // 模擬浪漫的花瓣緩慢飄落效果
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 5, spread: 360, ticks: 60, zIndex: 0, gravity: 0.5, drift: 0.5, scalar: 0.8 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 2 * (timeLeft / duration);
      // 從上方飄落
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 },
        colors: ['#ffdfd3', '#fffef9', '#e2e8da', '#fce4ec'],
        shapes: ['circle']
      });
    }, 250);
  };

  const fetchInsight = async () => {
    setIsLoadingInsight(true);
    setView('REPORT');
    const insight = await generateRelationshipInsight(QUESTIONS, answers);
    setAiInsight(insight);
    setIsLoadingInsight(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-x-hidden">
      <div 
        className="w-full max-w-lg bg-[#fffef9] rounded-[40px] border border-[#e2e8da] soft-shadow p-8 sm:p-10 transition-all-300 relative"
        style={{ color: COLORS.textMain }}
      >
        {view === 'START' && (
          <div className="text-center animate-in fade-in zoom-in duration-1000 py-10">
            <div className="mb-8 flex justify-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center bg-[#ffdfd3] bg-opacity-50 animate-pulse">
                <span className="text-4xl">✨</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-4 tracking-tight" style={{ color: COLORS.textMain }}>
              拾光．續章
            </h1>
            <p className="text-lg font-light mb-8 text-[#8e9a8f]">
              2025 我們的深情對白
            </p>
            <div className="space-y-4 mb-12">
              <p className="text-sm leading-relaxed text-[#a0a0a0]">
                這是一個專屬於兩人的安靜空間。<br/>
                放下手機，看著彼此的眼睛，<br/>
                聊聊那些藏在心底的溫柔、遺憾與期待。
              </p>
            </div>
            <button
              onClick={handleStart}
              className="w-full py-4 rounded-3xl text-lg font-medium shadow-sm transition-all-300 hover:scale-105 active:scale-95 text-white"
              style={{ backgroundColor: COLORS.accentDark }}
            >
              開始這段時光
            </button>
            <p className="mt-6 text-[11px] text-[#d1d1d1] tracking-widest uppercase">
              Limited Edition • Together 2025
            </p>
          </div>
        )}

        {view === 'QUIZ' && (
          <div className="animate-in fade-in slide-in-from-right duration-500">
            <h1 className="text-center text-[#8e9a8f] text-lg font-light tracking-widest mb-8">
              一些想和你分享的話
            </h1>
            
            <div className="text-center mb-4">
              <span 
                className="inline-block px-3 py-1 rounded-xl text-xs"
                style={{ backgroundColor: COLORS.accentSoft, color: COLORS.accentDark }}
              >
                {currentQuestion.cat}
              </span>
            </div>

            <div className="min-h-[100px] flex items-center justify-center text-center text-xl leading-relaxed mb-6 font-medium">
              {currentQuestion.q}
            </div>

            <textarea
              className="w-full h-40 p-5 rounded-3xl border-2 border-[#e2e8da] bg-white text-gray-700 outline-none focus:border-[#d8e2dc] transition-all-300 resize-none text-base"
              placeholder="兩人可以先後在這裡寫下心聲..."
              value={answers[currentQuestion.id] || ''}
              onChange={handleInputChange}
            />

            <div className="flex gap-4 mt-8">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className={`flex-1 py-3 rounded-full text-sm font-medium transition-all-300 border ${
                  currentIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-50 active:scale-95'
                }`}
                style={{ borderColor: '#eee', color: '#b0b0b0' }}
              >
                回上一題
              </button>
              <button
                onClick={handleNext}
                className="flex-1 py-3 rounded-full text-sm font-medium transition-all-300 active:scale-95 text-[#5e6d62]"
                style={{ backgroundColor: COLORS.btnNext }}
              >
                {currentIndex === QUESTIONS.length - 1 ? '完成全部' : '下一題'}
              </button>
            </div>

            <div className="text-center mt-6 text-[10px] text-[#d1d1d1] tracking-tighter">
              {currentIndex + 1} / {QUESTIONS.length}
            </div>
          </div>
        )}

        {view === 'FINISH' && (
          <div className="text-center animate-in fade-in duration-1000 py-6">
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-[#fef3c7] bg-opacity-40">
                <span className="text-3xl">🤍</span>
              </div>
            </div>
            <h2 className="text-2xl font-medium mb-4" style={{ color: COLORS.textMain }}>
              心聲已妥帖收藏
            </h2>
            <p className="text-[#8e9a8f] text-sm mb-12 leading-relaxed px-4">
              謝謝你，願意與我分享這些最真實的重量。<br/>
              這些文字，是我們給彼此最溫柔的禮物。<br/>
              現在，讓我們聽聽 Gemini 的聲音。
            </p>
            <button
              onClick={fetchInsight}
              className="w-full py-4 rounded-3xl text-lg font-medium shadow-sm transition-all-300 hover:scale-105 active:scale-95"
              style={{ backgroundColor: COLORS.accentSoft, color: COLORS.accentDark }}
            >
              靜候，我們的時光總結 ✨
            </button>
          </div>
        )}

        {view === 'REPORT' && (
          <div className="animate-in slide-in-from-bottom duration-500 max-h-[85vh] overflow-y-auto pr-2 custom-scrollbar">
            <h2 className="text-center text-[#8e9a8f] font-light text-lg mb-8">
              2025 最後的對話紀錄
            </h2>

            {isLoadingInsight ? (
              <div className="flex flex-col items-center justify-center py-10 space-y-4">
                <div className="w-8 h-8 border-4 border-[#ffdfd3] border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm text-[#8e9a8f] italic">正在醞釀你們的專屬祝福...</p>
              </div>
            ) : (
              <div className="mb-8 p-6 rounded-3xl bg-amber-50 border border-amber-100 italic text-amber-900 leading-relaxed text-sm">
                <div className="font-bold mb-2 not-italic text-amber-700 text-base">✨ Gemini 的年度寄語</div>
                {aiInsight}
              </div>
            )}

            <div className="space-y-4">
              {QUESTIONS.map((q) => (
                answers[q.id] && answers[q.id].trim() !== "" ? (
                  <div key={q.id} className="bg-white p-5 rounded-3xl border-l-[6px] border-[#ffdfd3] shadow-sm">
                    <strong className="block text-[10px] text-[#8e9a8f] uppercase tracking-wider mb-2">
                      {q.q}
                    </strong>
                    <p className="text-[#4a5d4d] whitespace-pre-wrap leading-relaxed text-sm">
                      {answers[q.id]}
                    </p>
                  </div>
                ) : null
              ))}
            </div>

            <button
              onClick={() => window.location.reload()}
              className="w-full mt-10 py-3 rounded-full border border-gray-100 text-[#b0b0b0] text-sm hover:bg-gray-50 transition-all"
            >
              重新開始新的對話
            </button>
          </div>
        )}
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8da;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default App;
