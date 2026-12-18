const path = require('path');
require('dotenv').config({ path: [path.join(__dirname, '.env.local'), path.join(__dirname, '.env')] });

const express = require('express');
const { randomUUID } = require('node:crypto');
const OpenAI = require('openai');

const app = express();
const PORT = process.env.PORT || 8080;
const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const publicDir = path.join(__dirname, 'public');
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY, timeout: 30000, maxRetries: 1 })
  : null;

app.use(express.json({ limit: '4mb' }));
app.use(express.static(publicDir));

const SLOT_NAMES = { base: 'ベース', fruit: 'フルーツ', cream: 'クリーム', texture: '食感', topping: 'トッピング' };
const CATALOG = {
  base: [
    { id: 'vanilla_sponge', name: 'バニラスポンジ', flavor: 'やさしい甘さ', cost: 90, color: '#e9c99a', emoji: '🍰', craftType: 'base', unlockRevenue: 0 },
    { id: 'cocoa_biscuit', name: 'ココアビスケット', flavor: 'ほろ苦く香ばしい', cost: 100, color: '#98684f', emoji: '🍪', craftType: 'base', unlockRevenue: 0 },
    { id: 'matcha_waffle', name: '抹茶ワッフル', flavor: '香ばしくほろ苦い', cost: 130, color: '#91a777', emoji: '🧇', craftType: 'base', unlockRevenue: 10000 },
    { id: 'berry_granola', name: 'ベリーグラノーラ', flavor: '穀物の香ばしさ', cost: 150, color: '#ce8c91', emoji: '🥣', craftType: 'base', unlockRevenue: 30000 },
  ],
  fruit: [
    { id: 'strawberry', name: 'いちご', flavor: '甘酸っぱい', cost: 120, color: '#ed7180', emoji: '🍓', craftType: 'fruit', unlockRevenue: 0 },
    { id: 'banana', name: 'バナナ', flavor: 'まろやかで甘い', cost: 80, color: '#f1d46f', emoji: '🍌', craftType: 'fruit', unlockRevenue: 0 },
    { id: 'mango', name: 'マンゴー', flavor: '濃厚でトロピカル', cost: 150, color: '#f6a84e', emoji: '🥭', craftType: 'fruit', unlockRevenue: 6000 },
    { id: 'melon', name: 'メロン', flavor: 'みずみずしく上品な甘さ', cost: 145, color: '#9dbf65', emoji: '🍈', craftType: 'fruit', unlockRevenue: 0 },
    { id: 'blueberry', name: 'ブルーベリー', flavor: '甘酸っぱく香る', cost: 140, color: '#8275bd', emoji: '🫐', craftType: 'fruit', unlockRevenue: 15000 },
    { id: 'kiwi', name: 'キウイ', flavor: 'さわやかな酸味', cost: 110, color: '#8cab60', emoji: '🥝', craftType: 'fruit', unlockRevenue: 0 },
  ],
  cream: [
    { id: 'yogurt_layer', name: 'ヨーグルト', flavor: 'ほどよい酸味となめらかさ', cost: 70, color: '#fff6e7', emoji: '🥛', craftType: 'layer_cream', unlockRevenue: 0 },
    { id: 'chocolate_cream_layer', name: 'チョコクリーム', flavor: 'カカオの深いコク', cost: 95, color: '#8b5947', emoji: '🍫', craftType: 'layer_cream', unlockRevenue: 0 },
    { id: 'custard_cream', name: 'カスタードクリーム', flavor: '卵の風味とやさしい甘さ', cost: 85, color: '#e9c778', emoji: '🍮', craftType: 'layer_cream', unlockRevenue: 0 },
    { id: 'fresh_cream', name: '北海道バニラアイス', flavor: 'ミルキーで濃厚', cost: 120, color: '#fff0dd', emoji: '🍨', craftType: 'icecream', unlockRevenue: 0 },
    { id: 'chocolate_cream', name: 'ショコラアイス', flavor: 'カカオのコク', cost: 135, color: '#9e654f', emoji: '🍫', craftType: 'icecream', unlockRevenue: 0 },
    { id: 'matcha_cream', name: '抹茶アイス', flavor: 'すっきりした苦み', cost: 145, color: '#9eaf82', emoji: '🍵', craftType: 'icecream', unlockRevenue: 12000 },
    { id: 'yogurt_cream', name: 'ヨーグルトジェラート', flavor: 'さわやかな酸味', cost: 155, color: '#eee9db', emoji: '🥛', craftType: 'icecream', unlockRevenue: 25000 },
    { id: 'strawberry_cream', name: 'いちごアイス', flavor: '果実の甘酸っぱさ', cost: 140, color: '#ef9ba7', emoji: '🍓', craftType: 'icecream', unlockRevenue: 0 },
    { id: 'whipped_cream', name: 'しぼりたてホイップ', flavor: 'ふんわり軽い', cost: 65, color: '#fff8ec', emoji: '🍦', craftType: 'whipped', unlockRevenue: 0 },
  ],
  texture: [
    { id: 'cornflakes', name: 'コーンフレーク', flavor: '軽いサクサク感', cost: 45, color: '#dbad58', emoji: '🌾', craftType: 'grain', unlockRevenue: 0 },
    { id: 'cookie_crunch', name: 'クッキークランチ', flavor: '香ばしいザクザク感', cost: 65, color: '#a36c4c', emoji: '🍪', craftType: 'texture', unlockRevenue: 0 },
    { id: 'coconut', name: 'ココナッツチップ', flavor: '軽やかな香ばしさ', cost: 85, color: '#e1d3b6', emoji: '🥥', craftType: 'texture', unlockRevenue: 8000 },
    { id: 'jelly', name: 'きらきらゼリー', flavor: 'ぷるんとした食感', cost: 95, color: '#cf8fba', emoji: '🫧', craftType: 'texture', unlockRevenue: 18000 },
    { id: 'chocolate_sauce', name: 'チョコペン', flavor: 'とろけるカカオ', cost: 35, color: '#774733', emoji: '🍫', craftType: 'sauce', unlockRevenue: 0 },
    { id: 'strawberry_sauce', name: 'いちごチョコペン', flavor: 'つややかな甘酸っぱさ', cost: 35, color: '#d9546b', emoji: '🍓', craftType: 'sauce', unlockRevenue: 0 },
    { id: 'white_chocolate_sauce', name: 'ホワイトチョコペン', flavor: 'ミルキーでやさしい甘さ', cost: 35, color: '#fff3df', emoji: '🤍', craftType: 'sauce', unlockRevenue: 0 },
    { id: 'caramel_sauce', name: 'キャラメルソース', flavor: '香ばしく濃厚', cost: 38, color: '#b7793c', emoji: '🍯', craftType: 'sauce', unlockRevenue: 0 },
  ],
  topping: [
    { id: 'cherry', name: 'チェリー', flavor: '華やかな甘酸っぱさ', cost: 55, color: '#c94052', emoji: '🍒', craftType: 'garnish', unlockRevenue: 0 },
    { id: 'mint', name: 'ミント', flavor: 'すっと爽やか', cost: 35, color: '#83ad83', emoji: '🌿', craftType: 'garnish', unlockRevenue: 0 },
    { id: 'macaron', name: 'ミニマカロン', flavor: 'ほろりと甘い', cost: 100, color: '#d89dbe', emoji: '🍬', craftType: 'garnish', unlockRevenue: 10000 },
    { id: 'gold_leaf', name: '金箔', flavor: '味を変えずにきらめく', cost: 180, color: '#e5c864', emoji: '✨', craftType: 'garnish', unlockRevenue: 35000 },
    { id: 'wafer', name: 'ウエハース', flavor: '軽くて香ばしい', cost: 45, color: '#e4c18b', emoji: '🍪', craftType: 'garnish', unlockRevenue: 0 },
    { id: 'butter_cookie', name: 'ハートクッキー', flavor: '香ばしいバターの風味', cost: 50, color: '#c88c58', emoji: '🍪', craftType: 'garnish', unlockRevenue: 0 },
    { id: 'chocolate_piece', name: 'チョコレート', flavor: 'カカオの余韻', cost: 55, color: '#684436', emoji: '🍫', craftType: 'garnish', unlockRevenue: 0 },
  ],
};
const TOPPING_TYPES = new Set(['icecream', 'fruit', 'whipped', 'garnish', 'sauce']);

