import {
  BookNote,
  CategoryInfo,
  StoryCategoryId,
  StoryItem,
  StrengthItem,
  WorldQuestionItem,
} from '../types';

export const INITIAL_PROFILE_IMAGE = '/src/assets/images/profile_curator_1796297142214.jpg';
export const TODAY_BOOK_IMAGE = '/src/assets/images/today_book_reading_1796297143030.jpg';

export const CATEGORY_LABELS: Record<StoryCategoryId, string> = {
  'daily-learning': '매일 배움',
  'daily-life': '하루 생활',
  'digital-board': '디지털판',
};

export const CATEGORY_DEFAULT_IMAGES: Record<StoryCategoryId, string> = {
  'daily-learning': '/src/assets/images/story_books_desk_1796297142689.jpg',
  'daily-life': '/src/assets/images/story_daily_alley_1796297142800.jpg',
  'digital-board': '/src/assets/images/story_digital_notes_1796297143093.jpg',
};

export const INITIAL_BOOK_NOTES: BookNote[] = [
  {
    id: 'sample-book-1',
    title: '오늘 책상 위에 올려둔 첫 번째 기록 (예시)',
    memo: '꼭 무엇인가를 얻어야 한다는 조급함을 잠시 내려놓고 펼친 책입니다. 내용을 억지로 요약하기보다, 오늘 내 시선에 오래 머문 문장 하나와 그때 떠오른 질문을 천천히 적어 둡니다.',
    createdAt: '2026.12.03',
    isSample: true,
  },
];

export const STORY_CATEGORIES: CategoryInfo[] = [
  {
    id: 'daily-learning',
    indexLabel: '01',
    title: '매일 배움',
    description: '날마다 읽고 익히며 생각을 넓히는 배움의 기록',
    subTopics: ['오늘의 문장', '쉬운 풀이', '생각 잇기', '역사와 지식 탐구'],
  },
  {
    id: 'daily-life',
    indexLabel: '02',
    title: '하루 생활',
    description: '보통의 하루 속에서 마주한 이야기와 살아가는 기록',
    subTopics: ['하루 한 줄', '일상 단상', '고마운 순간', '생활 속 발견'],
  },
  {
    id: 'digital-board',
    indexLabel: '03',
    title: '디지털판',
    description: '디지털 도구와 새로운 흐름을 직접 살피고 써 보는 공간',
    subTopics: ['AI 도구 탐구', '디지털 도구 사용법', '화면과 기술의 변화', '디지털 시대 읽기'],
  },
];

