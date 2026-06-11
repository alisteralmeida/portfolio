import type { Stat } from "@/content/site";

/** Format a stat's numeric value, e.g. 12000 → "12,000", 5.69 → "5.69". */
export function formatStatValue(value: number, decimals = 0): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Full display string for a stat: prefix + formatted value + suffix. */
export function formatStat(stat: Stat): string {
  return `${stat.prefix ?? ""}${formatStatValue(stat.value, stat.decimals ?? 0)}${stat.suffix ?? ""}`;
}
