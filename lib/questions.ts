import { Question } from './types';

export const questions: Question[] = [
  {
    id: 1,
    text: '주말 오후, 아무 계획이 없다면 어떻게 보내고 싶으세요?',
    emoji: '🌅',
    choices: [
      { text: '집에서 책 읽거나 유튜브 보기', scores: { activity: 0, creativity: 1 } },
      { text: '산책이나 자전거 타러 밖에 나가기', scores: { activity: 3, challenge: 1 } },
      { text: '친구들 불러서 같이 놀기', scores: { social: 3, activity: 1 } },
      { text: '뭔가 새로운 걸 배워보기', scores: { challenge: 3, creativity: 1 } },
    ],
  },
  {
    id: 2,
    text: '새로운 취미를 시작할 때 가장 중요한 건?',
    emoji: '🎯',
    choices: [
      { text: '혼자서도 즐길 수 있어야 해', scores: { social: 0, creativity: 1 } },
      { text: '몸을 쓰고 활동적이면 좋겠어', scores: { activity: 3 } },
      { text: '결과물이 눈에 보이면 좋겠어', scores: { creativity: 3, challenge: 1 } },
      { text: '같이 할 수 있는 커뮤니티가 있으면 해', scores: { social: 3 } },
    ],
  },
  {
    id: 3,
    text: '친구가 "이번 주말에 뭐해?" 라고 물어봤을 때 내 대답은?',
    emoji: '💬',
    choices: [
      { text: '"아직 모르겠어, 그냥 쉬려고"', scores: { activity: 0, social: 0 } },
      { text: '"나도 뭐 하려던 참인데 같이 할래?"', scores: { social: 3, activity: 1 } },
      { text: '"뭔가 만들거나 그리고 싶어"', scores: { creativity: 3, activity: 0 } },
      { text: '"등산이나 뭔가 도전해볼까 생각 중"', scores: { challenge: 3, activity: 2 } },
    ],
  },
  {
    id: 4,
    text: '스트레스 받을 때 나를 풀어주는 방법은?',
    emoji: '😮‍💨',
    choices: [
      { text: '혼자 조용히 음악 듣거나 산책하기', scores: { social: 0, activity: 1, creativity: 1 } },
      { text: '격렬하게 운동하거나 몸 쓰기', scores: { activity: 3, challenge: 1 } },
      { text: '친구들이랑 수다 떨거나 놀기', scores: { social: 3 } },
      { text: '그림, 글쓰기 등 창작 활동하기', scores: { creativity: 3, activity: 0 } },
    ],
  },
  {
    id: 5,
    text: '이상적인 여행 스타일은?',
    emoji: '✈️',
    choices: [
      { text: '계획 없이 즉흥적으로 돌아다니기', scores: { challenge: 3, activity: 2 } },
      { text: '현지 사람들과 어울리며 경험 쌓기', scores: { social: 3, challenge: 1 } },
      { text: '카페, 전시, 로컬 맛집 탐방하기', scores: { creativity: 2, activity: 1 } },
      { text: '예쁜 자연 속에서 조용히 힐링하기', scores: { activity: 1, social: 0, creativity: 1 } },
    ],
  },
  {
    id: 6,
    text: '나는 어떤 콘텐츠를 주로 소비하나요?',
    emoji: '📱',
    choices: [
      { text: '다큐멘터리, 교양, 유익한 영상', scores: { creativity: 1, challenge: 2 } },
      { text: '스포츠, 아웃도어, 액션 영상', scores: { activity: 3, challenge: 1 } },
      { text: '예술, 음악, 감성 영상', scores: { creativity: 3, social: 0 } },
      { text: '유머, 예능, 커뮤니티 콘텐츠', scores: { social: 3, activity: 0 } },
    ],
  },
  {
    id: 7,
    text: '새로운 것을 배울 때 나는?',
    emoji: '📚',
    choices: [
      { text: '완전히 혼자 독학하는 게 편해', scores: { social: 0, challenge: 2 } },
      { text: '그룹이나 스터디가 있어야 잘 돼', scores: { social: 3 } },
      { text: '직접 해보면서 몸으로 익혀', scores: { activity: 3, challenge: 1 } },
      { text: '내 창의성을 발휘할 수 있어야 해', scores: { creativity: 3 } },
    ],
  },
  {
    id: 8,
    text: '오랫동안 집중할 수 있는 활동은?',
    emoji: '⏳',
    choices: [
      { text: '퍼즐, 전략 게임, 문제 풀기', scores: { challenge: 3, social: 0 } },
      { text: '그림 그리기, 글쓰기, 만들기', scores: { creativity: 3, activity: 0 } },
      { text: '팀 스포츠, 단체 게임', scores: { social: 2, activity: 2 } },
      { text: '트레킹, 자전거, 야외 활동', scores: { activity: 3, challenge: 1 } },
    ],
  },
  {
    id: 9,
    text: '성취감을 느끼는 순간은?',
    emoji: '🏆',
    choices: [
      { text: '뭔가를 직접 완성하거나 만들었을 때', scores: { creativity: 3, challenge: 1 } },
      { text: '어려운 목표를 달성했을 때', scores: { challenge: 3, activity: 1 } },
      { text: '사람들이랑 즐거운 시간을 보냈을 때', scores: { social: 3 } },
      { text: '몸이 건강해지거나 기록이 늘었을 때', scores: { activity: 3, challenge: 1 } },
    ],
  },
  {
    id: 10,
    text: '이상적인 하루의 끝은?',
    emoji: '🌙',
    choices: [
      { text: '조용한 공간에서 혼자 정리하기', scores: { social: 0, creativity: 1 } },
      { text: '친구들이랑 맛있는 거 먹고 이야기하기', scores: { social: 3, activity: 1 } },
      { text: '오늘 한 것들을 돌아보며 뿌듯해하기', scores: { challenge: 2, creativity: 1 } },
      { text: '운동으로 땀 흘리고 개운하게 자기', scores: { activity: 3 } },
    ],
  },
  {
    id: 11,
    text: '나는 보통 어떤 사람으로 불리나요?',
    emoji: '🪞',
    choices: [
      { text: '조용하지만 생각이 깊은 사람', scores: { social: 0, creativity: 2, challenge: 1 } },
      { text: '에너지 넘치고 활발한 사람', scores: { activity: 3, social: 2 } },
      { text: '감성적이고 예술적인 사람', scores: { creativity: 3, social: 1 } },
      { text: '도전을 즐기는 열정적인 사람', scores: { challenge: 3, activity: 1 } },
    ],
  },
  {
    id: 12,
    text: '만약 6개월의 자유 시간이 생긴다면?',
    emoji: '🗓️',
    choices: [
      { text: '세계 여행하며 모험하기', scores: { activity: 3, challenge: 3, social: 1 } },
      { text: '내가 만들고 싶던 걸 드디어 만들기', scores: { creativity: 3, challenge: 2 } },
      { text: '다양한 사람들과 프로젝트 하기', scores: { social: 3, challenge: 1 } },
      { text: '좋아하는 것들 천천히 깊게 파고들기', scores: { creativity: 2, challenge: 2, social: 0 } },
    ],
  },
];
