import type { GameModeId } from "../types/ev";

/** 単体上限（第三世代以降の標準） */
export const MAX_EV_PER_STAT = 252;

/** 合計上限 */
export const MAX_EV_TOTAL = 510;

/** LocalStorage / 将来PWA向けのキー */
export const STORAGE_KEY = "poke-ev-counter:v1";

export function getEvCapsForMode(_mode: GameModeId): {
  maxPerStat: number;
  maxTotal: number;
} {
  // 将来: SV等でルールが変わったらここで分岐
  return { maxPerStat: MAX_EV_PER_STAT, maxTotal: MAX_EV_TOTAL };
}
