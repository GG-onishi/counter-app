export interface SimpleCounterRow {
  id: string;
  /** ユーザーが入力したステータス名 */
  label: string;
  count: number;
}

export interface SimpleCounterPersisted {
  version: 1;
  rows: SimpleCounterRow[];
  /** 簡易カウンター画面の育成対象名 */
  pokemonName?: string;
}