const RANKS = [
  { rank: 1, name: '無名の路地裏カフェ', requiredRevenue: 0 },
  { rank: 2, name: 'SNSで話題の店', requiredRevenue: 45000 },
  { rank: 3, name: '全国区の行列パティスリー', requiredRevenue: 180000 },
];
const UPGRADES = [
  { id: 'neon', name: 'ネオンサイン＆フォトスポット', detail: 'パフェの見た目評価 +12', cost: 7000, emoji: '📸' },
  { id: 'influencer', name: 'SNSインフルエンサー招待', detail: '来店客数 +1人・フォロワー獲得2倍', cost: 9500, emoji: '🤳' },
  { id: 'farm', name: '契約農園ルート', detail: '食材の仕入れ原価 15%OFF', cost: 12000, emoji: '🌱' },
];
const WEATHER = [
  { label: '晴れ', emoji: '☀️', note: 'おでかけ日和' },
  { label: 'くもり', emoji: '☁️', note: 'カフェでゆっくりしたい日' },
  { label: '小雨', emoji: '🌦️', note: '甘いものが恋しくなる日' },
  { label: '快晴', emoji: '🌞', note: '冷たいスイーツ日和' },
  { label: '雨', emoji: '🌧️', note: '近所のお客さんが多め' },
  { label: '涼しい風', emoji: '🍃', note: '散歩ついでの来店に期待' },
];
const TRENDS = [
  { tag: '#断面萌え', title: '断面萌えがトレンド！', audience: '見た目重視の学生・カメラ好き', focus: '色のコントラストと写真映え', traffic: 12, kind: 'visual' },
  { tag: '#ごほうびスイーツ', title: '給料日前、コスパ重視！', audience: '1,000円以下を探す会社員', focus: '価格に見合う満足感', traffic: 7, kind: 'value' },
  { tag: '#辛口グルメ', title: '辛口グルメ系インフルエンサー巡回中', audience: '味にうるさい食通・レビュー好き', focus: '味の完成度と素材の個性', traffic: 15, kind: 'taste' },
  { tag: '#抹茶時間', title: '濃い抹茶スイーツが話題！', audience: '抹茶好きの観光客・大人世代', focus: '抹茶の香りと上品な見た目', traffic: 10, kind: 'matcha' },
  { tag: '#ご褒美パフェ', title: '自分へのご褒美需要が上昇中', audience: '仕事帰りのサラリーマン・OL', focus: '贅沢感と味の満足度', traffic: 11, kind: 'luxury' },
  { tag: '#食感ASMR', title: 'ザクザク食感の動画が人気！', audience: '動画投稿好き・若いカップル', focus: '食感の楽しさと意外性', traffic: 9, kind: 'texture' },
  { tag: '#旬のフルーツ', title: '旬のフルーツ投稿が急増！', audience: '観光客・フルーツ好きの家族', focus: 'フルーツの彩りと季節感', traffic: 13, kind: 'fruit' },
];

function safeNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function getRank(revenue) {
  return RANKS.reduce((current, item) => revenue >= item.requiredRevenue ? item : current, RANKS[0]);
}

function getDailyBrief(day) {
  const index = (Math.max(1, Math.floor(safeNumber(day, 1))) - 1);
  const weather = WEATHER[index % WEATHER.length];
  const trend = TRENDS[index % TRENDS.length];
  return { weather, trend };
}

function getGameData(day = 1, totalRevenue = 0) {
  const revenue = Math.max(0, safeNumber(totalRevenue));
  const ingredients = Object.fromEntries(Object.entries(CATALOG).map(([slot, items]) => [slot, items.map(item => ({
    ...item,
    unlocked: revenue >= item.unlockRevenue,
  }))]));
  return { slots: SLOT_NAMES, ingredients, ranks: RANKS, upgrades: UPGRADES, dailyBrief: getDailyBrief(day), initialCash: 18000 };
}

function redactOpenAIErrorMessage(message) {
  let safeMessage = typeof message === 'string' ? message : 'Unknown OpenAI API error';
  for (const secret of [process.env.OPENAI_API_KEY, MODEL]) {
    if (secret) safeMessage = safeMessage.split(secret).join('[redacted]');
  }
  return safeMessage
    .replace(/sk-(?:proj-)?[A-Za-z0-9_-]{10,}/g, '[redacted API key]')
    .replace(/\bproj_[A-Za-z0-9]+\b/g, '[redacted project ID]')
    .slice(0, 1200);
}

function recipeRoomOpenAIErrorMessage(status) {
  if (status === 401) return 'OpenAI APIの認証に失敗しました（401）。OPENAI_API_KEYを確認してください。';
  if (status === 403) return 'OpenAI APIの利用が拒否されました（403）。設定されたモデルをこのプロジェクトで利用できるか、モデルの利用権限を確認してください。';
  if (status === 404) return 'OpenAI APIでリソースが見つかりません（404）。モデル設定を確認してください。';
  if (status === 429) return 'OpenAI APIの利用上限またはレート制限に達しました（429）。利用状況を確認してから再度お試しください。';
  if (status && status >= 500) return `OpenAI APIで一時的なエラーが発生しました（${status}）。少し待ってからもう一度お試しください。`;
  return status
    ? `OpenAI APIへのリクエストに失敗しました（HTTP ${status}）。サーバーログを確認してください。`
    : 'AIへの接続に失敗しました。サーバーログを確認してください。';
}

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/api/game-data', (req, res) => res.json(getGameData(req.query.day, req.query.totalRevenue)));
app.get('/api/workshop-data', (_req, res) => res.json(getGameData(1, Number.MAX_SAFE_INTEGER)));

app.post('/api/recipe-room/chat', async (req, res) => {
  if (!openai) {
    return res.status(503).json({ error: 'AI相談を使うには OPENAI_API_KEY の設定が必要です。' });
  }

  const suppliedMessages = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const messages = suppliedMessages
    .filter(message => message && (message.role === 'user' || message.role === 'assistant') && typeof message.content === 'string')
    .slice(-20)
    .map(message => ({ role: message.role, content: message.content.trim().slice(0, 5000) }))
    .filter(message => message.content);
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return res.status(400).json({ error: '相談内容を入力してください。' });
  }

  const systemPrompt = [
    'あなたは、親しみやすく知識豊富な日本語のスイーツ相談パティシエです。パフェに限らず、ケーキ、焼き菓子、アイス、プリン、ドリンクなど幅広く相談に答えます。',
    '材料の相性、甘さと酸味の調整、食感、盛り付け、トッピング、レシピのアレンジにも具体的に答えてください。手元の材料が少ない場合は少ない材料で作れる案を優先し、足りない材料には身近な代用品を提案します。',
    'ユーザーの質問に合わせて毎回内容を考え、会話の文脈を踏まえて簡潔で温かい日本語で返答してください。レシピを提案するときは1〜2人分を目安に、現実的な分量と作り方にしてください。',
    '回答は必ずJSONオブジェクトのみで返します。形式は {"message":"質問への返答。レシピの完成イメージもここに説明する","recipe":null または {"name":"レシピ名","imageDescription":"完成イメージ","ingredients":[{"name":"材料","amount":"分量"}],"steps":["作り方"],"tips":["おいしく作るコツ"],"variations":["おすすめのアレンジ"],"substitutions":[{"missing":"不足材料","alternatives":["代用品"]}]}} です。レシピを具体的に提案したときはrecipeを埋め、味の相談や雑談などレシピが不要な場合はrecipeをnullにします。',
    '安全に作れる提案をし、加熱が必要な工程は適切な加熱を案内してください。ユーザーがアレルギーを伝えた場合はその食材を避けてください。',
  ].join('\n');

  try {
    const completion = await openai.chat.completions.create({
      model: MODEL,
      response_format: { type: 'json_object' },
      messages: [{ role: 'system', content: systemPrompt }, ...messages],
    });
    const content = completion.choices?.[0]?.message?.content?.trim();
    if (!content) return res.status(502).json({ error: 'AIから返答がありませんでした。少し待ってからもう一度お試しください。' });

    let generated;
    try {
      generated = JSON.parse(content);
    } catch (_error) {
      generated = { message: content, recipe: null };
    }
    const cleanText = (value, maxLength) => typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
    const recipeInput = generated && typeof generated === 'object' && !Array.isArray(generated) && generated.recipe && typeof generated.recipe === 'object'
      ? generated.recipe
      : null;
    const recipe = recipeInput ? {
      name: cleanText(recipeInput.name, 100),
      imageDescription: cleanText(recipeInput.imageDescription, 500),
      ingredients: (Array.isArray(recipeInput.ingredients) ? recipeInput.ingredients : []).slice(0, 30).map(item => ({
        name: cleanText(item?.name, 100),
        amount: cleanText(item?.amount, 100),
      })).filter(item => item.name),
      steps: (Array.isArray(recipeInput.steps) ? recipeInput.steps : []).slice(0, 20).map(step => cleanText(step, 600)).filter(Boolean),
      tips: (Array.isArray(recipeInput.tips) ? recipeInput.tips : []).slice(0, 12).map(tip => cleanText(tip, 300)).filter(Boolean),
      variations: (Array.isArray(recipeInput.variations) ? recipeInput.variations : []).slice(0, 12).map(item => cleanText(item, 300)).filter(Boolean),
      substitutions: (Array.isArray(recipeInput.substitutions) ? recipeInput.substitutions : []).slice(0, 12).map(item => ({
        missing: cleanText(item?.missing, 100),
        alternatives: (Array.isArray(item?.alternatives) ? item.alternatives : []).slice(0, 8).map(value => cleanText(value, 100)).filter(Boolean),
      })).filter(item => item.missing && item.alternatives.length),
    } : null;
    const validRecipe = recipe && recipe.name && recipe.imageDescription && recipe.ingredients.length && recipe.steps.length ? recipe : null;
    const message = generated && typeof generated === 'object' && !Array.isArray(generated)
      ? cleanText(generated.message, 5000)
      : '';
    return res.json({ message: message || content.slice(0, 5000), recipe: validRecipe });
  } catch (error) {
    const upstreamStatus = Number.isInteger(error?.status) ? error.status : null;
    console.warn(`Recipe room OpenAI request failed${upstreamStatus ? ` (HTTP ${upstreamStatus})` : ''}:`, redactOpenAIErrorMessage(error?.message));
    return res.status(502).json({ error: recipeRoomOpenAIErrorMessage(upstreamStatus), upstreamStatus });
  }
});

