/* 마크다운 본문에서 요약 글자 뽑기 — RSS 피드 · News 상세 페이지 meta description 에서 사용 */

/** 마크다운 본문 → 요약용 일반 글자 */
export function excerpt(md = '', max = 200): string {
  const text = md
    .replace(/<[^>]+>/g, ' ') // HTML (iframe 등)
    .replace(/!\[\[[^\]]*\]\]/g, ' ') // Obsidian 이미지
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // 이미지
    .replace(/^\s*\[\^[^\]]*\]\([^)]*\)\s*$/gm, ' ') // [^ 사진 출처](주소) 캡션 줄
    .replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (_, a: string, b?: string) => b ?? a.split('/').pop()!) // [[문서|글자]]
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // [글자](주소)
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-+*]\s+/gm, '') // 목록 기호
    .replace(/^\s*(?:---+|\*\*\*+)\s*$/gm, ' ')
    .replace(/[*_`>~|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > max ? `${text.slice(0, max).trim()}…` : text;
}
