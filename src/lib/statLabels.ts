import type { StatKey } from "../types/ev";

export const STAT_LABEL_JA: Record<StatKey, string> = {
  hp: "HP",
  attack: "攻撃",
  defense: "防御",
  spAttack: "特攻",
  spDefense: "特防",
  speed: "素早さ",
};

export function formatStatList(keys: StatKey[]): string {
  return keys.map((k) => STAT_LABEL_JA[k]).join(" / ");
}
