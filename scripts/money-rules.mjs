// 주제 → 수익 요소 규칙표. money-topics.mjs(주제 발굴)와 생성기 패치(수익 블록 자동 삽입)가 같이 쓴다.
// 원본: ai-revenue-blog/tools-news/money-rules.mjs (규칙을 바꾸면 양쪽을 같이 고친다)
// 원칙
//  - 계산기 링크는 의도가 맞을 때만. slug 는 mungge.com/tools/<slug>/ 에 실제로 있는 것만(2026-12-20 사이트맵 기준).
//  - 쿠팡은 coupang:null 이 기본. 금융·세금·대출·투자 주제엔 절대 붙이지 않는다(금융상품 권유 금지, COUPANG-INTENT-AUDIT D등급).
//  - coupang 키워드는 lptag 검색 URL 로만 쓴다(딥링크 API 금지, MUNGGE-BLOG-ROADMAP).

export const SITE = 'https://mungge.com';
export const COUPANG_LPTAG = 'AF7838146';
export const coupangSearchUrl = (kw) => {
  const q = encodeURIComponent(kw);
  return `https://www.coupang.com/np/search?q=${q}&src=1139000&spec=10799999&addtag=200&ctag=${q}&lptag=${COUPANG_LPTAG}&pageType=SEARCH&pageValue=${q}`;
};
export const toolUrl = (slug) => `${SITE}/tools/${slug}/`;

export const CALCULATORS = {
  'year-end-tax-refund-calculator': '연말정산 환급금 계산기',
  'card-deduction-calculator': '신용카드 소득공제 계산기',
  'monthly-rent-tax-credit-calculator': '월세 세액공제 계산기',
  'medical-expense-tax-credit-calculator': '의료비 세액공제 계산기',
  'pension-tax-credit-calculator': '연금저축·IRP 세액공제 계산기',
  'subscription-score-calculator': '청약 가점 계산기',
  'car-tax-calculator': '자동차세 계산기',
  'freelancer-tax-calculator': '프리랜서 3.3% 계산기',
  'brokerage-fee-calculator': '부동산 중개수수료 계산기',
  'gift-tax-calculator': '증여세 계산기',
  'water-intake-calculator': '물 섭취량 계산기',
  'unemployment-benefit-calculator': '실업급여 계산기',
  'timezone-calculator': '시차 계산기',
  'sleep-calculator': '수면 시간 계산기',
  'severance-calculator': '퇴직금 계산기',
  'savings-calculator': '예적금 이자 계산기',
  'salary-calculator': '연봉 실수령액 계산기',
  'loan-calculator': '대출 이자 계산기',
  'hourly-wage-calculator': '시급·주휴수당 계산기',
  'gpa-calculator': '학점 계산기',
  'gold-price-calculator': '금 시세 계산기',
  'exchange-rate-calculator': '환율 계산기',
  'electricity-bill-calculator': '전기요금 계산기',
  'dutchpay-calculator': '더치페이 계산기',
  'discount-calculator': '할인율 계산기',
  'debt-payoff-calculator': '부채 상환 계산기',
  'dday-calculator': 'D-day 계산기',
  'compound-interest-calculator': '복리 계산기',
  'bmi-calorie-calculator': 'BMI·칼로리 계산기',
  'calorie-burn-calculator': '칼로리 소모 계산기',
  'annual-leave-calculator': '연차 계산기',
  'age-calculator': '만 나이 계산기',
  'vat-calculator': '부가세 계산기',
};

