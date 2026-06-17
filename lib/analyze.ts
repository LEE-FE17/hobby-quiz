import { DimensionScores, PersonalityType } from './types';
import { personalityTypes } from './data';

export function calculateScores(answers: Record<number, number[]>): DimensionScores {
  const scores: DimensionScores = { activity: 0, social: 0, creativity: 0, challenge: 0 };

  for (const [, choiceScores] of Object.entries(answers)) {
    for (const [dim, val] of Object.entries(choiceScores)) {
      scores[dim as keyof DimensionScores] += val;
    }
  }

  return scores;
}

export function determinePersonality(scores: DimensionScores): PersonalityType {
  const { activity, social, creativity, challenge } = scores;

  // 탐험가: 활동성 + 도전성이 높음
  if (activity >= social && activity >= creativity && challenge >= creativity) {
    if (activity >= challenge) return personalityTypes.find((p) => p.id === 'explorer')!;
    return personalityTypes.find((p) => p.id === 'explorer')!;
  }

  // 전략가: 도전성 높고 창의성이 논리 쪽 (낮음)
  if (challenge >= activity && challenge >= social && creativity <= 8) {
    return personalityTypes.find((p) => p.id === 'strategist')!;
  }

  // 창작가: 창의성이 높고 활동성 낮음
  if (creativity >= social && creativity >= challenge && activity <= 8) {
    return personalityTypes.find((p) => p.id === 'creator')!;
  }

  // 소셜형: 사교성 + 활동성 높음
  if (social >= creativity && social >= challenge && activity >= 6) {
    return personalityTypes.find((p) => p.id === 'social')!;
  }

  // 탐구가: 사교성 낮고 창의성 높거나 도전성 있음
  if (social <= 6 && (creativity >= 8 || challenge >= 8)) {
    return personalityTypes.find((p) => p.id === 'researcher')!;
  }

  // 힐링형: 나머지 (활동성 낮고 안정적)
  return personalityTypes.find((p) => p.id === 'healer')!;
}

export function scoresFromAnswers(
  questions: import('./types').Question[],
  selectedChoices: Record<number, number>
): DimensionScores {
  const scores: DimensionScores = { activity: 0, social: 0, creativity: 0, challenge: 0 };

  for (const question of questions) {
    const choiceIndex = selectedChoices[question.id];
    if (choiceIndex === undefined) continue;
    const choice = question.choices[choiceIndex];
    for (const [dim, val] of Object.entries(choice.scores)) {
      scores[dim as keyof DimensionScores] += val ?? 0;
    }
  }

  return scores;
}
