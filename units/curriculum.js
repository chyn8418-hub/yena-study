// 예나의 단위 탐험대 — 4개 단원 총 20과 커리큘럼 & 동적 문제 생성기

window.UNIT_GROUPS = [
  { id: 1, name: "1단원 · 길이 재기 (1~5과)", color: "#38B8A7", bg: "#E7F9F5" },
  { id: 2, name: "2단원 · 시간과 달력 (6~10과)", color: "#5AA9FF", bg: "#EAF3FF" },
  { id: 3, name: "3단원 · 무게와 들이 (11~15과)", color: "#FF8A65", bg: "#FFF0EB" },
  { id: 4, name: "4단원 · 돈과 종합 마스터 (16~20과)", color: "#9C7CF4", bg: "#F3EEFE" }
];

window.UNIT_LESSONS = [
  // 1단원: 길이 (1~5과)
  {
    id: 1, group: 1, title: "길이 어림하기와 cm의 뜻", level: "길이 입문",
    goal: "자의 0 눈금에 맞추어 cm로 길이를 재고 어림할 수 있어요.",
    concepts: [
      {
        title: "0 눈금부터 똑바로 재요!",
        body: "물건의 왼쪽 끝을 자의 숫자 '0'에 딱 맞추고, 오른쪽 끝이 가리키는 숫자를 읽으면 몇 cm인지 알 수 있어요.",
        visual: { type: "ruler", cm: 3, mm: 0, note: "0에서 시작해서 3까지 → 3cm!" }
      }
    ]
  },
  {
    id: 2, group: 1, title: "mm와 cm (1cm = 10mm)", level: "길이 기초",
    goal: "1cm 안에 10mm가 들어 있음을 알고 서로 바꿀 수 있어요.",
    concepts: [
      {
        title: "아주 짧은 길이는 mm(밀리미터)!",
        body: "1cm 칸 안에는 작은 눈금 10칸(10mm)이 들어 있어요. 3cm 5mm는 35mm예요!",
        visual: { type: "ruler", cm: 3, mm: 5, note: "3cm 5mm = 35mm!" }
      }
    ]
  },
  {
    id: 3, group: 1, title: "m와 cm (1m = 100cm)", level: "초2 핵심",
    goal: "1m = 100cm를 이용해 키와 방 길이를 바꿀 수 있어요.",
    concepts: [
      {
        title: "큰 물건은 m(미터)로 재요!",
        body: "예나의 키나 방문 높이는 m와 cm로 말해요. 1m는 100cm와 똑같아요!",
        visual: { type: "conv_box", from: "1m 35cm", to: "135cm", note: "100cm + 35cm = 135cm" }
      }
    ]
  },
  {
    id: 4, group: 1, title: "길이의 덧셈과 뺄셈", level: "초2·3 계산",
    goal: "m는 m끼리, cm는 cm끼리, mm는 mm끼리 더하고 빼요.",
    concepts: [
      {
        title: "같은 단위끼리 모아서 계산해요!",
        body: "2m 30cm + 1m 45cm는 m끼리(2+1=3m), cm끼리(30+45=75cm) 계산해서 3m 75cm가 돼요.",
        visual: { type: "conv_box", from: "2m 30cm + 1m 45cm", to: "3m 75cm", note: "cm가 100을 넘으면 1m로 올려줘요!" }
      }
    ]
  },
  {
    id: 5, group: 1, title: "km와 m (1km = 1000m)", level: "초3 핵심",
    goal: "먼 거리를 나타내는 km와 m의 관계를 이해해요.",
    concepts: [
      {
        title: "자동차로 가는 먼 거리는 km!",
        body: "1000m가 모이면 1km(1킬로미터)예요. 집에서 학교나 다른 도시까지의 거리를 잴 때 써요.",
        visual: { type: "conv_box", from: "2km 400m", to: "2400m", note: "2000m + 400m = 2400m" }
      }
    ]
  },

  // 2단원: 시간과 달력 (6~10과)
  {
    id: 6, group: 2, title: "시계 읽기 (몇 시 몇 분)", level: "초2 기초",
    goal: "짧은 바늘과 긴 바늘을 보고 시각을 정확히 읽어요.",
    concepts: [
      {
        title: "짧은 바늘은 시, 긴 바늘은 분!",
        body: "긴 바늘이 1을 가리키면 5분, 6을 가리키면 30분(반), 12를 가리키면 정각이에요.",
        visual: { type: "clock", h: 3, m: 30, note: "3시 30분 (3시 반)" }
      }
    ]
  },
  {
    id: 7, group: 2, title: "1시간 = 60분과 시간의 덧셈", level: "초2 핵심",
    goal: "1시간이 60분임을 알고 몇 분 뒤 시각을 구해요.",
    concepts: [
      {
        title: "60분이 모이면 1시간 변신!",
        body: "1시간 20분 = 60분 + 20분 = 80분이에요. 60분이 넘으면 시간으로 1 올려줘요!",
        visual: { type: "conv_box", from: "1시간 20분", to: "80분", note: "1시간 = 60분!" }
      }
    ]
  },
  {
    id: 8, group: 2, title: "걸린 시간 구하기 (시간의 뺄셈)", level: "초2·3 핵심",
    goal: "시작 시각과 끝난 시각을 보고 걸린 시간을 구해요.",
    concepts: [
      {
        title: "얼마나 시간이 지났을까요?",
        body: "2시 10분부터 2시 45분까지 공부를 했다면 45 - 10 = 35분 동안 공부한 거예요!",
        visual: { type: "conv_box", from: "2시 10분 → 2시 45분", to: "35분 걸림", note: "시끼리, 분끼리 빼서 구해요!" }
      }
    ]
  },
  {
    id: 9, group: 2, title: "1분 = 60초와 초 계산", level: "초3 핵심",
    goal: "1분이 60초임을 알고 분과 초를 바꿀 수 있어요.",
    concepts: [
      {
        title: "똑딱똑딱 1분 = 60초!",
        body: "달리기 기록이나 양치 시간은 '초'를 써요. 1분 25초는 60 + 25 = 85초예요.",
        visual: { type: "conv_box", from: "1분 25초", to: "85초", note: "60초 + 25초 = 85초" }
      }
    ]
  },
  {
    id: 10, group: 2, title: "달력 단위 (일·주·개월·년)", level: "초2 달력",
    goal: "하루, 일주일, 1년의 관계를 알고 날짜를 계산해요.",
    concepts: [
      {
        title: "달력 속 시간의 약속",
        body: "1일 = 24시간, 1주일 = 7일, 1년 = 12개월이에요! 2주일은 14일, 3주일은 21일이에요.",
        visual: { type: "object_scale", items: [["📅 1주일", "7일"], ["🗓️ 1년", "12개월"]] }
      }
    ]
  },

  // 3단원: 무게와 들이 (11~15과)
  {
    id: 11, group: 3, title: "무게 비교와 g(그램) 알기", level: "무게 입문",
    goal: "가벼운 물건의 무게를 g으로 나타내고 비교해요.",
    concepts: [
      {
        title: "가벼운 건 g(그램)으로 재요!",
        body: "연필 한 자루, 과자 한 봉지, 귤 한 개처럼 가벼운 물건은 g을 써요.",
        visual: { type: "scale", kg: 0, g: 300, note: "작은 저울 눈금을 읽어 300g!" }
      }
    ]
  },
  {
    id: 12, group: 3, title: "kg과 g 바꾸기 (1kg = 1000g)", level: "초3 핵심",
    goal: "1kg = 1000g을 이용해 무게 단위를 자유롭게 바꿔요.",
    concepts: [
      {
        title: "1000g이 모이면 1kg!",
        body: "수박이나 예나 몸무게처럼 무거운 건 kg(킬로그램)을 써요. 2kg 500g = 2500g!",
        visual: { type: "scale", kg: 2, g: 500, note: "2kg 500g = 2500g" }
      }
    ]
  },
  {
    id: 13, group: 3, title: "무게 계산과 t(톤) (1t = 1000kg)", level: "초3 심화",
    goal: "무게를 더하고 빼며, 아주 무거운 단위 t(톤)을 알아요.",
    concepts: [
      {
        title: "코끼리나 큰 트럭은 t(톤)!",
        body: "1000kg이 모이면 1t(1톤)이에요. 3t = 3000kg!",
        visual: { type: "conv_box", from: "3t", to: "3000kg", note: "무게 계산도 kg끼리, g끼리!" }
      }
    ]
  },
  {
    id: 14, group: 3, title: "들이의 뜻과 mL(밀리리터)", level: "들이 입문",
    goal: "그릇에 담기는 액체의 양을 mL로 읽을 수 있어요.",
    concepts: [
      {
        title: "물이나 주스의 양을 '들이'라고 해요",
        body: "작은 물약 병이나 요구르트처럼 적은 양은 mL(밀리리터)로 재요.",
        visual: { type: "beaker", ml: 400, note: "비커 눈금이 400mL를 가리켜요!" }
      }
    ]
  },
  {
    id: 15, group: 3, title: "L와 mL 바꾸기·계산 (1L = 1000mL)", level: "초3 핵심",
    goal: "1L = 1000mL를 알고 들이의 덧셈과 뺄셈을 해요.",
    concepts: [
      {
        title: "큰 우유팩 하나가 1L = 1000mL!",
        body: "1500mL는 1L 500mL와 같아요. 들이를 더할 때도 L끼리, mL끼리 계산해요!",
        visual: { type: "beaker", ml: 1500, note: "1500mL = 1L 500mL" }
      }
    ]
  },

  // 4단원: 돈과 종합 마스터 (16~20과)
  {
    id: 16, group: 4, title: "동전과 지폐 세기 (원)", level: "생활 수학",
    goal: "여러 가지 동전과 지폐를 합쳐서 금액을 셀 수 있어요.",
    concepts: [
      {
        title: "동전과 지폐를 바꾸어 보아요",
        body: "100원 10개 = 1000원, 500원 2개 = 1000원, 1000원 5장 = 5000원이에요!",
        visual: { type: "object_scale", items: [["🪙 500원 × 2", "1000원"], ["💵 1000원 × 5", "5000원"]] }
      }
    ]
  },
  {
    id: 17, group: 4, title: "물건 값 계산과 거스름돈", level: "생활 수학",
    goal: "물건을 사고 낸 돈에서 거스름돈을 정확히 구해요.",
    concepts: [
      {
        title: "거스름돈 = 낸 돈 - 물건 값",
        body: "3200원짜리 인형을 사고 5000원을 내면 5000 - 3200 = 1800원을 거슬러 받아요!",
        visual: { type: "conv_box", from: "5000원 - 3200원", to: "1800원", note: "항상 낸 돈에서 물건 값을 빼요!" }
      }
    ]
  },
  {
    id: 18, group: 4, title: "상황에 맞는 단위 고르기", level: "응용 감각",
    goal: "길이·시간·무게·들이 중 상황에 꼭 맞는 단위를 골라요.",
    concepts: [
      {
        title: "어떤 단위가 어울릴까요?",
        body: "길이는 mm·cm·m·km, 무게는 g·kg·t, 액체는 mL·L, 시간은 초·분·시간을 써요!",
        visual: { type: "object_scale", items: [["🍉 수박 무게", "kg"], ["🥛 우유 양", "mL / L"]] }
      }
    ]
  },
  {
    id: 19, group: 4, title: "서로 다른 단위 크기 비교", level: "응용 핵심",
    goal: "단위가 다를 때 같은 단위로 통일해서 크기를 비교해요.",
    concepts: [
      {
        title: "단위를 똑같이 맞춘 뒤 비교해요!",
        body: "1m 20cm와 130cm 중 누가 클까요? 1m 20cm = 120cm로 바꾸면 130cm가 더 크다는 걸 바로 알 수 있어요!",
        visual: { type: "conv_box", from: "1m 20cm (120cm)", to: "< 130cm", note: "항상 작은 단위로 통일하면 쉬워요!" }
      }
    ]
  },
  {
    id: 20, group: 4, title: "단위 박사 최종 챌린지", level: "최종 보스!",
    goal: "1~19과에서 배운 모든 단위를 완벽하게 마스터해요.",
    concepts: [
      {
        title: "마지막 관문! 단위 박사가 되어 볼까요?",
        body: "길이, 시간, 무게, 들이, 돈까지 모두 출동해요. 차근차근 단위를 확인하면서 풀어 보세요!",
        visual: { type: "trophy_ready", note: "20과를 통과하면 예나는 진정한 단위 박사! 🎓" }
      }
    ]
  }
];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function makeChoices(ans, wrongs) {
  const set = new Set([String(ans)]);
  for (const w of shuffle(wrongs)) {
    if (set.size >= 4) break;
    set.add(String(w));
  }
  let k = 1;
  while (set.size < 4) {
    set.add(String(ans) + " ".repeat(0) + (k++));
  }
  return shuffle(Array.from(set));
}

