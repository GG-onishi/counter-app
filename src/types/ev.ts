/** ゲーム世代・ルール差分を将来ここで切り替えやすくする */
export type GameModeId = "firered_leafgreen" | "scarlet_violet";

export const STAT_KEYS = [
  "hp",
  "attack",
  "defense",
  "spAttack",
  "spDefense",
  "speed",
] as const;

export type StatKey = (typeof STAT_KEYS)[number];

export type EVStats = Record<StatKey, number>;

export interface HuntPreset {
  id: string;
  name: string;
  stat: StatKey;
  /** 1匹あたりの努力値 */
  amount: number;
}

export interface PersistedState {
  version: 1;
  gameMode: GameModeId;
  pokemonName: string;
  ev: EVStats;
  /** プリセットID → 倒した数 */
  huntCounts: Record<string, number>;
  customPresets: HuntPreset[];
}

export type EvTemplateKind =
  | "split_252_252_6"
  | "split_252_252_4"
  | "split_252_128_128"
  | "reset_all";
