'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { questions } from '@/lib/questions';
import { scoresFromAnswers } from '@/lib/analyze';
import { determinePersonality } from '@/lib/analyze';

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [animating, setAnimating] = useState(false);

  const question = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;
  const isLast = currentIndex === questions.length - 1;

  function handleSelect(choiceIndex: number) {
    if (animating) return;

    const next = { ...selected, [question.id]: choiceIndex };
    setSelected(next);

    if (isLast) {
      const scores = scoresFromAnswers(questions, next);
      const personality = determinePersonality(scores);
      const params = new URLSearchParams({
        type: personality.id,
        a: String(scores.activity),
        s: String(scores.social),
        c: String(scores.creativity),
        ch: String(scores.challenge),
      });
      router.push(`/result?${params.toString()}`);
      return;
    }

    setAnimating(true);
    setTimeout(() => {
      setCurrentIndex((i) => i + 1);
      setAnimating(false);
    }, 200);
  }

  function handleBack() {
    if (currentIndex === 0) {
      router.push('/');
      return;
    }
    setCurrentIndex((i) => i - 1);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-pink-50 flex flex-col items-center justify-center px-4 py-8">
      <div className="max-w-lg w-full">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handleBack}
            className="text-gray-400 hover:text-gray-600 transition-colors text-sm flex items-center gap-1"
          >
            ← {currentIndex === 0 ? '처음으로' : '이전'}
          </button>
          <span className="text-sm text-gray-500 font-medium">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>

        {/* 프로그레스 바 */}
        <div className="w-full h-2 bg-gray-100 rounded-full mb-8 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* 질문 카드 */}
        <div
          key={currentIndex}
          className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 mb-6 animate-scale-in"
        >
          <div className="text-5xl mb-4 text-center">{question.emoji}</div>
          <h2 className="text-xl font-bold text-gray-900 text-center leading-relaxed">
            {question.text}
          </h2>
        </div>

        {/* 선택지 */}
        <div className="flex flex-col gap-3">
          {question.choices.map((choice, i) => {
            const isSelected = selected[question.id] === i;
            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className={`w-full text-left px-6 py-4 rounded-2xl border-2 font-medium transition-all duration-150 ${
                  isSelected
                    ? 'border-violet-500 bg-violet-50 text-violet-700'
                    : 'border-gray-100 bg-white text-gray-700 hover:border-violet-200 hover:bg-violet-50/50'
                }`}
              >
                <span className="text-gray-400 mr-3 text-sm">{String.fromCharCode(65 + i)}.</span>
                {choice.text}
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}
