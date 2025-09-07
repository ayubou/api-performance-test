import { type UserId, isUserId } from "../types/vu";

/**
 * オブジェクトをBase64エンコード
 * @param obj UserIdオブジェクト
 * @returns Base64文字列
 */
export const objectToBase64 = (obj: UserId): string => {
  const json = JSON.stringify(obj);
  return Buffer.from(json, "utf-8").toString("base64");
};

/**
 * Base64をUserIdオブジェクトにデコード
 * @param base64 Base64
 * @returns UserIdオブジェクト
 */
export const base64ToObject = (base64: string): UserId | undefined => {
  const d: unknown = JSON.parse(
    Buffer.from(base64, "base64").toString("utf-8")
  );

  return isUserId(d) ? d : undefined;
};

/**
 * 現在日時文字列を返却
 * @returns YYYYMMDDHHmmss
 */
export const generateTimestamp = (isSeparator = false): string => {
  const d = new Date();
  const _p = <T>(d: T) => String(d).padStart(2, "0");

  const YYYY = String(d.getFullYear());
  const MM = _p(d.getMonth() + 1);
  const DD = _p(d.getDate());
  const HH = _p(d.getHours());
  const mm = _p(d.getMinutes());
  const ss = _p(d.getSeconds());

  if (isSeparator) return `${YYYY}/${MM}/${DD} ${HH}:${mm}:${ss}`;
  return `${YYYY}${MM}${DD}${HH}${mm}${ss}`;
};

/**
 * INFOログ出力
 * @param msg ログ出力メッセージ
 */
export const log = (msg: string) => {
  console.info(`${generateTimestamp(true)} [info] ${msg}`);
};
