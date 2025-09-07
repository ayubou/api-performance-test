import { vu1, vu2 } from "./user/user";
import { nanoid } from "./utils/id";
import { createReadStream, writeFileSync } from "node:fs";
import { parse, type Parser } from "csv-parse";
import {
  generateTimestamp,
  objectToBase64,
  base64ToObject,
  log,
} from "./utils/stringUtils";
import { type VuType, type UserId } from "./types/vu";

// 仮想ユーザー
export class VU {
  vu: VuType;
  mCode: string;
  ids: UserId[];
  csvPath: string = "";

  constructor(vu: VuType, mCode: string) {
    this.vu = vu;
    this.ids = this.setIds();
    this.mCode = mCode;
  }

  /**
   * IDリストを設定
   * @returns IDリスト
   */
  setIds = (): UserId[] => {
    let ids: UserId[] = [];
    switch (this.vu) {
      case 1:
        ids = vu1;
        break;
      case 2:
        ids = vu2;
        break;
    }
    return ids;
  };

  /**
   * UIDリストの作成
   * @param endId 作成終了のUID
   * @returns UIDリスト
   */
  createUids(endId: number): string[] {
    const startId = 1;

    return Array.from(
      { length: endId },
      (_, i) => `${this.mCode}${String(startId + i).padStart(2, "0")}`
    );
  }

  /**
   * VUのCSV作成
   */
  async createVuCsv() {
    log("VUのCSV作成開始 ...");
    const rows: string[] = [];
    const endId = 10;

    try {
      const uIds: undefined | string[] =
        this.vu === 2 ? this.createUids(endId) : undefined;

      const _setUid = (i: number): string =>
        this.ids.length === endId
          ? this.ids[i].uid
          : uIds?.length === endId
          ? uIds[i]
          : "";
      const _setVid = (i: number): string =>
        this.ids.length === endId ? this.ids[i].vid : nanoid();

      for (let i = 0; i < endId; i++) {
        const d = objectToBase64({
          uid: _setUid(i),
          vid: _setVid(i),
        });
        rows.push(d);
      }

      // CSV書き出し
      const csv = rows.join("\n");
      this.csvPath = `src/vu/csv/vu${this.vu}_${generateTimestamp()}.csv`;
      writeFileSync(this.csvPath, csv, "utf8");

      // 作成CSVとベースデータのIDチェック
      await this.compareIds();
    } catch (e: unknown) {
      console.error(e instanceof Error ? e.message : e);
    } finally {
      log("VUのCSV作成完了");
    }
  }

  /**
   * CSVのストリームを作成
   * @param csv CSVファイル
   * @returns CSV行を流すReadableStream（csv-parseのParser）
   */
  createCsvStream(csv: string): Parser {
    return createReadStream(csv).pipe(
      parse({
        columns: false, // 一行目をヘッダー扱いとしない
        skip_empty_lines: true, // 空行をスキップ
      })
    );
  }

  /**
   * 作成CSVとベースデータのID一致チェック
   */
  async compareIds() {
    log("作成CSVとベースデータのID一致チェック開始 ...");
    const parser = this.createCsvStream(this.csvPath);
    const result: Record<string, boolean[]> = {};

    let i = 0;
    for await (const record of parser) {
      const r: UserId | undefined = base64ToObject(record[0]);
      if (!r) continue;

      result[String(i)] = [
        this.ids[i].vid === r.vid,
        this.ids[i].uid === r.uid,
      ];

      i++;
    }

    // ログ出力
    this.compareIdsResultLog(result);

    log("チェック終了");
  }

  /**
   * 作成CSVとベースデータのID一致チェックのログ出力
   */
  compareIdsResultLog(result: Record<string, boolean[]>) {
    const hasFlase = Object.values(result).some((r) => {
      r.some((v) => v === false);
    });

    if (hasFlase) {
      for (const [key, arr] of Object.entries(result)) {
        arr.forEach((v, i) => {
          if (!v) log(`--- [${key}]: ${i === 0 ? "vid" : "uid"} 不一致`);
        });
      }
    } else {
      log("--- 全一致");
    }
  }

  /**
   * APIリクエストデータの欠損確認
   */
  async checkMissingFields() {
    // APIリクエストデータを全量指定
    const c: string[] = [];

    const csv = `src/vu/csv/vu${this.vu}.csv`;
    const parser = this.createCsvStream(csv);

    let i = 0;
    for await (const record of parser) {
      log(
        `csv行とリクエスト送信データが一致しているか:${record[0].includes(
          c[i]
        )}`
      );
      i++;
    }
  }
}