window.generateUnitQuestion = function(lessonId, seed = 0) {
  switch (lessonId) {
    case 1: {
      const items = [
        ["새 크레파스 한 자루의 길이", "8cm", ["8mm", "8m", "8km"]],
        ["지우개 한 개의 가로 길이", "4cm", ["4m", "4km", "4kg"]],
        ["공책의 짧은 쪽 길이", "18cm", ["18mm", "18m", "18km"]],
        ["자의 눈금 어디에 물건 끝을 맞추어야 할까요?", "0", ["1", "5", "10"]]
      ];
      const [q, ans, wr] = items[seed % items.length];
      return {
        prompt: q.endsWith("?") ? q : `'${q}'로 가장 알맞은 것은?`,
        choices: makeChoices(ans, wr),
        answer: ans,
        hint: ans === "0" ? "자로 길이를 잴 때는 항상 숫자 0 눈금에 맞추어야 해요!" : `손가락 마디나 손뼘 크기를 떠올려 보세요. 약 ${ans}예요!`
      };
    }
    case 2: {
      if (seed % 2 === 0) {
        const cm = randInt(2, 8), mm = randInt(1, 9);
        const ans = cm * 10 + mm;
        return {
          prompt: `${cm}cm ${mm}mm는 모두 몇 mm일까요?`,
          choices: makeChoices(`${ans}mm`, [`${cm + mm}mm`, `${cm * 100 + mm}mm`, `${ans + 10}mm`, `${ans - 10}mm`]),
          answer: `${ans}mm`,
          hint: `1cm = 10mm이므로 ${cm * 10}mm + ${mm}mm = ${ans}mm예요.`
        };
      } else {
        const ans = randInt(2, 9);
        const mm = ans * 10;
        return {
          prompt: `${mm}mm는 몇 cm일까요?`,
          choices: makeChoices(`${ans}cm`, [`${ans * 10}cm`, `${ans + 1}cm`, `${Math.max(1, ans - 1)}cm`, `${ans * 100}cm`]),
          answer: `${ans}cm`,
          hint: `10mm가 1cm예요! ${mm}mm = ${ans}cm`
        };
      }
    }
    case 3: {
      if (seed % 2 === 0) {
        const m = randInt(1, 5), cm = randInt(10, 85);
        const ans = m * 100 + cm;
        return {
          prompt: `${m}m ${cm}cm는 모두 몇 cm일까요?`,
          choices: makeChoices(`${ans}cm`, [`${m * 10 + cm}cm`, `${ans + 100}cm`, `${Math.max(10, ans - 100)}cm`, `${m + cm}cm`]),
          answer: `${ans}cm`,
          hint: `1m = 100cm예요! ${m * 100} + ${cm} = ${ans}cm`
        };
      } else {
        const m = randInt(2, 6), cm = randInt(15, 85);
        const total = m * 100 + cm;
        const ans = `${m}m ${cm}cm`;
        return {
          prompt: `${total}cm를 m와 cm로 바르게 나타낸 것은?`,
          choices: makeChoices(ans, [`${m + 1}m ${cm}cm`, `${m}m ${cm - 10}cm`, `${m - 1}m ${cm}cm`]),
          answer: ans,
          hint: `백의 자리 ${m}이 ${m}m, 나머지 ${cm}이 ${cm}cm예요!`
        };
      }
    }
    case 4: {
      if (seed % 2 === 0) {
        const m1 = randInt(1, 4), m2 = randInt(1, 4);
        const c1 = randInt(15, 45), c2 = randInt(10, 45);
        const ans = `${m1 + m2}m ${c1 + c2}cm`;
        return {
          prompt: `${m1}m ${c1}cm + ${m2}m ${c2}cm = ?`,
          choices: makeChoices(ans, [`${m1 + m2 + 1}m ${c1 + c2}cm`, `${m1 + m2}m ${c1 + c2 + 10}cm`, `${m1 + m2 - 1}m ${c1 + c2}cm`]),
          answer: ans,
          hint: `m는 m끼리(${m1}+${m2}), cm는 cm끼리(${c1}+${c2}) 더해요!`
        };
      } else {
        const c1 = randInt(5, 9), c2 = randInt(1, 4);
        const mm1 = randInt(5, 8), mm2 = randInt(1, 4);
        const ans = `${c1 - c2}cm ${mm1 - mm2}mm`;
        return {
          prompt: `${c1}cm ${mm1}mm - ${c2}cm ${mm2}mm = ?`,
          choices: makeChoices(ans, [`${c1 - c2 + 1}cm ${mm1 - mm2}mm`, `${c1 - c2}cm ${mm1 - mm2 + 2}mm`, `${c1 - c2 - 1}cm ${mm1 - mm2}mm`]),
          answer: ans,
          hint: `cm끼리(${c1}-${c2}), mm끼리(${mm1}-${mm2}) 빼면 돼요!`
        };
      }
    }
    case 5: {
      const km = randInt(1, 6), m = randInt(1, 9) * 100;
      const ans = km * 1000 + m;
      return {
        prompt: `${km}km ${m}m는 모두 몇 m일까요?`,
        choices: makeChoices(`${ans}m`, [`${km * 100 + m}m`, `${ans + 1000}m`, `${ans - 100}m`]),
        answer: `${ans}m`,
        hint: `1km = 1000m예요! ${km}000 + ${m} = ${ans}m`
      };
    }
    case 6: {
      const h = randInt(1, 11);
      const idx = pick([1, 2, 3, 6, 9, 11]);
      const ans = `${h}시 ${idx * 5}분`;
      return {
        prompt: `시계의 짧은 바늘이 ${h}와 ${h === 12 ? 1 : h + 1} 사이를, 긴 바늘이 숫자 '${idx}'을(를) 가리키면 몇 시 몇 분일까요?`,
        choices: makeChoices(ans, [`${h}시 ${idx}분`, `${h}시 ${idx * 5 + 5}분`, `${h + 1}시 ${idx * 5}분`]),
        answer: ans,
        hint: `긴 바늘은 숫자 1칸마다 5분이에요! ${idx} × 5 = ${idx * 5}분!`
      };
    }
    case 7: {
      if (seed % 2 === 0) {
        const h = randInt(1, 3), m = pick([10, 15, 20, 30, 40]);
        const ans = h * 60 + m;
        return {
          prompt: `${h}시간 ${m}분은 모두 몇 분일까요?`,
          choices: makeChoices(`${ans}분`, [`${h * 100 + m}분`, `${ans + 60}분`, `${ans - 20}분`]),
          answer: `${ans}분`,
          hint: `1시간 = 60분! ${h * 60}분 + ${m}분 = ${ans}분`
        };
      } else {
        const h = randInt(1, 9), m = pick([15, 20, 30]), add = pick([20, 30]);
        let nm = m + add, nh = h;
        if (nm >= 60) { nm -= 60; nh += 1; }
        const ans = `${nh}시 ${nm}분`;
        return {
          prompt: `${h}시 ${m}분에서 ${add}분 뒤의 시각은?`,
          choices: makeChoices(ans, [`${nh}시 ${nm + 10}분`, `${nh + 1}시 ${nm}분`, `${h}시 ${m + 10}분`]),
          answer: ans,
          hint: `${m}분 + ${add}분 = ${m + add}분! 60분이 되면 1시간이 올라가요.`
        };
      }
    }
    case 8: {
      const h = randInt(2, 6), m1 = pick([10, 15, 20]), diff = pick([25, 30, 35]);
      const m2 = m1 + diff;
      return {
        prompt: `예나가 ${h}시 ${m1}분부터 ${h}시 ${m2}분까지 책을 읽었습니다. 몇 분 동안 읽었을까요?`,
        choices: makeChoices(`${diff}분`, [`${diff + 10}분`, `${diff - 5}분`, `${diff + 15}분`]),
        answer: `${diff}분`,
        hint: `끝난 분(${m2})에서 시작한 분(${m1})을 빼면 ${diff}분이에요!`
      };
    }
    case 9: {
      const min = randInt(1, 3), sec = pick([10, 15, 20, 30, 45]);
      const ans = min * 60 + sec;
      return {
        prompt: `${min}분 ${sec}초는 모두 몇 초일까요?`,
        choices: makeChoices(`${ans}초`, [`${min * 100 + sec}초`, `${ans + 60}초`, `${ans - 10}초`]),
        answer: `${ans}초`,
        hint: `1분 = 60초예요! ${min * 60}초 + ${sec}초 = ${ans}초`
      };
    }
    case 10: {
      const qs = [
        ["2주일은 모두 며칠일까요?", "14일", ["7일", "10일", "21일"], "1주일 = 7일! 7 × 2 = 14일"],
        ["3주일은 모두 며칠일까요?", "21일", ["14일", "24일", "30일"], "7 × 3 = 21일!"],
        ["1년은 모두 몇 개월일까요?", "12개월", ["10개월", "7개월", "24개월"], "1월~12월까지 12개월이에요!"],
        ["하루(1일)는 몇 시간일까요?", "24시간", ["12시간", "60시간", "30시간"], "하루는 24시간이에요!"]
      ];
      const [p, ans, wr, h] = qs[seed % qs.length];
      return { prompt: p, choices: makeChoices(ans, wr), answer: ans, hint: h };
    }
    case 11: {
      const items = [
        ["과자 한 봉지의 무게", "80g", ["80kg", "80t", "80L"]],
        ["귤 한 개의 무게", "100g", ["100kg", "100t", "100m"]],
        ["지우개 한 개의 무게", "20g", ["20kg", "20t", "20km"]]
      ];
      const [it, ans, wr] = items[seed % items.length];
      return {
        prompt: `'${it}'로 가장 알맞은 것은?`,
        choices: makeChoices(ans, wr),
        answer: ans,
        hint: `손에 가볍게 들리는 물건은 g(그램)을 써요!`
      };
    }
    case 12: {
      const kg = randInt(1, 5), g = randInt(1, 9) * 100;
      const ans = kg * 1000 + g;
      return {
        prompt: `${kg}kg ${g}g은 모두 몇 g일까요?`,
        choices: makeChoices(`${ans}g`, [`${kg * 100 + g}g`, `${ans + 1000}g`, `${ans - 100}g`]),
        answer: `${ans}g`,
        hint: `1kg = 1000g이에요! ${kg}000 + ${g} = ${ans}g`
      };
    }
    case 13: {
      if (seed % 2 === 0) {
        const t = randInt(2, 7);
        const ans = t * 1000;
        return {
          prompt: `${t}t(톤)은 몇 kg일까요?`,
          choices: makeChoices(`${ans}kg`, [`${t * 100}kg`, `${t * 10}kg`, `${ans + 1000}kg`]),
          answer: `${ans}kg`,
          hint: `1t = 1000kg이므로 ${t}t = ${ans}kg이에요!`
        };
      } else {
        const a = randInt(1, 3), b = randInt(1, 4), ga = randInt(2, 5) * 100, gb = randInt(1, 4) * 100;
        const ans = `${a + b}kg ${ga + gb}g`;
        return {
          prompt: `${a}kg ${ga}g + ${b}kg ${gb}g = ?`,
          choices: makeChoices(ans, [`${a + b + 1}kg ${ga + gb}g`, `${a + b}kg ${ga + gb + 100}g`, `${a + b - 1}kg ${ga + gb}g`]),
          answer: ans,
          hint: `kg끼리(${a}+${b}), g끼리(${ga}+${gb}) 더해요!`
        };
      }
    }
    case 14: {
      const items = [
        ["작은 요구르트 한 병의 양", "65mL", ["65L", "65kg", "65m"]],
        ["종이컵 한 컵 가득 물의 양", "180mL", ["180L", "180kg", "180km"]],
        ["어린이 물약 한 병의 양", "100mL", ["100L", "100t", "100cm"]]
      ];
      const [it, ans, wr] = items[seed % items.length];
      return {
        prompt: `'${it}'으로 가장 알맞은 것은?`,
        choices: makeChoices(ans, wr),
        answer: ans,
        hint: `액체의 적은 양(들이)은 mL(밀리리터)로 나타내요!`
      };
    }
    case 15: {
      const l = randInt(1, 4), ml = randInt(2, 8) * 100;
      const ans = l * 1000 + ml;
      return {
        prompt: `${l}L ${ml}mL는 모두 몇 mL일까요?`,
        choices: makeChoices(`${ans}mL`, [`${l * 100 + ml}mL`, `${ans + 1000}mL`, `${ans - 100}mL`]),
        answer: `${ans}mL`,
        hint: `1L = 1000mL! ${l * 1000} + ${ml} = ${ans}mL예요.`
      };
    }
    case 16: {
      const c500 = randInt(1, 3), c100 = randInt(2, 7);
      const ans = c500 * 500 + c100 * 100;
      return {
        prompt: `500원 동전 ${c500}개와 100원 동전 ${c100}개를 모으면 모두 얼마일까요?`,
        choices: makeChoices(`${ans}원`, [`${ans + 500}원`, `${ans - 100}원`, `${ans + 200}원`]),
        answer: `${ans}원`,
        hint: `500원 × ${c500} = ${c500 * 500}원, 100원 × ${c100} = ${c100 * 100}원 → ${ans}원!`
      };
    }
    case 17: {
      const price = pick([1200, 1500, 2300, 3400, 4100]);
      const ans = 5000 - price;
      return {
        prompt: `${price}원짜리 학용품을 사고 5000원을 냈습니다. 거스름돈은 얼마일까요?`,
        choices: makeChoices(`${ans}원`, [`${ans + 1000}원`, `${ans - 500}원`, `${ans + 500}원`]),
        answer: `${ans}원`,
        hint: `5000 - ${price} = ${ans}원이에요!`
      };
    }
    case 18: {
      const items = [
        ["수박 한 통의 무게를 잴 때 쓰는 단위", "kg", ["L", "km", "분"]],
        ["생수 큰 병에 담긴 물의 양을 잴 때 쓰는 단위", "L", ["kg", "cm", "초"]],
        ["부산에서 대전까지의 거리를 잴 때 쓰는 단위", "km", ["kg", "mL", "mm"]]
      ];
      const [it, ans, wr] = items[seed % items.length];
      return {
        prompt: `'${it}'는 무엇일까요?`,
        choices: makeChoices(ans, wr),
        answer: ans,
        hint: `무게는 kg, 물의 양(들이)은 L, 먼 거리는 km를 써요!`
      };
    }
    case 19: {
      const qs = [
        ["1m 20cm와 130cm 중에서 더 긴 것은?", "130cm", ["1m 20cm", "둘이 같다", "비교할 수 없다"], "1m 20cm = 120cm이므로 130cm가 더 길어요!"],
        ["1시간 10분과 65분 중에서 더 긴 시간은?", "1시간 10분", ["65분", "둘이 같다", "알 수 없다"], "1시간 10분 = 70분! 70분 > 65분"],
        ["2kg 300g과 2100g 중에서 더 무거운 것은?", "2kg 300g", ["2100g", "둘이 같다", "알 수 없다"], "2kg 300g = 2300g이므로 2100g보다 무거워요!"],
        ["1L 400mL와 1500mL 중에서 더 많은 양은?", "1500mL", ["1L 400mL", "둘이 같다", "알 수 없다"], "1L 400mL = 1400mL이므로 1500mL가 더 많아요!"]
      ];
      const [p, ans, wr, h] = qs[seed % qs.length];
      return { prompt: p, choices: makeChoices(ans, wr), answer: ans, hint: h };
    }
    case 20:
    default: {
      return window.generateUnitQuestion(randInt(1, 19), seed);
    }
  }
};

window.generateUnitQuestionSet = function(lessonId, count) {
  const qs = [];
  const seen = new Set();
  let tries = 0;
  while (qs.length < count && tries < 80) {
    const q = window.generateUnitQuestion(lessonId, tries);
    if (!seen.has(q.prompt) && q.choices.length === 4 && q.choices.includes(q.answer)) {
      seen.add(q.prompt);
      qs.push(q);
    }
    tries++;
  }
  while (qs.length < count) {
    qs.push(window.generateUnitQuestion(lessonId, tries++));
  }
  return qs;
};