// finance:true → 쿠팡 금지. months → 시즌 가점(1~12). intent → 검색 의도 한 줄.
export const RULES = [
  { id: 'yearend', re: /연말정산|소득공제|세액공제|간소화\s*서비스|13월의\s*월급/, finance: true, months: [12, 1, 2],
    intent: '내 환급액·공제 한도 계산(정보·계산형)', calc: ['year-end-tax-refund-calculator', 'card-deduction-calculator', 'medical-expense-tax-credit-calculator'],
    title: '{PY}년 귀속 연말정산 달라진 점과 환급액 미리 계산하는 법', q: '연말정산' },
  { id: 'pension', re: /연금저축|IRP|개인형\s*퇴직연금/, finance: true, months: [11, 12],
    intent: '연말 납입 한도·세액공제액 확인', calc: ['pension-tax-credit-calculator', 'year-end-tax-refund-calculator'],
    title: '연금저축·IRP 연말 납입 전 세액공제 한도 확인', q: '연금저축 OR IRP' },
  { id: 'rent', re: /월세|전월세|임차인/, finance: true, months: [1, 2, 3],
    intent: '월세 공제·전월세 조건 확인', calc: ['monthly-rent-tax-credit-calculator', 'brokerage-fee-calculator'],
    title: '월세 세액공제 {Y} 조건과 돌려받는 금액 계산', q: '월세 세액공제 OR 월세 지원' },
  { id: 'jobless', re: /실업급여|구직급여|고용보험|퇴사|해고|희망퇴직/, finance: true, months: [1, 2, 12],
    intent: '받을 수 있는 금액·기간 계산', calc: ['unemployment-benefit-calculator', 'severance-calculator'],
    title: '실업급여 {Y} 수급 조건과 받는 금액 계산', q: '실업급여' },
  { id: 'wage', re: /최저임금|최저시급|주휴수당|시급|임금\s*인상|연봉|실수령|월급/, finance: true, months: [1, 7, 8],
    intent: '내 월급·시급 실수령액 계산', calc: ['salary-calculator', 'hourly-wage-calculator', 'annual-leave-calculator'],
    title: '{Y} 최저임금·월급 실수령액 한눈에 계산', q: '최저임금 OR 실수령액' },
  { id: 'rates', re: /기준금리|금리\s*(인하|인상|동결)|예금\s*금리|적금|파킹통장|FOMC|연준|Federal Reserve|interest rate|rate cut|rate hike/i, finance: true, months: [],
    intent: '금리 변화가 내 예적금·대출 이자에 주는 영향 계산', calc: ['savings-calculator', 'loan-calculator', 'compound-interest-calculator'],
    title: '금리 변화, 내 예적금·대출 이자는 얼마나 바뀌나', q: '기준금리 OR 예금금리' },
  { id: 'loan', re: /대출|주담대|DSR|전세대출|신용대출|가계부채/, finance: true, months: [],
    intent: '상환액·이자 비교 계산', calc: ['loan-calculator', 'debt-payoff-calculator'],
    title: '대출 이자 {Y} 바뀐 규제와 상환액 계산', q: '대출 규제 OR 주담대' },
  { id: 'fx', re: /환율|원[·\/]?달러|엔화|엔저|달러\s*강세|exchange rate|Korean won|dollar index/i, finance: true, months: [],
    intent: '환전·해외결제 금액 계산', calc: ['exchange-rate-calculator', 'timezone-calculator'],
    title: '환율 급변기 환전·해외결제 손해 줄이는 계산법', q: '환율',
    coupangIf: { re: /여행|출국|해외여행|travel/i, kw: '여행용 멀티 어댑터' } },
  { id: 'gold', re: /금값|금\s*시세|금\s*가격|gold price|bullion/i, finance: true, months: [],
    intent: '보유 금 시세 환산', calc: ['gold-price-calculator', 'exchange-rate-calculator'],
    title: '금값 사상 최고치, 돌반지 한 돈은 지금 얼마', q: '금값' },
  { id: 'realty', re: /청약|부동산|중개수수료|매매가|아파트값|집값|분양/, finance: true, months: [],
    intent: '청약 가점·중개수수료 계산', calc: ['subscription-score-calculator', 'brokerage-fee-calculator'],
    title: '청약 가점 {Y} 계산법과 당첨 가능 점수', q: '청약' },
  { id: 'gift', re: /증여|상속|세뱃돈/, finance: true, months: [1, 2],
    intent: '증여세 면제 한도 계산', calc: ['gift-tax-calculator'],
    title: '자녀 증여세 면제 한도 {Y} 정리와 계산', q: '증여세' },
  { id: 'cartax', re: /자동차세|연납|차량\s*세금/, finance: true, months: [1, 3, 6, 9],
    intent: '자동차세 연납 할인액 계산', calc: ['car-tax-calculator'],
    title: '자동차세 연납 {Y} 신청 기간과 할인액 계산', q: '자동차세 연납' },
  { id: 'freelance', re: /프리랜서|3\.3%|종합소득세|종소세|부업|N잡|사업소득/, finance: true, months: [5, 1],
    intent: '세금 떼고 남는 돈·환급 계산', calc: ['freelancer-tax-calculator', 'vat-calculator'],
    title: '프리랜서·부업 3.3% 세금, 5월에 돌려받는 법', q: '종합소득세 OR 3.3%' },
  { id: 'vat', re: /부가세|부가가치세|간이과세/, finance: true, months: [1, 7],
    intent: '부가세 신고 금액 계산', calc: ['vat-calculator'],
    title: '부가세 확정신고 {Y} 일정과 납부액 계산', q: '부가세 신고' },
  { id: 'energy', re: /전기요금|가스요금|난방비|도시가스|누진|한파|oil price|crude oil|유가(?!증권)|국제유가/i, finance: false, months: [12, 1, 2, 7, 8],
    intent: '이번 달 요금 미리 계산·절약법', calc: ['electricity-bill-calculator'],
    title: '난방비·전기요금 {Y} 인상분, 우리 집은 얼마 더 내나', q: '난방비 OR 전기요금',
    coupang: ['대기전력 차단 멀티탭', '문풍지'] },
  { id: 'diet', re: /다이어트|비만|BMI|체중|칼로리|위고비|마운자로|헬스장/, finance: false, months: [1, 3, 5, 6],
    intent: '내 적정 체중·하루 칼로리 계산', calc: ['bmi-calorie-calculator', 'calorie-burn-calculator', 'water-intake-calculator'],
    title: '새해 다이어트, BMI·하루 칼로리부터 계산하기', q: '다이어트',
    coupang: ['스마트 체중계', '폼롤러'] },
  { id: 'sleep', re: /수면|불면|잠\s*부족|멜라토닌/, finance: false, months: [],
    intent: '적정 취침·기상 시각 계산', calc: ['sleep-calculator'],
    title: '수면 주기로 계산한 최적 기상 시각', q: '수면',
    coupang: ['수면안대', '암막커튼'] },
  { id: 'cold', re: /독감|감기|미세먼지|황사|건조주의보|건조특보|동파|폭설|한파특보|cold wave|snowstorm/i, finance: false, months: [12, 1, 2, 3],
    intent: '대비 체크리스트(생활형)', calc: ['water-intake-calculator'],
    title: '한파·독감 시즌 집에서 챙길 것 체크리스트', q: '한파 OR 독감',
    coupang: ['가습기', 'KF94 마스크'] },
  { id: 'holiday', re: /설\s*연휴|설날|명절|추석|귀성|연휴/, finance: false, months: [1, 2, 9, 10],
    intent: '연휴 일정·D-day·비용 정리', calc: ['dday-calculator', 'dutchpay-calculator'],
    title: '{Y} 설 연휴 날짜·D-day와 명절 비용 나누기', q: '설 연휴',
    coupang: ['설 선물세트'] },
  { id: 'school', re: /신학기|입학|개학|새학기|수능|학점|대입/, finance: false, months: [2, 3, 11],
    intent: '준비물·학점 계산', calc: ['gpa-calculator', 'age-calculator'],
    title: '신학기 준비물 체크리스트와 학점 계산', q: '신학기',
    coupang: ['초등 책가방', '학생 스탠드'] },
  { id: 'sale', re: /할인율|세일|블랙프라이데이|해외직구|직구\s*(관세|면세)|면세\s*한도/, finance: false, months: [11, 12],
    intent: '실제 할인율·직구 총액 계산', calc: ['discount-calculator', 'exchange-rate-calculator'],
    title: '할인율·직구 관세까지 넣은 진짜 최저가 계산법', q: '해외직구 OR 블랙프라이데이' },
  { id: 'leave', re: /연차(?!총회)|연차수당|육아휴직|출산휴가/, finance: true, months: [1, 12],
    intent: '남은 연차·수당 계산', calc: ['annual-leave-calculator', 'salary-calculator'],
    title: '연차 {Y} 발생 개수와 미사용 수당 계산', q: '연차 OR 육아휴직' },
];

