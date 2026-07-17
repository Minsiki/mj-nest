export function formatNumberInput(raw: string): string {
  const digits = raw.replace(/[^0-9]/g, '');
  if (!digits) return '';
  return Number(digits).toLocaleString('ko-KR');
}

export function parseNumberInput(formatted: string): number {
  const digits = formatted.replace(/[^0-9]/g, '');
  return digits ? Number(digits) : 0;
}
