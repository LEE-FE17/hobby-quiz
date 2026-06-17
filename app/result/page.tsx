import Link from 'next/link';
import { personalityTypes } from '@/lib/data';
import { Hobby } from '@/lib/types';

interface Props {
  searchParams: Promise<{ type?: string; a?: string; s?: string; c?: string; ch?: string }>;
}

export default async function ResultPage({ searchParams }: Props) {
  const params = await searchParams;
  const typeId = params.type ?? 'healer';

  const personality = personalityTypes.find((p) => p.id === typeId) ?? personalityTypes[5];

  const scores = {
    activity: Number(params.a ?? 0),
    social: Number(params.s ?? 0),
    creativity: Number(params.c ?? 0),
    challenge: Number(params.ch ?? 0),
  };

  const maxScore = 36;

  const dimensions = [
    { label: '활동성', value: scores.activity, color: 'bg-orange-400', emoji: '⚡' },
    { label: '사교성', value: scores.social, color: 'bg-yellow-400', emoji: '👥' },
    { label: '창의성', value: scores.creativity, color: 'bg-purple-400', emoji: '✨' },
    { label: '도전성', value: scores.challenge, color: 'bg-blue-400', emoji: '🎯' },
  ];

  const gameHobby = personality.hobbies.find((h: Hobby) => h.games && h.games.length > 0);

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-pink-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 결과 헤더 */}
        <div className="text-center mb-8 animate-fade-in">
          <p className="text-gray-500 text-sm mb-3 font-medium">나의 성향 유형</p>
          <div
            className={`inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r ${personality.color} text-white font-bold text-2xl shadow-lg mb-4`}
          >
            <span className="text-3xl">{personality.emoji}</span>
            {personality.name}
          </div>
          <p className="text-gray-600 leading-relaxed max-w-md mx-auto text-base">
            {personality.description}
          </p>
        </div>

        {/* 성향 태그 */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {personality.traits.map((trait: string) => (
            <span
              key={trait}
              className="px-4 py-1.5 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm border border-gray-100"
            >
              # {trait}
            </span>
          ))}
        </div>

        {/* 점수 차트 */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-6">
          <h3 className="font-bold text-gray-800 mb-4 text-center">나의 성향 점수</h3>
          <div className="flex flex-col gap-4">
            {dimensions.map((dim) => (
              <div key={dim.label} className="flex items-center gap-3">
                <span className="text-lg w-6">{dim.emoji}</span>
                <span className="text-sm text-gray-600 w-14 shrink-0">{dim.label}</span>
                <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${dim.color} rounded-full transition-all duration-700`}
                    style={{ width: `${Math.min((dim.value / maxScore) * 100, 100)}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-700 w-8 text-right">
                  {dim.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 취미 추천 */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-800 text-lg mb-4 text-center">
            추천 취미 활동
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {personality.hobbies.map((hobby: Hobby) => (
              <div
                key={hobby.name}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex gap-3"
              >
                <span className="text-3xl">{hobby.emoji}</span>
                <div>
                  <div className="font-semibold text-gray-900">{hobby.name}</div>
                  <div className="text-sm text-gray-500 mt-0.5 leading-relaxed">
                    {hobby.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 게임 추천 섹션 */}
        {gameHobby?.games && (
          <div className="mb-8">
            <div className="text-center mb-4">
              <span className="inline-flex items-center gap-2 bg-gray-900 text-white text-sm font-semibold px-4 py-2 rounded-full">
                🎮 {personality.name}에게 어울리는 게임
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {gameHobby.games.map((game) => (
                <div
                  key={game.title}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-bold text-gray-900">{game.title}</div>
                      <div className="text-sm text-gray-500 mt-0.5">{game.description}</div>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="inline-block bg-violet-50 text-violet-700 text-xs font-medium px-2.5 py-1 rounded-full">
                        {game.genre}
                      </span>
                      <div className="text-xs text-gray-400 mt-1">{game.platform}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 다시하기 버튼 */}
        <div className="text-center">
          <Link
            href="/quiz"
            className="inline-block bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold px-8 py-3.5 rounded-2xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 mr-3"
          >
            다시 테스트하기
          </Link>
          <Link
            href="/"
            className="inline-block bg-white text-gray-600 font-semibold px-8 py-3.5 rounded-2xl shadow-sm border border-gray-100 hover:bg-gray-50 transition-all duration-200"
          >
            홈으로
          </Link>
        </div>
      </div>
    </main>
  );
}
