import type { HuntPreset } from "../types/ev";

/** ファイアレッド等でよく使う例（サンプル） */
export const BUILT_IN_HUNT_PRESETS: HuntPreset[] = [
  { id: "builtin-koratta", name: "コラッタ", stat: "speed", amount: 1 },
  { id: "builtin-poppo", name: "ポッポ", stat: "speed", amount: 1 },
  { id: "builtin-goos", name: "ゴース", stat: "spAttack", amount: 1 },
  { id: "builtin-mankey", name: "マンキー", stat: "attack", amount: 1 },
  { id: "builtin-nazonokusa", name: "ナゾノクサ", stat: "spAttack", amount: 1 },
  { id: "builtin-digda", name: "ディグダ", stat: "speed", amount: 1 },
  { id: "builtin-isitsubute", name: "イシツブテ", stat: "defense", amount: 1 },
];
