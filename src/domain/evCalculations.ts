import type { EVStats, StatKey } from "../types/ev";
import { MAX_EV_PER_STAT, MAX_EV_TOTAL } from "./evConstants";

export function getTotalEv(ev: EVStats): number {
  return (
    ev.hp +
    ev.attack +
    ev.defense +
    ev.spAttack +
    ev.spDefense +
    ev.speed
  );
}

export function getRemainingTotal(ev: EVStats, maxTotal = MAX_EV_TOTAL): number {
  return Math.max(0, maxTotal - getTotalEv(ev));
}

export function clampEvToCaps(
  ev: EVStats,
  opts?: { maxPerStat?: number; maxTotal?: number },
): EVStats {
  const maxPer = opts?.maxPerStat ?? MAX_EV_PER_STAT;
  const maxTot = opts?.maxTotal ?? MAX_EV_TOTAL;

  const next: EVStats = { ...ev };
  for (const k of Object.keys(next) as StatKey[]) {
    next[k] = Math.max(0, Math.min(maxPer, next[k]));
  }

  let total = getTotalEv(next);
  if (total <= maxTot) return next;

  // 合計超過時は多い順に減らす（読み込み復元などの安全策）
  const order = (Object.keys(next) as StatKey[]).sort(
    (a, b) => next[b] - next[a],
  );
  for (const key of order) {
    while (total > maxTot && next[key] > 0) {
      next[key] -= 1;
      total -= 1;
    }
  }
  return next;
}

/** 指定能力に delta を加算できる最大量（正の整数） */
export function maxAddDeltaForStat(
  ev: EVStats,
  stat: StatKey,
  delta: number,
  opts?: { maxPerStat?: number; maxTotal?: number },
): number {
  if (delta <= 0) return 0;
  const maxPer = opts?.maxPerStat ?? MAX_EV_PER_STAT;
  const maxTot = opts?.maxTotal ?? MAX_EV_TOTAL;
  const roomStat = maxPer - ev[stat];
  const roomTotal = maxTot - getTotalEv(ev);
  return Math.max(0, Math.min(delta, roomStat, roomTotal));
}

export function applyDeltaToStat(
  ev: EVStats,
  stat: StatKey,
  delta: number,
  opts?: { maxPerStat?: number; maxTotal?: number },
): EVStats {
  if (delta === 0) return ev;
  const maxPer = opts?.maxPerStat ?? MAX_EV_PER_STAT;
  const maxTot = opts?.maxTotal ?? MAX_EV_TOTAL;

  const next: EVStats = { ...ev };
  if (delta > 0) {
    const add = maxAddDeltaForStat(next, stat, delta, { maxPerStat: maxPer, maxTotal: maxTot });
    next[stat] += add;
    return next;
  }

  // 減算
  const sub = Math.min(-delta, next[stat]);
  next[stat] -= sub;
  return next;
}

export function canApplyTemplateAllocation(
  allocation: StatKey[],
  uniqueCount: number,
): boolean {
  const set = new Set(allocation);
  return set.size === uniqueCount;
}

/**
 * テンプレ配分を適用。allocation の順に [high, mid, low] の値を割り当て。
 */
export function applySplitTemplate(
  _ev: EVStats,
  allocation: [StatKey, StatKey, StatKey],
  parts: [number, number, number],
): EVStats {
  const next: EVStats = {
    hp: 0,
    attack: 0,
    defense: 0,
    spAttack: 0,
    spDefense: 0,
    speed: 0,
  };
  const [a, b, c] = allocation;
  next[a] = parts[0];
  next[b] = parts[1];
  next[c] = parts[2];
  return clampEvToCaps(next);
}
