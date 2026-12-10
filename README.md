# パフェ精霊カフェ

5 スロットでパフェを組み立て、一匹の精霊を継続して育てるゲームです。精霊は作ったパフェの属性に合わせて性格や姿が変わり、条件を満たすと進化します。セーブデータはブラウザーの LocalStorage に保存し、UI にテスト用リセット操作を設けます。

## 開発環境

- Node.js 22 以上
- npm

```sh
npm install
npm run dev
```

`.env.example` を参考に `.env.local` を作成してください（既存の `.env.local` がある場合は上書きしません）。サーバーは `http://localhost:3000` で起動します。`GET /api/health` で状態を確認できます。OpenAI API キーはサーバー側の `.env.local` に設定し、ブラウザーへは公開しないでください。

## ディレクトリ構成

```text
src/
  domain/       ゲームルールと入力検証
  routes/       Express API ルート
  services/     AI 呼び出し、AI 採点結果の検証、売上・ランク・解放処理
  server.js     Express エントリーポイント
public/
  assets/       画像などの静的アセット
  css/          スタイル
  js/           ブラウザー側の処理と LocalStorage セーブ
prompts/
  step1-analysis.md
  step2-generation.md
  step3-evaluation.md
```

## AI ワークフロー

1. Step 1（分析 AI）は、ベース・フルーツ・クリーム・食感・トッピングの 5 食材を分析し、味のバランス・映え度・属性を JSON で返します。
2. Step 2（生成 AI）は、分析 JSON と現在の精霊データを使い、パフェの紹介文と精霊の性格・セリフ・進化段階を JSON で返します。
3. Step 3（評価 AI）は、分析・生成結果と客層・価格情報から、味の相性 40 点、コスパ 30 点、客層適合 30 点で採点し、実食レビューを JSON で返します。

Step 3 の合計点を検証した後の売上金額、ランクアップ、新食材の解放はサーバーで計算します。AI の出力だけでこれらの値を決めません。
