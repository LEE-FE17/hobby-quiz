import { PersonalityType } from './types';

export const personalityTypes: PersonalityType[] = [
  {
    id: 'explorer',
    name: '탐험가형',
    emoji: '🧭',
    color: 'from-orange-400 to-red-500',
    description:
      '활동적이고 도전을 즐기는 당신! 새로운 경험과 모험을 통해 에너지를 얻어요. 몸을 쓰고, 세상을 직접 탐험하는 걸 좋아하는 타입이에요.',
    traits: ['도전적', '활동적', '자유로운', '모험을 즐기는'],
    hobbies: [
      {
        name: '등산 / 트레킹',
        emoji: '⛰️',
        description: '자연 속에서 몸을 쓰며 새로운 경치를 탐험해요. 성취감이 남달라요.',
      },
      {
        name: '클라이밍',
        emoji: '🧗',
        description: '온몸을 사용해 장애물을 극복하는 스포츠. 순간 집중력이 높아져요.',
      },
      {
        name: '여행 (배낭여행)',
        emoji: '🎒',
        description: '계획보다 발길 따라, 새로운 문화와 사람을 만나는 여행 스타일이에요.',
      },
      {
        name: '게임',
        emoji: '🎮',
        description: '현실의 모험을 게임 속에서도 즐겨요. 오픈월드나 액션 게임이 잘 맞아요.',
        games: [
          {
            title: 'The Legend of Zelda: Breath of the Wild',
            genre: '오픈월드 어드벤처',
            description: '광활한 세계를 자유롭게 탐험하며 퍼즐과 전투를 즐기는 게임',
            platform: 'Nintendo Switch',
          },
          {
            title: 'Red Dead Redemption 2',
            genre: '오픈월드 액션',
            description: '광대한 서부 세계를 말 타고 탐험하는 압도적인 몰입감',
            platform: 'PC / PS4 / Xbox',
          },
          {
            title: 'Minecraft',
            genre: '샌드박스 어드벤처',
            description: '무한한 세계를 탐험하고 건설하는 자유도 최고의 게임',
            platform: 'PC / 모바일 / 콘솔',
          },
          {
            title: 'Elden Ring',
            genre: '액션 RPG',
            description: '도전적인 전투와 광대한 세계 탐험이 결합된 최고 난이도 게임',
            platform: 'PC / PS5 / Xbox',
          },
        ],
      },
    ],
  },
  {
    id: 'strategist',
    name: '전략가형',
    emoji: '♟️',
    color: 'from-blue-500 to-indigo-600',
    description:
      '논리적이고 도전을 즐기는 당신! 복잡한 문제를 분석하고 최선의 전략을 찾는 것에서 즐거움을 느껴요. 경쟁을 통해 성장하는 타입이에요.',
    traits: ['논리적', '분석적', '경쟁을 즐기는', '계획적'],
    hobbies: [
      {
        name: '체스 / 바둑',
        emoji: '♟️',
        description: '수 싸움과 전략의 극한. 깊이 파고들수록 무한한 세계가 펼쳐져요.',
      },
      {
        name: '주식 / 재테크',
        emoji: '📈',
        description: '데이터를 분석하고 최적의 판단을 내리는 현실 속 전략 게임이에요.',
      },
      {
        name: '코딩 / 개발',
        emoji: '💻',
        description: '논리적 사고로 문제를 해결하고 원하는 것을 직접 만들어낼 수 있어요.',
      },
      {
        name: '게임',
        emoji: '🎮',
        description: '두뇌를 쓰는 전략 게임이 딱 맞아요. 승리를 향한 설계가 짜릿해요.',
        games: [
          {
            title: '문명 6 (Civilization VI)',
            genre: '턴제 전략',
            description: '도시를 건설하고 문명을 발전시켜 세계 정복을 노리는 전략 게임',
            platform: 'PC / 모바일',
          },
          {
            title: 'StarCraft II',
            genre: 'RTS 전략',
            description: '빠른 판단과 정교한 전략이 요구되는 한국인 DNA의 게임',
            platform: 'PC',
          },
          {
            title: 'XCOM 2',
            genre: '턴제 전술',
            description: '외계인과 싸우는 전술 전략 게임, 한 번의 실수가 돌이킬 수 없어요',
            platform: 'PC / 콘솔',
          },
          {
            title: 'Factorio',
            genre: '공장 자동화 전략',
            description: '복잡한 생산 라인을 설계하고 최적화하는 두뇌 풀 가동 게임',
            platform: 'PC',
          },
        ],
      },
    ],
  },
  {
    id: 'creator',
    name: '창작가형',
    emoji: '🎨',
    color: 'from-purple-500 to-pink-500',
    description:
      '감성적이고 창의적인 당신! 무언가를 직접 만들고 표현하는 것에서 깊은 만족을 느껴요. 내면의 세계가 풍부하고 예술적 감각이 뛰어나요.',
    traits: ['창의적', '감성적', '표현력 있는', '집중력 높은'],
    hobbies: [
      {
        name: '그림 / 디지털 아트',
        emoji: '🖌️',
        description: '나만의 세계를 시각적으로 표현해요. 아이패드로 시작하기 딱 좋아요.',
      },
      {
        name: '음악 (악기, 작곡)',
        emoji: '🎵',
        description: '감정을 소리로 표현하는 예술. 기타나 피아노부터 시작해보세요.',
      },
      {
        name: '글쓰기 / 창작',
        emoji: '✍️',
        description: '소설, 에세이, 시 등 글로 세상을 만들어요. 블로그로 시작해도 좋아요.',
      },
      {
        name: '게임',
        emoji: '🎮',
        description: '창작과 감성을 자극하는 게임이 잘 맞아요. 스토리와 세계관이 풍부한 게임들이에요.',
        games: [
          {
            title: 'Stardew Valley',
            genre: '농장 시뮬레이션 RPG',
            description: '농장을 꾸미고 마을 사람들과 관계를 쌓는 힐링 + 창작 게임',
            platform: 'PC / 모바일 / 콘솔',
          },
          {
            title: 'Journey',
            genre: '감성 어드벤처',
            description: '대사 없이 음악과 영상만으로 감동을 전달하는 예술적인 게임',
            platform: 'PC / PS4',
          },
          {
            title: 'Disco Elysium',
            genre: '내러티브 RPG',
            description: '방대한 텍스트와 철학적 세계관이 담긴 최고의 스토리텔링 게임',
            platform: 'PC / 콘솔',
          },
          {
            title: 'The Sims 4',
            genre: '생활 시뮬레이션',
            description: '나만의 캐릭터와 집을 창조하고 이야기를 만들어가는 게임',
            platform: 'PC / 콘솔',
          },
        ],
      },
    ],
  },
  {
    id: 'social',
    name: '소셜형',
    emoji: '🎉',
    color: 'from-yellow-400 to-orange-400',
    description:
      '사람들과 함께할 때 빛나는 당신! 관계에서 에너지를 얻고, 함께하는 즐거움을 가장 중요하게 생각해요. 분위기 메이커, 연결자 타입이에요.',
    traits: ['외향적', '활발한', '공감 능력 높은', '분위기 메이커'],
    hobbies: [
      {
        name: '댄스 / 댄스 클래스',
        emoji: '💃',
        description: '음악에 맞춰 몸을 움직이고 사람들과 어울리는 최고의 활동이에요.',
      },
      {
        name: '팀 스포츠 (풋살, 농구)',
        emoji: '⚽',
        description: '함께하는 스포츠의 짜릿함! 팀원과의 협동이 승리를 만들어요.',
      },
      {
        name: '보드게임 모임',
        emoji: '🎲',
        description: '웃음과 전략이 공존하는 보드게임은 관계를 더 깊게 만들어줘요.',
      },
      {
        name: '게임',
        emoji: '🎮',
        description: '함께 플레이하는 게임이 딱이에요. 친구들과 소리 지르며 하는 게임들이에요.',
        games: [
          {
            title: 'League of Legends',
            genre: 'MOBA',
            description: '팀원과 협력해 적 기지를 공격하는 국민 팀플레이 게임',
            platform: 'PC',
          },
          {
            title: 'Overwatch 2',
            genre: '팀 기반 FPS',
            description: '6vs6 팀 협력이 핵심인 역할 분담 슈터 게임',
            platform: 'PC / 콘솔',
          },
          {
            title: 'Among Us',
            genre: '파티 소셜 추리',
            description: '친구들과 속고 속이는 사회적 추리 게임, 대화가 핵심',
            platform: 'PC / 모바일',
          },
          {
            title: 'Fall Guys',
            genre: '배틀로얄 파티',
            description: '귀여운 캐릭터들의 웃음 보장 장애물 경쟁 게임',
            platform: 'PC / 콘솔',
          },
        ],
      },
    ],
  },
  {
    id: 'researcher',
    name: '탐구가형',
    emoji: '🔬',
    color: 'from-teal-500 to-cyan-600',
    description:
      '깊이 파고드는 것을 즐기는 당신! 지식을 쌓고 원리를 이해하는 것 자체가 즐거워요. 조용하지만 내면이 깊고, 자기만의 세계가 있는 타입이에요.',
    traits: ['분석적', '호기심 많은', '집중력 높은', '독립적'],
    hobbies: [
      {
        name: '독서',
        emoji: '📖',
        description: '지식과 상상력의 원천. 논픽션부터 SF까지 세계를 넓혀줘요.',
      },
      {
        name: '프로그래밍 / 해킹',
        emoji: '👨‍💻',
        description: '시스템을 이해하고 원하는 대로 만드는 지적 쾌감이 있어요.',
      },
      {
        name: '천문학 / 과학 탐구',
        emoji: '🔭',
        description: '우주와 자연의 원리를 탐구하는 끝없는 호기심의 세계예요.',
      },
      {
        name: '게임',
        emoji: '🎮',
        description: '복잡한 시스템과 깊은 스토리가 있는 게임이 잘 맞아요.',
        games: [
          {
            title: 'Portal 2',
            genre: '퍼즐 FPS',
            description: '물리 법칙을 이용한 창의적 퍼즐 게임, 두뇌가 즐거워요',
            platform: 'PC / 콘솔',
          },
          {
            title: 'Hollow Knight',
            genre: '메트로배니아 액션',
            description: '거대한 지하 세계를 탐험하며 비밀을 파헤치는 깊이 있는 게임',
            platform: 'PC / 콘솔',
          },
          {
            title: 'Outer Wilds',
            genre: '탐험 미스터리',
            description: '22분 루프로 반복되는 태양계의 비밀을 밝히는 독특한 탐구 게임',
            platform: 'PC / 콘솔',
          },
          {
            title: 'Baba Is You',
            genre: '퍼즐',
            description: '게임 규칙 자체를 바꾸는 발상 전환 퍼즐 게임, 논리의 극한',
            platform: 'PC / 닌텐도 스위치',
          },
        ],
      },
    ],
  },
  {
    id: 'healer',
    name: '힐링형',
    emoji: '🌿',
    color: 'from-green-400 to-emerald-500',
    description:
      '여유롭고 따뜻한 당신! 잔잔한 일상 속에서 소소한 행복을 찾아요. 사람들에게 편안함을 주고, 나 자신도 충전이 필요한 섬세한 타입이에요.',
    traits: ['여유로운', '섬세한', '따뜻한', '자기 자신과 친한'],
    hobbies: [
      {
        name: '요가 / 명상',
        emoji: '🧘',
        description: '몸과 마음을 정돈하는 시간. 꾸준히 하면 삶의 질이 달라져요.',
      },
      {
        name: '카페 투어 / 독서',
        emoji: '☕',
        description: '좋아하는 공간에서 책 한 권, 커피 한 잔의 완벽한 여유예요.',
      },
      {
        name: '식물 키우기 / 가드닝',
        emoji: '🌱',
        description: '생명을 돌보는 즐거움. 식물이 자라는 모습이 치유가 돼요.',
      },
      {
        name: '게임',
        emoji: '🎮',
        description: '힐링되고 편안한 게임이 딱이에요. 부담 없이 즐길 수 있는 게임들이에요.',
        games: [
          {
            title: 'Animal Crossing: New Horizons',
            genre: '생활 시뮬레이션',
            description: '무인도에서 동물 친구들과 느긋하게 생활을 꾸려가는 힐링 게임',
            platform: 'Nintendo Switch',
          },
          {
            title: 'Stardew Valley',
            genre: '농장 시뮬레이션',
            description: '농사짓고, 낚시하고, 마을 사람들과 우정을 쌓는 힐링 게임',
            platform: 'PC / 모바일 / 콘솔',
          },
          {
            title: 'A Short Hike',
            genre: '힐링 어드벤처',
            description: '귀여운 새가 산을 오르는 짧지만 따뜻한 여운을 주는 게임',
            platform: 'PC / 콘솔',
          },
          {
            title: 'Spiritfarer',
            genre: '감성 관리 게임',
            description: '영혼들을 저세상으로 배웅하는 따뜻하고 가슴 뭉클한 이야기',
            platform: 'PC / 콘솔',
          },
        ],
      },
    ],
  },
];
