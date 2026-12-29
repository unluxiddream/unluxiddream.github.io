/** base 경로를 붙인 내부 링크를 만듭니다. 외부 URL(http…)·data: 는 그대로 반환. */
export function withBase(path = ''): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:') || path.startsWith('mailto:')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

/** 구조화 데이터에서 「UnluXidDream」 인물을 가리키는 고유 ID (모든 페이지에서 같은 값) */
export function personId(site: URL): string {
  return `${new URL(withBase(''), site).href}#person`;
}