export const INITIAL_STORIES: StoryItem[] = [
  {
    id: 'sample-story-1',
    category: 'daily-learning',
    subTopic: '오늘의 문장',
    title: '오래 남는 문장에는 어떤 온도가 있을까',
    summary:
      '화려한 수식어보다 담백한 질문 하나가 마음을 오래 붙잡는 이유를 책상 위 작은 기록에서 찾아보았습니다.',
    content: [
      '어느 날 서랍을 정리하다 예전에 밑줄을 그어 두었던 노트를 다시 펼쳤습니다. 당시에는 분명 중요하다고 여겨 적어 두었을 텐데, 시간이 흐른 뒤 다시 마주하니 눈에 들어오는 문장은 조금 달라져 있었습니다.',
      '결국 우리 곁에 오래 남는 문장은 모든 답을 단정적으로 내려주는 말이 아니라, 읽는 사람 각자의 삶과 만나 새로운 질문을 건네는 문장이었습니다. 어려운 전문 용어를 늘어놓지 않아도, 일상에서 건져 올린 차분한 한 줄이 오히려 더 넓은 생각의 문을 열어 줍니다.',
      '세상참견의 매일 배움에서는 거창한 지식 자랑 대신, 오늘 읽은 책과 역사 속 장면에서 발견한 작은 깨달음을 쉬운 언어로 풀어 기록하고자 합니다.',
    ],
    date: '2026.12.03',
    imageUrl: '/src/assets/images/story_books_desk_1796297142689.jpg',
    isSample: true,
  },
  {
    id: 'sample-story-2',
    category: 'daily-life',
    subTopic: '생활 속 발견',
    title: '동네 작은 책방에서 마주친 다정한 쉼표',
    summary:
      '바쁘게 스쳐 지나가던 골목 모퉁이에서 잠시 걸음을 멈추고 바라본, 보통의 하루가 건네는 작지만 분명한 위로.',
    content: [
      '아침 공기가 조금 서늘해진 날, 늘 걷던 길을 벗어나 골목 안쪽으로 발걸음을 옮겼습니다. 커다란 간판 대신 나무 창틀 너머로 따뜻한 빛이 새어 나오는 작은 가게 앞에 자연스레 시선이 멈췄습니다.',
      '진열대에는 주인이 손수 고른 문구와 책 몇 권이 단정하게 놓여 있었습니다. 무엇을 꼭 사야겠다는 목적 없이 들여다본 공간이었지만, 정성스럽게 쓰인 짧은 손글씨 안내문 하나가 그날 오후의 속도를 조금 늦춰 주었습니다.',
      '쓸모를 따지기 전에 먼저 마음을 기울여 보는 일. 하루 생활에서는 이처럼 평범한 일상 속에서 문득 고마웠던 순간과 생활의 발견들을 차곡차곡 모아가려 합니다.',
    ],
    date: '2026.11.29',
    imageUrl: '/src/assets/images/story_daily_alley_1796297142800.jpg',
    isSample: true,
  },
  {
    id: 'sample-story-3',
    category: 'digital-board',
    subTopic: 'AI 도구 탐구',
    title: '빠른 기술 앞에서 천천히 생각할 권리',
    summary:
      '새로운 디지털 도구와 AI가 일상에 들어올수록, 오히려 종이 노트와 나란히 두고 차분히 써 보는 태도가 필요합니다.',
    content: [
      '매일 새로운 디지털 서비스와 인공지능 도구가 쏟아져 나옵니다. 남들보다 빨리 익히지 않으면 뒤처질 것 같은 마음이 들기도 하지만, 막상 도구의 이름만 늘어놓다 보면 정작 내 삶에 어떻게 쓰이는지는 놓치기 쉽습니다.',
      '그래서 책상 위 태블릿 옆에는 늘 종이 공책과 연필을 함께 둡니다. 디지털 도구가 빠르게 자료를 찾아주고 초안을 정리해 줄 때, 연필을 쥔 손은 그 결과가 정말 내 생각과 맞닿아 있는지 한 번 더 묻는 역할을 합니다.',
      '디지털판에서는 거창한 기술 해설이 아니라, 일반 사람의 눈높이에서 디지털 도구를 직접 써 보고 느낀 쓸모와 한계를 솔직하게 나누고자 합니다.',
    ],
    date: '2026.11.24',
    imageUrl: '/src/assets/images/story_digital_notes_1796297143093.jpg',
    isSample: true,
  },
];

export const STRENGTHS_LIST: StrengthItem[] = [
  {
    indexLabel: '01',
    title: '말하기·글쓰기',
    description: '생각을 말과 글로 표현하고 전달하는 일',
  },
  {
    indexLabel: '02',
    title: '알기 쉽게 설명하기',
    description: '어려운 내용을 이해하기 쉬운 언어로 풀어내는 일',
  },
  {
    indexLabel: '03',
    title: '서로 다른 생각과 경험을 연결하는 일',
    description: '다양한 관점과 경험을 연결하여 새로운 의미를 발견하는 일',
  },
];