// 월별 시즌 캘린더(생성기·Threads 공용). 각 달 상단 고정할 계산기와 글감.
export const SEASON = {
  1: { focus: ['yearend', 'cartax', 'vat', 'diet', 'holiday'], note: '1/15 간소화 공개 · 자동차세 연납(1월) · 부가세 확정신고(1/25) · 새해 다이어트' },
  2: { focus: ['yearend', 'holiday', 'school', 'rent'], note: '설 연휴 · 연말정산 마감 · 신학기 준비 · 이사철 시작' },
  3: { focus: ['school', 'rent', 'realty', 'cartax'], note: '신학기 · 이사철 · 자동차세 연납 2차' },
  4: { focus: ['realty', 'diet'], note: '봄 이사·청약' },
  5: { focus: ['freelance', 'diet'], note: '종합소득세 신고(5월) · 근로장려금' },
  6: { focus: ['diet', 'cartax'], note: '여름 다이어트 · 자동차세 6월분' },
  7: { focus: ['energy', 'vat', 'wage'], note: '전기요금 누진 · 부가세 1기 확정 · 최저임금 결정' },
  8: { focus: ['energy', 'wage'], note: '여름 전기요금 · 휴가' },
  9: { focus: ['holiday', 'cartax'], note: '추석' },
  10: { focus: ['holiday'], note: '연휴 · 연말정산 개정 발표' },
  11: { focus: ['pension', 'sale', 'school'], note: '연금 납입 마감 전 · 블프 · 수능' },
  12: { focus: ['yearend', 'pension', 'energy', 'cold'], note: '연금 12/31 납입 마감 · 연말정산 준비 · 난방비' },
};

