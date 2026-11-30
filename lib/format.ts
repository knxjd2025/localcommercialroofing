// Shared formatting helpers. All cost figures render through these so the
// whole site formats money and dates identically.

export function formatDate(iso: string): string {
  if (!iso) return '';
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  const date = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export function formatCurrency(value: number): string {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export function formatPerSqFt(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function formatRange(low: number, high: number, fmt: (n: number) => string = formatCurrency): string {
  return `${fmt(low)} to ${fmt(high)}`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString('en-US');
}