export const WORLD_QUESTIONS: WorldQuestionItem[] = [
  {
    id: 'question-1',
    question: '왜 어떤 책은 오랫동안 읽힐까?',
    category: 'daily-learning',
    subTopic: '생각 잇기',
    lead: '유행이 지나고 시대가 바뀌어도 여전히 책장 한쪽에서 다시 꺼내 읽히는 책들이 있습니다.',
    paragraphs: [
      '오랫동안 읽히는 책들을 가만히 살펴보면, 대개 그 시대의 유행어보다 사람이 살아가며 겪는 근본적인 감정을 정직하게 다루고 있습니다. 낯선 배경과 옛날 말투로 쓰여 있더라도, 그 안의 고민이 지금을 사는 우리의 마음과 크게 다르지 않기 때문입니다.',
      '또한 좋은 책은 읽는 사람의 나이와 상황에 따라 매번 다른 얼굴을 보여 줍니다. 스무 살에 읽었을 때 스쳐 지나갔던 문장이, 마흔이 되어 다시 읽을 때 비로소 묵직한 질문으로 다가오기도 합니다.',
      '결국 오래 남는 책이란 완성된 정답지라기보다, 세대를 건너 대화할 수 있도록 정성껏 남겨진 한 사람의 사유 기록에 가깝습니다.',
    ],
    closingThought: '오늘 내 책장에 오래 머물고 있는 책 한 권을 떠올리며, 처음 읽었을 때와 지금의 느낌을 비교해 봅니다.',
  },
  {
    id: 'question-2',
    question: '인공지능은 사람의 생각을 어디까지 도울 수 있을까?',
    category: 'digital-board',
    subTopic: 'AI 도구 탐구',
    lead: '질문을 던지면 몇 초 만에 막힘없이 답을 내놓는 시대, 우리는 무엇을 스스로 묻고 판단해야 할까요.',
    paragraphs: [
      '인공지능은 흩어진 자료를 모으고, 복잡한 문장을 정돈하며, 미처 떠올리지 못한 선택지를 펼쳐 보이는 데 놀라운 힘을 발휘합니다. 혼자 고민할 때 막혀 있던 생각의 물꼬를 터 주는 든든한 보조자 역할을 충분히 해냅니다.',
      '하지만 무엇이 옳고 그른지, 지금 내 삶에서 무엇이 더 소중한지를 결정하는 일까지 대신 맡길 수는 없습니다. 편리한 요약에 기대어 읽고 고민하는 과정 자체를 건너뛴다면, 결국 내 안에 남는 고유한 관점도 흐려질 수 있기 때문입니다.',
      '그러므로 인공지능을 잘 쓴다는 것은 답을 빠르게 얻어내는 기술이 아니라, 더 좋은 질문을 던지고 그 대답을 내 경험과 견주어 보는 태도에 달려 있습니다.',
    ],
    closingThought: '도구는 생각을 대신해 주는 존재가 아니라, 내가 더 깊이 생각할 수 있도록 여백을 만들어 주는 동반자여야 합니다.',
  },
  {
    id: 'question-3',
    question: '역사 속 인물의 선택은 오늘날 어떤 의미가 있을까?',
    category: 'daily-learning',
    subTopic: '역사와 지식 탐구',
    lead: '이미 결말을 알고 있는 과거의 이야기 속에서, 우리가 오늘 다시 배워야 할 것은 무엇일까요.',
    paragraphs: [
      '교과서 속 역사적 사건들은 결과만 놓고 보면 당연한 흐름처럼 보이지만, 그 시대를 실제로 살았던 사람들에게는 앞날을 알 수 없는 불안한 오늘이었을 것입니다.',
      '특정 인물이 내린 선택의 배경과 망설임, 그리고 그 선택이 주변 사람들에게 미친 여파를 천천히 따라가다 보면, 지금 우리가 마주한 크고 작은 갈림길도 조금 다른 시선으로 바라보게 됩니다.',
      '역사를 읽는 일은 옛사람을 단순히 평가하기 위함이 아니라, 비슷한 상황 앞에 선 오늘의 나에게 차분한 기준점 하나를 건네받는 과정입니다.',
    ],
    closingThought: '어제의 선택을 살피는 일은 결국 오늘을 조금 더 신중하고 따뜻하게 살아가기 위한 연습입니다.',
  },
];