function scoreNumber(value, fallback = 0) {
  return Math.max(0, Math.min(100, Math.round(safeNumber(value, fallback))));
}

function modelSupportsImageInput(model) {
  return /^(?:gpt-4o(?:-|$)|gpt-4\.1(?:-|$)|gpt-5(?:\.\d+)?(?:-|$)|gpt-6(?:\.\d+)?(?:-|$)|o[134](?:-|$))/i.test(model);
}

function isValidParfaitImage(value) {
  if (typeof value !== 'string' || value.length > 2_500_000) return false;
  const match = value.match(/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/);
  if (!match) return false;
  const data = Buffer.from(match[2], 'base64');
  if (!data.length || data.length > 1_800_000) return false;
  if (match[1] === 'png') return data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (match[1] === 'jpeg') return data[0] === 0xff && data[1] === 0xd8 && data.at(-2) === 0xff && data.at(-1) === 0xd9;
  return data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP';
}

function cleanEvaluationPoints(value, fallback, limit = 3) {
  const points = Array.isArray(value)
    ? value.filter(point => typeof point === 'string' && point.trim()).slice(0, limit).map(point => point.trim().slice(0, 120))
    : [];
  return points.length ? points : fallback;
}

function saleEvaluationFallback(input) {
  const quality = input.quality;
  const fallbackFairPrice = Math.max(
    input.unitCost * 1.42,
    290 + input.unitCost * .62 + quality.appearance * 1.15 + quality.completion * 1.15 + quality.flavor * .55 + Math.min(8, input.materials.length) * 12,
  );
  const fairPrice = Math.max(1, input.fairPriceYen || fallbackFairPrice);
  const priceRatio = input.priceYen / Math.max(1, fairPrice);
  let priceScore = Math.max(0, Math.min(100, Math.round(100 - Math.abs(Math.log(priceRatio)) * 43)));
  let priceJudgment = priceRatio < 0.78 ? '安すぎる' : priceRatio <= 1.35 ? '適正価格' : priceRatio <= 1.8 ? 'やや高め' : '高すぎる';
  if (input.priceYen < input.unitCost) {
    priceScore = Math.min(priceScore, 8);
    priceJudgment = '赤字価格';
  }
  const salesScore = input.visitors ? input.buyers / input.visitors * 100 : 0;
  const trafficScore = input.potentialVisitors ? Math.min(100, input.visitors / input.potentialVisitors * 100) : input.visitors ? 100 : 0;
  const unitMargin = (input.priceYen - input.unitCost) / Math.max(1, input.priceYen);
  const profitabilityScore = input.priceYen < input.unitCost
    ? Math.max(0, Math.round(35 * input.priceYen / Math.max(1, input.unitCost)))
    : Math.max(0, Math.min(100, Math.round(55 + unitMargin * 75)));
  let businessScore = Math.max(0, Math.min(100, Math.round(priceScore * .26 + trafficScore * .2 + salesScore * .18 + profitabilityScore * .36)));
  if (input.profitYen < 0) businessScore = Math.min(businessScore, 39);
  const scores = {
    appearance: scoreNumber(quality.appearance),
    colorHarmony: scoreNumber(quality.colorHarmony, quality.appearance),
    placement: scoreNumber(quality.plating),
    balance: scoreNumber(quality.balance, quality.plating),
    combination: scoreNumber(quality.flavor),
    originality: scoreNumber(quality.originality, quality.hasFlag ? 68 : 48),
    value: priceScore,
    sales: scoreNumber(salesScore),
    satisfaction: scoreNumber(quality.satisfaction),
    business: businessScore,
  };
  let total = Math.round(scores.appearance * .12 + scores.colorHarmony * .08 + scores.placement * .08 + scores.balance * .07 + scores.combination * .1 + scores.originality * .05 + scores.value * .14 + scores.sales * .1 + scores.satisfaction * .08 + scores.business * .18);
  total = Math.min(total, Math.round(48 + scores.sales * 0.52));
  if (input.profitYen < 0) total = Math.min(total, 49);
  if (!input.buyers) total = Math.min(total, 42);
  const explanation = input.priceYen < input.unitCost
    ? `販売価格が1個あたりの材料費${yenDisplay(input.unitCost)}を下回り、売れるほど赤字になります。`
    : priceJudgment === '適正価格'
      ? 'パフェの品質・ボリューム・材料費に合った価格です。'
      : priceJudgment === '安すぎる'
        ? '購入しやすい価格です。材料費と1個あたりの利益も確認しましょう。'
        : priceJudgment === 'やや高め'
          ? '品質やボリュームを価格に見合う形にすると、納得してもらいやすくなります。'
          : '品質や材料費に対して高めで、来店や購入が減る可能性があります。';
  return {
    scores,
    total,
    starRating: Math.round(total / 20 * 10) / 10,
    priceJudgment,
    explanation,
    comment: `${explanation} 来店${input.visitors}人のうち${input.buyers}人が購入しました（購入率${Math.round(salesScore)}%）。`,
    goodPoints: [scores.combination >= 65 ? '材料同士の味の相性がまとまっています。' : '材料の持ち味が評価できる組み合わせです。', scores.appearance >= 65 ? '色や盛り付けに目を引く魅力があります。' : 'パフェらしい彩りと手作り感があります。'],
    improvements: [scores.colorHarmony < 65 ? '色の明暗や反対色を足し、色の重なりに変化をつけましょう。' : '色の組み合わせをさらに整えると、写真でも魅力が伝わります。', scores.value < 65 ? '材料費と完成度を見直し、価格への納得感を高めましょう。' : 'フルーツやトッピングの位置を少し調整すると、全体がさらに引き締まります。'],
  };
}

