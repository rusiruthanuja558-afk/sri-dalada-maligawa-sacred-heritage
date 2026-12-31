export type Language = 'en' | 'si';

export function resolveInitialLanguage(
  stored: string | null | undefined,
  search: string = ''
): Language {
  const params = new URLSearchParams(search);
  const queryLang = params.get('lang');
  if (queryLang === 'si' || queryLang === 'en') {
    return queryLang;
  }
  if (stored === 'si' || stored === 'en') {
    return stored;
  }
  return 'en';
}

export function shouldAutoStart(search: string = ''): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1' || params.get('skipIntro') === '1';
}

export function formatChapterLabel(chapterIndex: number, totalChapters: number): string {
  const safeTotal = Math.max(1, Math.floor(totalChapters));
  const safeIndex = Math.min(safeTotal, Math.max(1, Math.floor(chapterIndex)));
  return `${String(safeIndex).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
}

export function stepCircularIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((current + delta) % total + total) % total;
}

export function filterItemsByCategory<T extends { category: string }>(
  items: readonly T[],
  category: string
): T[] {
  if (!category || category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number
): number {
  const maxScroll = scrollHeight - viewportHeight;
  if (maxScroll <= 0) return 0;
  const raw = scrollY / maxScroll;
  return Math.min(1, Math.max(0, raw));
}
