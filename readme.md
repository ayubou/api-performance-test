# API 負荷試験の自己学習用プロジェクト

## 概要

このプロジェクトは API 負荷試験を目的とした自己学習用プロジェクトです。

- モック API 搭載
- Artillery を使用した API 負荷試験（Artillery の結果はコンソールに出力）

## 実施手順

### 必要環境

- Node.js v22.19.0
- Npm 10.9.3

### セットアップ

```bash
# 依存関係をインストール
npm install

# モックAPI起動
npm run mock:api

# (別ターミナルで) API負荷試験実施
npm run load:test

# (任意)VU CSVデータ作成
npm run vu:create
```