export function matchRules(text) {
  return RULES.filter((r) => r.re.test(text));
}

// 규칙 하나 → 글에 붙일 수익 요소 묶음(생성기 패치가 그대로 씀)
export function revenueKit(rule, text = '') {
  const calcs = (rule.calc || []).filter((s) => CALCULATORS[s]).map((s) => ({ slug: s, name: CALCULATORS[s], url: toolUrl(s) }));
  let coupang = [];
  if (!rule.finance) coupang = (rule.coupang || []).map((kw) => ({ kw, url: coupangSearchUrl(kw) }));
  if (rule.coupangIf && rule.coupangIf.re.test(text)) coupang.push({ kw: rule.coupangIf.kw, url: coupangSearchUrl(rule.coupangIf.kw) });
  const paths = ['애드센스(글 PV)'];
  if (calcs.length) paths.push(`계산기 내부링크 ${calcs.length}개 → 페이지/세션↑`);
  if (coupang.length) paths.push(`쿠팡 lptag 검색링크 ${coupang.length}개`);
  paths.push('뉴스레터 CTA(source=mg)', 'Threads 훅 → 글 유입');
  return { calcs, coupang, paths, coupangBlocked: !!rule.finance };
}

// 글 생성기용: 제목·키워드·본문으로 규칙을 고르고 수익 블록 HTML 을 만든다.
// publish-wordpress.mjs 의 mdToHtml 은 '<' 로 시작하는 문단을 원시 HTML 로 통과시키므로 <div>/<p> 로 쓴다.
// 멱등 표시: class="mg-money". 이미 있으면 다시 붙이지 않는다.
export function pickKit(...texts) {
  const text = texts.filter(Boolean).join(' ');
  // 제목·키워드(앞 두 인자)에 걸린 규칙만 쓴다. 본문은 coupangIf 판단에만 쓴다(곁다리 매칭 방지).
  const head = texts.slice(0, 2).filter(Boolean).join(' ');
  const hits = matchRules(head);
  if (!hits.length) return null;
  // 여러 규칙이 걸리면 제목에서 가장 앞에 나온 주제(«연금저축… 세액공제»는 연금)
  const pos = (r) => { const m = r.re.exec(head); return m ? m.index : Infinity; };
  const rule = [...hits].sort((x, y) => pos(x) - pos(y))[0];
  return { rule: rule.id, ...revenueKit(rule, text) };
}

const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function moneyBlockHtml(kit) {
  if (!kit) return '';
  const parts = [];
  if (kit.calcs.length) {
    parts.push(`<p class="mg-money mg-money-calc" style="margin:2rem 0 0.5rem;font-weight:700;">이 글과 함께 쓰는 계산기</p>`);
    parts.push(`<ul class="mg-money">${kit.calcs.slice(0, 3).map((c) => `<li><a href="${c.url}">${escHtml(c.name)}</a></li>`).join('')}</ul>`);
  }
  if (kit.coupang.length && !kit.coupangBlocked) {
    parts.push(`<p class="mg-money mg-money-cp" style="margin:1.5rem 0 0.5rem;font-weight:700;">관련 용품 찾아보기</p>`);
    parts.push(`<ul class="mg-money">${kit.coupang.slice(0, 2).map((c) => `<li><a href="${c.url}" target="_blank" rel="noopener sponsored nofollow">쿠팡에서 «${escHtml(c.kw)}» 검색 결과 보기</a></li>`).join('')}</ul>`);
    parts.push(`<p class="mg-money" style="font-size:0.85em;opacity:0.7;">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p>`);
  }
  // 구독 칸은 사이트 스크립트가 본문 맨 끝에 붙인다(.mg-sub). 링크 없이 그 칸을 가리키기만 한다.
  parts.push(`<p class="mg-money mg-money-nl" style="margin-top:1.5rem;">제도·요금이 바뀌면 정리해서 알려드려요. 글 아래 칸에 이메일을 남기면 뭉게 뉴스레터를 무료로 보내드려요.</p>`);
  return parts.join('\n');
}

export function appendMoneyBlock(body, kit) {
  const s = String(body ?? '');
  if (!kit || s.includes('class="mg-money')) return s;
  return `${s.replace(/\s+$/, '')}\n\n${moneyBlockHtml(kit)}\n`;
}
