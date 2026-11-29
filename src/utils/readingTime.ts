export function estimateReadingMinutes(markdown: string | undefined): number {
  if (!markdown) return 1;
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~\-|]/g, ' ')
    .trim();

  if (!plainText) return 1;
  const words = plainText.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatReadingTimeEs(markdown: string | undefined): string {
  const minutes = estimateReadingMinutes(markdown);
  return `${minutes} min de lectura`;
}
