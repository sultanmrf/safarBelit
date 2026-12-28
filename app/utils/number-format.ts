export function formatNumber(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return "";
  return new Intl.NumberFormat("en-US").format(value);
}

export function parseFormattedNumber(
  value: string | number | null | undefined,
): number | null {
  const raw = String(value ?? "").replace(/,/g, "").trim();
  if (raw === "") return null;
  return Number(raw);
}
