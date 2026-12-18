// 예나의 수학 탐험대 — 1과~20과 커리큘럼 & 동적 문제 생성기

window.YENA_UNITS = [
  { id: 1, name: "1단원 · 수의 기초 (7세~초1)", color: "#FF8A65", bg: "#FFF1EC" },
  { id: 2, name: "2단원 · 한 자리 수 덧셈·뺄셈", color: "#4DB6AC", bg: "#EAF8F6" },
  { id: 3, name: "3단원 · 두 자리 수 덧셈·뺄셈", color: "#64B5F6", bg: "#ECF5FE" },
  { id: 4, name: "4단원 · 세 자리 수와 □ 구하기", color: "#BA68C8", bg: "#F6EDFA" },
  { id: 5, name: "5단원 · 곱셈의 세계 (초2 완성)", color: "#FFB74D", bg: "#FFF6E6" }
];

window.YENA_LESSONS = [
  // 1단원
  {
    id: 1, unit: 1, title: "1~9 수 세기와 크기 비교", level: "7세 · 출발!",
    goal: "그림을 보고 개수를 세고, 어느 쪽이 더 큰지 알 수 있어요.",
    concepts: [
      {
        title: "하나, 둘, 셋! 차례대로 세어봐요",
        body: "물건을 하나씩 짚으며 1부터 9까지 세어 보아요. 마지막에 말한 숫자가 전체 개수예요!",
        visual: { type: "count_apples", count: 6, label: "사과가 모두 6개 있어요!" }
      },
      {
        title: "어느 쪽이 더 클까요?",
        body: "수직선에서 오른쪽으로 갈수록 더 큰 수예요. 5와 8 중에서는 8이 더 크답니다!",
        visual: { type: "number_line", min: 1, max: 9, highlight: [5, 8], note: "8은 5보다 오른쪽에 있어서 더 커요" }
      }
    ]
  },
  {
    id: 2, unit: 1, title: "10 만들기 (가르기·모으기)", level: "7세 · 핵심",
    goal: "두 수를 모아서 10을 만들고, 10을 두 수로 가를 수 있어요.",
    concepts: [
      {
        title: "10은 단짝 친구들의 합이에요",
        body: "10칸 상자(텐프레임)를 채워 보세요. 7칸이 차 있으면 빈칸 3개가 더 필요해요!",
        visual: { type: "ten_frame", filled: 7, note: "7 + 3 = 10! 7과 3은 10의 단짝이에요." }
      },
      {
        title: "10의 단짝 친구들을 기억해요",
        body: "1과 9, 2와 8, 3과 7, 4와 6, 5와 5! 이 다섯 쌍을 알면 덧셈이 엄청 쉬워져요.",
        visual: { type: "pairs_10" }
      }
    ]
  },
  {
    id: 3, unit: 1, title: "10~50 두 자리 수 이해", level: "초1 입문",
    goal: "10개씩 묶음과 낱개로 두 자리 수를 읽고 쓸 수 있어요.",
    concepts: [
      {
        title: "10개씩 묶으면 편해요!",
        body: "사탕이 너무 많을 때는 10개씩 한 봉지에 묶어요. 10개 묶음 3개와 낱개 4개는 34예요.",
        visual: { type: "base10", tens: 3, ones: 4, note: "십의 자리 3, 일의 자리 4 → 34 (서른넷)" }
      },
      {
        title: "자릿값이 중요해요",
        body: "25에서 2는 그냥 2가 아니라 '20'을 뜻해요. 5는 낱개 '5'를 뜻하고요!",
        visual: { type: "base10", tens: 2, ones: 5, note: "25 = 20 + 5" }
      }
    ]
  },
  {
    id: 4, unit: 1, title: "50~100 수와 뛰어 세기", level: "초1 기초",
    goal: "100까지의 수 순서를 알고 10씩, 5씩 뛰어 셀 수 있어요.",
    concepts: [
      {
        title: "10씩 껑충껑충 뛰어 세기",
        body: "20, 30, 40, 50… 십의 자리 숫자만 1씩 커져요. 34에서 10씩 뛰면 44, 54가 돼요!",
        visual: { type: "skip_count", start: 34, step: 10, steps: 4, note: "일의 자리는 그대로, 십의 자리만 +1!" }
      },
      {
        title: "두 자리 수 크기 비교",
        body: "먼저 십의 자리부터 비교해요! 68과 72는 십의 자리가 7인 72가 더 커요. 십의 자리가 같으면 일의 자리를 봐요.",
        visual: { type: "compare_box", a: 68, b: 72, op: "<", note: "60 < 70 이니까 72가 더 커요!" }
      }
    ]
  },

  // 2단원
  {
    id: 5, unit: 2, title: "한 자리 수 덧셈 기초", level: "초1 기본",
    goal: "합이 9 이하인 두 수를 빠르고 정확하게 더할 수 있어요.",
    concepts: [
      {
        title: "이어 세기로 더해요",
        body: "4 + 3은 4에서 시작해서 3번 앞으로 깡총 뛰면 돼요: 5, 6, 7!",
        visual: { type: "add_visual", a: 4, b: 3, note: "4개에 3개를 모으면 모두 7개!" }
      },
      {
        title: "순서를 바꿔 더해도 같아요",
        body: "2 + 6이나 6 + 2나 똑같이 8이에요. 큰 수에서 시작해서 작은 수를 더하면 더 빨라요!",
        visual: { type: "add_visual", a: 6, b: 2, note: "6 + 2 = 2 + 6 = 8" }
      }
    ]
  },
  {
    id: 6, unit: 2, title: "한 자리 수 뺄셈 기초", level: "초1 기본",
    goal: "9 이하의 수에서 작은 수를 빼고 남은 개수를 구할 수 있어요.",
    concepts: [
      {
        title: "덜어내기로 빼요",
        body: "쿠키 8개 중에서 3개를 먹으면 몇 개가 남을까요? 거꾸로 3번 세어 보면 7, 6, 5! 5개가 남아요.",
        visual: { type: "sub_visual", a: 8, b: 3, note: "8 - 3 = 5" }
      },
      {
        title: "차이 구하기도 뺄셈이에요",
        body: "토토는 사탕이 9개, 친구는 4개 있어요. 토토가 몇 개 더 많은지도 9 - 4 = 5로 구해요!",
        visual: { type: "sub_visual", a: 9, b: 4, note: "9와 4의 차이는 5!" }
      }
    ]
  },
  {
    id: 7, unit: 2, title: "10을 넘기는 덧셈 (받아올림)", level: "초1 핵심",
    goal: "10의 단짝을 이용해서 8+5 같은 덧셈을 쉽게 계산할 수 있어요.",
    concepts: [
      {
        title: "먼저 10을 만들어요!",
        body: "8 + 5를 할 때, 5를 2와 3으로 갈라 보세요. 8에 2를 주면 10! 거기에 남은 3을 더하면 13이에요.",
        visual: { type: "make10_add", a: 8, b: 5, split1: 2, split2: 3, note: "8 + 2 = 10, 10 + 3 = 13!" }
      },
      {
        title: "9에 더할 때는 1만 빌려와요",
        body: "9 + 6은 6에서 1만 9에게 주면 10 + 5 = 15! 정말 간단하죠?",
        visual: { type: "make10_add", a: 9, b: 6, split1: 1, split2: 5, note: "9 + 1 = 10, 10 + 5 = 15!" }
      }
    ]
  },
  {
    id: 8, unit: 2, title: "10에서 빼는 뺄셈 (받아내림)", level: "초1 핵심",
    goal: "13 - 5 같은 뺄셈을 10에서 먼저 빼는 방법으로 계산해요.",
    concepts: [
      {
        title: "10에서 먼저 빼고 남은 걸 더해요",
        body: "13 - 5는 13을 10과 3으로 나누고, 10에서 5를 먼저 빼면 5! 여기에 아까 둔 3을 더하면 8이에요.",
        visual: { type: "make10_sub", a: 13, b: 5, note: "10 - 5 = 5, 5 + 3 = 8!" }
      },
      {
        title: "덧셈을 떠올려도 좋아요",
        body: "14 - 6이 헷갈릴 땐 '6에 얼마를 더하면 14가 될까?' 생각해 보세요. 6 + 8 = 14니까 답은 8!",
        visual: { type: "make10_sub", a: 14, b: 6, note: "10 - 6 = 4, 4 + 4 = 8!" }
      }
    ]
  },

  // 3단원
  {
    id: 9, unit: 3, title: "받아올림 없는 두 자리 덧셈", level: "초1 완성",
    goal: "십의 자리는 십의 자리끼리, 일의 자리는 일의 자리끼리 더해요.",
    concepts: [
      {
        title: "끼리끼리 모아서 더해요!",
        body: "24 + 35는 묶음(십의 자리) 2+3=5개(50), 낱개(일의 자리) 4+5=9개! 합치면 59예요.",
        visual: { type: "two_digit_op", a: 24, b: 35, op: "+", note: "세로셈은 일의 자리부터 계산하는 습관이 좋아요!" }
      }
    ]
  },
  {
    id: 10, unit: 3, title: "받아내림 없는 두 자리 뺄셈", level: "초1 완성",
    goal: "자릿수를 맞추어 두 자리 수의 뺄셈을 정확히 계산해요.",
    concepts: [
      {
        title: "낱개는 낱개에서, 묶음은 묶음에서!",
        body: "58 - 23은 일의 자리 8-3=5, 십의 자리 5-2=3! 그래서 35가 돼요.",
        visual: { type: "two_digit_op", a: 58, b: 23, op: "-", note: "언제나 일의 자리(오른쪽)부터 빼요!" }
      }
    ]
  },
  {
    id: 11, unit: 3, title: "받아올림 있는 두 자리 덧셈", level: "초2 기초",
    goal: "일의 자리 합이 10이 넘을 때 십의 자리로 1 올려줄 수 있어요.",
    concepts: [
      {
        title: "낱개가 10개 모이면 1묶음 변신!",
        body: "27 + 36에서 일의 자리 7 + 6 = 13이에요. 10개는 십의 자리로 1 올려주고, 3만 남아요! 십의 자리는 1 + 2 + 3 = 6 → 63!",
        visual: { type: "two_digit_op", a: 27, b: 36, op: "+", carry: true, note: "올려준 1을 꼭 기억해서 더해요!" }
      }
    ]
  },
  {
    id: 12, unit: 3, title: "받아내림 있는 두 자리 뺄셈", level: "초2 기초",
    goal: "일의 자리에서 못 뺄 때 십의 자리에서 10을 빌려올 수 있어요.",
    concepts: [
      {
        title: "못 빼면 옆집(십의 자리)에서 10을 빌려와요!",
        body: "42 - 17에서 2에서 7을 못 빼죠? 4에서 1묶음(10)을 빌려오면 4는 3이 되고, 2는 12가 돼요! 12-7=5, 3-1=2 → 25!",
        visual: { type: "two_digit_op", a: 42, b: 17, op: "-", borrow: true, note: "빌려준 십의 자리는 1 줄어드는 걸 잊지 마세요!" }
      }
    ]
  },

  // 4단원
  {
    id: 13, unit: 4, title: "세 자리 수 (백, 십, 일)", level: "초2 기본",
    goal: "100이 10개씩 모인 세 자리 수의 자릿값을 이해해요.",
    concepts: [
      {
        title: "10원이 10개면 100원! 백의 자리",
        body: "100이 3개, 10이 4개, 1이 5개 모이면 345(삼백사십오)라고 읽어요.",
        visual: { type: "base100", h: 3, t: 4, o: 5, note: "345 = 300 + 40 + 5" }
      },
      {
        title: "100씩 뛰어 세기와 비교",
        body: "250, 350, 450처럼 백의 자리만 1씩 커져요. 크기를 비교할 땐 백의 자리부터 봐요!",
        visual: { type: "compare_box", a: 489, b: 512, op: "<", note: "백의 자리가 5인 512가 더 커요!" }
      }
    ]
  },
  {
    id: 14, unit: 4, title: "세 자리 수의 덧셈", level: "초2 핵심",
    goal: "세 자리 수의 덧셈을 일의 자리부터 차근차근 계산해요.",
    concepts: [
      {
        title: "세 자리도 규칙은 똑같아요!",
        body: "145 + 238은 일의 자리 5+8=13(1 올림, 3 남음), 십의 자리 1+4+3=8, 백의 자리 1+2=3 → 383!",
        visual: { type: "three_digit_op", a: 145, b: 238, op: "+", note: "일의 자리 → 십의 자리 → 백의 자리 순서로!" }
      }
    ]
  },
  {
    id: 15, unit: 4, title: "세 자리 수의 뺄셈", level: "초2 핵심",
    goal: "받아내림이 있는 세 자리 수의 뺄셈을 실수 없이 계산해요.",
    concepts: [
      {
        title: "빌려줄 때도 차근차근!",
        body: "352 - 127은 일의 자리 2에서 7을 못 빼니 5에서 1을 빌려와 12-7=5! 십의 자리는 4-2=2, 백의 자리는 3-1=2 → 225!",
        visual: { type: "three_digit_op", a: 352, b: 127, op: "-", note: "빌려준 자리 위에 작게 표시하면 안 틀려요!" }
      }
    ]
  },
  {
    id: 16, unit: 4, title: "□(네모)가 있는 식 풀기", level: "초2 사고력",
    goal: "덧셈과 뺄셈의 관계를 이용해 □ 안에 들어갈 수를 찾아요.",
    concepts: [
      {
        title: "더해진 수는 빼기로 찾아요",
        body: "15 + □ = 23일 때, □를 찾으려면 합 23에서 15를 빼면 돼요! 23 - 15 = 8.",
        visual: { type: "box_eq", eq: "15 + □ = 23", ans: "23 - 15 = 8", note: "부분 + 부분 = 전체 → 부분 = 전체 - 부분!" }
      },
      {
        title: "원래 있던 큰 수는 더하기로 찾아요",
        body: "□ - 8 = 14일 때, 8을 빼기 전 원래 수는 14와 8을 다시 합쳐야 해요! 14 + 8 = 22.",
        visual: { type: "box_eq", eq: "□ - 8 = 14", ans: "14 + 8 = 22", note: "사라진 만큼 다시 더해 주면 원래 수!" }
      }
    ]
  },

  // 5단원
  {
    id: 17, unit: 5, title: "묶어 세기와 곱셈의 뜻", level: "초2 곱셈 입문",
    goal: "같은 수를 여러 번 더하는 것을 곱셈식(×)으로 나타낼 수 있어요.",
    concepts: [
      {
        title: "똑같은 묶음이 몇 개 있나요?",
        body: "접시마다 딸기가 3개씩 4접시 있어요. 3 + 3 + 3 + 3 = 12를 짧게 '3 × 4 = 12'라고 써요!",
        visual: { type: "mul_groups", perGroup: 3, groups: 4, note: "3개씩 4묶음 = 3 × 4 = 12" }
      },
      {
        title: "몇 배인지도 곱셈이에요",
        body: "5의 3배는 5가 3개 있다는 뜻! 5 × 3 = 15예요.",
        visual: { type: "mul_groups", perGroup: 5, groups: 3, note: "5의 3배 = 5 × 3 = 15" }
      }
    ]
  },
  {
    id: 18, unit: 5, title: "구구단 2·3·4·5단 마스터", level: "초2 구구단",
    goal: "2단, 3단, 4단, 5단 곱셈구구를 자신 있게 계산해요.",
    concepts: [
      {
        title: "2단·5단은 리듬이 쉬워요",
        body: "2단은 2, 4, 6, 8, 10… 짝수로 커지고, 5단은 끝자리가 항상 5 또는 0이에요! (5, 10, 15, 20…)",
        visual: { type: "mul_groups", perGroup: 4, groups: 3, note: "3단·4단은 앞의 수에 3, 4씩 더해가며 익혀요!" }
      }
    ]
  },
  {
    id: 19, unit: 5, title: "구구단 6·7·8·9단 완성", level: "초2 구구단",
    goal: "6~9단과 0·1이 들어간 곱셈까지 모두 풀 수 있어요.",
    concepts: [
      {
        title: "순서를 바꿔도 답은 같아요!",
        body: "7 × 4가 헷갈리면 4 × 7을 떠올려 보세요! 둘 다 28로 똑같아요.",
        visual: { type: "mul_groups", perGroup: 6, groups: 3, note: "어떤 수에 0을 곱하면 항상 0! 1을 곱하면 자기 자신!" }
      }
    ]
  },
  {
    id: 20, unit: 5, title: "초2 수학 총정리 챌린지", level: "최종 보스!",
    goal: "1~19과에서 배운 수, 덧셈, 뺄셈, 곱셈을 모두 활용해요.",
    concepts: [
      {
        title: "마지막 탐험을 떠날 준비 됐나요?",
        body: "지금까지 배운 수의 자릿값, 받아올림/받아내림, □ 구하기, 구구단이 모두 나와요. 차근차근 생각하면 충분히 90점 이상 받을 수 있어요!",
        visual: { type: "trophy_ready", note: "20과를 통과하면 초2 수학 기본기 마스터!" }
      }
    ]
  }
];

