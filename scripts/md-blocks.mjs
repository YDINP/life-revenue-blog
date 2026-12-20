// publish-wordpress.mjs 의 mdToHtml 이 처리하지 못하는 '#' 제목과 목록을 바꾸는 순수 함수.
// 입력: 빈 줄로 나눈 문단 하나(굵게·링크 치환이 끝난 상태). 출력: HTML, 해당 없으면 null.
export function mdBlock(p) {
  const out = [];
  let para = [], list = null;
  const flushPara = () => { if (para.length) out.push(`<p>${para.join('<br>')}</p>`); para = []; };
  const flushList = () => { if (list) out.push(`<${list.tag}${list.start > 1 ? ` start="${list.start}"` : ''}>${list.items.map((i) => `<li>${i}</li>`).join('')}</${list.tag}>`); list = null; };
  let hit = false;
  for (const line of p.split('\n')) {
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    const ul = line.match(/^\s*[-*]\s+(.*)$/);
    const ol = line.match(/^\s*(\d{1,2})\.\s+(.*)$/);
    if (h) {                                   // H1 은 글 제목과 겹치므로 버린다
      hit = true; flushPara(); flushList();
      if (h[1].length > 1) out.push(`<h${h[1].length}>${h[2]}</h${h[1].length}>`);
    } else if (ul || ol) {
      hit = true; flushPara();
      const tag = ul ? 'ul' : 'ol';
      if (list && list.tag !== tag) flushList();
      list ||= { tag, start: ol ? Number(ol[1]) : 1, items: [] };
      list.items.push(ul ? ul[1] : ol[2]);
    } else { flushList(); para.push(line); }
  }
  flushPara(); flushList();
  return hit ? out.join('\n') : null;
}