app.post('/api/parfait/evaluate-sale', async (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const priceYen = Math.max(0, Math.floor(safeNumber(body.priceYen)));
  if (priceYen < 100 || priceYen > 10000) return res.status(400).json({ error: '販売価格を確認してください。' });
  const imageDataUrl = body.imageDataUrl;
  if (!isValidParfaitImage(imageDataUrl)) return res.status(400).json({ error: '完成画像を読み取れませんでした。完成画面からもう一度販売してください。' });
  const upgrades = Array.isArray(body.upgrades) ? body.upgrades : [];
  const materialsInput = Array.isArray(body.materials) ? body.materials.slice(0, 3000) : [];
  const catalog = new Map(Object.entries(CATALOG).flatMap(([slot, items]) => items.map(item => [item.id, { ...item, slot }])));
  const materials = materialsInput.flatMap(placement => {
    const item = placement && typeof placement === 'object' ? catalog.get(placement.id) : null;
    if (!item) return [];
    return [{
      id: item.id,
      name: item.name,
      flavor: item.flavor,
      category: SLOT_NAMES[item.slot],
      type: item.craftType,
      placement: ['layer', 'topping', 'sauce', 'cream'].includes(placement.placement) ? placement.placement : 'other',
      amount: Math.max(1, Math.min(15000, Math.floor(safeNumber(placement.amount, 1)))),
      x: Math.max(-12, Math.min(112, safeNumber(placement.x, 50))),
      y: Math.max(-70, Math.min(150, safeNumber(placement.y, 0))),
      unitCost: item.cost,
    }];
  });
  if (!materials.length) return res.status(400).json({ error: 'パフェの材料情報がありません。' });

  const visitors = Math.max(0, Math.min(30, Math.floor(safeNumber(body.visitors))));
  const potentialVisitors = Math.max(0, Math.min(30, Math.floor(safeNumber(body.potentialVisitors))));
  const buyers = Math.max(0, Math.min(visitors, Math.floor(safeNumber(body.buyers))));
  const unitCost = Math.ceil(materials.reduce((sum, item) => sum + item.unitCost * item.amount, 0) * (upgrades.includes('farm') ? 0.85 : 1));
  const revenueYen = priceYen * buyers;
  const totalCostYen = unitCost * buyers;
  const profitYen = revenueYen - totalCostYen;
  const rawQuality = body.quality && typeof body.quality === 'object' ? body.quality : {};
  const quality = {
    appearance: scoreNumber(rawQuality.appearance),
    completion: scoreNumber(rawQuality.completion),
    colorHarmony: scoreNumber(rawQuality.colorHarmony, rawQuality.appearance),
    balance: scoreNumber(rawQuality.balance, rawQuality.plating),
    flavor: scoreNumber(rawQuality.flavor),
    plating: scoreNumber(rawQuality.plating),
    originality: scoreNumber(rawQuality.originality, rawQuality.hasFlag ? 68 : 48),
    satisfaction: scoreNumber(rawQuality.satisfaction),
    hasFlag: Boolean(rawQuality.hasFlag),
  };
  const fairPriceYen = Math.max(0, Math.min(30000, Math.floor(safeNumber(body.fairPriceYen))));
  const productName = typeof body.productName === 'string' ? body.productName.trim().slice(0, 40) : '';
  const input = { productName, priceYen, fairPriceYen, unitCost, revenueYen, totalCostYen, profitYen, visitors, potentialVisitors, buyers, quality, materials };
  const fallback = saleEvaluationFallback(input);
  if (!openai) return res.json({ ...fallback, priceYen, unitCost, revenueYen, totalCostYen, profitYen, aiEnabled: false });

  if (!modelSupportsImageInput(MODEL)) {
    return res.status(503).json({ error: `設定中のモデル「${MODEL}」は画像入力に対応するモデルとして確認できません。OPENAI_MODELを画像対応モデル（例: gpt-4o-mini）に設定してください。` });
  }

  const prompt = [
    'あなたはParfait Spirit Cafeの営業評価AIです。添付された完成画像を必ず見て、材料情報、配置座標、材料費、販売価格と販売結果を組み合わせて評価してください。',
    '完成画像を見た評価では、見た目の美しさ(appearance)、色の組み合わせ(colorHarmony)、フルーツやトッピングの配置(placement)、全体のバランス(balance)、独創性(originality)を判断してください。材料名と味の特徴から味の相性(combination)、販売価格と原価・品質から価格と品質のバランス(value)を判断してください。画像に写る特徴を根拠にし、材料情報から見えない見た目を推測しないでください。',
    '実際の来店数・購入率(sales)・購入客の満足度(satisfaction)を評価してください。businessは、価格設定、来店数、購入率、1個あたりの粗利を合わせた経営評価として入力値に基づいて採点してください。総合点は商品品質だけでなく価格と経営も反映し、赤字なら49点以下、購入者が0人なら42点以下にしてください。価格が1個あたり材料費を下回る場合は、必ずpriceJudgmentを「赤字価格」にし、valueを8以下にします。',
    '良かった点(goodPoints)を2〜3件、改善点(improvements)を2〜3件、具体的で短い日本語で返してください。',
    'JSONのみで scores {appearance,colorHarmony,placement,balance,combination,originality,value,sales,satisfaction,business}（各0〜100の整数）、priceJudgment（赤字価格、安すぎる、適正価格、やや高め、高すぎるのいずれか）、explanation（価格設定の説明、120文字以内）、comment（商品品質と顧客の反応についての講評、180文字以内）、goodPoints（文字列配列）、improvements（文字列配列）を返してください。経営スコアbusinessはサーバー側で計算した値を使い、総合点もサーバー側で項目別点数から計算します。',
  ].join('\n');
  try {
    const completion = await openai.chat.completions.create({
      model: MODEL,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: prompt },
        { role: 'user', content: [
          { type: 'text', text: JSON.stringify(input) },
          { type: 'image_url', image_url: { url: imageDataUrl, detail: 'high' } },
        ] },
      ],
    });
    const content = completion.choices?.[0]?.message?.content?.trim();
    const generated = content ? JSON.parse(content) : null;
    if (!generated || typeof generated !== 'object' || Array.isArray(generated)) throw new Error('AI評価の形式を読み取れませんでした。');
    const generatedScores = generated.scores && typeof generated.scores === 'object' ? generated.scores : {};
    const scores = Object.fromEntries(Object.keys(fallback.scores).map(key => [key, scoreNumber(generatedScores[key], fallback.scores[key])]));
    scores.value = Math.min(scores.value, fallback.scores.value + 15);
    scores.sales = fallback.scores.sales;
    scores.satisfaction = fallback.scores.satisfaction;
    scores.business = fallback.scores.business;
    if (priceYen < unitCost) scores.value = Math.min(scores.value, 8);
    let total = Math.round(scores.appearance * .12 + scores.colorHarmony * .08 + scores.placement * .08 + scores.balance * .07 + scores.combination * .1 + scores.originality * .05 + scores.value * .14 + scores.sales * .1 + scores.satisfaction * .08 + scores.business * .18);
    total = Math.min(total, Math.round(48 + fallback.scores.sales * 0.52));
    if (profitYen < 0) total = Math.min(total, 49);
    if (!buyers) total = Math.min(total, 42);
    const clean = (value, limit, fallbackText) => typeof value === 'string' && value.trim() ? value.trim().slice(0, limit) : fallbackText;
    return res.json({
      scores,
      total,
      starRating: Math.round(total / 20 * 10) / 10,
      priceJudgment: fallback.priceJudgment,
      explanation: fallback.explanation,
      comment: clean(generated.comment, 180, fallback.comment),
      goodPoints: cleanEvaluationPoints(generated.goodPoints, fallback.goodPoints),
      improvements: cleanEvaluationPoints(generated.improvements, fallback.improvements),
      priceYen,
      unitCost,
      revenueYen,
      totalCostYen,
      profitYen,
      aiEnabled: true,
    });
  } catch (error) {
    const upstreamStatus = Number.isInteger(error?.status) ? error.status : null;
    console.warn(`Sale evaluation OpenAI request failed${upstreamStatus ? ` (HTTP ${upstreamStatus})` : ''}:`, redactOpenAIErrorMessage(error?.message));
    return res.status(502).json({ error: 'AI評価に接続できませんでした。基本評価を表示します。' });
  }
});

function validateRequest(body) {
  if (!body || typeof body !== 'object') throw new Error('リクエストの形式を確認してください。');
  const cafeInput = body.cafe && typeof body.cafe === 'object' ? body.cafe : {};
  const purchasedUpgrades = Array.isArray(cafeInput.upgrades)
    ? [...new Set(cafeInput.upgrades.filter(id => UPGRADES.some(item => item.id === id)))]
    : [];
  const day = Math.max(1, Math.min(9999, Math.floor(safeNumber(cafeInput.day, 1))));
  const cafe = {
    day,
    cash: Math.floor(Math.max(-10000000, Math.min(100000000, safeNumber(cafeInput.cash, 18000)))),
    totalRevenue: Math.floor(Math.max(0, safeNumber(cafeInput.totalRevenue))),
    totalServings: Math.floor(Math.max(0, safeNumber(cafeInput.totalServings))),
    totalFollowers: Math.floor(Math.max(0, Math.min(100000000, safeNumber(cafeInput.totalFollowers)))),
    reviewScoreSum: Math.max(0, safeNumber(cafeInput.reviewScoreSum)),
    reviewCount: Math.floor(Math.max(0, safeNumber(cafeInput.reviewCount))),
    upgrades: purchasedUpgrades,
    unlockedIngredients: Array.isArray(cafeInput.unlockedIngredients) ? [...new Set(cafeInput.unlockedIngredients.filter(id => Object.values(CATALOG).flat().some(item => item.id === id)))] : null,
  };
  const selected = body.slots;
  if (!selected || typeof selected !== 'object') throw new Error('5種類の食材を選んでください。');
  const ingredients = {};
  for (const slot of Object.keys(SLOT_NAMES)) {
    const item = CATALOG[slot].find(candidate => candidate.id === selected[slot]);
    if (!item) throw new Error(SLOT_NAMES[slot] + 'の食材を選び直してください。');
    const isUnlocked = cafe.unlockedIngredients ? cafe.unlockedIngredients.includes(item.id) : cafe.totalRevenue >= item.unlockRevenue;
    if (!isUnlocked) throw new Error('「' + item.name + '」を仕入れ画面で購入してください。');
    ingredients[slot] = item;
  }
  const catalogItems = Object.entries(CATALOG).flatMap(([slot, items]) => items.map(item => ({ ...item, slot })));
  const craftInput = Array.isArray(body.craftItems)
    ? body.craftItems
    : [];
  if (!craftInput.length || craftInput.length > 3000) throw new Error('グラスに材料を入れてください。');
  const craftItems = craftInput.map((placement, index) => {
    const item = placement && typeof placement === 'object' ? catalogItems.find(candidate => candidate.id === placement.id) : null;
    if (!item) throw new Error('制作中の材料を確認してください。');
    const isUnlocked = cafe.unlockedIngredients ? cafe.unlockedIngredients.includes(item.id) : cafe.totalRevenue >= item.unlockRevenue;
    if (!isUnlocked) throw new Error('「' + item.name + '」を仕入れ画面で購入してください。');
    return {
      id: item.id,
      slot: item.slot,
      x: Math.max(-12, Math.min(112, safeNumber(placement.x, 50))),
      y: Math.max(-70, Math.min(150, safeNumber(placement.y, 50))),
      amount: item.craftType === 'grain' || item.craftType === 'sauce' || item.craftType === 'whipped'
        ? Math.max(1, Math.min(5, Math.floor(safeNumber(placement.amount, 1))))
        : 1,
      index,
    };
  });
  const sauceCatalog = new Map(catalogItems.filter(item => item.craftType === 'sauce').map(item => [item.id, item]));
  const defaultSaucePaths = [
    [[17, 28], [32, 42], [48, 33], [66, 46], [83, 32]],
    [[18, 52], [34, 40], [50, 54], [67, 39], [82, 50]],
    [[19, 66], [36, 55], [51, 68], [66, 54], [81, 64]],
  ];
  const sauceInput = Array.isArray(body.sauces)
    ? body.sauces
    : craftItems.filter(placement => sauceCatalog.has(placement.id)).map(placement => ({ id: placement.id, amount: placement.amount }));
  const sauceStrokes = sauceInput.slice(0, 3000).flatMap((stroke, index) => {
    const item = stroke && sauceCatalog.get(stroke.id);
    if (!item) return [];
    const points = Array.isArray(stroke.points) ? stroke.points.slice(0, 600).filter(point => point && Number.isFinite(Number(point.x)) && Number.isFinite(Number(point.y))).map(point => ({
      x: Math.max(-12, Math.min(112, safeNumber(point.x, 50))),
      y: Math.max(-70, Math.min(150, safeNumber(point.y, 50))),
    })) : defaultSaucePaths[index % defaultSaucePaths.length].map(([x, y]) => ({ x, y }));
    if (!points.length) return [];
    const baseWidth = item.id === 'caramel_sauce' ? 3.4 : item.id === 'strawberry_sauce' ? 2.8 : 3.1;
    const width = Math.max(1.5, Math.min(8, safeNumber(stroke.width, baseWidth + Math.max(0, safeNumber(stroke.amount, 1) - 1) * .25)));
    return [{ id: item.id, width, color: item.color, points }];
  });
  const sellingPriceYen = Math.floor(safeNumber(body.sellingPriceYen, 0));
  if (sellingPriceYen < 100 || sellingPriceYen > 10000) throw new Error('販売価格は100〜10,000円で設定してください。');
  const menuName = typeof body.menuName === 'string' ? body.menuName.trim().slice(0, 40) : '';
  if (!menuName) throw new Error('メニュー名を入力してください。');
  const brief = getDailyBrief(day);
  return { ingredients, craftItems, catalogItems, sauceStrokes, sellingPriceYen, menuName, cafe, brief };
}

