# Parfait Post

スプーン、ディッシャー、トング、絞り袋を使い、材料をすくって透明なグラスに配置するパフェ制作とカフェ経営を楽しめます。完成品はAIの試食コメントを見て図鑑に登録でき、営業でお客さんの反応やSNSの口コミを集めます。制作途中の配置、営業日、資金、フォロワー、口コミ評価、設備、営業日誌はブラウザーのLocalStorageに保存されます。

## 起動

Node.js 22以上で、プロジェクトのルートから実行します。

```sh
npm install
npm start
```

`http://localhost:8080` を開きます。`.env.local` または `.env` に次の設定を置くとOpenAI APIを利用します。`.env.local` が優先されます。

```dotenv
OPENAI_API_KEY=your_api_key_here
OPENAI_MODEL=gpt-4o-mini
PORT=8080
```

## Renderへのデプロイ

RenderのWeb ServiceはプロジェクトルートをRoot Directoryに設定し、Build Commandを `npm ci`、Start Commandを `npm start` にします。ルートには `package.json`、`server.js`、`public/` が必要です。`server.js` が `process.env.PORT` を使って `0.0.0.0` で待ち受けるため、Render側で `PORT` を固定設定する必要はありません。Health Check Pathには `/api/health` を指定できます。

`OPENAI_API_KEY` と必要に応じて `OPENAI_MODEL` はRenderのEnvironment Variablesに設定してください。デプロイ対象のブランチ／コミットに、ルートの `server.js` とこの `package.json` が含まれていることを確認してください。

APIキーを設定しない場合や、営業評価AIに接続できない場合も、組み込みの評価でゲームを続けられます。AIレシピ相談室の利用には `OPENAI_API_KEY` が必要です。接続に失敗した場合は画面にエラーを表示します。

## API

- `GET /api/health` — サーバー状態
- `GET /api/game-data?day=1&totalRevenue=0` — 食材、設備、ランク、指定日の天気とトレンド、売上に応じた素材の解放状況
- `POST /api/parfait/analyze` — 制作した材料、量、配置を評価し、商品名と紹介文を提案
- `POST /api/parfait/register` — 試作材料費を確認してパフェ図鑑に登録
- `POST /api/parfait/evaluate-sale` — 完成画像、材料・配置、価格、実際の来店・購入結果を組み合わせて販売後のパフェをAI評価
- `POST /api/parfait/create` — メニュー、食材、価格を審査し、来店客数、販売個数、売上、原価、純利益、フォロワー、口コミを計算
- `POST /api/cafe/invest` — 設備投資を処理
- `POST /api/recipe-room/chat` — OpenAIでスイーツ相談に回答し、レシピ案を生成

営業結果と設備価格、素材の解放条件、試作費の計算はサーバーで行います。OpenAIには制作時の味・見た目・独創性・客層との相性の評価、営業時の完成画像と材料・配置・価格を使った見た目・色・盛り付け・味・独創性・価格品質バランスの評価、AIレシピ相談室の回答を依頼します。営業評価には画像入力対応モデルが必要です。AI相談室で保存したレシピはブラウザーのLocalStorageに残ります。

## ファイル

- `server.js` — Express API、OpenAI連携、日次の営業計算、静的ファイル配信
- `public/index.html` — カフェ経営画面と店内ステージ
- `public/style.css` — カフェUI、来店と反応のアニメーション
- `public/app.js` — 画面処理とLocalStorage保存
- `public/recipe-room.html` — 独立したAIレシピ相談室
- `public/recipe-room.css` — レシピ相談室のデザイン
- `public/recipe-room.js` — チャット表示と保存レシピ管理