// 도우미 함수
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 숫자 정답과 겹치지 않는 오답 3개 만들기
function makeNumChoices(ans, offsets, minVal = 0) {
  const set = new Set([ans]);
  const shuffledOffsets = shuffle(offsets);
  for (const off of shuffledOffsets) {
    if (set.size >= 4) break;
    const cand = ans + off;
    if (cand >= minVal && !set.has(cand)) set.add(cand);
  }
  let fallback = 1;
  while (set.size < 4) {
    if (ans + fallback >= minVal && !set.has(ans + fallback)) set.add(ans + fallback);
    else if (ans - fallback >= minVal && !set.has(ans - fallback)) set.add(ans - fallback);
    fallback++;
  }
  return shuffle(Array.from(set).map(String));
}

// 문제 1개 생성 (lessonId: 1~20)
window.generateQuestion = function(lessonId, idxSeed = 0) {
  const items = ["🍎", "🍓", "⭐", "🐥", "🍬", "🌸", "🧁"];
  const emoji = items[Math.floor(Math.random() * items.length)];

  switch (lessonId) {
    case 1: {
      if (idxSeed % 3 === 0) {
        const n = randInt(2, 9);
        return {
          prompt: `그림에 ${emoji}가 모두 몇 개 있나요?`,
          visual: { type: "emoji_grid", emoji, count: n },
          choices: makeNumChoices(n, [-2, -1, 1, 2, 3], 1),
          answer: String(n),
          hint: `손가락으로 하나씩 짚으며 1부터 차례대로 세어 보세요. 모두 ${n}개예요!`
        };
      } else {
        let a = randInt(1, 9), b = randInt(1, 9);
        while (a === b) b = randInt(1, 9);
        const bigger = Math.max(a, b);
        const askBig = Math.random() > 0.35;
        const ans = askBig ? Math.max(a, b) : Math.min(a, b);
        const wrong1 = askBig ? Math.min(a, b) : Math.max(a, b);
        const others = shuffle([1,2,3,4,5,6,7,8,9].filter(x => x !== a && x !== b));
        return {
          prompt: askBig ? `${a}와 ${b} 중에서 더 큰 수는 무엇일까요?` : `${a}와 ${b} 중에서 더 작은 수는 무엇일까요?`,
          choices: shuffle([String(ans), String(wrong1), String(others[0]), String(others[1])]),
          answer: String(ans),
          hint: `1부터 차례대로 셀 때 나중에 나오는 수가 더 커요! (${Math.min(a,b)} < ${bigger})`
        };
      }
    }
    case 2: {
      const a = randInt(1, 9);
      const ans = 10 - a;
      if (idxSeed % 2 === 0) {
        return {
          prompt: `10을 만들려면 ${a}에 얼마를 더해야 할까요? (${a} + □ = 10)`,
          visual: { type: "ten_frame_mini", filled: a },
          choices: makeNumChoices(ans, [-2, -1, 1, 2, 3], 1),
          answer: String(ans),
          hint: `10칸 상자에서 ${a}칸이 차 있으면 빈칸은 ${ans}칸이에요! (${a} + ${ans} = 10)`
        };
      } else {
        return {
          prompt: `10을 ${a}과(와) □로 가르면 □에는 어떤 수가 들어갈까요?`,
          choices: makeNumChoices(ans, [-2, -1, 1, 2, 3], 1),
          answer: String(ans),
          hint: `${a}의 10 단짝 친구는 ${ans}이에요!`
        };
      }
    }
    case 3: {
      const tens = randInt(1, 4), ones = randInt(1, 9);
      const n = tens * 10 + ones;
      if (idxSeed % 2 === 0) {
        return {
          prompt: `10개씩 묶음 ${tens}개와 낱개 ${ones}개가 모이면 어떤 수일까요?`,
          visual: { type: "base10_mini", tens, ones },
          choices: shuffle([String(n), String(ones * 10 + tens), String(n + 10), String(Math.max(10, n - 10))]),
          answer: String(n),
          hint: `십의 자리에 ${tens}, 일의 자리에 ${ones}을 쓰면 ${n}이에요!`
        };
      } else {
        return {
          prompt: `${n}에서 숫자 '${tens}'이(가) 나타내는 값은 얼마일까요?`,
          choices: shuffle([String(tens * 10), String(tens), String(ones * 10), String(n)]),
          answer: String(tens * 10),
          hint: `${n}에서 앞자리 ${tens}은 십의 자리라서 ${tens * 10}을 뜻해요!`
        };
      }
    }
    case 4: {
      const mode = idxSeed % 3;
      if (mode === 0) {
        const start = randInt(2, 6) * 10 + randInt(1, 5);
        const step = pick([5, 10]);
        const ans = start + step * 3;
        return {
          prompt: `규칙에 따라 뛰어 셀 때 빈칸에 알맞은 수는?  ${start} → ${start + step} → ${start + step * 2} → [ ? ]`,
          choices: makeNumChoices(ans, [-10, -5, 5, 10, 1], 10),
          answer: String(ans),
          hint: `${step}씩 커지고 있어요! ${start + step * 2} + ${step} = ${ans}`
        };
      } else {
        let a = randInt(51, 98), b = randInt(51, 98);
        while (a === b) b = randInt(51, 98);
        const ans = Math.max(a, b);
        const other = Math.min(a, b);
        return {
          prompt: `${a}와 ${b} 중 더 큰 수는 무엇일까요?`,
          choices: makeNumChoices(ans, [other - ans, -10, 10, -1, 1], 10),
          answer: String(ans),
          hint: `십의 자리부터 먼저 비교하고, 같으면 일의 자리를 비교해요. ${ans}이(가) 더 커요!`
        };
      }
    }
    case 5: {
      const a = randInt(1, 7), b = randInt(1, 9 - a);
      const ans = a + b;
      return {
        prompt: `${a} + ${b} = ?`,
        visual: { type: "emoji_add", emoji, a, b },
        choices: makeNumChoices(ans, [-2, -1, 1, 2], 1),
        answer: String(ans),
        hint: `${a}에서 ${b}번 앞으로 세어 보세요: ${ans}!`
      };
    }
    case 6: {
      const a = randInt(4, 9), b = randInt(1, a - 1);
      const ans = a - b;
      return {
        prompt: `${a} - ${b} = ?`,
        visual: { type: "emoji_sub", emoji, a, b },
        choices: makeNumChoices(ans, [-2, -1, 1, 2], 0),
        answer: String(ans),
        hint: `${a}개에서 ${b}개를 지우면 ${ans}개가 남아요!`
      };
    }
    case 7: {
      const a = randInt(6, 9);
      const minB = 11 - a;
      const b = randInt(minB, 9);
      const ans = a + b;
      return {
        prompt: `${a} + ${b} = ?`,
        choices: makeNumChoices(ans, [-2, -1, 1, 2, -10], 10),
        answer: String(ans),
        hint: `${a}에 ${10 - a}를 주면 10! 남은 ${b - (10 - a)}을(를) 더하면 ${ans}이에요.`
      };
    }
    case 8: {
      const ans = randInt(3, 9);
      const b = randInt(4, 9);
      const a = ans + b; // 11~18 범위 확보
      const finalA = a <= 10 ? 12 : a;
      const finalAns = finalA - b;
      return {
        prompt: `${finalA} - ${b} = ?`,
        choices: makeNumChoices(finalAns, [-2, -1, 1, 2], 1),
        answer: String(finalAns),
        hint: `10에서 ${b}을(를) 먼저 빼면 ${10 - b}! 여기에 ${finalA - 10}을(를) 더하면 ${finalAns}이에요.`
      };
    }
    case 9: {
      const t1 = randInt(1, 6), t2 = randInt(1, 9 - t1);
      const o1 = randInt(1, 7), o2 = randInt(1, 9 - o1);
      const a = t1 * 10 + o1, b = t2 * 10 + o2;
      const ans = a + b;
      return {
        prompt: `${a} + ${b} = ?`,
        choices: makeNumChoices(ans, [-10, 10, -1, 1, 2], 10),
        answer: String(ans),
        hint: `일의 자리 ${o1}+${o2}=${o1 + o2}, 십의 자리 ${t1}+${t2}=${t1 + t2} → ${ans}!`
      };
    }
    case 10: {
      const t1 = randInt(4, 9), t2 = randInt(1, t1 - 1);
      const o1 = randInt(3, 9), o2 = randInt(1, o1 - 1);
      const a = t1 * 10 + o1, b = t2 * 10 + o2;
      const ans = a - b;
      return {
        prompt: `${a} - ${b} = ?`,
        choices: makeNumChoices(ans, [-10, 10, -1, 1, 2], 1),
        answer: String(ans),
        hint: `일의 자리 ${o1}-${o2}=${o1 - o2}, 십의 자리 ${t1}-${t2}=${t1 - t2} → ${ans}!`
      };
    }
    case 11: {
      const t1 = randInt(1, 5), t2 = randInt(1, 8 - t1);
      const o1 = randInt(4, 9), o2 = randInt(10 - o1, 9);
      const a = t1 * 10 + o1, b = t2 * 10 + o2;
      const ans = a + b;
      return {
        prompt: `${a} + ${b} = ?`,
        choices: makeNumChoices(ans, [-10, 10, -1, 1, -11], 10),
        answer: String(ans),
        hint: `일의 자리 ${o1}+${o2}=${o1 + o2} (10을 십의 자리로 1 올림!), 십의 자리는 1+${t1}+${t2}=${1 + t1 + t2} → ${ans}!`
      };
    }
    case 12: {
      const t1 = randInt(3, 9), t2 = randInt(1, t1 - 2);
      const o1 = randInt(0, 6), o2 = randInt(o1 + 1, 9);
      const a = t1 * 10 + o1, b = t2 * 10 + o2;
      const ans = a - b;
      return {
        prompt: `${a} - ${b} = ?`,
        choices: makeNumChoices(ans, [10, -10, -1, 1, 11], 1),
        answer: String(ans),
        hint: `${o1}에서 ${o2}을(를) 못 빼니 십의 자리에서 10을 빌려와 ${10 + o1}-${o2}=${10 + o1 - o2}, 십의 자리는 ${t1 - 1}-${t2}=${t1 - 1 - t2} → ${ans}!`
      };
    }
    case 13: {
      const h = randInt(1, 8), t = randInt(1, 9), o = randInt(1, 9);
      const n = h * 100 + t * 10 + o;
      if (idxSeed % 2 === 0) {
        return {
          prompt: `100이 ${h}개, 10이 ${t}개, 1이 ${o}개인 수는 무엇일까요?`,
          choices: shuffle([String(n), String(h * 100 + o * 10 + t), String(n + 100), String(n + 10)]),
          answer: String(n),
          hint: `백의 자리 ${h}, 십의 자리 ${t}, 일의 자리 ${o} → ${n}!`
        };
      } else {
        return {
          prompt: `${n}에서 숫자 '${h}'이(가) 나타내는 값은 얼마일까요?`,
          choices: shuffle([String(h * 100), String(h * 10), String(h), String(n)]),
          answer: String(h * 100),
          hint: `세 자리 수의 맨 앞자리는 백의 자리예요! ${h}이(가) 아니라 ${h * 100}이에요.`
        };
      }
    }
    case 14: {
      const h1 = randInt(1, 5), h2 = randInt(1, 8 - h1);
      const t1 = randInt(1, 6), t2 = randInt(1, 8 - t1);
      const o1 = randInt(3, 9), o2 = randInt(10 - o1, 9);
      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const ans = a + b;
      return {
        prompt: `${a} + ${b} = ?`,
        choices: makeNumChoices(ans, [-10, 10, -100, 100, -1], 100),
        answer: String(ans),
        hint: `일의 자리 ${o1}+${o2}=${o1 + o2}(1 올림), 십의 자리 1+${t1}+${t2}=${1 + t1 + t2}, 백의 자리 ${h1}+${h2}=${h1 + h2} → ${ans}!`
      };
    }
    case 15: {
      const h1 = randInt(3, 9), h2 = randInt(1, h1 - 1);
      const t1 = randInt(2, 8), t2 = randInt(1, t1 - 1);
      const o1 = randInt(0, 6), o2 = randInt(o1 + 1, 9);
      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const ans = a - b;
      return {
        prompt: `${a} - ${b} = ?`,
        choices: makeNumChoices(ans, [10, -10, 100, -100, 1], 10),
        answer: String(ans),
        hint: `일의 자리에 10을 빌려주어 ${10 + o1}-${o2}=${10 + o1 - o2}, 십의 자리는 ${t1 - 1}-${t2}=${t1 - 1 - t2}, 백의 자리는 ${h1}-${h2}=${h1 - h2} → ${ans}!`
      };
    }
    case 16: {
      if (idxSeed % 2 === 0) {
        const a = randInt(12, 35), ans = randInt(8, 25);
        const total = a + ans;
        return {
          prompt: `□ 안에 들어갈 알맞은 수는?   ${a} + □ = ${total}`,
          choices: makeNumChoices(ans, [-2, 2, 10, -10, 1], 1),
          answer: String(ans),
          hint: `${total}에서 ${a}을(를) 빼면 □를 찾을 수 있어요! ${total} - ${a} = ${ans}`
        };
      } else {
        const b = randInt(7, 19), res = randInt(11, 29);
        const ans = b + res;
        return {
          prompt: `□ 안에 들어갈 알맞은 수는?   □ - ${b} = ${res}`,
          choices: makeNumChoices(ans, [-2, 2, -10, 10, -b], 1),
          answer: String(ans),
          hint: `${b}을(를) 빼기 전 원래 수는 ${res} + ${b} = ${ans}이에요!`
        };
      }
    }
    case 17: {
      const per = randInt(2, 5), grp = randInt(2, 5);
      const ans = per * grp;
      if (idxSeed % 2 === 0) {
        return {
          prompt: `${emoji}가 ${per}개씩 ${grp}묶음 있습니다. 모두 몇 개일까요? (${per} × ${grp})`,
          visual: { type: "emoji_groups", emoji, per, grp },
          choices: makeNumChoices(ans, [-per, per, -2, 2, 1], 1),
          answer: String(ans),
          hint: `${per}을(를) ${grp}번 더하면 돼요! ${per} × ${grp} = ${ans}`
        };
      } else {
        const sumExpr = Array(grp).fill(per).join(" + ");
        return {
          prompt: `덧셈식 ${sumExpr} 을(를) 곱셈식으로 바르게 나타낸 것은?`,
          choices: shuffle([`${per} × ${grp}`, `${per} × ${grp + 1}`, `${per + 1} × ${grp}`, `${per} + ${grp}`]),
          answer: `${per} × ${grp}`,
          hint: `${per}이(가) ${grp}번 더해졌으니 ${per} × ${grp}이에요!`
        };
      }
    }
    case 18: {
      const dan = pick([2, 3, 4, 5]);
      const n = randInt(2, 9);
      const ans = dan * n;
      return {
        prompt: `${dan} × ${n} = ?`,
        choices: makeNumChoices(ans, [-dan, dan, -2, 2, 1], 2),
        answer: String(ans),
        hint: `${dan}단! ${dan}이(가) ${n}개 있으면 ${ans}이에요.`
      };
    }
    case 19: {
      if (idxSeed % 5 === 4) {
        const x = randInt(3, 9);
        const isZero = Math.random() > 0.5;
        const ans = isZero ? 0 : x;
        return {
          prompt: isZero ? `${x} × 0 = ?` : `${x} × 1 = ?`,
          choices: shuffle([String(ans), isZero ? String(x) : "0", String(x + 1), String(x * 2)]),
          answer: String(ans),
          hint: isZero ? `어떤 수에 0을 곱하면 항상 0이에요!` : `어떤 수에 1을 곱하면 자기 자신(${x})이 돼요!`
        };
      }
      const dan = pick([6, 7, 8, 9]);
      const n = randInt(2, 9);
      const ans = dan * n;
      return {
        prompt: `${dan} × ${n} = ?`,
        choices: makeNumChoices(ans, [-dan, dan, -3, 3, -1, 1], 6),
        answer: String(ans),
        hint: `${dan} × ${n}이 헷갈리면 ${n} × ${dan}을 떠올려 보세요! 정답은 ${ans}이에요.`
      };
    }
    case 20:
    default: {
      const subLesson = pick([11, 12, 14, 15, 16, 18, 19]);
      return window.generateQuestion(subLesson, idxSeed);
    }
  }
};

window.generateQuestionSet = function(lessonId, count) {
  const qs = [];
  const seen = new Set();
  let tries = 0;
  while (qs.length < count && tries < 80) {
    const q = window.generateQuestion(lessonId, tries);
    if (!seen.has(q.prompt) && q.choices.length === 4 && q.choices.includes(q.answer)) {
      seen.add(q.prompt);
      qs.push(q);
    }
    tries++;
  }
  while (qs.length < count) {
    qs.push(window.generateQuestion(lessonId, tries++));
  }
  return qs;
};