function craftCost(game, farmDiscount = 1) {
  const cost = game.craftItems.reduce((sum, placement) => {
    const item = game.catalogItems.find(candidate => candidate.id === placement.id);
    return sum + (item ? item.cost * placement.amount : 0);
  }, 0);
  return Math.ceil(cost * farmDiscount);
}

function yenDisplay(value) {
  return '¥' + Math.max(0, Math.floor(Number(value) || 0)).toLocaleString('ja-JP');
}

async function askJson(system, payload, fallback) {
  if (!openai) return fallback;
  try {
    const completion = await openai.chat.completions.create({
      model: MODEL,
      response_format: { type: 'json_object' },
      temperature: 0.8,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: JSON.stringify(payload) },
      ],
    });
    const content = completion.choices?.[0]?.message?.content;
    if (!content) return fallback;
    const parsed = JSON.parse(content);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : fallback;
  } catch (error) {
    console.warn('OpenAI request failed; using built-in fallback:', error.message);
    return fallback;
  }
}

function priceFairness(price, ingredientCost) {
  const ratio = price / Math.max(1, ingredientCost);
  if (ratio <= 1.8) return 96;
  if (ratio <= 2.25) return 88;
  if (ratio <= 2.8) return 75;
  if (ratio <= 3.4) return 60;
  if (ratio <= 4.2) return 44;
  if (ratio <= 5.5) return 28;
  return 14;
}

function trendFitFor(kind, ingredients) {
  const names = Object.values(ingredients).map(item => item.name).join(' ');
  if (kind === 'visual') return 58 + (ingredients.fruit.id === 'strawberry' || ingredients.fruit.id === 'mango' ? 14 : 4) + (ingredients.topping.id === 'gold_leaf' || ingredients.topping.id === 'macaron' ? 15 : 0);
  if (kind === 'value') return 48;
  if (kind === 'taste') return 54 + (ingredients.cream.id === 'yogurt_cream' || ingredients.cream.id === 'matcha_cream' ? 8 : 0);
  if (kind === 'matcha') return Math.min(96, 42 + (/抹茶/.test(names) ? 40 : 0) + (ingredients.topping.id === 'gold_leaf' ? 8 : 0));
  if (kind === 'luxury') return Math.min(96, 52 + (ingredients.fruit.id === 'mango' || ingredients.fruit.id === 'blueberry' ? 15 : 0) + (ingredients.topping.id === 'macaron' || ingredients.topping.id === 'gold_leaf' ? 15 : 0));
  if (kind === 'texture') return 53 + (ingredients.texture.id === 'cookie_crunch' || ingredients.texture.id === 'coconut' || ingredients.texture.id === 'jelly' ? 28 : 8);
  return 52 + (ingredients.fruit.id === 'strawberry' || ingredients.fruit.id === 'mango' || ingredients.fruit.id === 'blueberry' ? 27 : 8);
}

function makeFallback(game, ingredientCost) {
  const ingredients = game.ingredients;
  const crafted = game.craftItems.map(placement => game.catalogItems.find(item => item.id === placement.id)).filter(Boolean);
  const palette = new Set(crafted.map(item => item.color)).size;
  const verticalSpread = crafted.length > 1 ? Math.max(...game.craftItems.map(item => item.y)) - Math.min(...game.craftItems.map(item => item.y)) : 0;
  const visual = Math.min(100, 42 + palette * 5 + Math.min(13, Math.round(verticalSpread / 8)) + (ingredients.fruit.id !== 'banana' ? 8 : 2) + (ingredients.topping.id === 'gold_leaf' || ingredients.topping.id === 'macaron' ? 10 : 4));
  const taste = Math.min(100, 61 + (ingredients.cream.id === 'yogurt_cream' ? 8 : 4) + (ingredients.base.id === 'matcha_waffle' || ingredients.base.id === 'cocoa_biscuit' ? 7 : 2) + (ingredients.texture.id === 'cookie_crunch' || ingredients.texture.id === 'jelly' ? 8 : 3));
  const value = priceFairness(game.sellingPriceYen, ingredientCost);
  const trend = trendFitFor(game.brief.trend.kind, ingredients);
  const postIdeas = [
    { handle: '@parfait_days', text: '今日のごほうびは「' + game.menuName + '」🍓 ひとくち目から幸せ！', hashtags: [game.brief.trend.tag, '#パフェ巡り'] },
    { handle: '@tabemono_camera', text: '色の重なりがかわいすぎる…！これは撮らずにいられない📸', hashtags: ['#カフェスイーツ', '#断面萌え'] },
    { handle: '@sweets_holic', text: '味も食感も楽しい一杯。今日のカフェ時間、大当たりでした！', hashtags: ['#スイーツ好き', '#カフェ活'] },
  ];
  const total = Math.round(visual * 0.34 + taste * 0.25 + value * 0.19 + trend * 0.22);
  const posts = postIdeas.map((post, index) => ({ ...post, likes: Math.max(8, Math.round((game.cafe.totalFollowers + 35) * (0.025 + total / 2200) * (index === 0 ? 1.3 : index === 1 ? 0.86 : 0.65))) }));
  const reviewRating = Math.max(1, Math.min(5, Math.round((1 + (taste * 0.45 + value * 0.35 + trend * 0.2) * 0.04) * 10) / 10));
  return {
    scores: { visual, taste, value, trend },
    posts,
    reviewRating,
    reviewText: value < 45
      ? '見た目は素敵。少しお値段が張るので、特別な日のごほうび向けかも。'
      : taste >= 78
        ? '素材の組み合わせが絶妙で、最後まで楽しく食べられました。また来たい！'
        : '彩りがよく、カフェ時間にぴったりのパフェでした。',
    reviewSite: 'グルメノート',
  };
}

function boundedScore(value, fallback) {
  return Math.max(0, Math.min(100, Math.round(safeNumber(value, fallback))));
}

