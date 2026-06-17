import Link from 'next/link';
import { questions } from '@/lib/questions';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-pink-50 flex flex-col items-center justify-center px-4">
      <div className="max-w-xl w-full text-center animate-fade-in">
        <div className="text-7xl mb-6">🎯</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3 leading-tight">
          나는 어떤 취미가
          <br />
          <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
            어울릴까?
          </span>
        </h1>
        <p className="text-gray-500 text-lg mb-2">
          {questions.length}가지 질문으로 나의 성향을 분석해요
        </p>
        <p className="text-gray-400 text-sm mb-10">소요 시간 약 3분 · 로그인 불필요</p>

        <Link
          href="/quiz"
          className="inline-block bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold text-lg px-10 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
        >
          테스트 시작하기 →
        </Link>

        <div className="mt-12 grid grid-cols-3 gap-4 text-center">
          {[
            { emoji: '🧭', label: '성향 분석' },
            { emoji: '🎨', label: '취미 추천' },
            { emoji: '🎮', label: '게임 추천' },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="text-3xl mb-1">{item.emoji}</div>
              <div className="text-sm text-gray-600 font-medium">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
