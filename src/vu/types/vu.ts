// VU TYPE
export type VuType = 1 | 2;

/**
 * VuTypeの型ガード
 * @param d チェックデータ
 * @returns VuType合否
 */
export const isVuType = (d: unknown): d is VuType => {
  const n = Number(d);
  return n === 1 || n === 2;
};

export type UserId = {
  uid: string;
  vid: string;
};

const isRecord = (v: unknown): v is Record<string, unknown> => {
  return typeof v === "object" && v !== null;
};

/**
 * UserIdの型ガードチェック
 * @param v チェック対象
 * @returns UserIdチェック合否
 */
export const isUserId = (v: unknown): v is UserId => {
  return isRecord(v) && typeof v.uid === "string" && typeof v.vid === "string";
};

/**
 * UserIdの配列型ガードチェック
 * @param v チェック対象
 * @returns UserIdチェック合否
 */
export const isUserIdArray = (v: unknown): v is UserId[] => {
  return Array.isArray(v) && v.every(isUserId);
};