function makeAnalysisFallback(game) {
  const ingredients = game.ingredients;
  const craftedItems = game.craftItems.map(placement => game.catalogItems.find(item => item.id === placement.id)).filter(Boolean);
  const toppingPlacements = game.craftItems.filter(placement => TOPPING_TYPES.has(game.catalogItems.find(item => item.id === placement.id)?.craftType));
  const toppingAmount = Math.min(100, 18 + toppingPlacements.length * 16);
  const toppingPoints = toppingPlacements.map(placement => ({ x: safeNumber(placement.x, 50), y: safeNumber(placement.y, 0) }));
  const averageX = toppingPoints.length ? toppingPoints.reduce((sum, point) => sum + point.x, 0) / toppingPoints.length : 50;
  const averageY = toppingPoints.length ? toppingPoints.reduce((sum, point) => sum + point.y, 0) / toppingPoints.length : 0;
  const overlapPenalty = toppingPoints.length > 1
    ? toppingPoints.reduce((penalty, point, index) => penalty + toppingPoints.slice(index + 1).reduce((pairPenalty, other) => {
      const distance = Math.hypot(point.x - other.x, (point.y - other.y) * .65);
      return pairPenalty + Math.max(0, 12 - distance) * 2.5;
    }, 0), 0) / toppingPoints.length
    : 0;
  const outOfBalanceArea = toppingPoints.filter(point => point.x < 8 || point.x > 92 || point.y < -45 || point.y > 70).length;
  const placementBalance = toppingPoints.length
    ? Math.max(0, Math.min(100, Math.round(100 - Math.abs(averageX - 50) * .7 - Math.abs(averageY + 2) * .45 - overlapPenalty - outOfBalanceArea / toppingPoints.length * 24)))
    : 12;
  const names = [...new Set(craftedItems.map(item => item.name))];
  const tasteBase = Math.min(98, 58
    + (ingredients.fruit.id === 'strawberry' && ingredients.cream.id === 'fresh_cream' ? 19 : 0)
    + (ingredients.fruit.id === 'banana' && ingredients.cream.id === 'chocolate_cream' ? 16 : 0)
    + (ingredients.base.id === 'matcha_waffle' && ingredients.cream.id === 'matcha_cream' ? 12 : 0)
    + (ingredients.cream.id === 'yogurt_cream' ? 8 : 0)
    + (ingredients.texture.id === 'cookie_crunch' || ingredients.texture.id === 'jelly' ? 7 : 0));
  const craftedFruit = craftedItems.find(item => item.craftType === 'fruit');
  const craftedCream = craftedItems.find(item => ['icecream', 'layer_cream', 'whipped'].includes(item.craftType));
  const harmonyPairs = {
    strawberry: ['fresh_cream', 'strawberry_cream', 'yogurt_cream', 'custard_cream'],
    banana: ['chocolate_cream', 'chocolate_cream_layer', 'fresh_cream', 'custard_cream'],
    mango: ['fresh_cream', 'yogurt_cream'],
    melon: ['fresh_cream', 'custard_cream'],
    blueberry: ['yogurt_cream', 'fresh_cream'],
    kiwi: ['yogurt_cream', 'fresh_cream'],
  };
  const knownPair = craftedFruit && craftedCream && harmonyPairs[craftedFruit.id]?.includes(craftedCream.id);
  const mismatchedPair = craftedFruit?.id === 'kiwi' && craftedCream?.id.startsWith('chocolate_')
    || craftedFruit?.id === 'mango' && craftedCream?.id === 'matcha_cream';
  const flavorHarmony = !craftedFruit || !craftedCream ? 35 : mismatchedPair ? 25 : knownPair ? 90 : 58;
  const taste = Math.round(tasteBase * .65 + flavorHarmony * .35);
  const palette = new Set(craftedItems.map(item => item.color)).size;
  const verticalSpread = game.craftItems.length > 1
    ? Math.max(...game.craftItems.map(item => item.y)) - Math.min(...game.craftItems.map(item => item.y))
    : 0;
  const visualBase = Math.min(98, 50 + palette * 4 + Math.min(14, Math.round(verticalSpread / 8))
    + (ingredients.fruit.id === 'strawberry' || ingredients.fruit.id === 'mango' ? 9 : 0)
    + (ingredients.topping.id === 'gold_leaf' || ingredients.topping.id === 'macaron' ? 9 : 0));
  const visual = Math.round(visualBase * .55 + toppingAmount * .25 + placementBalance * .2);
  const originalityBase = Math.min(98, 54
    + (ingredients.base.id === 'matcha_waffle' || ingredients.base.id === 'berry_granola' ? 12 : 0)
    + (ingredients.texture.id === 'jelly' || ingredients.texture.id === 'coconut' ? 9 : 0)
    + (ingredients.topping.id === 'gold_leaf' || ingredients.topping.id === 'macaron' ? 10 : 0)
    + (new Set(craftedItems.map(item => item.id)).size >= 5 ? 8 : 0)
    + Math.min(12, Math.max(0, game.craftItems.length - 5) * 2));
  const originality = Math.round(originalityBase * .5 + toppingAmount * .25 + placementBalance * .25);
  const customerFitBase = Math.min(98, trendFitFor(game.brief.trend.kind, ingredients));
  const customerFit = Math.round(customerFitBase * .75 + toppingAmount * .15 + placementBalance * .1);
  const fruit = craftedItems.find(item => item.craftType === 'fruit')?.name || ingredients.fruit.name;
  const topping = craftedItems.find(item => item.craftType === 'garnish')?.name || ingredients.topping.name;
  const style = ingredients.cream.id === 'matcha_cream' ? '和み' : ingredients.cream.id === 'chocolate_cream' ? '大人' : 'ごほうび';
  return {
    productName: (fruit + 'と' + topping + 'の' + style + 'パフェ').slice(0, 40),
    description: names.join('、') + 'をひとつずつ重ね、手しごとの飾りを添えた一杯。' + game.brief.trend.focus + 'も楽しめる、今日だけのカフェスイーツです。',
    scores: { taste, visual, originality, customerFit },
  };
}

function normalizeAnalysis(generated, fallback) {
  const scores = generated.scores && typeof generated.scores === 'object' ? generated.scores : {};
  const productName = typeof generated.productName === 'string' ? generated.productName.trim().slice(0, 40) : '';
  const description = typeof generated.description === 'string' ? generated.description.trim().slice(0, 240) : '';
  return {
    productName: productName || fallback.productName,
    description: description || fallback.description,
    scores: {
      taste: Math.min(boundedScore(scores.taste, fallback.scores.taste), fallback.scores.taste + 12),
      visual: Math.min(boundedScore(scores.visual, fallback.scores.visual), fallback.scores.visual + 12),
      originality: Math.min(boundedScore(scores.originality, fallback.scores.originality), fallback.scores.originality + 12),
      customerFit: Math.min(boundedScore(scores.customerFit, fallback.scores.customerFit), fallback.scores.customerFit + 12),
    },
  };
}

