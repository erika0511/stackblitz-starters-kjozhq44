'use client';

import { useState } from 'react';
import { QUESTIONS, ACADEMIES } from './quizData';

export default function QuizGame() {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [result, setResult] = useState<any>(null);

  // ★★★ 之後把你的 Google Script 網址填在這裡 ★★★
  const GOOGLE_SCRIPT_URL = '';

  const handleAnswer = (type: string) => {
    // 1. 記分
    const newScores = { ...scores, [type]: (scores[type] || 0) + 1 };
    setScores(newScores);

    // 2. 判斷下一題
    if (currentQIndex + 1 < QUESTIONS.length) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      finishQuiz(newScores);
    }
  };

  const finishQuiz = async (finalScores: Record<string, number>) => {
    // 找出最高分
    const winnerKey = Object.keys(finalScores).reduce((a, b) =>
      finalScores[a] > (finalScores[b] || 0) ? a : b
    );
    const finalResult = ACADEMIES[winnerKey as keyof typeof ACADEMIES];
    setResult(finalResult);

    // 傳送資料到 Google Sheets
    if (GOOGLE_SCRIPT_URL) {
      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            result: finalResult.name,
            scores: finalScores,
          }),
        });
        console.log('資料已傳送');
      } catch (e) {
        console.error('傳送失敗', e);
      }
    }
  };

  const resetQuiz = () => {
    setCurrentQIndex(0);
    setScores({});
    setResult(null);
  };

  return (
    <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl overflow-hidden text-white relative z-10 p-8 animate-fade-in">
      {/* 進度條 */}
      {!result && (
        <div className="w-full bg-slate-700/50 h-2 rounded-full mb-8">
          <div
            className="bg-gradient-to-r from-purple-400 to-pink-400 h-2 rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${((currentQIndex + 1) / QUESTIONS.length) * 100}%`,
            }}
          ></div>
        </div>
      )}

      {result ? (
        // --- 結果頁面 ---
        <div className="text-center animate-fade-in">
          <div
            className={`w-28 h-28 mx-auto rounded-full bg-gradient-to-br ${result.color} mb-6 shadow-[0_0_30px_rgba(255,255,255,0.3)] flex items-center justify-center text-5xl border-4 border-white/20`}
          >
            🎓
          </div>
          <h2 className="text-3xl font-bold mb-3 tracking-wide">
            {result.name}
          </h2>
          <p className="text-slate-200 mb-8 leading-relaxed opacity-90">
            {result.desc}
          </p>
          <button
            onClick={resetQuiz}
            className="w-full py-4 px-6 rounded-2xl bg-white text-slate-900 font-bold text-lg hover:bg-slate-200 hover:scale-105 transition-all shadow-lg"
          >
            再測一次 ↻
          </button>
        </div>
      ) : (
        // --- 題目頁面 ---
        <div className="animate-fade-in key={currentQIndex}">
          <p className="text-xs font-bold text-purple-300 tracking-widest uppercase mb-2">
            Question {currentQIndex + 1}
          </p>
          <h3 className="text-2xl font-bold mb-8 leading-normal min-h-[4rem]">
            {QUESTIONS[currentQIndex].question}
          </h3>

          <div className="space-y-4">
            {QUESTIONS[currentQIndex].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.type)}
                className="w-full text-left p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/20 hover:border-white/40 transition-all duration-200 flex items-center group active:scale-95"
              >
                <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-sm mr-4 group-hover:bg-white group-hover:text-purple-600 transition-colors">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-lg opacity-90 group-hover:opacity-100">
                  {option.text}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