function normalizePosts(value, fallback) {
  if (!Array.isArray(value)) return fallback;
  return Array.from({ length: 3 }, (_item, index) => {
    const post = value[index] && typeof value[index] === 'object' ? value[index] : fallback[index];
    const fallbackPost = fallback[index];
    const hashtags = Array.isArray(post.hashtags)
      ? post.hashtags.slice(0, 4).map(tag => String(tag).replace(/[^#\p{L}\p{N}_]/gu, '').slice(0, 24)).filter(Boolean)
      : fallbackPost.hashtags;
    return {
      handle: typeof post.handle === 'string' ? post.handle.replace(/[^@\w\p{L}\p{N}.-]/gu, '').slice(0, 24) || fallbackPost.handle : fallbackPost.handle,
      text: typeof post.text === 'string' ? post.text.trim().slice(0, 120) || fallbackPost.text : fallbackPost.text,
      likes: Math.max(0, Math.min(10000000, Math.floor(safeNumber(post.likes, fallbackPost.likes)))),
      hashtags: hashtags.length ? hashtags : fallbackPost.hashtags,
    };
  });
}

function createMoodFallback(mood, wish, catalogItems) {
  const all = new Map(catalogItems.map(item => [item.id, item]));
  const seeds = mood === 'さっぱり'
    ? ['vanilla_sponge', 'cornflakes', 'yogurt_layer', 'yogurt_cream', 'kiwi', 'blueberry', 'jelly', 'strawberry_sauce', 'mint', 'cherry']
    : mood === '甘いもの'
      ? ['cocoa_biscuit', 'cornflakes', 'chocolate_cream_layer', 'chocolate_cream', 'banana', 'fresh_cream', 'chocolate_sauce', 'cookie_crunch', 'wafer', 'chocolate_piece']
      : mood === '大人っぽい'
        ? ['matcha_waffle', 'coconut', 'yogurt_layer', 'matcha_cream', 'blueberry', 'yogurt_cream', 'chocolate_sauce', 'coconut', 'gold_leaf']
        : mood === '元気'
          ? ['berry_granola', 'cornflakes', 'yogurt_layer', 'strawberry_cream', 'mango', 'strawberry', 'strawberry_sauce', 'jelly', 'macaron', 'mint']
          : mood === '和風'
            ? ['matcha_waffle', 'cornflakes', 'custard_cream', 'matcha_cream', 'blueberry', 'kiwi', 'strawberry_sauce', 'jelly', 'gold_leaf']
            : ['vanilla_sponge', 'cornflakes', 'custard_cream', 'fresh_cream', 'strawberry', 'banana', 'strawberry_sauce', 'cookie_crunch', 'macaron', 'cherry'];
  const wishRules = [
    [/いちご|苺|ストロベリー/, 'strawberry'], [/抹茶|まっちゃ/, 'matcha_cream'], [/チョコ|ショコラ|カカオ/, 'chocolate_cream'],
    [/マンゴー|マンゴ/, 'mango'], [/バナナ/, 'banana'], [/キウイ/, 'kiwi'], [/ブルーベリー/, 'blueberry'], [/ヨーグルト|さっぱり/, 'yogurt_cream'],
    [/マカロン/, 'macaron'], [/クッキー/, 'butter_cookie'], [/金箔|きらきら|贅沢/, 'gold_leaf'],
  ];
  for (const [pattern, id] of wishRules) {
    if (pattern.test(wish) && all.has(id) && !seeds.includes(id)) seeds.splice(Math.max(2, seeds.length - 3), 0, id);
  }
  const recipeItems = seeds.map(id => {
    const item = all.get(id);
    const label = item?.craftType === 'fruit' ? 'フルーツ' : item?.craftType === 'icecream' ? 'アイス' : item?.craftType === 'whipped' ? 'ホイップ' : item?.craftType === 'garnish' ? '飾り' : item?.craftType === 'sauce' ? 'ソース' : item?.craftType === 'grain' ? 'サクサク' : item?.craftType === 'layer_cream' ? 'クリーム' : '層';
    return { ingredientId: id, amount: id === 'cornflakes' || id.endsWith('_sauce') ? 2 : 1, label };
  });
  const layers = recipeItems.filter(layer => !TOPPING_TYPES.has(all.get(layer.ingredientId)?.craftType));
  const toppings = recipeItems.filter(layer => TOPPING_TYPES.has(all.get(layer.ingredientId)?.craftType));
  const firstBySlot = {};
  recipeItems.forEach(layer => { const item = all.get(layer.ingredientId); if (item && !firstBySlot[item.slot]) firstBySlot[item.slot] = item.id; });
  const defaults = { base: 'vanilla_sponge', fruit: 'strawberry', cream: 'fresh_cream', texture: 'cookie_crunch', topping: 'cherry' };
  const namePrefix = mood === 'さっぱり' ? '風そよぐ' : mood === '大人っぽい' ? '夜カフェの' : mood === '元気' ? '陽だまり' : mood === '和風' ? '茶房の' : mood === '甘いもの' ? 'とろける' : 'ごほうび';
  const fruits = toppings.map(layer => all.get(layer.ingredientId)).filter(item => item && item.craftType === 'fruit');
  const lead = fruits[0]?.name || all.get(toppings[0]?.ingredientId)?.name || '季節の果実';
  const itemNames = recipeItems.map(layer => all.get(layer.ingredientId)?.name).filter(Boolean);
  return {
    productName: (namePrefix + lead + 'のレイヤーパフェ').slice(0, 40),
    description: '「' + mood + '」の気分に寄り添う、' + itemNames.slice(0, 4).join('・') + 'を重ねたパフェ。' + (wish ? 'ご希望の「' + wish.slice(0, 40) + '」もひとさじ添えて、' : '') + 'ひと口ごとに違う食感と味わいを楽しめます。',
    layers,
    toppings,
    slots: { ...defaults, ...firstBySlot },
  };
}

app.post('/api/parfait/idea', async (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const mood = typeof body.mood === 'string' ? body.mood.trim().slice(0, 40) || 'ごほうび気分' : 'ごほうび気分';
  const wish = typeof body.wish === 'string' ? body.wish.trim().slice(0, 120) : '';
  const catalogItems = Object.entries(CATALOG).flatMap(([slot, items]) => items.map(item => ({ ...item, slot })));
  const fallback = createMoodFallback(mood, wish, catalogItems);
  const generated = await askJson(
    'あなたは大人も楽しめるパティスリーのAIパティシエです。プレイヤーの気分と希望に合うパフェを考案してください。必ず提示されたcatalogのingredientIdだけを使います。craftTypeがbase, grain, texture, layer_creamの材料で4〜8段のlayersを作り、icecream, fruit, whipped, garnishは2〜5個のtoppingsにしてください。sauceはlayersに入れず、toppings配列にソースとして含めます。ソースは独立した曲線として描きます。各材料はingredientId, amount（1〜5の整数）, label（短い日本語）を持たせてください。気分を表す商品名（40文字以内）と上品な紹介文（180文字以内）も日本語で作ってください。JSONのみで productName, description, layers, toppings を返します。',
    { mood, wish, catalog: catalogItems.map(({ id, name, flavor, craftType, slot }) => ({ id, name, flavor, craftType, slot })) },
    fallback,
  );
  const itemById = new Map(catalogItems.map(item => [item.id, item]));
  const normalizeRecipeItem = (layer, topping) => {
    const ingredientId = typeof layer?.ingredientId === 'string' && itemById.has(layer.ingredientId) ? layer.ingredientId : '';
    if (!ingredientId) return null;
    const item = itemById.get(ingredientId);
    const isTopping = TOPPING_TYPES.has(item.craftType);
    if (isTopping !== topping) return null;
    const amount = !isTopping && ['grain', 'layer_cream'].includes(item.craftType) ? Math.max(1, Math.min(5, Math.floor(safeNumber(layer.amount, 1)))) : 1;
    return { ingredientId, amount, label: typeof layer.label === 'string' ? layer.label.trim().slice(0, 18) || item.name : item.name };
  };
  const proposedLayers = Array.isArray(generated.layers) ? generated.layers : [];
  const proposedToppings = Array.isArray(generated.toppings) ? generated.toppings : [];
  const layers = proposedLayers.map(layer => normalizeRecipeItem(layer, false)).filter(Boolean).slice(0, 12);
  const toppings = proposedToppings.map(layer => normalizeRecipeItem(layer, true)).filter(Boolean).slice(0, 12);
  const safeLayers = layers.length >= 4 ? layers : fallback.layers;
  const safeToppings = toppings.length ? toppings : fallback.toppings;
  const safeSolidToppings = safeToppings.filter(topping => itemById.get(topping.ingredientId)?.craftType !== 'sauce');
  const safeSauces = safeToppings.filter(topping => itemById.get(topping.ingredientId)?.craftType === 'sauce');
  const slots = { ...fallback.slots };
  [...safeLayers, ...safeToppings].forEach(layer => { const item = itemById.get(layer.ingredientId); if (item) slots[item.slot] = item.id; });
  const craftItems = safeLayers.map((layer, index) => {
    const item = itemById.get(layer.ingredientId);
    const position = safeLayers.length === 1 ? 50 : 86 - index * (72 / (safeLayers.length - 1));
    return { id: item.id, slot: item.slot, x: 50, y: position, amount: layer.amount };
  });
  const toppingPositions = [[50, 10], [31, 17], [69, 17], [24, 26], [76, 26], [40, 12], [60, 12], [30, 34], [70, 34]];
  const craftToppings = safeSolidToppings.map((topping, index) => {
    const item = itemById.get(topping.ingredientId);
    const [x, y] = toppingPositions[index % toppingPositions.length];
    return { id: item.id, slot: item.slot, x, y, amount: 1 };
  });
  const normalizedLayers = safeLayers.map((layer, index) => ({ ...layer, name: itemById.get(layer.ingredientId).name, slot: itemById.get(layer.ingredientId).slot, craftType: itemById.get(layer.ingredientId).craftType, fromBottom: index + 1 }));
  const normalizedToppings = safeSolidToppings.map((topping, index) => ({ ...topping, name: itemById.get(topping.ingredientId).name, slot: itemById.get(topping.ingredientId).slot, craftType: itemById.get(topping.ingredientId).craftType, x: craftToppings[index].x, y: craftToppings[index].y }));
  const sauceCurves = [
    [[15, 30], [31, 43], [48, 32], [66, 45], [84, 31]],
    [[17, 53], [34, 41], [50, 55], [67, 40], [83, 51]],
    [[18, 67], [36, 55], [51, 69], [66, 54], [82, 64]],
  ];
  const normalizedSauces = safeSauces.map((sauce, index) => {
    const item = itemById.get(sauce.ingredientId);
    return { ...sauce, id: item.id, name: item.name, slot: item.slot, craftType: item.craftType, width: item.id === 'caramel_sauce' ? 3.4 : item.id === 'strawberry_sauce' ? 2.8 : 3.1, points: sauceCurves[index % sauceCurves.length].map(([x, y]) => ({ x, y })) };
  });
  const productName = typeof generated.productName === 'string' ? generated.productName.trim().slice(0, 40) : '';
  const description = typeof generated.description === 'string' ? generated.description.trim().slice(0, 180) : '';
  res.json({
    idea: {
      name: productName || fallback.productName,
      description: description || fallback.description,
      mood,
      wish,
      layers: normalizedLayers,
      toppings: normalizedToppings,
      sauces: normalizedSauces,
      slots,
      toppingCoordinatesVersion: 2,
      craftItems: [...craftItems, ...craftToppings],
      ingredients: [...normalizedLayers.map(layer => ({ id: layer.ingredientId, name: layer.name, slot: layer.slot, role: 'layer', amount: layer.amount })), ...normalizedToppings.map(topping => ({ id: topping.ingredientId, name: topping.name, slot: topping.slot, role: 'topping', amount: 1 })), ...normalizedSauces.map(sauce => ({ id: sauce.ingredientId, name: sauce.name, slot: sauce.slot, role: 'sauce', amount: 1 }))],
    },
    aiEnabled: Boolean(openai),
  });
});

app.post('/api/parfait/analyze', async (req, res) => {
  let game;
  try {
    game = validateRequest(req.body);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
  const fallback = makeAnalysisFallback(game);
  const ingredients = game.craftItems.map(placement => {
    const item = game.catalogItems.find(candidate => candidate.id === placement.id);
    return { layer: SLOT_NAMES[placement.slot], name: item.name, flavor: item.flavor, amount: placement.amount, position: { x: placement.x, y: placement.y } };
  });
  const generated = await askJson(
    'あなたはパフェ専門店のAIパティシエです。職人がグラスの中に配置した材料一覧（配置位置と量を含む）を見て、味の相性、見た目、独創性、今日のトレンド客層への相性をそれぞれ0〜100点で評価します。層の数だけでなく、トッピングが少ないこと、飾りの偏りや重なり、材料同士の相性の悪さは該当する評価を下げてください。材料が少ないことだけで販売できないと判断せず、点数に反映します。日本語で魅力的な商品名（40文字以内）と、材料の特徴が伝わる商品紹介文（240文字以内）を考えてください。JSONのみで productName, description, scores {taste,visual,originality,customerFit} を返してください。',
    { ingredients, trend: game.brief.trend, weather: game.brief.weather },
    fallback,
  );
  res.json({ analysis: normalizeAnalysis(generated, fallback), aiEnabled: Boolean(openai) });
});

app.post('/api/parfait/register', (req, res) => {
  let game;
  try {
    game = validateRequest(req.body);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
  const farmDiscount = game.cafe.upgrades.includes('farm') ? 0.85 : 1;
  const cost = craftCost(game, farmDiscount);
  if (game.cafe.cash < cost) return res.status(400).json({ error: '試作材料費 ' + yenDisplay(cost) + ' が必要です。営業して資金を増やしてください。' });
  const fallback = makeAnalysisFallback(game);
  const analysis = normalizeAnalysis(req.body.analysis && typeof req.body.analysis === 'object' ? req.body.analysis : {}, fallback);
  const product = {
    id: randomUUID(),
    name: game.menuName,
    description: analysis.description,
    slots: Object.fromEntries(Object.entries(game.ingredients).map(([slot, item]) => [slot, item.id])),
    craftItems: game.craftItems,
    sauces: game.sauceStrokes,
    toppingCoordinatesVersion: 2,
    ingredients: game.craftItems.map(placement => {
      const item = game.catalogItems.find(candidate => candidate.id === placement.id);
      return { slot: SLOT_NAMES[placement.slot], id: item.id, name: item.name, amount: placement.amount, cost: item.cost * placement.amount };
    }),
    cost,
    price: game.sellingPriceYen,
    scores: analysis.scores,
    day: game.cafe.day,
  };
  res.json({ cash: game.cafe.cash - cost, product });
});

app.post('/api/parfait/create', async (req, res) => {
  let game;
  try {
    game = validateRequest(req.body);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }

  const ingredients = game.ingredients;
  const ingredientList = game.craftItems.map(placement => {
    const item = game.catalogItems.find(candidate => candidate.id === placement.id);
    return { slot: SLOT_NAMES[placement.slot], name: item.name, flavor: item.flavor, amount: placement.amount, position: { x: placement.x, y: placement.y }, cost: item.cost * placement.amount };
  });
  const farmDiscount = game.cafe.upgrades.includes('farm') ? 0.85 : 1;
  const ingredientCostYen = craftCost(game, farmDiscount);
  const fallback = makeFallback(game, ingredientCostYen);
  const generated = await askJson(
    'あなたはSNS時代のパフェカフェを審査するAIです。指定メニューとグラスに手作業で配置された材料を見て、見た目のSNS映え度・味の完成度・価格の納得感・今日のトレンドとの一致度を採点してください。量と配置、色の組み合わせを見た目の評価に反映します。価格が素材原価や今日の客層に対して高すぎる場合はvalueを厳しく下げ、低評価レビューや控えめな反応にしてください。トレンドと見た目が合い品質も高い場合は勢いのある投稿にしてください。JSONのみで scores {visual,taste,value,trend}、postsを3件（handle,text,likes,hashtags配列）、reviewRating（1〜5の小数）、reviewText、reviewSiteを返してください。投稿はそれぞれ違う口調の自然な日本語にします。いいね数は数値です。',
    { menuName: game.menuName, priceYen: game.sellingPriceYen, ingredientCostYen, ingredients: ingredientList, weather: game.brief.weather, trend: game.brief.trend, upgrades: game.cafe.upgrades },
    fallback,
  );

  const aiScores = generated.scores && typeof generated.scores === 'object' ? generated.scores : {};
  const fairness = priceFairness(game.sellingPriceYen, ingredientCostYen);
  const scores = {
    visual: boundedScore(aiScores.visual, fallback.scores.visual),
    taste: boundedScore(aiScores.taste, fallback.scores.taste),
    value: Math.min(
      Math.round(boundedScore(aiScores.value, fallback.scores.value) * 0.62 + fairness * 0.38),
      fairness + 12,
    ),
    trend: Math.round(boundedScore(aiScores.trend, fallback.scores.trend) * 0.8 + trendFitFor(game.brief.trend.kind, ingredients) * 0.2),
  };
  if (game.cafe.upgrades.includes('neon')) scores.visual = Math.min(100, scores.visual + 12);
  const totalScore = Math.round(scores.visual * 0.34 + scores.taste * 0.25 + scores.value * 0.19 + scores.trend * 0.22);
  const rank = getRank(game.cafe.totalRevenue);
  const baseTraffic = 12 + Math.min(36, Math.floor(Math.sqrt(game.cafe.totalFollowers) * 0.8)) + game.brief.trend.traffic + (rank.rank - 1) * 6;
  const buzzMultiplier = totalScore >= 86 ? 1.55 + (totalScore - 86) * 0.022 : 0.42 + totalScore / 100 * 1.08;
  const influencerMultiplier = game.cafe.upgrades.includes('influencer') ? 1.25 : 1;
  const customers = Math.max(4, Math.min(300, Math.round(baseTraffic * buzzMultiplier * influencerMultiplier)));
  const conversion = Math.max(0.28, Math.min(0.96, 0.32 + scores.taste * 0.0028 + scores.value * 0.0018 + scores.trend * 0.0007));
  const servings = Math.max(1, Math.min(customers, Math.round(customers * conversion)));
  const revenue = servings * game.sellingPriceYen;
  const totalCost = servings * ingredientCostYen;
  const netProfit = revenue - totalCost;
  const viral = totalScore >= 86;

  const fallbackPosts = fallback.posts.map((post, index) => ({ ...post, likes: Math.max(0, Math.round(post.likes * (servings / Math.max(1, fallback.posts.length)) * (viral ? 2.2 : 1))) }));
  const posts = normalizePosts(generated.posts, fallbackPosts);
  const likesTotal = posts.reduce((sum, post) => sum + post.likes, 0);
  const influencerReach = game.cafe.upgrades.includes('influencer') ? 1.45 : 1;
  const followerGain = Math.max(1, Math.round((servings * (0.55 + totalScore / 150) + likesTotal * 0.035) * influencerReach * (viral ? 1.8 : 1)));
  let reviewRating = Math.max(1, Math.min(5, Math.round(safeNumber(generated.reviewRating, fallback.reviewRating) * 10) / 10));
  if (scores.value < 30) reviewRating = Math.min(reviewRating, 3.0);
  else if (scores.value < 45) reviewRating = Math.min(reviewRating, 3.6);
  let reviewText = typeof generated.reviewText === 'string' ? generated.reviewText.trim().slice(0, 180) : fallback.reviewText;
  if (scores.value < 30) reviewText = '見た目は魅力的でしたが、価格の割に満足感が少なく、コスパが気になりました。';
  if (scores.value < 30 && posts[2]) posts[2].text = game.menuName + '、見た目は最高だけど値段の割に普通かな…次はもう少しお手頃だとうれしい。';
  const reviewCount = game.cafe.reviewCount + 1;
  const reviewScoreSum = game.cafe.reviewScoreSum + reviewRating;
  const overallRating = Math.round((reviewScoreSum / reviewCount) * 10) / 10;
  const sale = {
    customers,
    servings,
    priceYen: game.sellingPriceYen,
    revenue,
    ingredientCostYen,
    totalCost,
    netProfit,
    followersGained: followerGain,
    viral,
  };
  const cafe = {
    day: game.cafe.day + 1,
    cash: game.cafe.cash + netProfit,
    totalRevenue: game.cafe.totalRevenue + revenue,
    totalServings: game.cafe.totalServings + servings,
    totalFollowers: game.cafe.totalFollowers + followerGain,
    reviewScoreSum,
    reviewCount,
    overallRating,
    rank: getRank(game.cafe.totalRevenue + revenue),
    upgrades: game.cafe.upgrades,
  };

  res.json({
    day: game.cafe.day,
    menuName: game.menuName,
    weather: game.brief.weather,
    trend: game.brief.trend,
    scores: { ...scores, total: totalScore },
    posts,
    review: {
      site: typeof generated.reviewSite === 'string' ? generated.reviewSite.slice(0, 24) : fallback.reviewSite,
      rating: reviewRating,
      text: reviewText || fallback.reviewText,
    },
    sale,
    cafe,
    aiEnabled: Boolean(openai),
  });
});

app.post('/api/cafe/invest', (req, res) => {
  const input = req.body && typeof req.body === 'object' ? req.body : {};
  const id = input.id;
  const upgrade = UPGRADES.find(item => item.id === id);
  if (!upgrade) return res.status(400).json({ error: '設備が見つかりません。' });
  const cafe = input.cafe && typeof input.cafe === 'object' ? input.cafe : {};
  const upgrades = Array.isArray(cafe.upgrades) ? [...new Set(cafe.upgrades.filter(value => UPGRADES.some(item => item.id === value)))] : [];
  if (upgrades.includes(id)) return res.status(400).json({ error: 'この設備は導入済みです。' });
  const cash = Math.floor(safeNumber(cafe.cash, 0));
  if (cash < upgrade.cost) return res.status(400).json({ error: '資金が足りません。もう少し営業してみましょう。' });
  res.json({ cash: cash - upgrade.cost, upgrades: [...upgrades, id], upgrade });
});

app.use((error, _req, res, _next) => {
  console.error('Request error:', error.message);
  res.status(500).json({ error: 'サーバーで処理できませんでした。少し待ってからもう一度お試しください。' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('Parfait Cafe is listening on 0.0.0.0:' + PORT);
});
