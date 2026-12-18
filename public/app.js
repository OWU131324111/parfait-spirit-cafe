(() => {
  const STORAGE_KEY = 'parfait-garden-save-v1';
  const SLOT_ORDER = ['base', 'fruit', 'cream', 'texture', 'topping'];
  const LAYER_TYPES = ['base', 'grain', 'texture', 'layer_cream'];
  const TOPPING_TYPES = ['icecream', 'fruit', 'whipped', 'garnish'];
  const SAUCE_TYPES = ['sauce'];
  const SAUCE_WIDTH_MIN = 1.5;
  const SAUCE_WIDTH_MAX = 8;
  const DECORATION_TYPES = [...TOPPING_TYPES, ...SAUCE_TYPES];
  const TOOL_CONFIG = {
    spoon: { label: '重ねる量', types: ['base', 'grain', 'texture', 'layer_cream'] },
    disher: { label: 'アイスの個数', types: ['icecream'] },
    tongs: { label: '飾り付け', types: ['fruit', 'icecream', 'whipped', 'garnish', 'sauce'] },
    piping: { label: 'ホイップの量', types: ['whipped'] },
    sauce: { label: 'ソースの量', types: ['sauce'] },
    sprinkle: { label: '飾りの個数', types: ['garnish'] },
  };
  const CRAFT_STEPS = [
    { id: 'layers', title: '材料を重ねる', tool: 'spoon', toolName: 'スプーン', types: LAYER_TYPES, instruction: '材料をタップして、グラスの底から順に層を重ねます。' },
    { id: 'icecream', title: 'アイスを絞る', tool: 'piping', toolName: 'アイスを絞る', types: ['icecream', 'whipped'], instruction: 'グラスの口から上にも、好きな形にアイスを絞れます。' },
    { id: 'toppings', title: 'トッピングを飾る', tool: 'tongs', toolName: '飾り付け', types: ['fruit', 'garnish', 'sauce'], instruction: '置いたパーツをタップして選び、そのままドラッグして位置を整えます。' },
  ];
  const CUSTOMER_TYPES = [
    { name: '学生さん', className: 'student', hair: '#6f5246', outfit: '#e9a1b1', accent: '#f5c7d2' },
    { name: '観光客', className: 'tourist', hair: '#936444', outfit: '#91b5a0', accent: '#f0cb82' },
    { name: '写真好きさん', className: 'influencer', hair: '#594c59', outfit: '#a893c9', accent: '#e8a6bd' },
    { name: '会社員さん', className: 'office', hair: '#584a48', outfit: '#7795b7', accent: '#e3c29f' },
    { name: 'スイーツ好きさん', className: 'foodie', hair: '#8b594d', outfit: '#df9b81', accent: '#f0d59c' },
    { name: 'カップル', className: 'couple', hair: '#625354', outfit: '#bd8fa9', accent: '#9cb8a0' },
    { name: '学生さん', className: 'student', hair: '#55473f', outfit: '#8daacb', accent: '#f0c6d1' },
    { name: '観光客', className: 'tourist', hair: '#765845', outfit: '#c99c68', accent: '#8eaf95' },
  ];
  const CUSTOMER_PREFERENCES = {
    student: { budget: 820, sensitivity: 1.28, appearance: 0.22, completion: 0.2, flavor: 0.25, value: 0.33, flavors: ['fruity', 'chocolate', 'rich'] },
    tourist: { budget: 1450, sensitivity: 0.78, appearance: 0.38, completion: 0.2, flavor: 0.27, value: 0.15, flavors: ['fruity', 'refreshing', 'rich'] },
    influencer: { budget: 1380, sensitivity: 0.84, appearance: 0.48, completion: 0.17, flavor: 0.22, value: 0.13, flavors: ['fruity', 'matcha', 'chocolate'] },
    office: { budget: 1080, sensitivity: 1.04, appearance: 0.18, completion: 0.28, flavor: 0.29, value: 0.25, flavors: ['rich', 'refreshing', 'chocolate'] },
    foodie: { budget: 1580, sensitivity: 0.68, appearance: 0.17, completion: 0.28, flavor: 0.39, value: 0.16, flavors: ['chocolate', 'matcha', 'refreshing'] },
    couple: { budget: 1780, sensitivity: 0.74, appearance: 0.28, completion: 0.3, flavor: 0.27, value: 0.15, flavors: ['fruity', 'rich', 'refreshing'] },
  };
  const els = Object.fromEntries([
    'metric-day', 'metric-cash', 'metric-followers', 'metric-rating', 'metric-rank', 'weather-emoji', 'weather-label', 'weather-note',
    'trend-tag', 'trend-title', 'slot-grid', 'menu-name', 'price-input', 'unit-cost', 'result-heading', 'result-context',
    'unit-price', 'unit-profit', 'preview-menu', 'cup-layers', 'preview-ingredients', 'serve-button', 'serve-caption',
    'cafe-stage', 'cafe-details', 'guest-layer', 'stage-status', 'stage-caption', 'shop-cash', 'upgrade-grid', 'result-section', 'result-overview',
    'viral-stamp', 'review-rating', 'review-stars', 'review-text', 'review-source', 'score-list', 'score-total', 'social-posts', 'ai-rating-value', 'ai-rating-stars', 'evaluation-good-points', 'evaluation-improvements',
    'next-day-copy', 'journal-section', 'journal-empty', 'journal-list', 'journal-total', 'reset-button', 'toast',
    'tasting-hint', 'tasting-result', 'ai-product-name', 'ai-description', 'ai-score-grid', 'analyze-button', 'apply-ai-name',
    'register-button', 'register-cost', 'register-caption', 'register-note', 'collection-total', 'collection-empty', 'collection-grid', 'analysis-mode',
    'preview-layer-legend', 'cup-toppings', 'sauce-strokes', 'cream-strokes', 'parfait-flag', 'parfait-flag-art', 'portion-input', 'portion-label', 'portion-value', 'craft-piece-count', 'undo-craft', 'remove-craft',
    'finish-craft-button', 'preview-status', 'active-tool-icon', 'active-tool-name', 'stage-instruction', 'selected-material', 'add-selected-material',
    'new-parfait-button', 'craft-material-list', 'craft-material-empty', 'craft-list-title', 'craft-list-order', 'craft-guide-copy',
    'material-stage-label', 'material-tray-title', 'material-tray-hint', 'previous-stage', 'stage-progress',
    'craft-editing-screen', 'flag-editor-screen', 'flag-canvas', 'flag-color', 'flag-width', 'flag-eraser', 'flag-undo', 'flag-back-button', 'place-flag-button', 'skip-flag-button', 'flag-tool-status',
    'craft-complete-screen', 'handmade-final-art', 'handmade-complete-title', 'handmade-final-layers', 'handmade-final-toppings', 'return-to-editing', 'final-save-parfait',
    'title-start-button', 'home-showcase-count', 'home-collection-count', 'showcase-display-count', 'showcase-total-count', 'showcase-empty', 'saved-empty', 'showcase-display-grid', 'saved-parfait-grid',
    'ai-maker-form', 'ai-mood', 'ai-wish', 'ai-maker-result', 'ai-product-art', 'ai-result-name', 'ai-result-description', 'ai-layer-list', 'ai-topping-list', 'ai-generate-button', 'ai-source-note', 'ai-save-parfait', 'ai-edit-recipe', 'ai-result-badge', 'handmade-name',
    'cafe-content-mount', 'equipment-shop-mount', 'collection-mount', 'ingredient-shop-grid', 'shop-cash-value', 'start-business-day', 'make-order-parfait', 'next-customer-button', 'end-business-day', 'order-queue-count', 'order-customer-art', 'order-customer-type', 'order-customer-name', 'order-request', 'order-favorites', 'order-style', 'order-budget', 'order-preference-tags', 'order-help', 'shift-summary', 'shift-summary-title', 'shift-summary-stats', 'shift-summary-copy', 'active-order-banner', 'active-order-summary', 'serve-order-button', 'sale-product-art', 'sale-product-name', 'sale-live-metrics', 'sale-live-count', 'sale-live-revenue', 'sale-live-satisfaction', 'result-product-art', 'result-parfait-name', 'result-cafe-rank', 'result-next-parfait', 'open-ai-maker', 'ai-maker-close',
  ].map(id => [id, document.getElementById(id)]));

  let gameData;
  let state;
  let toastTimer;
  let salesTimer = null;
  let sellingCustomer = null;
  let serving = false;
  let startingSale = false;
  let investing = false;
  let producing = false;
  let analyzing = false;
  let currentAnalysis = null;
  let currentAnalysisSignature = '';
  let currentScreen = 'home';
  let generatingIdea = false;
  let sauceStroke = null;
  let creamStroke = null;
  let toppingDrag = null;
  let sauceDrag = null;
  let creamDrag = null;
  let layerDrag = null;
  let selectionTapCycle = null;
  let flagStroke = null;
  let flagDrag = null;
  let flagEraseMode = false;

  const STARTER_INGREDIENTS = ['vanilla_sponge', 'cocoa_biscuit', 'strawberry', 'banana', 'melon', 'kiwi', 'yogurt_layer', 'chocolate_cream_layer', 'custard_cream', 'fresh_cream', 'chocolate_cream', 'strawberry_cream', 'whipped_cream', 'cornflakes', 'cookie_crunch', 'chocolate_sauce', 'strawberry_sauce', 'white_chocolate_sauce', 'caramel_sauce', 'cherry', 'mint', 'wafer', 'butter_cookie', 'chocolate_piece'];
  const STARTING_STOCK = 12;

  function defaultState(initialCash = 18000) {
    return {
      day: 1,
      cash: initialCash,
      totalRevenue: 0,
      totalProfit: 0,
      totalServings: 0,
      totalFollowers: 0,
      reviewScoreSum: 0,
      reviewCount: 0,
      overallRating: 0,
      upgrades: [],
      reputation: 15,
      unlockedIngredients: STARTER_INGREDIENTS.slice(),
      inventory: Object.fromEntries(STARTER_INGREDIENTS.map(id => [id, STARTING_STOCK])),
      inventoryNeedsMigration: false,
      businessDayActive: false,
      businessModelVersion: 2,
      activeProduct: null,
      customerQueue: [],
      customerIndex: 0,
      dailySales: { revenue: 0, cost: 0, profit: 0, servings: 0, satisfaction: 0, followers: 0, customers: 0 },
      currentCustomer: null,
      craftOrderCustomerId: '',
      lastSale: null,
      selections: { base: 'vanilla_sponge', fruit: 'strawberry', cream: 'fresh_cream', texture: 'cookie_crunch', topping: 'cherry' },
      craftItems: [],
      craftToppings: [],
      craftSauces: [],
      sauceBrushWidth: 3.1,
      craftPortion: 2,
      craftCreamStrokes: [],
      flagStrokes: [],
      flagPlaced: false,
      flagPosition: { x: 62, y: -1 },
      toppingCoordinatesVersion: 3,
      craftUndo: [],
      activeTool: 'spoon',
      activeItemId: '',
      craftStep: 'layers',
      handmadeStage: 'layers',
      needsLegacyCraftSplit: false,
      needsLegacySauceSplit: false,
      selectedCraftItemId: '',
      menuName: '新しいパフェ',
      sellingPriceYen: 850,
      history: [],
      products: [],
      aiMood: 'ごほうび気分',
      aiWish: '',
      aiIdea: null,
      lastSavedCraftSignature: '',
      lastResult: null,
    };
  }

  function loadState(initialCash) {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      const fresh = defaultState(initialCash);
      if (!saved || typeof saved !== 'object') return fresh;
      // Migrate the previous cafe save in place so existing LocalStorage progress remains available.
      const oldCafe = saved.cafe && typeof saved.cafe === 'object' ? saved.cafe : {};
      const hasBusinessState = Number.isFinite(Number(saved.day)) || Number.isFinite(Number(saved.cash));
      const oldRevenue = Math.max(0, Math.floor(Number(oldCafe.totalRevenue) || 0));
      const history = Array.isArray(saved.history) ? saved.history.map(item => ({
        day: Number(item.day) || 0,
        menuName: typeof item.menuName === 'string' ? item.menuName.slice(0, 40) : '今日のパフェ',
        customers: Number(item.customers) || 0,
        servings: Number(item.servings) || Number(item.sale?.customers) || 0,
        revenue: Number(item.revenue) || Number(item.sale?.revenue) || 0,
        profit: Number(item.profit) || 0,
        followersGained: Number(item.followersGained) || 0,
        score: Number(item.score) || Number(item.evaluation?.total) || 0,
        rating: Number(item.rating) || 0,
        satisfaction: Number(item.satisfaction) || 0,
        price: Math.max(0, Number(item.price ?? item.product?.price) || 0),
        potentialVisitors: Math.max(0, Math.floor(Number(item.potentialVisitors) || Number(item.customers) || 0)),
        businessScore: Math.max(0, Math.min(100, Math.floor(Number(item.businessScore) || 0))),
        businessComment: typeof item.businessComment === 'string' ? item.businessComment.slice(0, 240) : '',
        unitCost: Math.max(0, Math.floor(Number(item.unitCost) || 0)),
        fairPrice: Math.max(0, Math.floor(Number(item.fairPrice) || 0)),
        cost: Math.max(0, Number(item.cost) || 0),
        aiEvaluation: item.aiEvaluation && typeof item.aiEvaluation === 'object' ? item.aiEvaluation : null,
        aiEvaluationStatus: typeof item.aiEvaluationStatus === 'string' ? item.aiEvaluationStatus : '',
        aiEvaluationError: typeof item.aiEvaluationError === 'string' ? item.aiEvaluationError : '',
        evaluation: item.evaluation && typeof item.evaluation === 'object' ? item.evaluation : null,
        product: item.product && typeof item.product === 'object' ? item.product : null,
        viral: Boolean(item.viral),
        date: typeof item.date === 'string' ? item.date : '',
      })) : [];
      if (!history.length && saved.lastResult?.sale) {
        const previous = saved.lastResult;
        history.push({ day: 0, menuName: previous.menuName || '今日のパフェ', customers: Number(previous.sale.customers) || 0, servings: Number(previous.sale.customers) || 0, revenue: Number(previous.sale.revenue) || 0, profit: 0, score: Number(previous.evaluation?.total) || 0, date: '以前の営業' });
      }
      const selections = saved.selections && typeof saved.selections === 'object' ? saved.selections : {};
      return {
        ...fresh,
        day: Math.max(1, Math.min(9999, Math.floor(Number(saved.day) || 1))),
        cash: hasBusinessState ? Math.floor(Number(saved.cash) || 0) : initialCash + oldRevenue,
        totalRevenue: Math.max(0, Math.floor(Number(saved.totalRevenue ?? oldCafe.totalRevenue) || 0)),
        totalProfit: Math.floor(Number(saved.totalProfit) || 0),
        totalServings: Math.max(0, Math.floor(Number(saved.totalServings ?? oldCafe.totalServings) || 0)),
        totalFollowers: Math.max(0, Math.floor(Number(saved.totalFollowers) || 0)),
        reviewScoreSum: Math.max(0, Number(saved.reviewScoreSum) || 0),
        reviewCount: Math.max(0, Math.floor(Number(saved.reviewCount) || 0)),
        overallRating: Math.max(0, Number(saved.overallRating) || 0),
        upgrades: Array.isArray(saved.upgrades) ? [...new Set(saved.upgrades.filter(id => ['neon', 'influencer', 'farm'].includes(id)))] : [],
        reputation: Math.max(0, Math.min(100, Number(saved.reputation) || Math.round((Number(saved.overallRating) || 3) * 12))),
        unlockedIngredients: Array.isArray(saved.unlockedIngredients) ? [...new Set(saved.unlockedIngredients.filter(id => typeof id === 'string'))] : [],
        inventory: saved.inventory && typeof saved.inventory === 'object' ? Object.fromEntries(Object.entries(saved.inventory).filter(([, count]) => Number.isFinite(Number(count))).map(([id, count]) => [id, Math.max(0, Math.floor(Number(count)))])) : {},
        inventoryNeedsMigration: !saved.inventory || typeof saved.inventory !== 'object',
        businessDayActive: Number(saved.businessModelVersion) >= 2 && Boolean(saved.businessDayActive),
        businessModelVersion: 2,
        activeProduct: saved.activeProduct && typeof saved.activeProduct === 'object' && saved.activeProduct.name ? saved.activeProduct : null,
        customerQueue: Array.isArray(saved.customerQueue) ? saved.customerQueue.filter(customer => customer && typeof customer === 'object').slice(0, 30) : [],
        customerIndex: Math.max(0, Math.floor(Number(saved.customerIndex) || 0)),
        dailySales: saved.dailySales && typeof saved.dailySales === 'object' ? {
          revenue: Math.max(0, Math.floor(Number(saved.dailySales.revenue) || 0)),
          cost: Math.max(0, Math.floor(Number(saved.dailySales.cost) || 0)),
          profit: Math.floor(Number(saved.dailySales.profit) || 0),
          servings: Math.max(0, Math.floor(Number(saved.dailySales.servings) || 0)),
          satisfaction: Math.max(0, Number(saved.dailySales.satisfaction) || 0),
          followers: Math.max(0, Math.floor(Number(saved.dailySales.followers) || 0)),
          customers: Math.max(0, Math.floor(Number(saved.dailySales.customers) || 0)),
        } : { revenue: 0, cost: 0, profit: 0, servings: 0, satisfaction: 0, followers: 0, customers: 0 },
        currentCustomer: saved.currentCustomer && typeof saved.currentCustomer === 'object' ? saved.currentCustomer : null,
        craftOrderCustomerId: typeof saved.craftOrderCustomerId === 'string' ? saved.craftOrderCustomerId : '',
        lastSale: saved.lastSale && typeof saved.lastSale === 'object' ? saved.lastSale : null,
        selections: { ...fresh.selections, ...selections },
        craftItems: Array.isArray(saved.craftItems) ? saved.craftItems.filter(item => item && typeof item.id === 'string') : [],
        craftToppings: Array.isArray(saved.craftToppings) ? saved.craftToppings.filter(item => item && typeof item.id === 'string').map((item, index) => ({
          ...item,
          x: Math.max(-12, Math.min(112, Number.isFinite(Number(item.x)) ? Number(item.x) : defaultToppingPosition(index).x)),
          y: Number(saved.toppingCoordinatesVersion) >= 2 ? Math.max(-70, Math.min(150, Number.isFinite(Number(item.y)) ? Number(item.y) : defaultToppingPosition(index).y)) : Math.max(-70, Math.min(150, 7 + (Number(item.y) || defaultToppingPosition(index).y) * .14)),
        })) : [],
        craftSauces: Array.isArray(saved.craftSauces) ? saved.craftSauces.filter(stroke => stroke && typeof stroke.id === 'string' && Array.isArray(stroke.points)) : [],
        sauceBrushWidth: Math.max(SAUCE_WIDTH_MIN, Math.min(SAUCE_WIDTH_MAX, Number(saved.sauceBrushWidth) || fresh.sauceBrushWidth)),
        craftPortion: Math.max(1, Math.min(5, Math.floor(Number(saved.craftPortion) || fresh.craftPortion))),
        craftCreamStrokes: Array.isArray(saved.craftCreamStrokes) ? saved.craftCreamStrokes.filter(stroke => stroke && typeof stroke.id === 'string' && Array.isArray(stroke.segments)) : [],
        flagStrokes: Array.isArray(saved.flagStrokes) ? saved.flagStrokes.filter(stroke => stroke && (Array.isArray(stroke.points) || Array.isArray(stroke.segments))) : [],
        flagPlaced: Boolean(saved.flagPlaced),
        flagPosition: saved.flagPosition && typeof saved.flagPosition === 'object' ? {
          x: Math.max(0, Math.min(100, Number(saved.flagPosition.x ?? 62))),
          y: Math.max(-45, Math.min(80, Number(saved.flagPosition.y ?? -1))),
        } : { x: 62, y: -1 },
        toppingCoordinatesVersion: 3,
        needsLegacyCraftSplit: !Array.isArray(saved.craftToppings),
        needsLegacySauceSplit: Array.isArray(saved.craftItems) && saved.craftItems.some(item => typeof item?.id === 'string' && item.id.endsWith('_sauce')),
        craftUndo: Array.isArray(saved.craftUndo) ? saved.craftUndo.filter(item => Array.isArray(item) || (item && typeof item === 'object')).slice(-20) : [],
        activeTool: TOOL_CONFIG[saved.activeTool] ? saved.activeTool : fresh.activeTool,
        craftStep: ['toppings', 'icecream', 'flag'].includes(saved.handmadeStage || saved.craftStep) ? (saved.handmadeStage || saved.craftStep) : 'layers',
        handmadeStage: ['layers', 'toppings', 'icecream', 'flag', 'complete'].includes(saved.handmadeStage) ? saved.handmadeStage : (['toppings', 'icecream', 'flag', 'fruit', 'cream', 'sauce', 'topping'].includes(saved.craftStep) ? (['icecream', 'flag'].includes(saved.craftStep) ? saved.craftStep : 'toppings') : 'layers'),
        activeItemId: typeof saved.activeItemId === 'string' ? saved.activeItemId : fresh.activeItemId,
        selectedCraftItemId: typeof saved.selectedCraftItemId === 'string' ? saved.selectedCraftItemId : '',
        menuName: typeof saved.menuName === 'string' ? saved.menuName.slice(0, 40) : fresh.menuName,
        sellingPriceYen: Math.max(100, Math.min(10000, Math.floor(Number(saved.sellingPriceYen) || fresh.sellingPriceYen))),
        history,
        products: Array.isArray(saved.products) ? saved.products.filter(item => item && typeof item === 'object' && typeof item.name === 'string' && item.slots && typeof item.slots === 'object') : [],
        aiMood: typeof saved.aiMood === 'string' ? saved.aiMood.slice(0, 40) : fresh.aiMood,
        aiWish: typeof saved.aiWish === 'string' ? saved.aiWish.slice(0, 120) : '',
        aiIdea: saved.aiIdea && typeof saved.aiIdea === 'object' && Array.isArray(saved.aiIdea.craftItems) ? saved.aiIdea : null,
        lastSavedCraftSignature: typeof saved.lastSavedCraftSignature === 'string' ? saved.lastSavedCraftSignature : '',
        lastResult: saved.lastResult && typeof saved.lastResult === 'object' && (saved.lastResult.evaluation || saved.lastResult.sale?.totalCost !== undefined) ? saved.lastResult : null,
      };
    } catch (_error) {
      return defaultState(initialCash);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_error) {
      showToast('ブラウザーに保存できませんでした。ストレージ設定を確認してください。');
    }
  }

  function navigateTo(screen, options = {}) {
    const validScreens = ['home', 'sale', 'result', 'shop', 'handmade', 'showcase'];
    if (!validScreens.includes(screen)) screen = 'home';
    if (state?.businessDayActive && screen !== 'sale') screen = 'sale';
    if (screen === 'result' && !state?.lastResult) screen = 'home';
    if (screen === 'sale' && !state?.businessDayActive && state?.lastResult) screen = 'result';
    else if (screen === 'sale' && !state?.businessDayActive && !state?.activeProduct) screen = 'handmade';
    currentScreen = screen;
    document.querySelectorAll('[data-screen]').forEach(panel => { panel.hidden = panel.dataset.screen !== screen; });
    document.querySelectorAll('.top-nav [data-navigate]').forEach(button => {
      button.classList.toggle('active', button.dataset.navigate === screen);
      button.setAttribute('aria-current', button.dataset.navigate === screen ? 'page' : 'false');
    });
    if (screen === 'handmade') {
      if (els['handmade-name']) els['handmade-name'].value = els['menu-name'].value || state.menuName;
      renderSlots();
      renderPreview();
      renderBusinessOrderBanner();
    }
    if (screen === 'sale') renderBusinessScreen();
    if (screen === 'shop') { renderIngredientShop(); renderShop(); }
    if (screen === 'showcase') renderShowcase();
    if (options.updateHash !== false) {
      const nextHash = '#' + screen;
      if (location.hash !== nextHash) {
        if (options.replace) history.replaceState({ screen }, '', nextHash);
        else history.pushState({ screen }, '', nextHash);
      }
    }
    if (options.scroll !== false) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function catalogItem(id) {
    return findCatalogItem(id);
  }

  function productMethod(product) {
    if (product.method === 'AI' || product.creationMethod === 'AIパフェメーカー' || product.methodLabel === 'AIパフェメーカー') return 'AIパフェメーカー';
    return product.method || product.creationMethod || '自分で制作';
  }

  function productDate(product) {
    const dateValue = product.createdAt || product.creationDate || product.madeAt;
    if (dateValue) {
      const parsed = new Date(dateValue);
      if (!Number.isNaN(parsed.valueOf())) return new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' }).format(parsed);
    }
    return typeof product.date === 'string' && product.date ? product.date : '以前の制作';
  }

  function productIngredients(product) {
    if (Array.isArray(product.ingredients) && product.ingredients.length) {
      return [...product.ingredients.reduce((counts, ingredient) => {
        const name = ingredient.name || catalogItem(ingredient.id)?.name || '材料';
        counts.set(name, (counts.get(name) || 0) + Math.max(1, Number(ingredient.amount) || 1));
        return counts;
      }, new Map())].map(([name, amount]) => name + (amount > 1 ? ' ×' + amount : ''));
    }
    const counts = new Map();
    (product.craftItems || []).forEach(placement => {
      const item = catalogItem(placement.id);
      if (item) counts.set(item.name, (counts.get(item.name) || 0) + Math.max(1, Number(placement.amount) || 1));
    });
    return [...counts].map(([name, amount]) => name + (amount > 1 ? ' ×' + amount : ''));
  }

  function productCraftPlacements(product) {
    const placements = Array.isArray(product.craftItems) ? [...product.craftItems] : [];
    if (!placements.length && Array.isArray(product.layers) && product.layers.length) {
      const layers = product.layers.slice(0, 16);
      return layers.map((layer, index) => ({
        id: layer.ingredientId || layer.id,
        slot: layer.slot,
        x: 50,
        y: 50,
        amount: Math.max(1, Number(layer.amount) || 1),
      }));
    }
    const isAi = product.method === 'AI' || product.creationMethod === 'AIパフェメーカー' || product.methodLabel === 'AIパフェメーカー';
    if (!placements.length && !Array.isArray(product.craftItems) && !isAi && product.slots) return legacyRecipePlacements(product.slots);
    return placements;
  }

  function isToppingPlacement(placement) {
    const item = catalogItem(placement?.id);
    return Boolean(item && DECORATION_TYPES.includes(item.craftType));
  }

  function productLayerPlacements(product) {
    if (Array.isArray(product.toppings)) {
      if (Array.isArray(product.layers)) return product.layers.map(layer => ({
        id: layer.ingredientId || layer.id,
        slot: layer.slot || catalogItem(layer.ingredientId || layer.id)?.slot,
        x: Number(layer.x) || 50,
        y: Number(layer.y) || 50,
        offsetY: Number(layer.offsetY) || 0,
        amount: Math.max(1, Number(layer.amount) || 1),
      })).filter(placement => !isToppingPlacement(placement));
      return productCraftPlacements(product).filter(placement => !isToppingPlacement(placement));
    }
    return productCraftPlacements(product).filter(placement => !isToppingPlacement(placement));
  }

  function productToppingPlacements(product) {
    const placements = Array.isArray(product.toppings)
      ? product.toppings.map(topping => ({ ...topping, id: topping.ingredientId || topping.id }))
      : productCraftPlacements(product).filter(isToppingPlacement);
    return placements.filter(placement => !SAUCE_TYPES.includes(catalogItem(placement.id)?.craftType) && placement.role !== 'piped-cream').map((placement, index) => {
      const fallback = defaultToppingPosition(index);
      const x = Number(placement.x);
      const y = Number(placement.y);
      return {
        ...placement,
        slot: placement.slot || catalogItem(placement.id)?.slot,
        x: Math.max(-12, Math.min(112, Number.isFinite(x) ? x : fallback.x)),
        y: Math.max(-70, Math.min(150, Number(product.toppingCoordinatesVersion) >= 2
          ? (Number.isFinite(y) ? y : fallback.y)
          : (Number.isFinite(y) ? 7 + y * .14 : fallback.y))),
        amount: Math.max(1, Number(placement.amount) || 1),
      };
    });
  }

  function splitCraftPlacements(placements) {
    const result = { layers: [], toppings: [], sauces: [] };
    (placements || []).forEach(placement => {
      const item = catalogItem(placement.id);
      const normalized = {
        id: placement.id,
        slot: placement.slot || item?.slot,
        x: Number(placement.x) || 50,
        y: Number(placement.y) || 50,
        amount: Math.max(1, Number(placement.amount) || 1),
      };
      if (item && SAUCE_TYPES.includes(item.craftType)) result.sauces.push(defaultSauceStroke(item.id, result.sauces.length, normalized.amount));
      else (item && TOPPING_TYPES.includes(item.craftType) ? result.toppings : result.layers).push(normalized);
    });
    return result;
  }

  function sauceWidth(id) {
    return id === 'caramel_sauce' ? 3.4 : id === 'strawberry_sauce' ? 2.8 : 3.1;
  }

  function defaultSauceStroke(id, index = 0, amount = 1) {
    const paths = [
      [[17, 27], [31, 41], [47, 33], [63, 46], [82, 34]],
      [[18, 52], [34, 39], [50, 53], [67, 39], [83, 49]],
      [[20, 66], [36, 55], [50, 69], [66, 54], [81, 64]],
    ];
    return { id, width: Math.min(4.2, sauceWidth(id) + Math.max(0, Number(amount) - 1) * .25), points: paths[index % paths.length].map(([x, y]) => ({ x, y })) };
  }

  function normalizeSauceStroke(stroke) {
    const item = catalogItem(stroke?.id);
    const sourcePoints = Array.isArray(stroke?.points) ? stroke.points : [];
    const points = sourcePoints.filter(point => point && Number.isFinite(Number(point.x)) && Number.isFinite(Number(point.y)))
      .map(point => ({ x: Math.max(-12, Math.min(112, Number(point.x))), y: Math.max(-70, Math.min(150, Number(point.y))) }));
    return { id: stroke?.id || '', width: Math.max(SAUCE_WIDTH_MIN, Math.min(SAUCE_WIDTH_MAX, Number(stroke?.width) || sauceWidth(stroke?.id))), color: item?.color || '#774733', points };
  }

  function offsetStrokePoints(points, offset) {
    return points.map((point, index) => {
      const previous = points[Math.max(0, index - 1)];
      const next = points[Math.min(points.length - 1, index + 1)];
      const dx = next.x - previous.x;
      const dy = next.y - previous.y;
      const length = Math.hypot(dx, dy) || 1;
      return { x: point.x - dy / length * offset, y: point.y + dx / length * offset };
    });
  }

  function smoothSvgPath(points) {
    if (!Array.isArray(points) || !points.length) return '';
    if (points.length === 1) return `M ${points[0].x} ${points[0].y} l .01 .01`;
    return points.reduce((path, point, index, source) => {
      if (index === 0) return `M ${point.x} ${point.y}`;
      const previous = source[index - 1];
      const midX = (previous.x + point.x) / 2;
      const midY = (previous.y + point.y) / 2;
      return path + ` Q ${previous.x} ${previous.y} ${midX} ${midY}` + (index === source.length - 1 ? ` T ${point.x} ${point.y}` : '');
    }, '');
  }

  let creamGradientId = 0;
  function renderPipedCream(svg, strokes, activeStroke = null) {
    if (!svg) return;
    svg.replaceChildren();
    const drawStroke = (stroke, index, isActive = false) => {
      const item = catalogItem(stroke?.id);
      if (!item) return;
      const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      group.setAttribute('class', 'cream-stroke-group');
      group.dataset.index = String(index);
      if (!isActive && svg === els['cream-strokes'] && state.selectedCraftItemId === 'cream:' + stroke.id + ':' + index) group.classList.add('is-selected');
      const segments = Array.isArray(stroke.segments) ? stroke.segments : [];
      segments.forEach(points => {
        if (!Array.isArray(points) || points.length < 2) return;
        const d = smoothSvgPath(points);
        const width = Math.max(12, Math.min(20, Number(stroke.width) || 15));
        const gradientId = 'cream-ribbon-' + (++creamGradientId);
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        gradient.id = gradientId;
        gradient.setAttribute('gradientUnits', 'userSpaceOnUse');
        gradient.setAttribute('x1', '0');
        gradient.setAttribute('y1', '0');
        gradient.setAttribute('x2', '0');
        gradient.setAttribute('y2', '100');
        [
          ['0%', '#fffefa', '.82'],
          ['24%', item.color || '#fff1dc', '1'],
          ['68%', item.color || '#fff1dc', '1'],
          ['100%', '#735744', '.34'],
        ].forEach(([offset, color, opacity]) => {
          const stop = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
          stop.setAttribute('offset', offset);
          stop.setAttribute('stop-color', color);
          stop.setAttribute('stop-opacity', opacity);
          gradient.append(stop);
        });
        defs.append(gradient);
        group.append(defs);
        const path = (className, color, lineWidth, opacity = 1) => {
          const node = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          node.setAttribute('d', d);
          node.setAttribute('fill', 'none');
          node.setAttribute('stroke', color);
          node.setAttribute('stroke-width', String(lineWidth));
          node.setAttribute('stroke-linecap', 'round');
          node.setAttribute('stroke-linejoin', 'round');
          node.setAttribute('opacity', String(opacity));
          node.setAttribute('class', className);
          node.setAttribute('pointer-events', 'none');
          return node;
        };
        if (group.classList.contains('is-selected')) group.append(path('cream-selection-outline', '#b96672', width + 5, .84));
        group.append(path('cream-shadow', 'rgba(77,48,39,.22)', width + 3, .82));
        group.append(path('cream-edge', 'rgba(125,91,68,.2)', width + .8, .88));
        group.append(path('cream-body', 'url(#' + gradientId + ')', width));
        const flute = (offset, color, fluteWidth) => {
          const flutePath = path('cream-flute', color, fluteWidth, 1);
          flutePath.setAttribute('d', smoothSvgPath(offsetStrokePoints(points, offset)));
          group.append(flutePath);
        };
        flute(-width * .27, 'rgba(255,255,255,.72)', Math.max(1, width * .1));
        flute(width * .26, 'rgba(105,69,53,.3)', Math.max(1, width * .11));
        flute(-width * .04, 'rgba(255,255,255,.26)', Math.max(1.2, width * .2));
      });
      svg.append(group);
    };
    (strokes || []).forEach((stroke, index) => drawStroke(stroke, index));
    if (activeStroke) drawStroke(activeStroke, -1, true);
  }

  let flagArtId = 0;
  function renderFlagGraphic(svg, strokes = []) {
    if (!svg) return;
    svg.replaceChildren();
    const clipId = 'flag-paper-clip-' + (++flagArtId);
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const clip = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
    clip.id = clipId;
    const shape = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    shape.setAttribute('d', 'M 2 3 L 98 3 L 88 67 L 2 64 Z');
    clip.append(shape);
    defs.append(clip);
    const paper = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    paper.setAttribute('d', 'M 2 3 L 98 3 L 88 67 L 2 64 Z');
    paper.setAttribute('fill', '#fffefa');
    paper.setAttribute('stroke', '#e8dfd2');
    paper.setAttribute('stroke-width', '1.4');
    paper.setAttribute('class', 'flag-paper-shape');
    svg.append(defs, paper);
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('clip-path', `url(#${clipId})`);
    strokes.forEach(stroke => {
      const segments = Array.isArray(stroke.segments) ? stroke.segments : [Array.isArray(stroke.points) ? stroke.points : []];
      segments.forEach(points => {
        if (!points.length) return;
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', smoothSvgPath(points));
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', stroke.eraser ? '#fffefa' : (/^#[0-9a-f]{6}$/i.test(stroke.color || '') ? stroke.color : '#c86f78'));
        path.setAttribute('stroke-width', String(Math.max(.7, Math.min(14, Number(stroke.width) || 3)) + (stroke.eraser ? 5 : 0)));
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('stroke-linejoin', 'round');
        path.setAttribute('class', stroke.eraser ? 'flag-drawn-stroke flag-erased-stroke' : 'flag-drawn-stroke');
        group.append(path);
      });
    });
    svg.append(group);
  }

  function renderFlagEditor() {
    renderFlagGraphic(els['flag-canvas'], state.flagStrokes || []);
    els['flag-width'].parentElement.querySelector('output').textContent = els['flag-width'].value;
    els['flag-eraser'].classList.toggle('active', flagEraseMode);
    els['flag-eraser'].setAttribute('aria-pressed', String(flagEraseMode));
    els['flag-eraser'].textContent = flagEraseMode ? 'ペンに戻す' : '消しゴム';
    els['flag-undo'].disabled = !(state.flagStrokes || []).length || serving || investing || producing || analyzing;
    els['place-flag-button'].disabled = serving || investing || producing || analyzing || !(state.flagStrokes || []).some(stroke => !stroke.eraser);
    els['flag-tool-status'].textContent = flagEraseMode ? '消したい部分をなぞります' : 'ペンで自由に描けます';
  }

  function pointOnFlag(event) {
    const bounds = els['flag-canvas'].getBoundingClientRect();
    if (!bounds.width || !bounds.height || event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) return null;
    const x = (event.clientX - bounds.left) / bounds.width * 100;
    const y = (event.clientY - bounds.top) / bounds.height * 70;
    const rightEdge = 98 - Math.max(0, y - 3) * .156;
    if (y < 3 || y > 67 || x < 2 || x > rightEdge) return null;
    return { x, y };
  }

  function renderFlagOnCup() {
    const visible = Boolean(state.flagPlaced && (state.flagStrokes || []).some(stroke => !stroke.eraser));
    els['parfait-flag'].hidden = !visible;
    els['parfait-flag'].classList.toggle('is-draggable', ['toppings', 'flag'].includes(state.handmadeStage));
    els['parfait-flag'].classList.toggle('is-selected', state.selectedCraftItemId === 'flag');
    els['parfait-flag'].style.left = Number(state.flagPosition?.x ?? 62) + '%';
    els['parfait-flag'].style.top = Number(state.flagPosition?.y ?? -1) + '%';
    if (visible) renderFlagGraphic(els['parfait-flag-art'], state.flagStrokes);
  }

  function productSauceStrokes(product) {
    if (Array.isArray(product.sauces)) return product.sauces
      .filter(stroke => stroke && typeof stroke.id === 'string' && Array.isArray(stroke.points))
      .map(normalizeSauceStroke);
    return productCraftPlacements(product)
      .filter(placement => SAUCE_TYPES.includes(catalogItem(placement.id)?.craftType))
      .map((placement, index) => defaultSauceStroke(placement.id, index, placement.amount));
  }

  function renderSauceStrokes(svg, strokes, activeStroke = null) {
    if (!svg) return;
    svg.replaceChildren();
    const makePath = (stroke, className = 'sauce-path') => {
      const item = catalogItem(stroke.id);
      const normalized = normalizeSauceStroke(stroke);
      if (!item || !normalized.points.length) return null;
      const d = normalized.points.length === 1
        ? `M ${normalized.points[0].x} ${normalized.points[0].y} l .01 .01`
        : normalized.points.reduce((path, point, index, points) => {
          if (index === 0) return `M ${point.x} ${point.y}`;
          const previous = points[index - 1];
          const midX = (previous.x + point.x) / 2;
          const midY = (previous.y + point.y) / 2;
          return path + ` Q ${previous.x} ${previous.y} ${midX} ${midY}` + (index === points.length - 1 ? ` T ${point.x} ${point.y}` : '');
        }, '');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', item.color || normalized.color);
      path.setAttribute('stroke-width', String(normalized.width));
      path.setAttribute('stroke-linecap', 'round');
      path.setAttribute('stroke-linejoin', 'round');
      path.setAttribute('class', className);
      return { path, d, normalized };
    };
    strokes.forEach((stroke, index) => {
      const rendered = makePath(stroke);
      if (!rendered) return;
      const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      group.setAttribute('class', 'sauce-stroke-group');
      group.dataset.index = String(index);
      const selected = svg === els['sauce-strokes'] && state.selectedCraftItemId === 'sauce:' + stroke.id + ':' + index;
      if (selected) group.classList.add('is-selected');
      const shadow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      shadow.setAttribute('d', rendered.d);
      shadow.setAttribute('fill', 'none');
      shadow.setAttribute('stroke', 'rgba(75,48,37,.17)');
      shadow.setAttribute('stroke-width', String(rendered.normalized.width + 1.2));
      shadow.setAttribute('stroke-linecap', 'round');
      shadow.setAttribute('stroke-linejoin', 'round');
      shadow.setAttribute('class', 'sauce-shadow');
      rendered.path.dataset.index = String(index);
      if (selected) {
        const outline = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        outline.setAttribute('d', rendered.d);
        outline.setAttribute('fill', 'none');
        outline.setAttribute('stroke', '#b96672');
        outline.setAttribute('stroke-width', String(rendered.normalized.width + 2.4));
        outline.setAttribute('stroke-linecap', 'round');
        outline.setAttribute('stroke-linejoin', 'round');
        outline.setAttribute('opacity', '.86');
        outline.setAttribute('pointer-events', 'none');
        group.append(outline);
      }
      group.append(shadow, rendered.path);
      svg.append(group);
    });
    if (activeStroke) {
      const rendered = makePath(activeStroke, 'sauce-path-preview');
      if (rendered) svg.append(rendered.path);
    }
  }

  function renderProductArt(container, product) {
    container.replaceChildren();
    const glass = document.createElement('div');
    glass.className = 'mini-parfait-glass';
    const rim = document.createElement('span');
    rim.className = 'mini-parfait-rim';
    const layers = document.createElement('div');
    layers.className = 'mini-parfait-layers';
    const toppings = document.createElement('div');
    toppings.className = 'mini-parfait-toppings';
    const sauceSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sauceSvg.setAttribute('class', 'mini-parfait-sauces');
    sauceSvg.setAttribute('viewBox', '0 0 100 100');
    sauceSvg.setAttribute('preserveAspectRatio', 'none');
    renderSauceStrokes(sauceSvg, productSauceStrokes(product));
    const creamSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    creamSvg.setAttribute('class', 'mini-parfait-cream');
    creamSvg.setAttribute('viewBox', '0 0 100 100');
    creamSvg.setAttribute('preserveAspectRatio', 'none');
    renderPipedCream(creamSvg, product.creamStrokes || []);
    const placements = productLayerPlacements(product);
    const layout = craftLayerLayout(placements);
    layout.entries.forEach(({ placement, item, layerBottom, layerHeight }) => {
      if (!item) return;
      const band = document.createElement('span');
      band.className = 'mini-parfait-layer parfait-band parfait-band-' + item.craftType;
      band.dataset.ingredientId = item.id;
      band.style.setProperty('--ingredient-color', item.color);
      band.style.bottom = layerBottom + '%';
      band.style.height = layerHeight + '%';
      layers.append(band);
    });
    productToppingPlacements(product).forEach(placement => {
      const item = catalogItem(placement.id);
      if (!item) return;
      const piece = document.createElement('span');
      piece.className = 'mini-parfait-piece';
      piece.dataset.craftType = item.craftType;
      piece.style.left = (6 + placement.x * .88) + '%';
      piece.style.top = (31.333 + placement.y * .46667) + '%';
      piece.style.setProperty('--ingredient-color', item.color);
      piece.append(makeIngredientVisual(item, placement.amount));
      toppings.append(piece);
    });
    const wall = document.createElement('span'); wall.className = 'mini-parfait-wall';
    layers.append(wall);
    const stem = document.createElement('span'); stem.className = 'mini-parfait-stem';
    const foot = document.createElement('span'); foot.className = 'mini-parfait-foot';
    toppings.prepend(sauceSvg, creamSvg);
    glass.append(layers, toppings, rim, stem, foot);
    if (product.flag?.strokes?.some(stroke => !stroke.eraser)) {
      const flag = document.createElement('span'); flag.className = 'mini-parfait-flag';
      flag.style.left = Number(product.flag.position?.x ?? 62) + '%';
      flag.style.top = Number(product.flag.position?.y ?? -1) + '%';
      const pole = document.createElement('i'); pole.className = 'mini-parfait-flag-pole';
      const flagSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      flagSvg.setAttribute('viewBox', '0 0 100 70');
      renderFlagGraphic(flagSvg, product.flag.strokes);
      flag.append(pole, flagSvg);
      glass.append(flag);
    }
    container.append(glass);
  }

  function inlineComputedStyles(source, target) {
    if (source.nodeType === Node.ELEMENT_NODE) {
      const computed = getComputedStyle(source);
      target.setAttribute('style', Array.from(computed).map(property => {
        const priority = computed.getPropertyPriority(property);
        return property + ':' + computed.getPropertyValue(property) + (priority ? ' !important' : '') + ';';
      }).join(''));
      if (source.namespaceURI === 'http://www.w3.org/2000/svg' && source.localName === 'svg') {
        target.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      }
    }
    const sourceChildren = source.childNodes || [];
    const targetChildren = target.childNodes || [];
    for (let index = 0; index < sourceChildren.length; index += 1) {
      if (targetChildren[index]) inlineComputedStyles(sourceChildren[index], targetChildren[index]);
    }
  }

  async function captureProductImage(product) {
    const stage = document.createElement('div');
    stage.className = 'result-parfait-art';
    stage.style.cssText = 'position:fixed;left:-10000px;top:0;width:400px;height:440px;min-height:0;margin:0;padding:0;overflow:hidden;';
    renderProductArt(stage, product);
    const glass = stage.querySelector('.mini-parfait-glass');
    if (!glass) throw new Error('完成したパフェの画像を作成できませんでした。');
    glass.style.setProperty('transform', 'scale(2)', 'important');
    glass.style.setProperty('transform-origin', 'center center', 'important');
    glass.style.setProperty('margin', '0', 'important');
    document.body.append(stage);

    try {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const bounds = stage.getBoundingClientRect();
      const width = Math.max(1, Math.round(bounds.width));
      const height = Math.max(1, Math.round(bounds.height));
      const clone = stage.cloneNode(true);
      inlineComputedStyles(stage, clone);
      clone.style.setProperty('position', 'relative', 'important');
      clone.style.setProperty('left', '0', 'important');
      clone.style.setProperty('top', '0', 'important');
      clone.style.setProperty('width', width + 'px', 'important');
      clone.style.setProperty('height', height + 'px', 'important');
      clone.style.setProperty('opacity', '1', 'important');

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      svg.setAttribute('width', String(width));
      svg.setAttribute('height', String(height));
      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      const bowlClip = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
      bowlClip.setAttribute('id', 'parfait-bowl-clip');
      bowlClip.setAttribute('clipPathUnits', 'objectBoundingBox');
      const bowlShape = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      bowlShape.setAttribute('d', 'M0 0 C.2 .035 .8 .035 1 0 C.98 .38 .78 .82 .64 .96 Q.5 1.08 .36 .96 C.22 .82 .02 .38 0 0Z');
      bowlClip.append(bowlShape);
      defs.append(bowlClip);
      const foreignObject = document.createElementNS('http://www.w3.org/2000/svg', 'foreignObject');
      foreignObject.setAttribute('width', '100%');
      foreignObject.setAttribute('height', '100%');
      const xhtml = document.createElementNS('http://www.w3.org/1999/xhtml', 'div');
      xhtml.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
      xhtml.setAttribute('style', 'width:' + width + 'px;height:' + height + 'px;overflow:hidden;');
      xhtml.append(clone);
      foreignObject.append(xhtml);
      svg.append(defs, foreignObject);
      // SVG images with foreignObject loaded from blob: can taint canvas in WebKit.
      // A self-contained data: URL keeps the same rendered DOM exportable.
      const svgMarkup = new XMLSerializer().serializeToString(svg);
      const imageSource = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgMarkup);

      const image = await new Promise((resolve, reject) => {
        const renderedImage = new Image();
        renderedImage.onload = () => resolve(renderedImage);
        renderedImage.onerror = () => reject(new Error('完成画像を画像データに変換できませんでした。'));
        renderedImage.src = imageSource;
      });
      const canvas = document.createElement('canvas');
      canvas.width = width * 2;
      canvas.height = height * 2;
      const context = canvas.getContext('2d');
      if (!context) throw new Error('画像を作成できるブラウザー環境がありません。');
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      if (!dataUrl.startsWith('data:image/jpeg;base64,') || dataUrl.length > 2_500_000) {
        throw new Error('完成画像のサイズを読み取れませんでした。');
      }
      return dataUrl;
    } finally {
      stage.remove();
    }
  }

  let ingredientVisualId = 0;
  function makeIngredientVisual(item, amount = 1) {
    const safeColor = /^#[0-9a-f]{6}$/i.test(item?.color || '') ? item.color : '#d88978';
    const id = 'ingredient-art-' + (++ingredientVisualId);
    const gradient = id + '-shade';
    const glow = id + '-glow';
    const count = Math.max(1, Math.min(5, Number(amount) || 1));
    const ellipse = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
    const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
    const circle = (cx, cy, r, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
    const gloss = `url(#${glow})`;
    let art = '';
    switch (item?.id) {
      case 'strawberry': {
        const slice = (x, y, scale, rotate) => `<g transform="translate(${x} ${y}) scale(${scale}) rotate(${rotate} 50 50)">${path('M50 13 C67 13 83 24 86 40 C91 60 76 82 56 88 C43 92 27 84 18 70 C7 53 14 31 30 20 C36 16 43 13 50 13Z', `url(#${gradient})`, 'stroke="#ad3443" stroke-width="3"')}${path('M50 22 C65 22 77 31 79 43 C82 58 70 75 55 80 C44 83 32 77 25 66 C17 53 21 37 33 29 C38 25 44 22 50 22Z', '#ffc8be', 'stroke="#f38f8b" stroke-width="2"')}${path('M50 31 C61 31 70 39 71 48 C73 58 63 69 53 73 C44 75 36 70 31 62 C26 53 30 43 38 37 C41 34 46 31 50 31Z', '#fff0d7', 'opacity=".94"')}${[[31,34],[48,27],[65,34],[75,49],[68,65],[51,76],[34,68],[23,52]].map(([sx,sy]) => ellipse(sx,sy,2.1,3.2,'#ffe8a8',`transform="rotate(-22 ${sx} ${sy})"`)).join('')}${ellipse(36, 31, 7, 12, gloss, 'transform="rotate(28 36 31)"')}</g>`;
        art = slice(1, 8, .91, -9) + slice(39, 27, .64, 13);
        break;
      }
      case 'banana':
        art = [
          ellipse(29, 54, 23, 23, '#e7bf50', 'stroke="#c8993b" stroke-width="2"'), ellipse(29, 53, 18, 18, '#fff0ba'), ellipse(29, 53, 4, 4, '#9a7141'),
          ellipse(67, 45, 22, 22, '#efcf69', 'stroke="#d6aa4b" stroke-width="2"'), ellipse(67, 44, 17, 17, '#fff5cf'), ellipse(67, 44, 3.4, 3.4, '#9a7141'),
          ellipse(53, 76, 17, 16, '#e5bd59', 'stroke="#c8993b" stroke-width="2"'), ellipse(53, 75, 13, 12, '#fff2c6'), ellipse(53, 75, 2.8, 2.8, '#9a7141'),
          ellipse(23, 43, 5, 9, gloss, 'transform="rotate(-28 23 43)"'),
        ].join('');
        break;
      case 'mango':
        art = [0, 1, 2, 3].map(i => {
          const x = 17 + (i % 2) * 34 + (i > 1 ? 6 : 0), y = 22 + Math.floor(i / 2) * 32;
          return `<g transform="translate(${x} ${y}) rotate(${i % 2 ? 8 : -7} 18 16)"><rect x="1" y="2" width="34" height="30" rx="5" fill="url(#${gradient})" stroke="#e6893e" stroke-width="1.4"/><path d="M5 6 Q18 2 30 5" fill="none" stroke="#fff1b1" stroke-width="3" stroke-linecap="round" opacity=".76"/><path d="M6 27 Q19 30 30 27" fill="none" stroke="#d9742f" stroke-width="2" opacity=".38"/></g>`;
        }).join('');
        break;
      case 'melon':
        art = `<g transform="rotate(-12 50 50)"><path d="M12 68 Q14 29 49 17 Q82 25 88 68 Q50 89 12 68Z" fill="#73934e" stroke="#5d793f" stroke-width="3"/><path d="M19 65 Q22 35 49 25 Q76 34 81 65 Q50 79 19 65Z" fill="#c8e28a" stroke="#9dbf65" stroke-width="3"/><path d="M27 63 Q31 42 49 35 Q68 42 73 63 Q50 71 27 63Z" fill="#f4dfa1"/>${[[36,57],[45,53],[55,53],[64,57]].map(([x,y]) => ellipse(x,y,1.7,4,'#aa874b',`transform="rotate(16 ${x} ${y})"`)).join('')}<path d="M28 52 Q34 37 48 33" fill="none" stroke="#fff8cf" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>`;
        break;
      case 'blueberry':
        art = [[32,47,22],[62,39,21],[49,68,23],[76,66,17],[24,76,16]].map(([x,y,r], i) => `${circle(x + 2, y + 3, r, '#44345f', 'opacity=".22"')}${circle(x, y, r, `url(#${gradient})`, 'stroke="#544579" stroke-width="1.6"')}${path(`M${x-7} ${y-2} L${x-4} ${y-7} L${x} ${y-4} L${x+4} ${y-7} L${x+7} ${y-2} L${x+3} ${y+2} L${x-3} ${y+2}Z`, '#b6a6d6', 'opacity=".9"')}${ellipse(x - 6, y - 8, 5, 3, gloss, `transform="rotate(-32 ${x-6} ${y-8})"`)}`).join('');
        break;
      case 'kiwi':
        art = [ellipse(50, 52, 36, 36, '#80543c'), ellipse(50, 50, 33, 33, '#a6c86c'), ellipse(50, 50, 25, 25, '#e6f1ae')].join('') + Array.from({ length: 12 }, (_, i) => {
          const angle = i * Math.PI / 6;
          const x = 50 + Math.cos(angle) * 17, y = 50 + Math.sin(angle) * 17;
          return ellipse(x, y, 2, 4, '#51493c', `transform="rotate(${i * 30} ${x} ${y})"`);
        }).join('') + ellipse(50, 50, 6, 7, '#fff7da') + ellipse(35, 35, 7, 3, gloss, 'transform="rotate(-35 35 35)"');
        break;
      case 'vanilla_sponge':
        art = `<g transform="rotate(-8 50 50)"><path d="M14 37 Q15 27 26 28 L81 37 L78 72 Q76 83 65 80 L13 72Z" fill="#bd8e5f" stroke="#9d704b" stroke-width="2"/><path d="M18 31 Q19 23 30 25 L84 34 Q91 37 85 45 L79 51 L23 43 Q12 41 18 31Z" fill="url(#${gradient})" stroke="#dfb879" stroke-width="2"/><path d="M17 44 L79 52 L77 71 L15 62Z" fill="#efcf9c" stroke="#d7af78" stroke-width="2"/>${[[28,51],[40,55],[56,57],[68,61],[34,64],[59,42],[76,43]].map(([x,y]) => circle(x,y,1.7,'#b98551','opacity=".55"')).join('')}<path d="M28 31 Q48 32 67 37" fill="none" stroke="#fff2cf" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>`;
        break;
      case 'cocoa_biscuit':
        art = `<g transform="rotate(-12 50 50)"><path d="M17 38 Q18 22 35 25 L79 34 Q88 37 84 51 L77 72 Q73 82 61 78 L20 66 Q10 61 17 38Z" fill="#583c31" stroke="#382a27" stroke-width="3"/><path d="M21 37 Q23 29 35 31 L77 39 L72 64 L20 55Z" fill="url(#${gradient})" stroke="#c09671" stroke-width="2"/><path d="M27 42 L68 49 M24 49 L66 57" stroke="#7a523c" stroke-width="3" opacity=".76"/>${[[30,36],[45,39],[61,42],[36,51],[54,55],[68,60]].map(([x,y]) => circle(x,y,1.8,'#f4d4a7','opacity=".7"')).join('')}</g>`;
        break;
      case 'matcha_waffle':
        art = `<g transform="rotate(-10 50 50)"><path d="M18 26 L81 31 L77 77 L14 72Z" fill="#597246" stroke="#485b38" stroke-width="3"/><path d="M23 31 L76 35 L72 71 L20 67Z" fill="url(#${gradient})" stroke="#bfd198" stroke-width="2"/>${[0,1,2,3,4].map(i => `<path d="M${27+i*10} 33 L${24+i*9} 68 M23 ${37+i*7} L75 ${41+i*6}" stroke="#dce4ad" stroke-width="2.5" opacity=".7"/>`).join('')}<path d="M28 35 Q47 35 64 39" stroke="#f5f4d0" stroke-width="3" opacity=".72" stroke-linecap="round"/></g>`;
        break;
      case 'berry_granola':
        art = Array.from({ length: 12 }, (_, i) => {
          const x = 13 + ((i * 23) % 74), y = 20 + ((i * 31) % 61), rotate = (i * 37) % 70 - 35;
          const size = 5 + (i % 3) * 2;
          return `<g transform="rotate(${rotate} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${size}" ry="${size*.67}" fill="${i % 4 === 0 ? '#a94e61' : i % 3 === 0 ? '#f0d7a0' : '#bd9662'}" stroke="#8e6749" stroke-width="1"/><ellipse cx="${x-2}" cy="${y-2}" rx="${size*.46}" ry="${size*.22}" fill="#fff0c7" opacity=".72"/></g>`;
        }).join('');
        break;
      case 'cornflakes':
        art = Array.from({ length: Math.min(10, count * 2 + 3) }, (_, i) => {
          const x = 12 + ((i * 31) % 76), y = 17 + ((i * 27) % 66), rotate = (i * 43) % 90 - 45;
          return `<path d="M${x-11} ${y+2} Q${x-10} ${y-9} ${x-1} ${y-7} Q${x+10} ${y-10} ${x+9} ${y+1} Q${x+2} ${y+8} ${x-11} ${y+2}Z" fill="url(#${gradient})" stroke="#bd8c45" stroke-width="1.8" transform="rotate(${rotate} ${x} ${y})"/><path d="M${x-6} ${y-1} Q${x} ${y-5} ${x+5} ${y-2}" fill="none" stroke="#fff0c1" stroke-width="2" stroke-linecap="round" opacity=".86"/>`;
        }).join('');
        break;
      case 'coconut':
        art = Array.from({ length: Math.min(9, count * 2 + 3) }, (_, i) => {
          const x = 13 + ((i * 27) % 74), y = 19 + ((i * 33) % 62), rotate = (i * 41) % 100 - 50;
          return `<path d="M${x-12} ${y+4} Q${x-4} ${y-6} ${x+12} ${y-4} Q${x+7} ${y+6} ${x-12} ${y+4}Z" fill="#fff8e8" stroke="#ddcdb2" stroke-width="1.5" transform="rotate(${rotate} ${x} ${y})"/><path d="M${x-6} ${y+1} Q${x} ${y-2} ${x+6} ${y-2}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
        }).join('');
        break;
      case 'cookie_crunch':
        art = Array.from({ length: Math.min(10, count * 2 + 3) }, (_, i) => {
          const x = 14 + ((i * 29) % 72), y = 18 + ((i * 37) % 64), size = 4 + i % 4;
          return `<path d="M${x-size} ${y} L${x-2} ${y-size} L${x+size} ${y-size/2} L${x+size/2} ${y+size} L${x-size/2} ${y+size/2}Z" fill="${i % 3 ? '#855438' : '#c38a5a'}" stroke="#563b2d" stroke-width="1.5"/><circle cx="${x+2}" cy="${y-2}" r="1.2" fill="#edc795"/>`;
        }).join('');
        break;
      case 'fresh_cream': case 'chocolate_cream': case 'matcha_cream': case 'yogurt_cream': case 'strawberry_cream':
        art = ellipse(50, 72, 31, 6, 'rgba(91,62,44,.14)')
          + path('M15 67 C9 61 13 53 19 49 C15 40 23 31 33 34 C38 22 52 19 61 27 C72 24 82 32 79 43 C88 49 86 61 78 67 C65 77 31 78 15 67Z', `url(#${gradient})`, 'stroke="rgba(112,76,55,.36)" stroke-width="2.2"')
          + path('M19 56 C24 48 31 45 38 50 C46 55 53 54 60 47 C67 41 75 43 81 50', 'none', 'stroke="rgba(255,255,255,.58)" stroke-width="3.2" stroke-linecap="round"')
          + path('M22 63 C30 69 40 69 47 64 C54 58 63 58 70 63 C74 66 78 65 81 62', 'none', 'stroke="rgba(112,76,55,.25)" stroke-width="2.4" stroke-linecap="round"')
          + path('M32 39 C39 33 47 34 51 40 M59 34 C65 31 70 33 73 37', 'none', 'stroke="rgba(255,255,255,.42)" stroke-width="2" stroke-linecap="round"')
          + ellipse(35, 36, 10, 5, gloss, 'transform="rotate(-25 35 36)"');
        break;
      case 'whipped_cream':
        art = path('M12 77 C14 68 18 63 28 61 C19 55 24 46 36 44 C29 34 36 26 47 28 C47 14 61 11 67 22 C80 16 87 27 78 37 C92 43 83 54 75 58 C88 63 90 72 84 78 C65 87 30 86 12 77Z', 'url(#' + gradient + ')', 'stroke="#d9cbb8" stroke-width="1.7"')
          + path('M28 67 C39 68 43 60 37 54 C48 58 56 51 52 42 C64 47 73 40 67 30 C77 39 75 50 65 55 C78 57 81 65 70 69 C57 75 42 74 28 67Z', '#fffefa', 'opacity=".94"')
          + path('M48 29 C51 20 59 20 62 28', 'none', 'stroke="#fff" stroke-width="5" stroke-linecap="round"');
        break;
      case 'chocolate_sauce': case 'strawberry_sauce':
        art = path('M8 65 C23 48 31 76 47 58 S71 43 92 29', 'none', 'stroke="rgba(70,42,33,.18)" stroke-width="17" stroke-linecap="round"')
          + path('M8 61 C23 44 31 72 47 54 S71 39 92 25', `url(#${gradient})`, 'stroke-width="11" stroke-linecap="round"')
          + path('M13 59 C27 47 32 68 48 52 S72 38 88 27', 'none', 'stroke="#fff1d9" stroke-width="2.3" stroke-linecap="round" opacity=".75"');
        break;
      case 'white_chocolate_sauce':
        art = path('M8 65 C23 48 31 76 47 58 S71 43 92 29', 'none', 'stroke="rgba(109,82,57,.32)" stroke-width="19" stroke-linecap="round"')
          + path('M8 61 C23 44 31 72 47 54 S71 39 92 25', '#fff3df', 'stroke="#ddcbb2" stroke-width="2" stroke-linecap="round"')
          + path('M13 59 C27 47 32 68 48 52 S72 38 88 27', 'none', 'stroke="#fff" stroke-width="2.3" stroke-linecap="round" opacity=".9"');
        break;
      case 'cherry':
        art = path('M47 49 C48 33 50 20 66 12 M49 45 C38 27 28 20 20 17', 'none', 'stroke="#526d3d" stroke-width="4" stroke-linecap="round"')
          + [ellipse(34, 66, 22, 24, 'url(#' + gradient + ')', 'stroke="#a83043" stroke-width="2"'), ellipse(69, 64, 21, 23, 'url(#' + gradient + ')', 'stroke="#a83043" stroke-width="2"'), ellipse(26, 56, 7, 11, gloss, 'transform="rotate(20 26 56)"'), ellipse(62, 54, 7, 10, gloss, 'transform="rotate(20 62 54)"')].join('');
        break;
      case 'butter_cookie':
        art = path('M50 86 C41 78 16 61 14 42 C11 20 38 11 50 31 C62 11 89 20 86 42 C84 61 59 78 50 86Z', `url(#${gradient})`, 'stroke="#9d683d" stroke-width="4"')
          + path('M50 76 C40 68 25 57 23 42 C21 30 35 24 44 38 C47 42 49 46 50 49 C51 46 53 42 56 38 C65 24 79 30 77 42 C75 57 60 68 50 76Z', 'none', 'stroke="#f4d3a0" stroke-width="2" opacity=".78"')
          + [[35,46],[65,46],[43,60],[58,62],[50,36]].map(([x,y]) => circle(x,y,2.4,'#8b5739')).join('')
          + ellipse(34, 31, 8, 4, gloss, 'transform="rotate(-24 34 31)"');
        break;
      case 'mint':
        art = [
          path('M48 80 C7 77 8 35 42 27 C57 42 58 64 48 80Z', 'url(#' + gradient + ')', 'stroke="#57885f" stroke-width="2"'),
          path('M51 76 C48 42 68 17 89 28 C94 57 76 77 51 76Z', '#85b884', 'stroke="#5d9263" stroke-width="2"'),
          path('M48 79 Q36 52 19 39 M50 74 Q69 48 84 34 M49 67 L31 60 M53 59 L72 51', 'none', 'stroke="#d2e5b7" stroke-width="2.3" stroke-linecap="round"'),
        ].join('');
        break;
      case 'macaron':
        art = `<g transform="rotate(-12 50 50)"><ellipse cx="50" cy="61" rx="36" ry="16" fill="#ad7551" opacity=".22"/><path d="M15 47 C16 23 82 22 85 47 C85 59 72 63 50 63 C28 63 15 58 15 47Z" fill="url(#${gradient})" stroke="#b27d9c" stroke-width="2"/><path d="M15 51 Q50 45 85 51 L83 59 Q52 70 17 59Z" fill="#fff1e9" stroke="#e0c4b6" stroke-width="2"/><path d="M15 59 C17 79 82 81 85 59 C76 68 26 68 15 59Z" fill="url(#${gradient})" stroke="#b27d9c" stroke-width="2"/><ellipse cx="34" cy="36" rx="12" ry="4" fill="${gloss}" transform="rotate(-8 34 36)"/></g>`;
        break;
      case 'wafer': case 'chocolate_piece':
        art = `<g transform="rotate(-18 50 50)"><path d="M23 8 L79 13 L73 93 L17 86Z" fill="url(#${gradient})" stroke="#9b7049" stroke-width="3"/><path d="M29 15 L73 19 L68 84 L23 78Z" fill="none" stroke="#fff0c8" stroke-width="3" opacity=".75"/>${item.id === 'wafer' ? '<path d="M29 20 L71 72 M25 38 L63 82 M44 17 L74 52 M24 58 L46 82 M60 17 L75 37" fill="none" stroke="#ba8d5c" stroke-width="3" opacity=".72"/>' : '<path d="M34 21 L68 24 L66 70 L30 66Z" fill="none" stroke="#d0a17f" stroke-width="3" opacity=".6"/>'}</g>`;
        break;
      case 'gold_leaf':
        art = `<path d="M9 55 Q23 39 34 51 Q44 31 58 42 Q77 23 88 42 Q78 55 87 69 Q67 76 57 63 Q41 82 28 66 Q13 75 9 55Z" fill="url(#${gradient})" stroke="#c1a546" stroke-width="2"/><path d="M19 54 Q48 48 78 45 M37 52 L30 42 M56 50 L63 38 M52 52 L62 66 M34 57 L25 66" fill="none" stroke="#fff3a6" stroke-width="2" opacity=".8"/>`;
        break;
      case 'jelly':
        art = [0, 1, 2].map(i => `<g transform="translate(${12 + i * 26} ${28 + (i % 2) * 20})"><path d="M0 8 Q12 1 24 8 L22 37 Q12 45 2 37Z" fill="url(#${gradient})" stroke="#a85c98" stroke-width="1.5" opacity=".9"/><path d="M4 12 Q12 8 20 12" fill="none" stroke="#fff" stroke-width="3" opacity=".8" stroke-linecap="round"/><circle cx="8" cy="22" r="2" fill="#fff" opacity=".45"/></g>`).join('');
        break;
      default:
        if (item?.craftType === 'sauce') {
          art = path('M8 62 C25 40 34 70 49 54 S73 39 92 25', 'none', 'stroke="' + safeColor + '" stroke-width="15" stroke-linecap="round"') + path('M13 59 C27 47 35 64 48 52', 'none', 'stroke="#fff2dc" stroke-width="2" opacity=".72"');
        } else if (item?.craftType === 'grain' || item?.craftType === 'texture' || item?.craftType === 'base') {
          const flakes = Array.from({ length: Math.min(10, count * 3 + 2) }, (_, i) => {
            const x = 14 + ((i * 29) % 72), y = 22 + ((i * 37) % 58), rotation = (i * 41) % 90 - 45;
            const fill = item.id === 'coconut' ? '#fff5df' : item.id === 'cookie_crunch' ? '#8a5338' : item.id === 'matcha_waffle' ? '#81965d' : item.id === 'jelly' ? safeColor : safeColor;
            return `<path d="M${x-8} ${y} Q${x-2} ${y-7} ${x+8} ${y-3} Q${x+5} ${y+5} ${x-7} ${y+4}Z" fill="${fill}" stroke="${item.id === 'coconut' ? '#dfd0b3' : '#875e3e'}" stroke-width="1" transform="rotate(${rotation} ${x} ${y})"/>`;
          }).join('');
          art = flakes + ellipse(30, 34, 12, 5, gloss, 'transform="rotate(-24 30 34)"');
        } else {
          art = path('M50 10 C72 14 89 30 85 52 C81 75 65 90 50 92 C34 89 17 72 15 51 C12 30 30 14 50 10Z', `url(#${gradient})`, 'stroke="rgba(99,64,47,.25)" stroke-width="2"') + ellipse(34, 32, 8, 13, gloss, 'transform="rotate(-26 34 32)"');
        }
    }
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('class', 'ingredient-art');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `<defs><radialGradient id="${gradient}" cx="32%" cy="24%" r="78%"><stop offset="0" stop-color="#fff7e6"/><stop offset=".23" stop-color="${safeColor}"/><stop offset=".72" stop-color="${safeColor}"/><stop offset="1" stop-color="#854e42"/></radialGradient><radialGradient id="${glow}" cx="40%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>${art}`;
    return svg;
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => els.toast.classList.remove('show'), 3300);
  }

  function yen(value) {
    const amount = Math.floor(Number(value) || 0);
    return (amount < 0 ? '−¥' : '¥') + Math.abs(amount).toLocaleString('ja-JP');
  }

  function getItem(slot) {
    return gameData.ingredients[slot].find(item => item.id === state.selections[slot]) || gameData.ingredients[slot][0];
  }

  function ingredientCost() {
    const base = [...(state.craftItems || []), ...(state.craftToppings || []), ...(state.craftSauces || []), ...(state.craftCreamStrokes || [])].reduce((sum, placement) => {
      const item = findCatalogItem(placement.id);
      return sum + (item ? item.cost * (Number(placement.amount) || 1) : 0);
    }, 0);
    return Math.ceil(base * (state.upgrades.includes('farm') ? 0.85 : 1));
  }

  function recipeSignature() {
    const craft = recipePlacementsForCurrentLayout().map(({ id, x, y, amount }) => [id, Math.round(Number(x) || 0), Math.round(Number(y) || 0), Number(amount) || 1].join(':')).join(',');
    const sauces = (state.craftSauces || []).map(stroke => [stroke.id, stroke.points.map(point => [Math.round(point.x), Math.round(point.y)])]);
    const cream = (state.craftCreamStrokes || []).map(stroke => [stroke.id, stroke.segments.map(segment => segment.map(point => [Math.round(point.x), Math.round(point.y)]))]);
    return SLOT_ORDER.map(slot => state.selections[slot]).join('|') + '|craft:' + craft + '|sauces:' + JSON.stringify(sauces) + '|cream:' + JSON.stringify(cream) + '|day:' + state.day;
  }

  function findCatalogItem(id) {
    if (!gameData) return null;
    return SLOT_ORDER.flatMap(slot => gameData.ingredients[slot].map(item => ({ ...item, slot }))).find(item => item.id === id) || null;
  }

  function toolForItem(item) {
    if (!item) return 'spoon';
    return Object.entries(TOOL_CONFIG).find(([, config]) => config.types.includes(item.craftType))?.[0] || 'spoon';
  }

  function legacyRecipePlacements(slots) {
    const bottomToTop = ['base', 'texture', 'fruit', 'cream', 'topping'];
    return bottomToTop.map(slot => {
      const item = gameData.ingredients[slot].find(candidate => candidate.id === slots?.[slot]) || gameData.ingredients[slot][0];
      return { id: item.id, slot, x: 50, y: 50, amount: 1 };
    });
  }

  function clearAnalysis() {
    currentAnalysis = null;
    currentAnalysisSignature = '';
  }

  function selectedRecipeUnlocked() {
    return SLOT_ORDER.every(slot => {
      const item = gameData.ingredients[slot].find(candidate => candidate.id === state.selections[slot]);
      return item && item.unlocked !== false;
    });
  }

  function rankForRevenue(revenue) {
    return gameData.ranks.reduce((current, rank) => revenue >= rank.requiredRevenue ? rank : current, gameData.ranks[0]);
  }

  function syncIngredientUnlocks() {
    if (!gameData) return;
    const owned = new Set(state.unlockedIngredients || []);
    Object.values(gameData.ingredients).flat().forEach(item => { item.unlocked = owned.has(item.id); });
  }

  function currentRecipeUsage() {
    const usage = new Map();
    const add = placement => {
      if (!placement?.id) return;
      usage.set(placement.id, (usage.get(placement.id) || 0) + Math.max(1, Math.floor(Number(placement.amount) || 1)));
    };
    (state.craftItems || []).forEach(add);
    (state.craftToppings || []).forEach(add);
    (state.craftSauces || []).forEach(add);
    (state.craftCreamStrokes || []).forEach(add);
    return usage;
  }

  function costForUsage(usage = currentRecipeUsage()) {
    let cost = 0;
    usage.forEach((amount, id) => { cost += (catalogItem(id)?.cost || 0) * amount; });
    return cost;
  }

  function stockFor(id) {
    return Math.max(0, Math.floor(Number(state.inventory?.[id]) || 0));
  }

  function canAddIngredient(id, amount = 1) {
    const used = currentRecipeUsage().get(id) || 0;
    return stockFor(id) - used >= amount;
  }

  function createCustomerOrder(index) {
    const unlocked = Object.values(gameData.ingredients).flat().filter(item => state.unlockedIngredients.includes(item.id));
    const fruits = unlocked.filter(item => item.craftType === 'fruit');
    const creams = unlocked.filter(item => ['icecream', 'layer_cream', 'whipped'].includes(item.craftType));
    const fruit = fruits[(state.day * 2 + index) % Math.max(1, fruits.length)] || catalogItem('strawberry');
    const cream = creams[(state.day + index * 2) % Math.max(1, creams.length)] || catalogItem('fresh_cream');
    const styles = [
      { id: 'colorful', label: '色とりどりで華やか', detail: '色の組み合わせを楽しみたい' },
      { id: 'tall', label: '高さのある盛り付け', detail: 'アイスや飾りを高く重ねたい' },
      { id: 'cute', label: 'かわいい飾りつけ', detail: '旗や小さなトッピングが好き' },
      { id: 'simple', label: 'すっきりした見た目', detail: '素材が引き立つ仕上がりが好き' },
    ];
    const type = CUSTOMER_TYPES[(state.day * 3 + index) % CUSTOMER_TYPES.length];
    const style = styles[(state.day + index) % styles.length];
    const budget = [720, 880, 1050, 1250][(state.day + index * 3) % 4];
    const id = 'day-' + state.day + '-guest-' + index;
    return {
      id,
      type: type.name,
      className: type.className,
      hair: type.hair,
      outfit: type.outfit,
      accent: type.accent,
      fruitId: fruit?.id || 'strawberry',
      creamId: cream?.id || 'fresh_cream',
      style: style.id,
      styleLabel: style.label,
      styleDetail: style.detail,
      budget,
      wantsFlag: style.id === 'cute' || index % 3 === 0,
      request: (fruit?.name || '季節のフルーツ') + 'と' + (cream?.name || 'クリーム') + 'を使った、' + style.detail + 'パフェをお願いします。',
    };
  }

  function potentialCustomersPerDay(productQuality = 100) {
    const baseCustomers = Math.max(3, Math.min(10, 3 + Math.floor((Number(state.reputation) || 0) / 24) + (state.totalFollowers >= 100 ? 1 : 0) + (state.upgrades.includes('influencer') ? 1 : 0)));
    return Math.max(1, Math.round(1 + (baseCustomers - 1) * Math.max(0, Math.min(100, productQuality)) / 100));
  }

  function customersPerDay(productQuality = 100, priceRatio = 1) {
    const expected = potentialCustomersPerDay(productQuality);
    const priceAppeal = priceRatio <= 1.15
      ? 1 + Math.min(.22, Math.max(0, 1 - priceRatio) * .36)
      : Math.max(.3, 1 - (priceRatio - 1.15) * .55);
    const dailyVariation = .9 + Math.random() * .2;
    return Math.max(1, Math.min(12, Math.round(expected * priceAppeal * dailyVariation)));
  }

  function drawCustomerAvatar(container, customer, large = false) {
    if (!container) return;
    container.replaceChildren();
    container.className = 'guest-avatar drawn-avatar' + (large ? ' drawn-avatar-large' : '') + (container.id === 'order-customer-art' ? ' order-portrait' : '') + ' guest-' + (customer.className || 'student');
    container.style.setProperty('--avatar-hair', customer.hair || '#765845');
    container.style.setProperty('--avatar-outfit', customer.outfit || '#d995a1');
    container.style.setProperty('--avatar-accent', customer.accent || '#eccd91');
    ['avatar-hair', 'avatar-face', 'avatar-eye avatar-eye-left', 'avatar-eye avatar-eye-right', 'avatar-mouth', 'avatar-body', 'avatar-detail'].forEach(className => {
      const part = document.createElement('i');
      part.className = className;
      container.append(part);
    });
  }

  function renderBusinessScreen() {
    if (!state || !gameData) return;
    renderReport(state.lastResult);
    renderDashboard();
    renderDailyBrief();
    renderJournal();
    const active = Boolean(state.businessDayActive);
    const product = state.activeProduct;
    const target = state.customerQueue.length;
    const handmadePanel = document.getElementById('manual-panel');
    if (handmadePanel) handmadePanel.inert = active || startingSale;
    els['start-business-day'].hidden = active;
    els['start-business-day'].disabled = startingSale || serving || investing || producing || !product;
    els['start-business-day'].textContent = startingSale ? '準備中...' : product ? 'このパフェを販売する ♡' : '先にパフェを作ろう';
    els['order-queue-count'].textContent = active
      ? '来店 ' + (state.dailySales.customers || 0) + ' / ' + target + ' 人'
      : product ? '販売前 · ' + yen(product.price) : '商品を準備しましょう';
    els['sale-product-name'].textContent = product?.name || 'まだ商品がありません';
    els['sale-product-art'].replaceChildren();
    if (product) renderProductArt(els['sale-product-art'], product);
    els['order-request'].textContent = active
      ? (sellingCustomer?.message || (sellingCustomer ? sellingCustomer.type + 'が「' + product.name + '」を見ています。' : '完成したパフェを店頭に並べています。次のお客さんが向かっています。'))
      : product ? '本日のおすすめ · ' + yen(product.price) + ' / 個' : 'パフェを制作して、今回の販売商品に登録してください。';
    els['sale-live-metrics'].hidden = !active;
    els['sale-live-count'].textContent = (state.dailySales.servings || 0) + ' 個';
    els['sale-live-revenue'].textContent = yen(state.dailySales.revenue || 0);
    els['sale-live-satisfaction'].textContent = state.dailySales.servings ? Math.round(state.dailySales.satisfaction / state.dailySales.servings) + ' 点' : '—';
    els['make-order-parfait'].hidden = active || Boolean(product);
    els['make-order-parfait'].textContent = 'パフェを制作する →';
    els['end-business-day'].hidden = !active;
    els['end-business-day'].disabled = false;
    els['order-help'].textContent = active
      ? '同じパフェを続けて販売中です。商品はこの営業中ずっと変わりません。'
      : product ? '商品を確認したら「このパフェを販売する」を押して開店しましょう。' : '制作画面で完成したパフェを販売商品に登録すると、お店に並びます。';
    if (els['stage-status']) {
      els['stage-status'].innerHTML = active ? '<i></i> 販売中' : product ? '<i></i> 商品を準備中' : '<i></i> 開店準備中';
      els['stage-caption'].textContent = active ? '同じオリジナルパフェをお客さんが次々に購入しています。' : product ? '店頭に並ぶ商品を確認して、販売をはじめましょう。' : 'オリジナルパフェを作ると、ここに店頭販売の様子が表示されます。';
    }
    if (!active && els['guest-layer']) els['guest-layer'].replaceChildren();
    els['shift-summary'].hidden = true;
    renderBusinessOrderBanner();
  }

  function renderShiftSummary() {
    const finished = !state.businessDayActive && ((state.dailySales?.customers || 0) > 0 || state.customerIndex > 0);
    els['shift-summary'].hidden = !finished;
    if (!finished) return;
    const daily = state.dailySales || {};
    els['shift-summary-title'].textContent = 'DAY ' + Math.max(1, state.day - 1) + ' の営業まとめ';
    els['shift-summary-stats'].replaceChildren(
      resultStat('来店客数', (daily.customers || 0) + '人', '今日来店したお客さん', '◎', ''),
      resultStat('販売数', (daily.servings || 0) + '個', '注文への提供数', '◇', ''),
      resultStat('売上', yen(daily.revenue || 0), 'パフェの販売金額', '↗', ''),
      resultStat('材料原価', yen(daily.cost || 0), '販売分の材料費', '＋', ''),
      resultStat('利益', yen(daily.profit || 0), '売上から材料原価を引いた額', '✿', (daily.profit || 0) >= 0 ? 'profit-stat' : 'loss-stat'),
      resultStat('評判', Math.round(state.reputation) + ' / 100', 'お客さんの満足度', '♡', ''),
    );
    els['shift-summary-copy'].textContent = (daily.servings || 0) ? 'お客さんの満足度が、次の営業日の来店数に反映されます。' : '次の営業では注文に合わせたパフェを用意してみましょう。';
  }

  function renderBusinessOrderBanner() {
    if (!els['active-order-banner']) return;
    els['active-order-banner'].hidden = true;
  }

  function renderIngredientShop() {
    if (!gameData || !els['ingredient-shop-grid']) return;
    els['shop-cash-value'].textContent = yen(state.cash);
    els['ingredient-shop-grid'].replaceChildren();
    const catalog = Object.values(gameData.ingredients).flat();
    catalog.forEach(item => {
      const unlocked = state.unlockedIngredients.includes(item.id);
      const stock = stockFor(item.id);
      const quantity = 6;
      const price = Math.ceil(item.cost * quantity * (state.upgrades.includes('farm') ? .85 : 1));
      const card = document.createElement('article');
      card.className = 'ingredient-stock-card' + (unlocked ? '' : ' stock-locked');
      const art = document.createElement('span');
      art.className = 'stock-ingredient-art';
      art.append(makeIngredientVisual(item, 1));
      const name = document.createElement('strong');
      name.textContent = item.name;
      const category = document.createElement('small');
      category.textContent = gameData.slots[item.slot] + (unlocked ? '' : ' · 新材料');
      const stockLabel = document.createElement('span');
      stockLabel.className = 'stock-count';
      stockLabel.textContent = '在庫 ' + stock + ' 回分';
      const button = document.createElement('button');
      button.type = 'button';
      button.disabled = state.cash < price || serving || investing || producing || analyzing;
      button.textContent = state.cash < price ? '資金が足りません' : unlocked ? quantity + '回分を仕入れる · ' + yen(price) : '新材料を仕入れる · ' + yen(price);
      button.addEventListener('click', () => buyIngredient(item));
      card.append(art, name, category, stockLabel, button);
      els['ingredient-shop-grid'].append(card);
    });
  }

  function buyIngredient(item) {
    if (serving || investing || producing || analyzing) return;
    const quantity = 6;
    const price = Math.ceil(item.cost * quantity * (state.upgrades.includes('farm') ? .85 : 1));
    if (state.cash < price) { showToast('仕入れ資金が足りません。営業を続けて資金を貯めましょう。'); return; }
    state.cash -= price;
    state.inventory[item.id] = stockFor(item.id) + quantity;
    if (!state.unlockedIngredients.includes(item.id)) state.unlockedIngredients.push(item.id);
    syncIngredientUnlocks();
    saveState();
    renderDashboard(); renderIngredientShop(); renderSlots(); renderProductionControls();
    showToast(item.name + 'を' + quantity + '回分仕入れました。');
  }

  function startBusinessDay() {
    if (startingSale || state.businessDayActive) return;
    if (!state.activeProduct) {
      showToast('先にパフェを完成させ、今回の販売商品に登録してください。');
      navigateTo('handmade');
      return;
    }
    runSaleStart(startBusinessDayNow);
  }

  function startBusinessDayNow() {
    if (state.businessDayActive) return;
    if (!state.activeProduct) {
      showToast('先にパフェを完成させ、今回の販売商品に登録してください。');
      navigateTo('handmade');
      return;
    }
    const productEvaluation = evaluateProduct(state.activeProduct);
    const productQuality = productQualityScore(productEvaluation);
    state.businessModelVersion = 2;
    state.businessDayActive = true;
    state.customerQueue = Array.from({ length: customersPerDay(productQuality, productEvaluation.priceRatio) }, (_, index) => {
      const profile = CUSTOMER_TYPES[(state.day * 3 + index + Math.floor(Math.random() * CUSTOMER_TYPES.length)) % CUSTOMER_TYPES.length];
      const preference = CUSTOMER_PREFERENCES[profile.className] || CUSTOMER_PREFERENCES.student;
      const preferredFlavors = preference.flavors;
      return {
        ...profile,
        id: 'day-' + state.day + '-shopper-' + index,
        priceBudget: Math.round(preference.budget * (0.8 + Math.random() * 0.4)),
        priceSensitivity: preference.sensitivity * (0.82 + Math.random() * 0.36),
        appearancePreference: preference.appearance,
        completionPreference: preference.completion,
        flavorPreference: preference.flavor,
        valuePreference: preference.value,
        favoriteFlavor: preferredFlavors[Math.floor(Math.random() * preferredFlavors.length)],
      };
    });
    state.customerIndex = 0;
    state.currentCustomer = null;
    state.dailySales = { revenue: 0, cost: 0, profit: 0, servings: 0, satisfaction: 0, followers: 0, customers: 0 };
    state.lastResult = null;
    sellingCustomer = null;
    if (salesTimer) window.clearTimeout(salesTimer);
    salesTimer = null;
    els['result-section'].hidden = true;
    els['guest-layer'].replaceChildren();
    saveState();
    renderBusinessScreen();
    navigateTo('sale');
    showToast('「' + state.activeProduct.name + '」の販売をはじめました。');
    salesTimer = window.setTimeout(processNextSale, 450);
  }

  function runSaleStart(start) {
    if (startingSale) return;
    startingSale = true;
    [els['serve-order-button'], els['start-business-day']].forEach(button => {
      if (!button) return;
      button.disabled = true;
      button.textContent = '準備中...';
    });
    const handmadePanel = document.getElementById('manual-panel');
    if (handmadePanel) handmadePanel.inert = true;
    window.requestAnimationFrame(() => {
      try {
        start();
      } catch (error) {
        if (salesTimer) window.clearTimeout(salesTimer);
        salesTimer = null;
        state.businessDayActive = false;
        state.customerQueue = [];
        state.customerIndex = 0;
        state.currentCustomer = null;
        sellingCustomer = null;
        saveState();
        console.error('Unable to start parfait sales:', error);
        showToast('販売開始に失敗しました: ' + (error.message || 'パフェの商品情報を確認できませんでした。'));
      } finally {
        startingSale = false;
        if (els['serve-order-button']) {
          els['serve-order-button'].textContent = 'このパフェを販売する →';
          els['serve-order-button'].disabled = serving || investing || producing;
        }
        if (els['start-business-day']) {
          els['start-business-day'].textContent = state.activeProduct ? 'このパフェを販売する ♡' : '先にパフェを作ろう';
          els['start-business-day'].disabled = serving || investing || producing || !state.activeProduct;
        }
        if (handmadePanel) handmadePanel.inert = Boolean(state.businessDayActive);
        try {
          renderSlots();
          renderProductionControls();
          renderBusinessScreen();
        } catch (error) {
          console.error('Unable to refresh the sale screen:', error);
          showToast('販売画面の更新に失敗しました: ' + (error.message || '画面データを確認してください。'));
        }
      }
    });
  }

  function productUsage(product) {
    const usage = new Map();
    const add = placement => {
      if (!placement?.id) return;
      usage.set(placement.id, (usage.get(placement.id) || 0) + Math.max(1, Math.floor(Number(placement.amount) || 1)));
    };
    productLayerPlacements(product).forEach(add);
    productToppingPlacements(product).forEach(add);
    productSauceStrokes(product).forEach(add);
    (product.creamStrokes || []).forEach(stroke => add({ id: stroke.id, amount: 1 }));
    return usage;
  }

  function clampScore(value) {
    return Math.max(0, Math.min(100, Math.round(value)));
  }

  function productQualityScore(result) {
    return clampScore(result.appearance * .35 + result.completion * .34 + result.flavor * .31);
  }

  function evaluateProduct(product) {
    const usage = productUsage(product);
    const ids = [...usage.keys()];
    const layerPlacements = productLayerPlacements(product);
    const toppingPlacements = productToppingPlacements(product);
    const layers = layerPlacements.length;
    const toppings = toppingPlacements.length;
    const sauces = productSauceStrokes(product).length;
    const creamStrokes = product.creamStrokes || [];
    const creams = creamStrokes.length;
    const flagStrokes = (product.flag?.strokes || []).filter(stroke => !stroke.eraser);
    const hasFlag = flagStrokes.length > 0;
    const colors = new Set(ids.map(id => catalogItem(id)?.color).filter(Boolean)).size;
    const layerColors = new Set(layerPlacements.map(placement => catalogItem(placement.id)?.color).filter(Boolean)).size;
    const toppingTypes = new Set(toppingPlacements.map(placement => placement.id).filter(Boolean));
    const fruitCount = ids.filter(id => catalogItem(id)?.craftType === 'fruit').length;
    const hasCream = ids.some(id => ['icecream', 'layer_cream', 'whipped'].includes(catalogItem(id)?.craftType));
    const fruitIds = ids.filter(id => catalogItem(id)?.craftType === 'fruit');
    const creamIds = ids.filter(id => ['icecream', 'layer_cream', 'whipped'].includes(catalogItem(id)?.craftType));
    const fillHeight = craftLayerLayout(layerPlacements).fillHeight;
    const fill = clampScore(100 - Math.abs(fillHeight - 70) * 1.45);
    const layerColor = clampScore(24 + Math.min(5, layerColors) * 15);
    const pipedPointCount = creamStrokes.reduce((count, stroke) => count + (stroke.segments || []).reduce((sum, segment) => sum + segment.length, 0), 0);
    const iceCreamPieces = toppingPlacements.filter(placement => ['icecream', 'whipped'].includes(catalogItem(placement.id)?.craftType)).length;
    const iceCream = clampScore(creams || iceCreamPieces ? 48 + Math.min(5, creams + iceCreamPieces) * 7 + Math.min(4, Math.floor(pipedPointCount / 22)) * 5 : 19);
    const toppingAmount = clampScore(28 + Math.min(7, toppings) * 10);
    const toppingVariety = clampScore(24 + Math.min(4, toppingTypes.size) * 19);
    const toppingPoints = toppingPlacements.map(placement => ({
      x: Number.isFinite(Number(placement.x)) ? Number(placement.x) : 50,
      y: Number.isFinite(Number(placement.y)) ? Number(placement.y) : 0,
    }));
    const averageX = toppingPoints.length ? toppingPoints.reduce((sum, point) => sum + point.x, 0) / toppingPoints.length : 50;
    const averageY = toppingPoints.length ? toppingPoints.reduce((sum, point) => sum + point.y, 0) / toppingPoints.length : 0;
    const overlapPenalty = toppingPoints.length > 1
      ? toppingPoints.reduce((penalty, point, index) => penalty + toppingPoints.slice(index + 1).reduce((pairPenalty, other) => {
        const distance = Math.hypot(point.x - other.x, (point.y - other.y) * .65);
        return pairPenalty + Math.max(0, 12 - distance) * 2.5;
      }, 0), 0) / toppingPoints.length
      : 0;
    const outOfBalanceArea = toppingPoints.filter(point => point.x < 8 || point.x > 92 || point.y < -45 || point.y > 70).length;
    const placementBalance = clampScore(toppingPoints.length
      ? 100 - Math.abs(averageX - 50) * .7 - Math.abs(averageY + 2) * .45 - overlapPenalty - outOfBalanceArea / toppingPoints.length * 24
      : 12);
    const fruitCreamPair = fruitIds.length && creamIds.length
      ? fruitIds.some(fruit => {
        const pairings = {
          strawberry: ['fresh_cream', 'strawberry_cream', 'yogurt_cream', 'custard_cream'],
          banana: ['chocolate_cream', 'chocolate_cream_layer', 'fresh_cream', 'custard_cream'],
          mango: ['fresh_cream', 'yogurt_cream'],
          melon: ['fresh_cream', 'custard_cream'],
          blueberry: ['yogurt_cream', 'fresh_cream'],
          kiwi: ['yogurt_cream', 'fresh_cream'],
        };
        return creamIds.some(cream => pairings[fruit]?.includes(cream));
      })
      : false;
    const hasFruitCreamConflict = (fruitIds.includes('kiwi') && creamIds.some(id => id.startsWith('chocolate_')))
      || (fruitIds.includes('mango') && creamIds.includes('matcha_cream'));
    const textureIds = ids.filter(id => ['cookie_crunch', 'coconut', 'jelly', 'cornflakes'].includes(id));
    const flavorHarmony = clampScore(50
      + (fruitCreamPair ? 25 : fruitIds.length && creamIds.length ? 5 : 0)
      + (!fruitIds.length ? -18 : 0)
      + (!creamIds.length ? -15 : 0)
      + (hasFruitCreamConflict ? -20 : 0)
      + (textureIds.length && (fruitIds.length || creamIds.length) ? 8 : 0));
    const flagColors = new Set(flagStrokes.map(stroke => stroke.color).filter(Boolean)).size;
    const flagOriginality = clampScore(hasFlag ? 48 + Math.min(5, flagStrokes.length) * 7 + Math.min(3, Math.max(0, flagColors - 1)) * 5 : 16);
    const appearance = clampScore(layerColor * .36 + toppingAmount * .26 + toppingVariety * .1 + placementBalance * .18 + flagOriginality * .1 + (state.upgrades.includes('neon') ? 7 : 0));
    const completion = clampScore(fill * .35 + iceCream * .28 + toppingAmount * .14 + toppingVariety * .08 + placementBalance * .15);
    const flavor = clampScore(35 + Math.min(5, ids.length) * 7 + Math.min(2, fruitCount) * 7 + (hasCream ? 7 : 0) + (sauces ? 3 : 0) + flavorHarmony * .2);
    const price = Math.max(100, Number(product.price) || 850);
    const unitCost = Math.ceil(costForUsage(usage) * (state.upgrades.includes('farm') ? .85 : 1));
    const volumePremium = Math.min(180, layers * 16 + toppings * 15 + sauces * 10 + creams * 18);
    const fairPrice = Math.round(Math.max(
      unitCost * 1.42,
      290 + unitCost * .62 + appearance * 1.15 + completion * 1.15 + flavor * .55 + colors * 12 + volumePremium,
    ));
    const priceRatio = price / Math.max(1, fairPrice);
    let value = clampScore(100 - Math.abs(Math.log(priceRatio)) * 43);
    if (price < unitCost) value = Math.min(value, 8);
    const tasteTags = [];
    if (fruitIds.length) tasteTags.push('fruity');
    if (fruitIds.some(id => id === 'kiwi') || creamIds.some(id => id.startsWith('yogurt_'))) tasteTags.push('refreshing');
    if (ids.some(id => id.includes('chocolate') || id === 'cocoa_biscuit')) tasteTags.push('chocolate');
    if (ids.some(id => id.includes('matcha'))) tasteTags.push('matcha');
    if (creamIds.some(id => ['custard_cream', 'chocolate_cream', 'chocolate_cream_layer'].includes(id))) tasteTags.push('rich');
    return { appearance, completion, flavor, value, unitCost, fairPrice, priceRatio, usage, price, colors, hasFlag, tasteTags, criteria: { fill, layerColor, iceCream, toppingAmount, toppingVariety, placementBalance, flavorHarmony, flagOriginality } };
  }

  function processNextSale() {
    salesTimer = null;
    if (!state.businessDayActive || !state.activeProduct) return;
    if (state.customerIndex >= state.customerQueue.length) { closeBusinessDay(); return; }
    const shopper = state.customerQueue[state.customerIndex];
    sellingCustomer = shopper;
    state.currentCustomer = shopper;
    state.dailySales.customers += 1;
    els['guest-layer'].replaceChildren();
    const guest = createGuest(shopper, state.customerIndex % 8);
    renderBusinessScreen();
    const result = evaluateProduct(state.activeProduct);
    const preferenceScore = clampScore(
      result.appearance * (shopper.appearancePreference ?? .25)
      + result.completion * (shopper.completionPreference ?? .25)
      + result.flavor * (shopper.flavorPreference ?? .25)
      + result.value * (shopper.valuePreference ?? .25),
    );
    const budget = Math.max(300, Number(shopper.priceBudget) || 1000);
    const sensitivity = Math.max(.5, Number(shopper.priceSensitivity) || 1);
    const qualityAdjustedBudget = Math.max(budget * 1.05, result.fairPrice * 1.08);
    const affordability = 1 / (1 + Math.exp((result.price - qualityAdjustedBudget) / Math.max(120, qualityAdjustedBudget * .25 / sensitivity)));
    const favoriteTaste = shopper.favoriteFlavor && result.tasteTags.includes(shopper.favoriteFlavor) ? 9 : 0;
    const overpricePenalty = Math.min(.55, Math.max(0, result.priceRatio - 1.3) * .22);
    const bargainBonus = Math.min(.08, Math.max(0, .9 - result.priceRatio) * .12);
    const customerScore = clampScore(preferenceScore * .7 + state.reputation * .15 + result.value * .15 + favoriteTaste + (Math.random() * 28 - 14) - overpricePenalty * 20);
    const randomMood = Math.random() * .16 - .08;
    const purchaseChance = Math.max(.025, Math.min(.95,
      .035 + preferenceScore / 100 * .32 + result.value / 100 * .32 + affordability * .2
      + (favoriteTaste ? .03 : 0) + bargainBonus + randomMood - overpricePenalty,
    ));
    const bought = Math.random() < purchaseChance;
    const bubble = guest.querySelector('.reaction-bubble');
    salesTimer = window.setTimeout(() => {
      salesTimer = null;
      if (!state.businessDayActive) return;
      guest.classList.remove('walking');
      guest.classList.add('reacting');
      if (bought) {
        const cost = Math.ceil(costForUsage(result.usage) * (state.upgrades.includes('farm') ? .85 : 1));
        result.usage.forEach((amount, id) => { state.inventory[id] = Math.max(0, stockFor(id) - amount); });
        state.cash += result.price;
        state.totalRevenue += result.price;
        state.totalProfit += result.price - cost;
        state.totalServings += 1;
        const followers = customerScore >= 76 ? (state.upgrades.includes('influencer') ? 2 : 1) : 0;
        state.totalFollowers += followers;
        state.reviewCount += 1;
        state.reviewScoreSum += customerScore / 20;
        state.overallRating = Math.round(state.reviewScoreSum / state.reviewCount * 10) / 10;
        state.dailySales.revenue += result.price;
        state.dailySales.cost += cost;
        state.dailySales.profit += result.price - cost;
        state.dailySales.servings += 1;
        state.dailySales.satisfaction += customerScore;
        state.dailySales.followers += followers;
        bubble.textContent = result.price < result.unitCost
          ? '買いやすくてうれしい！また来ます♡'
          : result.priceRatio > 1.45 && result.value >= 70
            ? '豪華な材料で、この価格にも納得！'
            : result.priceRatio < .86
              ? 'このボリュームでこの価格はうれしい！'
              : customerScore >= 82 ? 'かわいい！また買いに来るね♡' : customerScore >= 65 ? 'おいしそう〜！' : 'おいしくいただきます♪';
        addFloatingEffect(guest, '¥' + result.price.toLocaleString('ja-JP'), 'like-effect');
        if (customerScore >= 80) addFloatingEffect(guest, '♡ 大満足', 'share-effect');
      } else {
        bubble.textContent = result.priceRatio > 1.8
          ? result.appearance >= 70 && result.completion >= 70 ? '豪華で素敵だけど、今日は少し迷っちゃう…' : 'この価格なら、もう少しボリュームがほしいかも…'
          : result.priceRatio > 1.4 && result.value < 66
            ? 'おいしそうだけど、価格とのバランスを考えちゃう…'
            : result.price > budget * 1.45
              ? result.value >= 75 ? '魅力的だけど、今日は予算を少し超えそう。また今度にしますね。' : 'おいしそうだけど、この価格は少し迷っちゃう…'
              : 'また今度買いに来ます♪';
      }
      sellingCustomer = { ...shopper, message: bought ? shopper.type + 'が「' + state.activeProduct.name + '」を購入しました！' : shopper.type + 'は今日は見るだけ。またお待ちしています♪' };
      bubble.classList.add('is-speaking');
      state.customerIndex += 1;
      state.currentCustomer = null;
      saveState();
      renderDashboard();
      renderIngredientShop();
      renderBusinessScreen();
      if (state.customerIndex >= state.customerQueue.length) {
        salesTimer = window.setTimeout(closeBusinessDay, 850);
      } else {
        salesTimer = window.setTimeout(processNextSale, 1150);
      }
    }, 650);
  }

  function businessManagementComment({ price, unitCost, priceRatio, profit, buyers, visitors, potentialVisitors, purchaseRate, satisfaction, businessScore }) {
    const unitMargin = price - unitCost;
    if (profit < 0) {
      return buyers > 0 && satisfaction >= 62 && purchaseRate >= 45
        ? `お客さんには好評で、${buyers}人に購入してもらいました。しかし、材料費を差し引くと${yen(Math.abs(profit))}の赤字です。次回は1個あたりの材料費${yen(unitCost)}を上回る価格にしましょう。`
        : `販売価格より材料費のほうが高く、${buyers}個売れても${yen(Math.abs(profit))}の赤字になりました。次回は1個あたりの材料費${yen(unitCost)}を回収できる価格を設定しましょう。`;
    }
    if (price < unitCost && buyers === 0) {
      return `今回は購入がありませんでした。販売価格${yen(price)}は1個あたりの材料費${yen(unitCost)}を下回るため、売れた場合も赤字になります。次回は材料費を上回る価格を設定しましょう。`;
    }
    if (price < unitCost * 1.18 && buyers > 0) {
      return `買いやすい価格で${buyers}人に購入してもらいましたが、1個あたりの粗利は${yen(unitMargin)}です。次回は少し価格を上げると、材料費を回収しながら利益を伸ばせます。`;
    }
    if (priceRatio > 1.3 && (visitors < potentialVisitors * .78 || purchaseRate < 45 || buyers === 0)) {
      return `1個あたりの粗利は${yen(unitMargin)}ですが、価格に対して来店は${visitors}人、購入は${buyers}人でした。次回はパフェの品質に合う価格を検討しましょう。`;
    }
    if (buyers === 0) {
      return `今回は${visitors}人が来店しましたが、購入にはつながりませんでした。価格とパフェの完成度・ボリュームのバランスを見直してみましょう。`;
    }
    if (businessScore >= 76 && profit > 0) {
      return `価格、集客、購入数のバランスが取れ、材料費${yen(unitCost * buyers)}を差し引いて${yen(profit)}の利益が出ました。この価格設定を活かしていきましょう。`;
    }
    if (priceRatio > 1.35 && purchaseRate < 55) {
      return `購入率は${Math.round(purchaseRate)}%でした。価格に見合うボリュームや盛り付けを工夫するか、少し価格を調整すると購入につながりそうです。`;
    }
    return `来店${visitors}人、購入${buyers}人、利益${yen(profit)}でした。パフェの品質と価格のバランスを保ちながら、次の営業につなげましょう。`;
  }

  function localSaleEvaluation(craftsmanship, daily, satisfaction, potentialVisitors) {
    const visitors = Number(daily.customers) || 0;
    const buyers = Number(daily.servings) || 0;
    const sales = visitors ? buyers / visitors * 100 : 0;
    const unitCost = craftsmanship.unitCost;
    const priceRatio = craftsmanship.priceRatio;
    let priceScore = clampScore(100 - Math.abs(Math.log(priceRatio)) * 43);
    let priceJudgment = priceRatio < .78 ? '安すぎる' : priceRatio <= 1.35 ? '適正価格' : priceRatio <= 1.8 ? 'やや高め' : '高すぎる';
    if (craftsmanship.price < unitCost) {
      priceScore = Math.min(priceScore, 8);
      priceJudgment = '赤字価格';
    }
    const trafficScore = clampScore((visitors / Math.max(1, potentialVisitors)) * 100);
    const unitProfitMargin = (craftsmanship.price - unitCost) / Math.max(1, craftsmanship.price);
    const profitabilityScore = craftsmanship.price < unitCost
      ? clampScore(35 * craftsmanship.price / Math.max(1, unitCost))
      : clampScore(55 + unitProfitMargin * 75);
    let businessScore = clampScore(priceScore * .26 + trafficScore * .2 + clampScore(sales) * .18 + profitabilityScore * .36);
    if (daily.profit < 0) businessScore = Math.min(businessScore, 39);
    const businessComment = businessManagementComment({
      price: craftsmanship.price,
      unitCost,
      priceRatio,
      profit: Number(daily.profit) || 0,
      buyers,
      visitors,
      potentialVisitors,
      purchaseRate: sales,
      satisfaction,
      businessScore,
    });
    const scores = {
      appearance: craftsmanship.appearance,
      colorHarmony: craftsmanship.criteria.layerColor,
      placement: craftsmanship.criteria.placementBalance,
      balance: craftsmanship.criteria.placementBalance,
      combination: craftsmanship.criteria.flavorHarmony,
      originality: craftsmanship.criteria.flagOriginality,
      value: priceScore,
      sales: clampScore(sales),
      satisfaction: clampScore(satisfaction),
      business: businessScore,
    };
    let total = clampScore(scores.appearance * .12 + scores.colorHarmony * .08 + scores.placement * .08 + scores.balance * .07 + scores.combination * .1 + scores.originality * .05 + scores.value * .14 + scores.sales * .1 + scores.satisfaction * .08 + scores.business * .18);
    total = Math.min(total, Math.round(48 + scores.sales * .52));
    if (daily.profit < 0) total = Math.min(total, 49);
    if (!buyers) total = Math.min(total, 42);
    const explanation = craftsmanship.price < unitCost
      ? `販売価格が1個あたりの材料費${yen(unitCost)}を下回り、売れるほど赤字になります。`
      : priceJudgment === '適正価格'
        ? '品質・ボリューム・材料費に見合った価格です。'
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
      comment: `${explanation} 来店${visitors}人のうち${buyers}人が購入しました（購入率${Math.round(sales)}%）。`,
      businessComment,
      businessScore,
      goodPoints: [scores.combination >= 65 ? '材料同士の味の相性がまとまっています。' : '材料の持ち味が評価できる組み合わせです。', scores.appearance >= 65 ? '色や盛り付けに目を引く魅力があります。' : 'パフェらしい彩りと手作り感があります。'],
      improvements: [scores.colorHarmony < 65 ? '色の明暗や反対色を足し、色の重なりに変化をつけましょう。' : '色の組み合わせをさらに整えると、写真でも魅力が伝わります。', daily.profit < 0 ? '販売価格を材料費より高く設定し、売れるほど赤字になる状態を避けましょう。' : scores.business < 65 ? '来店数、購入率、1個あたりの利益を見て価格を調整しましょう。' : 'フルーツやトッピングの位置を少し調整すると、全体がさらに引き締まります。'],
      aiEnabled: false,
    };
  }

  async function requestSaleEvaluation(result, craftsmanship) {
    const product = result.product;
    const positionedPlacements = [
      ...productLayerPlacements(product).map(placement => ({ ...placement, placement: 'layer' })),
      ...productToppingPlacements(product).map(placement => ({ ...placement, placement: 'topping' })),
      ...productSauceStrokes(product).map(stroke => {
        const points = stroke.points || [];
        return { id: stroke.id, placement: 'sauce', x: points.length ? points.reduce((sum, point) => sum + point.x, 0) / points.length : 50, y: points.length ? points.reduce((sum, point) => sum + point.y, 0) / points.length : 0 };
      }),
      ...(product.creamStrokes || []).map(stroke => {
        const points = (stroke.segments || []).flat();
        return { id: stroke.id, placement: 'cream', x: points.length ? points.reduce((sum, point) => sum + point.x, 0) / points.length : 50, y: points.length ? points.reduce((sum, point) => sum + point.y, 0) / points.length : 0 };
      }),
    ];
    try {
      const imageDataUrl = await captureProductImage(product);
      const materials = positionedPlacements.map(placement => ({
        id: placement.id,
        amount: Math.max(1, Number(placement.amount) || 1),
        x: Number(placement.x) || 50,
        y: Number(placement.y) || 0,
        placement: placement.placement,
      }));
      const response = await fetch('/api/parfait/evaluate-sale', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageDataUrl,
          productName: result.product.name,
          priceYen: result.product.price,
          fairPriceYen: craftsmanship.fairPrice,
          visitors: result.customers,
          potentialVisitors: result.potentialVisitors,
          buyers: result.servings,
          upgrades: result.upgrades || state.upgrades,
          materials,
          quality: {
            appearance: craftsmanship.appearance,
            completion: craftsmanship.completion,
            colorHarmony: craftsmanship.criteria.layerColor,
            balance: craftsmanship.criteria.placementBalance,
            flavor: craftsmanship.flavor,
            plating: craftsmanship.criteria.placementBalance,
            originality: craftsmanship.criteria.flagOriginality,
            satisfaction: result.satisfaction,
            hasFlag: craftsmanship.hasFlag,
          },
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'AI評価に接続できませんでした。');
      const isCurrentResult = state.lastResult?.day === result.day && state.lastResult?.product?.id === result.product.id;
      const journalEntry = state.history.find(item => item.day === result.day && item.product?.id === result.product.id);
      if (!isCurrentResult && !journalEntry) return;
      state.totalProfit += payload.profitYen - result.profit;
      result.aiEvaluation = payload;
      result.aiEvaluationStatus = payload.aiEnabled ? 'ready' : 'fallback';
      result.revenue = payload.revenueYen;
      result.cost = payload.totalCostYen;
      result.profit = payload.profitYen;
      result.unitCost = Number(payload.unitCost) || result.unitCost;
      result.comment = payload.comment || result.comment;
      result.evaluation.total = payload.total;
      result.evaluation.criteria = { ...result.evaluation.criteria, ...payload.scores };
      result.businessScore = Number(payload.scores?.business ?? result.businessScore) || 0;
      result.evaluation.businessScore = result.businessScore;
      result.evaluation.criteria.business = result.businessScore;
      if (journalEntry) {
        journalEntry.score = payload.total;
        journalEntry.profit = payload.profitYen;
        journalEntry.revenue = payload.revenueYen;
        journalEntry.cost = payload.totalCostYen;
        journalEntry.businessScore = result.businessScore;
        journalEntry.aiEvaluation = payload;
        journalEntry.aiEvaluationStatus = result.aiEvaluationStatus;
      }
      saveState();
      if (isCurrentResult) renderReport(result);
    } catch (error) {
      const isCurrentResult = state.lastResult?.day === result.day && state.lastResult?.product?.id === result.product.id;
      const journalEntry = state.history.find(item => item.day === result.day && item.product?.id === result.product.id);
      if (!isCurrentResult && !journalEntry) return;
      result.aiEvaluationStatus = 'error';
      result.aiEvaluationError = error.message || 'AI評価に接続できませんでした。基本評価を表示します。';
      if (journalEntry) {
        journalEntry.aiEvaluationStatus = 'error';
        journalEntry.aiEvaluationError = result.aiEvaluationError;
      }
      saveState();
      if (isCurrentResult) renderReport(result);
    }
  }

  function closeBusinessDay() {
    if (!state.businessDayActive) return;
    if (salesTimer) window.clearTimeout(salesTimer);
    salesTimer = null;
    const finishedDay = state.day;
    const daily = state.dailySales;
    const product = JSON.parse(JSON.stringify(state.activeProduct));
    const craftsmanship = evaluateProduct(product);
    const potentialVisitors = potentialCustomersPerDay(productQualityScore(craftsmanship));
    const satisfaction = daily.servings ? Math.round(daily.satisfaction / daily.servings) : 0;
    const purchaseRate = daily.customers ? Math.round(daily.servings / daily.customers * 100) : 0;
    const rating = Math.round(satisfaction / 20 * 10) / 10;
    const demandScore = state.customerQueue.length ? daily.servings / state.customerQueue.length : 0;
    const salesScore = clampScore(demandScore * 100);
    const criteria = {
      ...craftsmanship.criteria,
      sales: salesScore,
      satisfaction,
    };
    const aiEvaluation = localSaleEvaluation(craftsmanship, daily, satisfaction, potentialVisitors);
    const total = aiEvaluation.total;
    criteria.business = aiEvaluation.businessScore;
    const evaluation = {
      appearance: craftsmanship.appearance,
      completion: craftsmanship.completion,
      flavor: craftsmanship.flavor,
      sales: salesScore,
      satisfaction,
      rating,
      total,
      businessScore: aiEvaluation.businessScore,
      criteria,
    };
    if (daily.servings) state.reputation = Math.max(0, Math.min(100, Math.round(state.reputation * .78 + satisfaction * .22)));
    const rank = rankForRevenue(state.totalRevenue).name;
    const comments = total >= 86
      ? ['見た目も味も大好評でした！このパフェは看板商品になりそうです。', 'お客さんの笑顔がいっぱいでした。自信を持っておすすめできる一品です！']
      : total >= 68
        ? ['丁寧に作った魅力が伝わりました。次は盛り付けを少し工夫すると、もっと人気が出そうです。', 'おいしいパフェでした！素材の組み合わせを変えて、次の商品にも挑戦してみましょう。']
        : ['最初の販売、おつかれさまでした。次は材料や飾りの組み合わせを試してみましょう。', 'お店に並べられましたね。お客さんの反応をヒントに、新しい一杯を作ってみましょう。'];
    const comment = aiEvaluation.comment || comments[Math.floor(Math.random() * comments.length)];
    const result = {
      day: finishedDay,
      product,
      servings: daily.servings,
      customers: daily.customers,
      potentialVisitors,
      purchaseRate,
      unitCost: craftsmanship.unitCost,
      fairPrice: craftsmanship.fairPrice,
      revenue: daily.revenue,
      profit: daily.profit,
      cost: daily.cost,
      satisfaction,
      businessScore: aiEvaluation.businessScore,
      businessComment: aiEvaluation.businessComment,
      upgrades: [...state.upgrades],
      rank,
      evaluation,
      aiEvaluation,
      aiEvaluationStatus: 'pending',
      comment,
    };
    state.lastResult = result;
    state.history.unshift({
      day: finishedDay,
      menuName: product.name,
      customers: daily.customers || 0,
      potentialVisitors,
      servings: daily.servings,
      revenue: daily.revenue,
      unitCost: craftsmanship.unitCost,
      fairPrice: craftsmanship.fairPrice,
      profit: daily.profit,
      followersGained: daily.followers,
      score: total,
      businessScore: aiEvaluation.businessScore,
      businessComment: aiEvaluation.businessComment,
      rating,
      satisfaction,
      evaluation,
      product,
      cost: daily.cost,
      price: product.price,
      aiEvaluation,
      aiEvaluationStatus: 'pending',
      date: new Intl.DateTimeFormat('ja-JP', { month: 'numeric', day: 'numeric' }).format(new Date()),
    });
    state.businessDayActive = false;
    state.currentCustomer = null;
    state.activeProduct = null;
    sellingCustomer = null;
    els['guest-layer'].replaceChildren();
    state.day += 1;
    saveState();
    renderAll();
    updateDailyBrief().catch(() => {});
    navigateTo('result');
    els['result-section'].scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast('販売終了！ 「' + product.name + '」の結果を確認しましょう。');
    requestSaleEvaluation(result, craftsmanship);
  }

  function renderDashboard() {
    const rank = rankForRevenue(state.totalRevenue);
    els['metric-day'].textContent = String(state.day);
    els['metric-cash'].textContent = yen(state.cash);
    els['metric-followers'].textContent = state.totalFollowers.toLocaleString('ja-JP');
    els['metric-rating'].textContent = state.reviewCount ? state.overallRating.toFixed(1) : '—';
    els['metric-rank'].textContent = rank.name + ' · 評判 ' + Math.round(state.reputation || 0);
    els['shop-cash'].textContent = yen(state.cash);
    els['shop-cash-value'].textContent = yen(state.cash);
  }

  function renderDailyBrief() {
    if (!gameData?.dailyBrief) return;
    const { weather, trend } = gameData.dailyBrief;
    els['weather-emoji'].textContent = weather.emoji;
    els['weather-label'].textContent = weather.label;
    els['weather-note'].textContent = weather.note;
    els['trend-tag'].textContent = trend.tag;
    els['trend-title'].textContent = trend.title;
  }

  function renderSlots() {
    els['slot-grid'].replaceChildren();
    const isComplete = state.handmadeStage === 'complete';
    const isFlagEditor = state.handmadeStage === 'flag';
    els['craft-editing-screen'].hidden = isComplete || isFlagEditor;
    els['flag-editor-screen'].hidden = !isFlagEditor;
    els['craft-complete-screen'].hidden = !isComplete;
    if (isComplete) {
      renderHandmadeComplete();
      document.querySelectorAll('.craft-stage').forEach(button => {
        const active = button.dataset.step === 'complete';
        button.classList.toggle('active', active);
        button.classList.toggle('complete', button.dataset.step !== 'complete');
        button.disabled = false;
        button.setAttribute('aria-current', active ? 'step' : 'false');
      });
      document.getElementById('stage-progress').textContent = 'STEP 5 / 5';
      return;
    }
    if (isFlagEditor) {
      renderFlagEditor();
      document.querySelectorAll('.craft-stage').forEach(button => {
        const active = button.dataset.step === 'flag';
        button.classList.toggle('active', active);
        button.classList.toggle('complete', button.dataset.step === 'layers' ? state.craftItems.length > 0 : button.dataset.step === 'toppings' ? state.craftToppings.length + state.craftSauces.length > 0 : button.dataset.step === 'icecream' ? state.craftCreamStrokes.length > 0 : button.dataset.step === 'flag' ? state.flagPlaced : false);
        button.disabled = button.dataset.step === 'complete' && !state.flagPlaced;
        button.setAttribute('aria-current', active ? 'step' : 'false');
      });
      document.getElementById('stage-progress').textContent = 'STEP 4 / 5';
      return;
    }
    const stepIndex = Math.max(0, CRAFT_STEPS.findIndex(item => item.id === state.handmadeStage));
    const step = CRAFT_STEPS[stepIndex];
    state.craftStep = step.id;
    state.activeTool = step.tool;
    const acceptedTypes = step.types;
    const visibleSlots = SLOT_ORDER.filter(slot => gameData.ingredients[slot].some(item => acceptedTypes.includes(item.craftType)));
    let activeItem = findCatalogItem(state.activeItemId);
    if (!activeItem || activeItem.unlocked === false || !acceptedTypes.includes(activeItem.craftType)) {
      activeItem = null;
      state.activeItemId = '';
    }
    els['active-tool-icon'].textContent = String(stepIndex + 1).padStart(2, '0');
    els['active-tool-icon'].setAttribute('aria-label', step.toolName);
    els['active-tool-name'].textContent = step.toolName;
    const activePlacements = step.id === 'layers' ? state.craftItems : step.id === 'icecream' ? state.craftCreamStrokes : [...state.craftToppings, ...state.craftSauces];
    els['stage-instruction'].textContent = !activePlacements.length && !activeItem
      ? (step.id === 'layers' ? '空のグラスです。最初の層に使う材料を選んでください。' : '飾りたい材料を選んでください。')
      : step.instruction;
    els['material-stage-label'].textContent = 'STEP ' + String(stepIndex + 1).padStart(2, '0') + ' · ' + step.title;
    els['material-tray-title'].textContent = step.id === 'layers' ? '層に使う材料を選ぶ' : step.id === 'icecream' ? '絞るアイスの味を選ぶ' : 'グラスに飾る材料を選ぶ';
    els['material-tray-hint'].textContent = step.id === 'layers'
      ? '材料をタップするたびに、選んだ量で層が重なります。'
      : step.id === 'icecream'
        ? '味を選んだら、グラスの中を押しながらなぞって絞ります。'
        : activeItem?.craftType === 'sauce'
          ? '太さを調整してから、グラスの中をなぞってソースを描きます。'
          : 'フルーツや飾りはタップして追加。ソースは太さを調整してなぞります。';
    const selectedMaterial = els['selected-material'];
    selectedMaterial.replaceChildren();
    const selectedIcon = document.createElement('span');
    if (activeItem) selectedIcon.append(makeIngredientVisual(activeItem, 1));
    else selectedIcon.classList.add('ingredient-icon-empty');
    const selectedName = document.createElement('b');
    selectedName.textContent = activeItem ? activeItem.name + ' を選択中' : '材料を選んでください';
    selectedMaterial.append(selectedIcon, selectedName);
    els['add-selected-material'].hidden = true;
    els['add-selected-material'].disabled = true;
    const amountTool = step.id === 'layers' && ['grain', 'layer_cream'].includes(activeItem?.craftType);
    const sauceTool = step.id === 'toppings' && activeItem?.craftType === 'sauce';
    const selectedSauce = state.selectedCraftItemId.match(/^sauce:.+:(\d+)$/);
    const selectedSauceStroke = selectedSauce ? state.craftSauces[Number(selectedSauce[1])] : null;
    els['portion-input'].parentElement.hidden = !amountTool && !sauceTool;
    els['portion-input'].min = sauceTool ? String(SAUCE_WIDTH_MIN) : '1';
    els['portion-input'].max = sauceTool ? String(SAUCE_WIDTH_MAX) : '5';
    els['portion-input'].step = sauceTool ? '0.1' : '1';
    els['portion-label'].textContent = sauceTool ? 'ソースの太さ' : '重ねる量';
    if (sauceTool) {
      const selectedWidth = selectedSauceStroke?.id === activeItem.id ? selectedSauceStroke.width : state.sauceBrushWidth;
      els['portion-input'].value = String(Math.max(SAUCE_WIDTH_MIN, Math.min(SAUCE_WIDTH_MAX, Number(selectedWidth) || sauceWidth(activeItem.id))));
      els['portion-value'].textContent = Number(els['portion-input'].value).toFixed(1);
    } else {
      els['portion-input'].value = String(state.craftPortion || 2);
      els['portion-value'].textContent = String(state.craftPortion || 2);
    }
    els['craft-piece-count'].textContent = '層 ' + state.craftItems.length + ' 段 · 飾り ' + (state.craftToppings.length + state.craftSauces.length) + ' 点 · アイス ' + state.craftCreamStrokes.length + ' 絞り';
    const latestUndo = state.craftUndo.at(-1);
    const undoMatchesStage = !latestUndo?.type || (step.id === 'layers' ? latestUndo.type === 'layer' : step.id === 'icecream' ? latestUndo.type === 'cream' : ['topping', 'sauce'].includes(latestUndo.type));
    const canUndoCream = state.craftCreamStrokes.length > 0 || state.craftUndo.at(-1)?.type === 'cream-remove';
    els['undo-craft'].disabled = step.id === 'icecream' ? !canUndoCream || serving || investing || producing || analyzing : !state.craftUndo.length || !undoMatchesStage || serving || investing || producing || analyzing;
    els['remove-craft'].disabled = !state.selectedCraftItemId || serving || investing || producing || analyzing;
    els['craft-guide-copy'].textContent = step.id === 'layers'
      ? 'タップした順に底から積み重なります。追加した層は一覧の矢印で順番を変えられます。'
      : step.id === 'icecream'
        ? 'グラスの内側で押しながらなぞると、選んだ味のアイスが絞られます。'
        : '材料をタップして追加します。ソースはグラスの中をなぞって描けます。';
    els['craft-list-title'].textContent = step.id === 'layers' ? '作った層' : step.id === 'icecream' ? '絞ったアイス' : '飾ったトッピング・ソース';
    els['craft-list-order'].textContent = step.id === 'layers' ? '下から順' : '追加した順 · タップで選択';
    els['finish-craft-button'].disabled = serving || investing || producing || analyzing || !state.craftItems.length;
    els['finish-craft-button'].textContent = step.id === 'layers' ? 'アイスを絞る →' : step.id === 'icecream' ? 'トッピングを飾る →' : 'オリジナルの旗を作る →';
    els['new-parfait-button'].disabled = serving || investing || producing || analyzing;
    renderCraftMaterialList();
    document.querySelectorAll('.craft-stage').forEach(button => {
      const active = button.dataset.step === step.id;
      button.classList.toggle('active', active);
      button.classList.toggle('complete', button.dataset.step === 'layers' ? state.craftItems.length > 0 : button.dataset.step === 'toppings' ? state.craftToppings.length + state.craftSauces.length > 0 : button.dataset.step === 'icecream' ? state.craftCreamStrokes.length > 0 : button.dataset.step === 'flag' ? state.flagPlaced : false);
      button.disabled = (button.dataset.step !== 'layers' && button.dataset.step !== 'complete' && !state.craftItems.length)
        || (button.dataset.step === 'complete' && (!state.craftItems.length || !state.flagPlaced));
      button.setAttribute('aria-current', active ? 'step' : 'false');
    });
    document.getElementById('stage-progress').textContent = 'STEP ' + (stepIndex + 1) + ' / 5';
    els['previous-stage'].disabled = stepIndex === 0;
    els['previous-stage'].textContent = stepIndex === 0 ? '← 前の工程' : stepIndex === 1 ? '← 層を編集する' : '← アイスを絞る';
    visibleSlots.forEach((slot, index) => {
      const group = document.createElement('section');
      group.className = 'layer-group layer-' + slot;
      group.setAttribute('aria-labelledby', 'layer-heading-' + slot);
      const heading = document.createElement('div');
      heading.className = 'layer-heading';
      const top = document.createElement('span');
      top.className = 'slot-label';
      const number = document.createElement('i');
      number.textContent = '0' + (index + 1);
      const title = document.createElement('strong');
      title.id = 'layer-heading-' + slot;
      title.textContent = state.handmadeStage === 'toppings' && slot === 'texture' ? 'チョコペン' : gameData.slots[slot];
      top.append(number, title);
      const placedCount = activePlacements.filter(placement => placement.slot === slot).length;
      const selectedLabel = document.createElement('span');
      selectedLabel.className = 'layer-selected';
      selectedLabel.textContent = placedCount ? '使用 ' + placedCount + ' 点' : '';
      heading.append(top, selectedLabel);
      const cards = document.createElement('div');
      cards.className = 'ingredient-cards';
      gameData.ingredients[slot].filter(item => acceptedTypes.includes(item.craftType)).forEach(item => {
        const unlocked = state.unlockedIngredients.includes(item.id);
        const hasStock = canAddIngredient(item.id, 1);
        const selected = state.activeItemId === item.id;
        const card = document.createElement('button');
        card.type = 'button';
        card.dataset.itemId = item.id;
        card.className = 'ingredient-card' + (selected ? ' selected' : '') + (!unlocked ? ' locked' : '');
        card.draggable = false;
        if (state.handmadeStage === 'toppings') card.style.touchAction = 'none';
        card.setAttribute('aria-pressed', String(selected));
        const isPipingIngredient = ['icecream', 'whipped'].includes(item.craftType);
        const actionLabel = isPipingIngredient ? '選んで絞る' : item.craftType === 'sauce' ? '選んでなぞる' : 'タップして追加';
        card.setAttribute('aria-label', gameData.slots[slot] + '：' + item.name + '、' + yen(item.cost) + '、' + actionLabel + (selected ? '、選択中' : ''));
        card.disabled = serving || investing || producing || analyzing;
        const icon = document.createElement('span');
        icon.className = 'ingredient-icon';
        if (unlocked) icon.append(makeIngredientVisual(item, 1));
        else icon.classList.add('ingredient-icon-locked');
        icon.style.setProperty('--ingredient-color', item.color);
        const name = document.createElement('strong');
        name.className = 'ingredient-name';
        name.textContent = item.name;
        const price = document.createElement('span');
        price.className = 'ingredient-price';
        price.textContent = unlocked ? '在庫 ' + stockFor(item.id) + ' 回分 · ' + yen(item.cost) + '/回' : '未解放 · 仕入れで追加';
        const status = document.createElement('span');
        status.className = 'ingredient-status';
        status.textContent = unlocked && hasStock ? (isPipingIngredient ? (selected ? '味を選択中' : '選んで絞る') : item.craftType === 'sauce' ? (selected ? 'なぞって描く' : '選んで描く') : 'タップして追加') : unlocked ? '在庫なし · 仕入れへ' : '新材料 · 仕入れへ';
        card.append(icon, name, price, status);
        card.addEventListener('click', () => {
          if (serving || investing || producing || analyzing) return;
          if (!unlocked) {
            showToast(item.name + 'は仕入れ画面で購入できます。');
            navigateTo('shop');
            return;
          }
          if (isPipingIngredient) {
            state.activeItemId = item.id;
            state.selections[item.slot] = item.id;
            state.selectedCraftItemId = '';
            state.craftCompleted = false;
            clearAnalysis();
            if (state.handmadeStage !== 'icecream') selectCraftStep('icecream');
            else { renderSlots(); renderPreview(); renderAnalysis(); renderProductionControls(); saveState(); }
            return;
          }
          if (SAUCE_TYPES.includes(item.craftType)) {
            state.activeItemId = item.id;
            state.selections[item.slot] = item.id;
            state.selectedCraftItemId = '';
            state.craftCompleted = false;
            clearAnalysis();
            renderSlots(); renderPreview(); renderAnalysis(); renderProductionControls(); saveState();
            showToast('グラスの内側を押しながらなぞってソースを描きます。');
            return;
          }
          addCraftPlacements(item.id, step.id === 'layers' ? Number(els['portion-input'].value) : 1);
        });
        cards.append(card);
      });
      group.append(heading, cards);
      els['slot-grid'].append(group);
    });
  }

  function selectCraftMaterial(item) {
    state.selections[item.slot] = item.id;
    state.activeItemId = item.id;
    state.selectedCraftItemId = '';
    const target = ['icecream', 'whipped'].includes(item.craftType) ? 'icecream' : DECORATION_TYPES.includes(item.craftType) ? 'toppings' : 'layers';
    if (state.handmadeStage !== target) {
      selectCraftStep(target);
      return;
    }
    state.craftCompleted = false;
    clearAnalysis();
    renderSlots();
    renderPreview();
    renderAnalysis();
    renderProductionControls();
    saveState();
  }

  function renderCraftMaterialList() {
    const type = state.handmadeStage === 'layers' ? 'layer' : state.handmadeStage === 'icecream' ? 'cream' : 'topping';
    const items = type === 'layer'
      ? (state.craftItems || []).map((placement, index) => ({ type: 'layer', placement, index }))
      : type === 'cream'
        ? (state.craftCreamStrokes || []).map((stroke, index) => ({ type: 'cream', placement: { id: stroke.id, amount: 1 }, index }))
        : [
        ...(state.craftToppings || []).map((placement, index) => ({ type: 'topping', placement, index })),
        ...(state.craftSauces || []).map((placement, index) => ({ type: 'sauce', placement, index })),
      ];
    els['craft-material-list'].replaceChildren();
    els['craft-material-empty'].hidden = items.length > 0;
    items.forEach(({ type: itemType, placement, index }, rowIndex) => {
      const item = findCatalogItem(placement.id);
      if (!item) return;
      const row = document.createElement('li');
      const selectedKey = itemType + ':' + item.id + ':' + index;
      row.className = 'craft-material-row' + (state.selectedCraftItemId === selectedKey ? ' selected' : '');
      const choose = document.createElement('button');
      choose.type = 'button';
      choose.className = 'craft-material-select';
      choose.setAttribute('aria-pressed', String(state.selectedCraftItemId === selectedKey));
      const number = document.createElement('span');
      number.className = 'craft-material-number';
      number.textContent = String(rowIndex + 1).padStart(2, '0');
      const visual = document.createElement('span');
      visual.className = 'craft-material-icon';
      visual.append(makeIngredientVisual(item, placement.amount));
      const name = document.createElement('strong');
      name.textContent = item.name + (Number(placement.amount) > 1 ? ' ×' + placement.amount : '');
      choose.append(number, visual, name);
      choose.addEventListener('click', () => {
        state.selectedCraftItemId = selectedKey;
        state.activeItemId = item.id;
        renderSlots();
        renderPreview();
      });
      let reorder = null;
      if (itemType === 'layer') {
        reorder = document.createElement('span');
        reorder.className = 'craft-material-reorder';
        const up = document.createElement('button');
        up.type = 'button'; up.textContent = '↑'; up.disabled = index === items.length - 1 || serving || investing || producing || analyzing;
        up.setAttribute('aria-label', item.name + 'を1段上へ移動');
        up.addEventListener('click', () => moveCraftLayer(index, 1));
        const down = document.createElement('button');
        down.type = 'button'; down.textContent = '↓'; down.disabled = index === 0 || serving || investing || producing || analyzing;
        down.setAttribute('aria-label', item.name + 'を1段下へ移動');
        down.addEventListener('click', () => moveCraftLayer(index, -1));
        reorder.append(up, down);
      }
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'craft-material-delete';
      remove.textContent = '削除';
      remove.setAttribute('aria-label', (rowIndex + 1) + '番目の' + item.name + 'を削除');
      remove.disabled = serving || investing || producing || analyzing;
      remove.addEventListener('click', () => removeCraftAt(itemType, index));
      if (reorder) row.append(choose, reorder, remove);
      else row.append(choose, remove);
      els['craft-material-list'].append(row);
    });
  }

  function startNewHandmadeParfait() {
    if (serving || investing || producing || analyzing || state.businessDayActive) return;
    state.activeProduct = null;
    state.lastResult = null;
    state.craftItems = [];
    state.craftToppings = [];
    state.craftSauces = [];
    state.craftCreamStrokes = [];
    state.flagStrokes = [];
    state.flagPlaced = false;
    flagEraseMode = false;
    state.craftUndo = [];
    state.selectedCraftItemId = '';
    state.activeItemId = '';
    state.craftStep = 'layers';
    state.handmadeStage = 'layers';
    state.activeTool = 'spoon';
    state.craftCompleted = false;
    state.lastSavedCraftSignature = '';
    state.menuName = '新しいパフェ';
    els['menu-name'].value = state.menuName;
    els['handmade-name'].value = state.menuName;
    clearAnalysis();
    renderSlots();
    renderPreview();
    renderAnalysis();
    renderProductionControls();
    saveState();
  }

  function selectCraftStep(stepId) {
    if (serving || investing || producing || analyzing) return;
    if (stepId === 'complete') return finishHandmadeCreation();
    if (stepId !== 'layers' && !state.craftItems.length) {
      showToast('先にグラスの中へ層を作ってください。');
      return;
    }
    const step = CRAFT_STEPS.find(candidate => candidate.id === stepId);
    if (!step && stepId !== 'flag') return;
    if (state.handmadeStage !== stepId) state.selectedCraftItemId = '';
    state.craftStep = stepId;
    state.handmadeStage = stepId;
    state.activeTool = step?.tool || 'piping';
    const current = findCatalogItem(state.activeItemId);
    if (!step || !current || current.unlocked === false || !step.types.includes(current.craftType)) {
      state.activeItemId = '';
    }
    renderSlots();
    renderPreview();
    renderAnalysis();
    renderProductionControls();
    saveState();
  }

  function renderAnalysis() {
    const valid = currentAnalysis && currentAnalysisSignature === recipeSignature();
    els['tasting-result'].hidden = !valid;
    els['tasting-hint'].hidden = Boolean(valid);
    els['analyze-button'].disabled = serving || investing || producing || analyzing || !selectedRecipeUnlocked() || (!(state.craftItems || []).length && !(state.craftToppings || []).length && !(state.craftSauces || []).length && !(state.craftCreamStrokes || []).length);
    if (!valid) return;
    els['ai-product-name'].textContent = currentAnalysis.productName;
    els['ai-description'].textContent = currentAnalysis.description;
    els['analysis-mode'].textContent = currentAnalysis.aiEnabled ? 'OpenAIのパフェ分析' : 'カフェの試食ノートによる分析';
    const scores = [
      ['味の相性', currentAnalysis.scores.taste, '😋'],
      ['見た目', currentAnalysis.scores.visual, '🎨'],
      ['独創性', currentAnalysis.scores.originality, '💡'],
      ['お客さんの好み', currentAnalysis.scores.customerFit, '♡'],
    ];
    els['ai-score-grid'].replaceChildren();
    scores.forEach(([label, score, icon]) => {
      const row = document.createElement('div');
      row.className = 'ai-score';
      const title = document.createElement('span');
      title.textContent = icon + ' ' + label;
      const track = document.createElement('span');
      track.className = 'ai-score-track';
      const fill = document.createElement('i');
      fill.style.width = Math.max(0, Math.min(100, Number(score) || 0)) + '%';
      track.append(fill);
      const value = document.createElement('strong');
      value.textContent = String(score);
      row.append(title, track, value);
      els['ai-score-grid'].append(row);
    });
  }

  function currentProductAlreadyRegistered() {
    const name = els['menu-name'].value.trim();
    const sauceSignature = strokes => JSON.stringify((strokes || []).map(stroke => [stroke.id, Math.round((Number(stroke.width) || sauceWidth(stroke.id)) * 10) / 10, (stroke.points || []).map(point => [Math.round(point.x * 10) / 10, Math.round(point.y * 10) / 10])]));
    return state.products.some(product => product.name === name
      && SLOT_ORDER.every(slot => product.slots?.[slot] === state.selections[slot])
      && Array.isArray(product.craftItems)
      && JSON.stringify(product.craftItems.map(item => [item.id, Math.round(Number(item.x) || 0), Math.round(Number(item.y) || 0), Number(item.amount) || 1])) === JSON.stringify(recipePlacementsForCurrentLayout().map(item => [item.id, Math.round(Number(item.x) || 0), Math.round(Number(item.y) || 0), Number(item.amount) || 1]))
      && sauceSignature(product.sauces) === sauceSignature(state.craftSauces));
  }

  function renderProductionControls() {
    const cost = ingredientCost();
    const hasCraft = Boolean((state.craftItems || []).length || (state.craftToppings || []).length || (state.craftSauces || []).length || (state.craftCreamStrokes || []).length);
    const enoughCash = state.cash >= cost;
    const hasCurrentAnalysis = currentAnalysis && currentAnalysisSignature === recipeSignature();
    const registered = currentProductAlreadyRegistered();
    els['register-cost'].textContent = yen(cost);
    els['register-button'].disabled = serving || investing || producing || analyzing || !hasCurrentAnalysis || !selectedRecipeUnlocked() || !enoughCash || registered || !hasCraft;
    els['register-caption'].textContent = registered
      ? 'このレシピと商品名は図鑑に登録済みです'
      : !hasCurrentAnalysis ? '完成したパフェをAIに見てもらいましょう' : !enoughCash ? '試作材料費をまかなう資金がありません' : '試作材料費を支払い、パフェ図鑑に保存します';
    els['register-note'].textContent = !enoughCash ? '所持金 ' + yen(state.cash) + ' ／ 試作材料費 ' + yen(cost) + '。材料を選び直すか、営業して資金を増やしましょう。' : '';
    els['serve-button'].disabled = serving || investing || producing || analyzing || !hasCraft;
    els['serve-caption'].textContent = hasCraft
      ? '完成したパフェは、今回の販売商品としてお店に登録できます。'
      : '材料をグラスに入れて、今回のお店のおすすめを作りましょう。';
    els['reset-button'].disabled = serving || investing || producing || analyzing || state.businessDayActive;
    els['menu-name'].disabled = serving || investing || producing || state.businessDayActive;
    els['price-input'].disabled = serving || investing || producing || state.businessDayActive;
  }

  function renderEconomics() {
    const cost = ingredientCost();
    const price = Math.max(0, Number(els['price-input'].value) || 0);
    els['unit-cost'].textContent = yen(cost);
    els['unit-price'].textContent = yen(price);
    els['unit-profit'].textContent = yen(price - cost);
    els['unit-profit'].classList.toggle('negative', price - cost < 0);
  }

  function rememberCraftUndo(type) {
    state.craftUndo.push({
      layers: (state.craftItems || []).map(item => ({ ...item })),
      toppings: (state.craftToppings || []).map(item => ({ ...item })),
      sauces: (state.craftSauces || []).map(stroke => ({ ...stroke, points: stroke.points.map(point => ({ ...point })) })),
      cream: (state.craftCreamStrokes || []).map(stroke => ({ ...stroke, segments: stroke.segments.map(segment => segment.map(point => ({ ...point }))) })),
      type,
    });
    state.craftUndo = state.craftUndo.slice(-20);
  }

  function craftLayerLayout(craftItems) {
    const entries = craftItems.map((placement, index) => {
      const item = findCatalogItem(placement.id);
      const amount = Math.max(1, Number(placement.amount) || 1);
      const weight = item?.craftType === 'sauce' ? amount * .8 : item?.craftType === 'garnish' ? amount * .75 : amount;
      return { placement, index, item, weight };
    }).filter(entry => entry.item);
    const totalWeight = entries.reduce((sum, entry) => sum + entry.weight, 0);
    const fillHeight = Math.min(92, totalWeight * 14);
    let usedHeight = 0;
    entries.forEach(entry => {
      entry.layerHeight = totalWeight ? fillHeight * entry.weight / totalWeight : 0;
      const maxOffset = Math.max(0, 92 - usedHeight - entry.layerHeight);
      const offsetY = Math.max(-usedHeight, Math.min(maxOffset, Number(entry.placement.offsetY) || 0));
      entry.layerBottom = usedHeight + offsetY;
      entry.layerY = 100 - usedHeight - entry.layerHeight / 2 + offsetY;
      entry.offsetY = offsetY;
      entry.fillHeight = fillHeight;
      usedHeight += entry.layerHeight;
    });
    return { entries, totalWeight, fillHeight };
  }

  function craftItemsForCurrentLayout() {
    return recipePlacementsForCurrentLayout();
  }

  function recipePlacementsForCurrentLayout() {
    const layers = craftItemsForLayerLayout(state.craftItems || []);
    const toppings = (state.craftToppings || []).map(placement => ({ ...placement }));
    const sauces = (state.craftSauces || []).map(stroke => {
      const points = stroke.points || [];
      const x = points.length ? points.reduce((sum, point) => sum + point.x, 0) / points.length : 50;
      const y = points.length ? points.reduce((sum, point) => sum + point.y, 0) / points.length : 50;
      return { id: stroke.id, slot: findCatalogItem(stroke.id)?.slot, x, y, amount: 1, role: 'sauce' };
    });
    const pipedCream = (state.craftCreamStrokes || []).map(stroke => {
      const points = (stroke.segments || []).flat();
      const x = points.length ? points.reduce((sum, point) => sum + point.x, 0) / points.length : 50;
      const y = points.length ? points.reduce((sum, point) => sum + point.y, 0) / points.length : 50;
      return { id: stroke.id, slot: findCatalogItem(stroke.id)?.slot, x, y, amount: 1, role: 'piped-cream' };
    });
    return [...layers, ...toppings, ...sauces, ...pipedCream];
  }

  function craftItemsForLayerLayout(craftItems) {
    return craftLayerLayout(craftItems || []).entries.map(({ placement, layerY }) => {
      return { ...placement, x: 50, y: layerY };
    });
  }

  function addCraftPlacements(id, amount) {
    if (serving || investing || producing || analyzing) return;
    const item = findCatalogItem(id);
    if (!item || item.unlocked === false) return;
    const isTopping = TOPPING_TYPES.includes(item.craftType);
    const portion = Math.max(1, Math.min(5, Number(amount) || Number(els['portion-input'].value) || 1));
    state.selections[item.slot] = item.id;
    state.activeItemId = item.id;
    if (SAUCE_TYPES.includes(item.craftType)) {
      if (state.handmadeStage !== 'toppings') selectCraftStep('toppings');
      showToast('ソースはグラスの中を押しながらなぞって描きます。');
      return;
    }
    if (['icecream', 'whipped'].includes(item.craftType)) {
      if (state.handmadeStage !== 'icecream') selectCraftStep('icecream');
      return;
    }
    rememberCraftUndo(isTopping ? 'topping' : 'layer');
    const target = isTopping ? state.craftToppings : state.craftItems;
    const index = target.length;
    const placementPosition = isTopping ? defaultToppingPosition(index) : { x: 50, y: 50 };
    target.push({
      id: item.id,
      slot: item.slot,
      x: placementPosition.x,
      y: placementPosition.y,
      amount: !isTopping && ['grain', 'sauce', 'layer_cream'].includes(item.craftType) ? portion : 1,
    });
    state.selectedCraftItemId = (isTopping ? 'topping:' : 'layer:') + item.id + ':' + index;
    state.craftCompleted = false;
    state.handmadeStage = isTopping ? 'toppings' : 'layers';
    state.craftStep = state.handmadeStage;
    clearAnalysis();
    renderSlots();
    renderPreview();
    renderAnalysis();
    renderProductionControls();
    saveState();
  }

  function addCraftMaterial(id) {
    addCraftPlacements(id);
  }

  function undoCraft() {
    if (serving || investing || producing || analyzing) return;
    if (state.handmadeStage === 'icecream') {
      const previous = state.craftUndo.at(-1);
      if (previous?.type === 'cream-remove' || previous?.type === 'cream-move') {
        state.craftUndo.pop();
        state.craftItems = previous.layers;
        state.craftToppings = previous.toppings;
        state.craftSauces = previous.sauces;
        state.craftCreamStrokes = previous.cream;
      } else if (previous?.type === 'cream-add') {
        state.craftUndo.pop();
        if (state.craftCreamStrokes.length) state.craftCreamStrokes.pop();
      } else {
        if (!state.craftCreamStrokes.length) return;
        state.craftCreamStrokes.pop();
      }
      state.selectedCraftItemId = '';
      state.craftCompleted = false;
      clearAnalysis();
      renderSlots(); renderPreview(); renderAnalysis(); renderProductionControls(); saveState();
      return;
    }
    if (!state.craftUndo.length) return;
    const previous = state.craftUndo.pop();
    if (Array.isArray(previous)) {
      const split = splitCraftPlacements(previous);
      state.craftItems = split.layers;
      state.craftToppings = split.toppings;
      state.craftSauces = split.sauces;
      state.craftCreamStrokes = [];
    } else {
      state.craftItems = Array.isArray(previous?.layers) ? previous.layers : [];
      state.craftToppings = Array.isArray(previous?.toppings) ? previous.toppings : [];
      state.craftSauces = Array.isArray(previous?.sauces) ? previous.sauces : [];
      state.craftCreamStrokes = Array.isArray(previous?.cream) ? previous.cream : [];
    }
    state.selectedCraftItemId = '';
    state.craftCompleted = false;
    clearAnalysis();
    renderSlots();
    renderPreview();
    renderAnalysis();
    renderProductionControls();
    saveState();
  }

  function removeSelectedCraft() {
    if (!state.selectedCraftItemId || serving || investing || producing || analyzing) return;
    const match = state.selectedCraftItemId.match(/^(layer|topping|sauce|cream):.+:(\d+)$/);
    if (!match) { state.selectedCraftItemId = ''; return; }
    removeCraftAt(match[1], Number(match[2]));
  }

  function removeCraftAt(type, index) {
    const target = type === 'topping' ? state.craftToppings : type === 'sauce' ? state.craftSauces : type === 'cream' ? state.craftCreamStrokes : state.craftItems;
    if (serving || investing || producing || analyzing || index < 0 || index >= target.length) return;
    rememberCraftUndo(type === 'cream' ? 'cream-remove' : type);
    target.splice(index, 1);
    state.selectedCraftItemId = '';
    state.craftCompleted = false;
    clearAnalysis();
    renderSlots();
    renderPreview();
    renderAnalysis();
    renderProductionControls();
    saveState();
  }

  function moveCraftLayer(index, offset) {
    const next = index + offset;
    if (serving || investing || producing || analyzing || index < 0 || next < 0 || next >= state.craftItems.length) return;
    rememberCraftUndo('layer');
    const [layer] = state.craftItems.splice(index, 1);
    state.craftItems.splice(next, 0, layer);
    state.selectedCraftItemId = '';
    state.craftCompleted = false;
    clearAnalysis();
    renderSlots(); renderPreview(); renderAnalysis(); renderProductionControls(); saveState();
  }

  function defaultToppingPosition(index) {
    const positions = [[50, -18], [31, -10], [69, -10], [24, -1], [76, -1], [40, -15], [60, -15], [30, 8], [70, 8]];
    const [x, y] = positions[index % positions.length];
    const row = Math.floor(index / positions.length);
    return { x: Math.max(9, Math.min(91, x + (row % 2 ? 3 : -3))), y: Math.max(-65, Math.min(145, y + row * 5)) };
  }

  function pointOnCup(clientX, clientY, bounds = els['cup-toppings'].getBoundingClientRect(), margin = 2) {
    const inset = Math.max(0, Number(margin) || 0);
    if (clientX < bounds.left + inset || clientX > bounds.right - inset || clientY < bounds.top + inset || clientY > bounds.bottom - inset) return null;
    if (!bounds.width || !bounds.height) return null;
    const surfaceX = (clientX - bounds.left) / bounds.width * 100;
    const surfaceY = (clientY - bounds.top) / bounds.height * 100;
    return {
      x: Math.max(-12, Math.min(112, (surfaceX - 6) / .88)),
      y: Math.max(-70, Math.min(150, (surfaceY - 31.333) / .46667)),
    };
  }

  function pointOnCupStroke(clientX, clientY, svg, bounds = els['cup-toppings'].getBoundingClientRect(), margin = 2) {
    const inset = Math.max(0, Number(margin) || 0);
    if (clientX < bounds.left + inset || clientX > bounds.right - inset || clientY < bounds.top + inset || clientY > bounds.bottom - inset) return null;
    const svgBounds = svg?.getBoundingClientRect();
    if (!svgBounds?.width || !svgBounds?.height) return null;
    return {
      x: Math.max(-12, Math.min(112, (clientX - svgBounds.left) / svgBounds.width * 100)),
      y: Math.max(-70, Math.min(150, (clientY - svgBounds.top) / svgBounds.height * 100)),
    };
  }

  function placeToppingAt(element, point) {
    element.style.left = (6 + point.x * .88) + '%';
    element.style.top = (31.333 + point.y * .46667) + '%';
  }

  function pointOnStrokeSvg(clientX, clientY, svg) {
    const bounds = svg?.getBoundingClientRect();
    if (!bounds?.width || !bounds?.height) return null;
    return { x: (clientX - bounds.left) / bounds.width * 100, y: (clientY - bounds.top) / bounds.height * 100 };
  }

  function distanceToSegments(point, segments) {
    let closest = Infinity;
    (segments || []).forEach(points => {
      if (!Array.isArray(points) || !points.length) return;
      if (points.length === 1) {
        closest = Math.min(closest, Math.hypot(point.x - points[0].x, point.y - points[0].y));
        return;
      }
      for (let index = 1; index < points.length; index++) {
        const a = points[index - 1], b = points[index];
        const dx = b.x - a.x, dy = b.y - a.y;
        const lengthSquared = dx * dx + dy * dy || 1;
        const t = Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared));
        closest = Math.min(closest, Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy)));
      }
    });
    return closest;
  }

  function selectablePartsAt(clientX, clientY) {
    const hits = [];
    const contains = bounds => bounds?.width && bounds?.height && clientX >= bounds.left && clientX <= bounds.right && clientY >= bounds.top && clientY <= bounds.bottom;
    if (['toppings', 'flag'].includes(state.handmadeStage) && state.flagPlaced && !els['parfait-flag'].hidden && contains(els['parfait-flag'].getBoundingClientRect())) {
      hits.push({ type: 'flag', key: 'flag', priority: 60 });
    }
    if (state.handmadeStage === 'toppings') {
      [...els['cup-toppings'].querySelectorAll('.crafted-topping')].reverse().forEach(part => {
        if (!contains(part.getBoundingClientRect())) return;
        const index = Number(part.dataset.index);
        const placement = state.craftToppings[index];
        const item = placement && findCatalogItem(placement.id);
        if (['icecream', 'whipped'].includes(item?.craftType)) return;
        if (placement) hits.push({ type: 'topping', index, id: placement.id, key: 'topping:' + placement.id + ':' + index, priority: 50 });
      });
    }
    if (state.handmadeStage === 'toppings') {
      const saucePoint = pointOnStrokeSvg(clientX, clientY, els['sauce-strokes']);
      if (saucePoint) {
        (state.craftSauces || []).forEach((stroke, index) => {
          if (distanceToSegments(saucePoint, [stroke.points]) <= Math.max(4, (Number(stroke.width) || sauceWidth(stroke.id)) / 2 + 2.5)) {
            hits.push({ type: 'sauce', index, id: stroke.id, key: 'sauce:' + stroke.id + ':' + index, priority: 40 });
          }
        });
      }
    }
    if (state.handmadeStage === 'icecream') {
      const creamPoint = pointOnStrokeSvg(clientX, clientY, els['cream-strokes']);
      if (creamPoint) {
        (state.craftCreamStrokes || []).forEach((stroke, index) => {
          if (distanceToSegments(creamPoint, stroke.segments) <= Math.max(5, (Number(stroke.width) || 15) / 2 + 3)) {
            hits.push({ type: 'cream', index, id: stroke.id, key: 'cream:' + stroke.id + ':' + index, priority: 30 });
          }
        });
      }
    }
    if (state.handmadeStage === 'layers') {
      [...els['cup-layers'].querySelectorAll('.crafted-layer')].reverse().forEach(part => {
        const bounds = part.getBoundingClientRect();
        if (!contains(bounds)) return;
        const y = (clientY - bounds.top) / bounds.height;
        const x = (clientX - bounds.left) / bounds.width;
        const taper = Math.pow(Math.max(0, Math.min(1, y / .96)), 1.2) * .36;
        if (x < taper || x > 1 - taper) return;
        const index = Number(part.dataset.index);
        const placement = state.craftItems[index];
        if (placement) hits.push({ type: 'layer', index, id: placement.id, key: 'layer:' + placement.id + ':' + index, priority: 20 });
      });
    }
    return hits.sort((a, b) => b.priority - a.priority || b.index - a.index);
  }

  function cycleSelectablePart(hits, clientX, clientY) {
    if (!hits.length) { selectionTapCycle = null; return null; }
    const keys = hits.map(hit => hit.key);
    const now = performance.now();
    const samePoint = selectionTapCycle && now - selectionTapCycle.at < 1400
      && Math.hypot(clientX - selectionTapCycle.x, clientY - selectionTapCycle.y) < 18
      && keys.join('|') === selectionTapCycle.keys.join('|');
    let index = 0;
    if (samePoint) {
      const selectedIndex = keys.indexOf(state.selectedCraftItemId);
      index = selectedIndex < 0 ? selectionTapCycle.index + 1 : selectedIndex + 1;
      index %= hits.length;
    }
    selectionTapCycle = { x: clientX, y: clientY, at: now, keys, index };
    return hits[index];
  }

  function clampStrokeTranslation(points, dx, dy) {
    const all = (points || []).flat();
    if (!all.length) return { dx, dy };
    const minX = Math.min(...all.map(point => point.x));
    const maxX = Math.max(...all.map(point => point.x));
    const minY = Math.min(...all.map(point => point.y));
    const maxY = Math.max(...all.map(point => point.y));
    return {
      dx: Math.max(-12 - minX, Math.min(112 - maxX, dx)),
      dy: Math.max(-70 - minY, Math.min(150 - maxY, dy)),
    };
  }

  function renderPreview() {
    if (!gameData) return;
    const craftItems = state.craftItems || [];
    const layout = craftLayerLayout(craftItems);
    els['cup-layers'].replaceChildren();
    els['cup-toppings'].replaceChildren(els['sauce-strokes'], els['cream-strokes']);
    els['cup-toppings'].classList.toggle('is-readonly', !['toppings', 'icecream'].includes(state.handmadeStage));
    els['cup-toppings'].dataset.drawingSauce = String(SAUCE_TYPES.includes(findCatalogItem(state.activeItemId)?.craftType));
    els['cup-toppings'].dataset.drawingCream = String(['icecream', 'whipped'].includes(findCatalogItem(state.activeItemId)?.craftType) && state.handmadeStage === 'icecream');
    renderSauceStrokes(els['sauce-strokes'], state.craftSauces || [], sauceStroke);
    renderPipedCream(els['cream-strokes'], state.craftCreamStrokes || [], creamStroke);
    layout.entries.forEach(({ placement, index, item, layerBottom, layerHeight }) => {
      if (!item) return;
      const part = document.createElement('span');
      part.className = 'crafted-layer parfait-band parfait-band-' + item.craftType + (state.selectedCraftItemId === 'layer:' + item.id + ':' + index ? ' is-selected' : '');
      part.dataset.index = String(index);
      part.dataset.ingredientId = item.id;
      part.style.bottom = layerBottom + '%';
      part.style.height = layerHeight + '%';
      part.style.setProperty('--ingredient-color', item.color);
      part.dataset.ingredientId = item.id;
      els['cup-layers'].append(part);
    });
    (state.craftToppings || []).forEach((placement, index) => {
      const item = findCatalogItem(placement.id);
      if (!item) return;
      const part = document.createElement('button');
      const selected = state.selectedCraftItemId === 'topping:' + item.id + ':' + index;
      part.type = 'button';
      part.className = 'crafted-topping' + (selected ? ' is-selected' : '');
      part.dataset.index = String(index);
      part.dataset.ingredientId = item.id;
      part.draggable = false;
      part.disabled = state.handmadeStage !== 'toppings';
      placeToppingAt(part, placement);
      const toppingSize = item.craftType === 'icecream' || item.craftType === 'whipped' ? '58px' : item.craftType === 'fruit' ? '68px' : '46px';
      part.style.setProperty('--topping-size', toppingSize);
      part.title = item.name + ' · ドラッグして位置を調整';
      part.setAttribute('aria-label', part.title);
      part.setAttribute('aria-pressed', String(selected));
      part.append(makeIngredientVisual(item, placement.amount));
      els['cup-toppings'].append(part);
    });
    renderFlagOnCup();
    const activeTool = state.handmadeStage === 'flag' ? '旗のデザイン' : state.handmadeStage === 'complete' ? '完成したパフェ' : TOOL_CONFIG[state.activeTool]?.label || '材料を選ぶ';
    els['preview-status'].textContent = state.craftCompleted ? 'YOUR FINISHED PARFAIT' : activeTool.toUpperCase();
    els['preview-status'].classList.toggle('finished', Boolean(state.craftCompleted));
    const name = els['menu-name'].value.trim() || '新しいパフェ';
    els['preview-menu'].textContent = name;
    const ingredientCounts = new Map();
    [...craftItems, ...(state.craftToppings || []), ...(state.craftSauces || []), ...(state.craftCreamStrokes || []).map(stroke => ({ id: stroke.id, amount: 1 }))].forEach(placement => {
      const item = findCatalogItem(placement.id);
      if (item) ingredientCounts.set(item.name, (ingredientCounts.get(item.name) || 0) + (Number(placement.amount) || 1));
    });
    const ingredientNames = [...ingredientCounts].map(([name, count]) => name + (count > 1 ? ' ×' + count : ''));
    els['preview-ingredients'].textContent = ingredientNames.length ? ingredientNames.join(' · ') : '空のグラスから作り始めましょう';
    els['preview-layer-legend'].replaceChildren();
    [['層', craftItems.length], ['飾り', (state.craftToppings || []).length], ['ソース', (state.craftSauces || []).length], ['アイス', (state.craftCreamStrokes || []).length], ['旗', state.flagPlaced ? 1 : 0]].forEach(([label, count]) => {
      const layer = document.createElement('span');
      layer.className = 'preview-layer-chip';
      const number = document.createElement('i');
      number.textContent = String(count);
      const item = document.createElement('b');
      item.textContent = label;
      layer.append(number, item);
      els['preview-layer-legend'].append(layer);
    });
    renderEconomics();
    renderProductionControls();
  }

  function renderShop() {
    els['upgrade-grid'].replaceChildren();
    gameData.upgrades.forEach(upgrade => {
      const purchased = state.upgrades.includes(upgrade.id);
      const card = document.createElement('article');
      card.className = 'upgrade-card' + (purchased ? ' purchased' : '');
      const icon = document.createElement('span');
      icon.className = 'upgrade-icon';
      icon.textContent = upgrade.emoji;
      const copy = document.createElement('div');
      copy.className = 'upgrade-copy';
      const title = document.createElement('h3');
      title.textContent = upgrade.name;
      const desc = document.createElement('p');
      desc.textContent = upgrade.detail;
      const price = document.createElement('strong');
      price.className = 'upgrade-price';
      price.textContent = purchased ? '導入済み' : yen(upgrade.cost);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'upgrade-button';
      button.disabled = purchased || state.cash < upgrade.cost || serving || investing || producing || analyzing || state.businessDayActive;
      button.textContent = purchased ? '✓ 設置済み' : state.cash < upgrade.cost ? '資金が足りません' : '導入する →';
      button.addEventListener('click', () => buyUpgrade(upgrade));
      copy.append(title, desc, price);
      card.append(icon, copy, button);
      els['upgrade-grid'].append(card);
    });
  }

  function resultStat(label, value, caption, icon, className) {
    const card = document.createElement('article');
    card.className = 'result-stat' + (className ? ' ' + className : '');
    const iconEl = document.createElement('span');
    iconEl.className = 'result-stat-icon';
    iconEl.textContent = icon;
    const labelEl = document.createElement('small');
    labelEl.textContent = label;
    const valueEl = document.createElement('strong');
    valueEl.textContent = value;
    const captionEl = document.createElement('span');
    captionEl.textContent = caption;
    card.append(iconEl, labelEl, valueEl, captionEl);
    return card;
  }

  function renderReport(result) {
    const report = result?.evaluation;
    if (!report || !result.product) {
      els['result-section'].hidden = true;
      return;
    }
    const rating = Math.max(0, Math.min(5, Number(report.rating) || 0));
    const satisfaction = Math.max(0, Math.min(100, Number(report.satisfaction) || 0));
    const saleEvaluation = result.aiEvaluation;
    const totalScore = Math.max(0, Math.min(100, Number(saleEvaluation?.total ?? report.total) || 0));
    const servings = Math.max(0, Number(result.servings) || 0);
    const visitors = Math.max(0, Number(result.customers) || 0);
    const unitCost = Math.max(0, Number(result.unitCost) || (servings ? Math.ceil((Number(result.cost) || 0) / servings) : Number(result.product.cost) || 0));
    const displayedPrice = Math.max(0, Number(result.product.price) || 0);
    const fallbackFairPrice = Math.max(
      unitCost * 1.42,
      290 + unitCost * .62 + Number(report.appearance || 0) * 1.15 + Number(report.completion || 0) * 1.15 + Number(report.flavor || 0) * .55,
    );
    const fairPrice = Math.max(1, Number(result.fairPrice) || fallbackFairPrice || 850);
    const priceRatio = displayedPrice / fairPrice;
    const purchaseRate = visitors ? Math.round(servings / visitors * 100) : 0;
    const unitGrossProfit = displayedPrice - unitCost;
    const fallbackPriceJudgment = displayedPrice < unitCost ? '赤字価格' : priceRatio < .78 ? '安すぎる' : priceRatio <= 1.35 ? '適正価格' : priceRatio <= 1.8 ? 'やや高め' : '高すぎる';
    const fallbackPriceScore = displayedPrice < unitCost ? 8 : clampScore(100 - Math.abs(Math.log(priceRatio)) * 43);
    const priceJudgment = saleEvaluation?.priceJudgment || fallbackPriceJudgment;
    const priceExplanation = saleEvaluation?.explanation || (displayedPrice < unitCost
      ? `販売価格が1個あたりの材料費${yen(unitCost)}を下回っています。`
      : `パフェの品質・ボリューム・材料費から見た適正価格は約${yen(fairPrice)}です。`);
    const businessScore = Math.max(0, Math.min(100, Number(saleEvaluation?.scores?.business ?? report.businessScore ?? result.businessScore) || 0));
    els['result-section'].hidden = false;
    els['result-heading'].textContent = 'DAY ' + (Number(result.day) || 1) + ' の最終評価';
    els['result-context'].textContent = '来店 ' + visitors + ' 人 · 購入 ' + servings + ' 人 · 見送り ' + Math.max(0, visitors - servings) + ' 人';
    els['result-parfait-name'].textContent = result.product.name;
    renderProductArt(els['result-product-art'], result.product);
    els['result-cafe-rank'].textContent = '☕ ' + (result.rank || rankForRevenue(state.totalRevenue).name);
    els['result-overview'].replaceChildren(
      resultStat('販売価格', yen(displayedPrice), 'パフェ1個あたり', '🏷️', ''),
      resultStat('材料費', yen(result.cost), servings ? `購入分 · 1個 ${yen(unitCost)}` : `1個あたり ${yen(unitCost)}`, '🥄', ''),
      resultStat('1個あたり粗利', yen(unitGrossProfit), '販売価格 − 材料費', '＋', unitGrossProfit < 0 ? 'loss-stat' : 'profit-stat'),
      resultStat('売上金額', yen(result.revenue), '販売価格 × 購入人数', '💰', 'profit-stat'),
      resultStat('最終利益', yen(result.profit), Number(result.profit) < 0 ? '赤字です · 売上から材料費を差し引いた額' : '売上から材料費を差し引いた額', Number(result.profit) < 0 ? '↘' : '✿', Number(result.profit) < 0 ? 'loss-stat' : 'profit-stat'),
      resultStat('来店人数', visitors + ' 人', 'お店に来たお客さん', '◎', ''),
      resultStat('購入人数', servings + ' 人', 'パフェを購入したお客さん', '🍨', ''),
      resultStat('購入率', purchaseRate + '%', '購入人数 ÷ 来店人数', '％', ''),
      resultStat('購入しなかった人数', Math.max(0, visitors - servings) + ' 人', '今回は購入を見送ったお客さん', '↩', ''),
      resultStat('価格設定の評価', priceJudgment, priceExplanation, '⚖️', priceJudgment === '適正価格' ? 'price-fair-stat' : priceJudgment === '赤字価格' || priceJudgment === '高すぎる' ? 'loss-stat' : 'price-note-stat'),
    );
    els['viral-stamp'].textContent = totalScore >= 85 ? '✨ 大人気商品！' : totalScore >= 65 ? '♡ 愛されパフェ' : '✿ はじめての販売';
    els['viral-stamp'].classList.toggle('is-viral', totalScore >= 85);
    els['review-rating'].textContent = rating.toFixed(1);
    const fullStars = Math.round(rating);
    els['review-stars'].textContent = '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
    const evaluationNote = result.aiEvaluationStatus === 'error'
      ? '\n\n' + (result.aiEvaluationError || 'AI評価に接続できませんでした。基本評価を表示します。')
      : '';
    els['review-text'].textContent = [
      saleEvaluation?.comment || result.comment || '販売おつかれさまでした。次のパフェ作りに今日の反応を活かしましょう。',
      result.businessComment,
    ].filter(Boolean).join('\n\n') + evaluationNote;
    els['review-source'].textContent = result.aiEvaluationStatus === 'pending'
      ? 'AIパティシエが評価中…'
      : result.aiEvaluationStatus === 'ready'
        ? 'OpenAIによる営業評価'
        : result.aiEvaluationStatus === 'error'
          ? 'AI接続エラー · 基本評価'
          : result.aiEvaluationStatus === 'fallback'
            ? 'AI API未設定 · 基本評価'
            : '営業評価';
    els['score-total'].textContent = String(totalScore);
    const aiStarRating = Math.max(0, Math.min(5, Number(saleEvaluation?.starRating ?? totalScore / 20) || 0));
    els['ai-rating-value'].textContent = aiStarRating.toFixed(1);
    const fullAiStars = Math.max(0, Math.min(5, Math.round(aiStarRating)));
    els['ai-rating-stars'].textContent = '★'.repeat(fullAiStars) + '☆'.repeat(5 - fullAiStars);
    const criteria = report.criteria || {
      fill: report.completion,
      layerColor: report.appearance,
      iceCream: report.completion,
      toppingAmount: report.appearance,
      toppingVariety: report.flavor,
      placementBalance: report.appearance,
      flavorHarmony: report.flavor,
      flagOriginality: report.appearance,
      sales: report.sales,
      satisfaction: report.satisfaction,
    };
    const scores = saleEvaluation?.scores || {};
    const scoreItems = [
      { key: 'appearance', fallback: report.appearance ?? criteria.layerColor, title: '見た目の美しさ', color: 'pink' },
      { key: 'colorHarmony', fallback: scores.appearance ?? criteria.layerColor, title: '色の組み合わせ', color: 'yellow' },
      { key: 'placement', fallback: scores.plating ?? criteria.placementBalance, title: 'フルーツ・トッピングの配置', color: 'purple' },
      { key: 'balance', fallback: scores.plating ?? criteria.placementBalance, title: '全体のバランス', color: 'green' },
      { key: 'combination', fallback: criteria.flavorHarmony, title: '材料同士の味の相性', color: 'yellow' },
      { key: 'originality', fallback: criteria.flagOriginality, title: '独創性', color: 'purple' },
      { key: 'value', fallback: scores.price ?? fallbackPriceScore, title: '販売価格と品質のバランス', color: 'pink' },
      { key: 'sales', fallback: report.sales ?? criteria.sales, title: '購入された割合', color: 'yellow' },
      { key: 'satisfaction', fallback: satisfaction, title: '購入したお客さんの満足度', color: 'green' },
      { key: 'business', fallback: businessScore, title: '経営バランス', color: 'purple' },
    ];
    els['score-list'].replaceChildren();
    scoreItems.forEach(item => {
      const row = document.createElement('div');
      row.className = 'score-row';
      const label = document.createElement('span');
      label.className = 'score-label';
      label.textContent = item.title;
      const track = document.createElement('span');
      track.className = 'score-track ' + item.color;
      const fill = document.createElement('i');
      const scoreValue = Math.max(0, Math.min(100, Number(scores[item.key] ?? item.fallback) || 0));
      fill.style.width = scoreValue + '%';
      track.append(fill);
      const score = document.createElement('strong');
      score.textContent = String(Math.round(scoreValue));
      row.append(label, track, score);
      els['score-list'].append(row);
    });
    const replaceFeedback = (container, points, fallback) => {
      container.replaceChildren();
      const entries = Array.isArray(points) && points.length ? points : fallback;
      entries.slice(0, 3).forEach(point => {
        const item = document.createElement('li');
        item.textContent = String(point);
        container.append(item);
      });
    };
    replaceFeedback(els['evaluation-good-points'], saleEvaluation?.goodPoints, ['材料の持ち味が評価できる組み合わせです。', '手作りの工夫が商品に表れています。']);
    replaceFeedback(els['evaluation-improvements'], saleEvaluation?.improvements, ['色やトッピングの位置を整えると、見た目がさらに引き立ちます。', '価格と材料費のバランスも確認しましょう。']);
  }

  function renderJournal() {
    els['journal-list'].replaceChildren();
    els['journal-section'].hidden = state.history.length === 0;
    els['journal-empty'].hidden = state.history.length > 0;
    els['journal-total'].textContent = state.history.length + '日分';
    state.history.forEach(entry => {
      const row = document.createElement('article');
      row.className = 'journal-row';
      const day = document.createElement('span');
      day.className = 'journal-day';
      day.textContent = entry.day ? 'DAY ' + entry.day : '営業';
      const main = document.createElement('div');
      main.className = 'journal-main';
      const name = document.createElement('strong');
      name.textContent = entry.menuName;
      const detail = document.createElement('small');
      detail.textContent = entry.date + ' · ' + Number(entry.servings || 0) + '個販売 · ' + Number(entry.score || 0) + '点' + (entry.viral ? ' · 🔥 大バズり' : '');
      main.append(name, detail);
      const sales = document.createElement('span');
      sales.className = 'journal-sales';
      const salesLabel = document.createElement('small');
      salesLabel.textContent = '売上';
      const salesValue = document.createElement('strong');
      salesValue.textContent = yen(entry.revenue);
      sales.append(salesLabel, salesValue);
      const profit = document.createElement('span');
      profit.className = 'journal-profit';
      const profitLabel = document.createElement('small');
      profitLabel.textContent = '純利益';
      const profitValue = document.createElement('strong');
      profitValue.textContent = yen(entry.profit);
      profit.append(profitLabel, profitValue);
      const followers = document.createElement('span');
      followers.className = 'journal-followers';
      followers.textContent = '📣 +' + Number(entry.followersGained || 0).toLocaleString('ja-JP');
      row.append(day, main, sales, profit, followers);
      els['journal-list'].append(row);
    });
  }

  function renderShowcaseCard(product, displayed) {
    const article = document.createElement('article');
    article.className = 'showcase-product-card' + (displayed ? ' is-displayed' : '');
    const art = document.createElement('div'); art.className = 'showcase-card-art';
    renderProductArt(art, product);
    const copy = document.createElement('div'); copy.className = 'showcase-card-copy';
    const tags = document.createElement('div'); tags.className = 'showcase-card-tags';
    const method = document.createElement('span'); method.className = 'method-tag'; method.textContent = productMethod(product);
    const date = document.createElement('span'); date.className = 'date-tag'; date.textContent = productDate(product);
    tags.append(method, date);
    const title = document.createElement('h3'); title.textContent = product.name;
    const description = document.createElement('p'); description.className = 'showcase-description'; description.textContent = product.description || '好きな素材を重ねて仕立てた、工房だけのパフェ。';
    const ingredientLabel = document.createElement('strong'); ingredientLabel.className = 'ingredients-label'; ingredientLabel.textContent = '使用した材料';
    const ingredients = document.createElement('p'); ingredients.className = 'showcase-ingredients'; ingredients.textContent = productIngredients(product).join(' · ') || '材料情報なし';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'showcase-toggle' + (displayed ? ' remove-from-display' : '');
    toggle.textContent = displayed ? '展示から取り外す' : 'ショーウィンドウに飾る ♡';
    toggle.setAttribute('aria-pressed', String(displayed));
    toggle.addEventListener('click', () => {
      const saved = state.products.find(item => item.id === product.id);
      if (!saved) return;
      saved.showcased = !displayed;
      saveState();
      renderShowcase();
      showToast(saved.showcased ? 'ショーウィンドウに飾りました。' : 'ショーウィンドウから取り外しました。');
    });
    copy.append(tags, title, description, ingredientLabel, ingredients, toggle);
    article.append(art, copy);
    return article;
  }

  function renderShowcase() {
    if (!els['saved-parfait-grid']) return;
    const products = Array.isArray(state.products) ? state.products : [];
    const displayed = products.filter(product => Boolean(product.showcased));
    els['showcase-display-grid'].replaceChildren();
    els['saved-parfait-grid'].replaceChildren();
    els['showcase-display-count'].textContent = String(displayed.length);
    els['showcase-total-count'].textContent = String(products.length);
    if (els['home-showcase-count']) els['home-showcase-count'].textContent = String(displayed.length);
    if (els['home-collection-count']) els['home-collection-count'].textContent = String(products.length);
    els['showcase-empty'].hidden = displayed.length > 0;
    els['saved-empty'].hidden = products.length > 0;
    displayed.forEach(product => els['showcase-display-grid'].append(renderShowcaseCard(product, true)));
    products.forEach(product => els['saved-parfait-grid'].append(renderShowcaseCard(product, Boolean(product.showcased))));
  }

  function normalizedIdeaProduct(idea, method = 'AI') {
    const now = new Date().toISOString();
    return {
      id: typeof idea.id === 'string' ? idea.id : (window.crypto?.randomUUID?.() || 'parfait-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8)),
      name: String(idea.name || '今日のパフェ').slice(0, 40),
      description: String(idea.description || '').slice(0, 240),
      method,
      createdAt: now,
      showcased: false,
      mood: idea.mood || '',
      slots: { ...(idea.slots || state.selections) },
      craftItems: Array.isArray(idea.craftItems) ? idea.craftItems.map(item => {
        const oldTopping = TOPPING_TYPES.includes(catalogItem(item.id)?.craftType) && !(Number(idea.toppingCoordinatesVersion) >= 2);
        const x = Number(item.x);
        const y = Number(item.y);
        return { id: item.id, slot: item.slot, x: Number.isFinite(x) ? x : 50, y: oldTopping ? 7 + (Number.isFinite(y) ? y : 50) * .14 : Number.isFinite(y) ? y : 50, amount: Math.max(1, Number(item.amount) || 1), ...(Number.isFinite(Number(item.offsetY)) ? { offsetY: Number(item.offsetY) } : {}), ...(item.role ? { role: item.role } : {}) };
      }) : [],
      toppingCoordinatesVersion: 3,
      ...(Array.isArray(idea.sauces) ? { sauces: idea.sauces.map(normalizeSauceStroke) } : {}),
      ...(Array.isArray(idea.creamStrokes) ? { creamStrokes: idea.creamStrokes.map(stroke => ({
        id: stroke.id,
        width: Math.max(12, Math.min(20, Number(stroke.width) || 15)),
        segments: Array.isArray(stroke.segments) ? stroke.segments.map(segment => segment.filter(point => point && Number.isFinite(Number(point.x)) && Number.isFinite(Number(point.y))).map(point => ({ x: Math.max(-12, Math.min(112, Number(point.x))), y: Math.max(-70, Math.min(150, Number(point.y))) }))).filter(segment => segment.length > 1) : [],
      })).filter(stroke => stroke.id && stroke.segments.length) } : {}),
      ...(idea.flag && Array.isArray(idea.flag.strokes) ? { flag: { position: {
        x: Math.max(0, Math.min(100, Number(idea.flag.position?.x ?? 62))),
        y: Math.max(-45, Math.min(80, Number(idea.flag.position?.y ?? -1))),
      }, strokes: idea.flag.strokes.map(stroke => ({
        color: /^#[0-9a-f]{6}$/i.test(stroke.color || '') ? stroke.color : '#c86f78',
        width: Math.max(.7, Math.min(14, Number(stroke.width) || 3)),
        eraser: Boolean(stroke.eraser),
        segments: Array.isArray(stroke.segments) ? stroke.segments.map(segment => segment.filter(point => point && Number.isFinite(Number(point.x)) && Number.isFinite(Number(point.y))).map(point => ({ x: Math.max(0, Math.min(100, Number(point.x))), y: Math.max(0, Math.min(70, Number(point.y))) }))).filter(segment => segment.length) : [],
        ...(Array.isArray(stroke.points) ? { points: stroke.points.filter(point => point && Number.isFinite(Number(point.x)) && Number.isFinite(Number(point.y))).map(point => ({ x: Math.max(0, Math.min(100, Number(point.x))), y: Math.max(0, Math.min(70, Number(point.y))) })) } : {}),
      })) } } : {}),
      ingredients: Array.isArray(idea.ingredients) ? idea.ingredients.map(item => ({ ...item })) : [],
      layers: Array.isArray(idea.layers) ? idea.layers.map(item => ({ ...item })) : [],
      ...(Array.isArray(idea.toppings) ? { toppings: idea.toppings.map(item => ({
        ...item,
        y: Number(idea.toppingCoordinatesVersion) >= 2 ? (Number.isFinite(Number(item.y)) ? Number(item.y) : defaultToppingPosition(0).y) : 7 + (Number(item.y) || 50) * .14,
      })) } : {}),
      scores: idea.scores || null,
      day: state.day,
    };
  }

  function saveParfait(product, message, options = {}) {
    state.products.unshift(product);
    saveState();
    renderCollection();
    renderShowcase();
    renderAiIdea();
    if (!options.silent) showToast(message || product.name + 'を保存しました。');
  }

  function handmadeSignature() {
    return JSON.stringify({
      name: els['handmade-name'].value.trim(),
      layers: craftItemsForLayerLayout(state.craftItems || []).map(({ id, y, amount }) => [id, Math.round(Number(y) || 0), Number(amount) || 1]),
      toppings: (state.craftToppings || []).map(({ id, x, y, amount }) => [id, Math.round(Number(x) || 0), Math.round(Number(y) || 0), Number(amount) || 1]),
      sauces: (state.craftSauces || []).map(stroke => [stroke.id, stroke.width, stroke.points.map(point => [Math.round(point.x * 10) / 10, Math.round(point.y * 10) / 10])]),
      cream: (state.craftCreamStrokes || []).map(stroke => [stroke.id, stroke.width, stroke.segments.map(segment => segment.map(point => [Math.round(point.x * 10) / 10, Math.round(point.y * 10) / 10]))]),
      flag: (state.flagStrokes || []).map(stroke => [stroke.color, stroke.width, Boolean(stroke.eraser), (stroke.segments || []).map(segment => segment.map(point => [Math.round(point.x * 10) / 10, Math.round(point.y * 10) / 10]))]),
      flagPlaced: Boolean(state.flagPlaced),
      flagPosition: [Math.round(Number(state.flagPosition?.x) || 0), Math.round(Number(state.flagPosition?.y) || 0)],
    });
  }

  function renderHandmadeComplete() {
    if (!gameData) return;
    const name = els['handmade-name'].value.trim() || '新しいパフェ';
    const layers = craftItemsForLayerLayout(state.craftItems || []);
    const toppings = (state.craftToppings || []).map(item => ({ ...item }));
    const sauces = (state.craftSauces || []).map(normalizeSauceStroke);
    const all = [...layers, ...toppings];
    const creamStrokes = (state.craftCreamStrokes || []).map(stroke => ({ ...stroke, segments: stroke.segments.map(segment => segment.map(point => ({ ...point }))) }));
    const flag = state.flagPlaced ? { strokes: (state.flagStrokes || []).map(stroke => ({ ...stroke, segments: (stroke.segments || []).map(segment => segment.map(point => ({ ...point }))) })), position: { ...state.flagPosition } } : null;
    renderProductArt(els['handmade-final-art'], { craftItems: recipePlacementsForCurrentLayout(), layers, toppings, sauces, creamStrokes, flag, toppingCoordinatesVersion: 3 });
    els['handmade-complete-title'].textContent = name + ' が完成しました';
    els['handmade-final-layers'].replaceChildren();
    els['handmade-final-toppings'].replaceChildren();
    layers.forEach((placement, index) => {
      const item = catalogItem(placement.id);
      if (!item) return;
      const row = document.createElement('li');
      row.textContent = String(index + 1) + '. ' + item.name + (placement.amount > 1 ? ' ×' + placement.amount : '');
      els['handmade-final-layers'].append(row);
    });
    toppings.forEach(placement => {
      const item = catalogItem(placement.id);
      if (!item) return;
      const row = document.createElement('li');
      row.textContent = item.name;
      els['handmade-final-toppings'].append(row);
    });
    sauces.forEach(stroke => {
      const item = catalogItem(stroke.id);
      if (!item) return;
      const row = document.createElement('li');
      row.textContent = item.name + '（ソース）';
      els['handmade-final-toppings'].append(row);
    });
    creamStrokes.forEach(stroke => {
      const item = catalogItem(stroke.id);
      if (!item) return;
      const row = document.createElement('li');
      row.textContent = item.name + '（絞りアイス）';
      els['handmade-final-toppings'].append(row);
    });
    if (flag) {
      const row = document.createElement('li');
      row.textContent = 'オリジナルの旗';
      els['handmade-final-toppings'].append(row);
    }
    if (!toppings.length && !sauces.length && !creamStrokes.length && !flag) {
      const empty = document.createElement('li');
      empty.textContent = 'トッピングなし';
      els['handmade-final-toppings'].append(empty);
    }
    const alreadySaved = Boolean(state.lastSavedCraftSignature && state.lastSavedCraftSignature === handmadeSignature());
    els['final-save-parfait'].disabled = alreadySaved || serving || investing || producing || analyzing;
    els['final-save-parfait'].textContent = alreadySaved ? '保存済み ♡ ショーウィンドウで飾れます' : '保存してショーウィンドウへ ♡';
    els['serve-order-button'].hidden = state.businessDayActive || state.handmadeStage !== 'complete';
    els['serve-order-button'].disabled = startingSale || serving || investing || producing;
    els['serve-order-button'].textContent = startingSale ? '準備中...' : 'このパフェを販売する →';
    els['new-parfait-button'].disabled = serving || investing || producing || analyzing;
  }

  function finishHandmadeCreation() {
    if (serving || investing || producing || analyzing) return;
    if (!(state.craftItems || []).length) {
      showToast('まずグラスの中に1段以上の層を作ってください。');
      return;
    }
    state.handmadeStage = 'complete';
    state.craftCompleted = true;
    renderSlots();
    renderPreview();
    saveState();
  }

  function saveHandmadeParfait(options = {}) {
    if (state.businessDayActive) { showToast('販売中の商品は変更できません。'); return null; }
    if (!(state.craftItems || []).length) { showToast('まずグラスの中に1段以上の層を作ってください。'); return null; }
    const name = els['handmade-name'].value.trim().slice(0, 40);
    if (!name) { showToast('パフェの名前を入力してください。'); els['handmade-name'].focus(); return null; }
    state.menuName = name;
    els['menu-name'].value = name;
    const ingredients = [...(state.craftItems || []), ...(state.craftToppings || [])].map(placement => {
      const item = catalogItem(placement.id);
      return item ? { id: item.id, name: item.name, slot: item.slot, role: TOPPING_TYPES.includes(item.craftType) ? 'topping' : 'layer', amount: Math.max(1, Number(placement.amount) || 1) } : null;
    }).filter(Boolean);
    (state.craftSauces || []).forEach(stroke => {
      const item = catalogItem(stroke.id);
      if (item) ingredients.push({ id: item.id, name: item.name, slot: item.slot, role: 'sauce', amount: 1 });
    });
    (state.craftCreamStrokes || []).forEach(stroke => {
      const item = catalogItem(stroke.id);
      if (item) ingredients.push({ id: item.id, name: item.name, slot: item.slot, role: 'piped-cream', amount: 1 });
    });
    const layers = craftItemsForLayerLayout(state.craftItems || []);
    const toppings = (state.craftToppings || []).map(item => ({ ...item }));
    const sauces = (state.craftSauces || []).map(normalizeSauceStroke);
    const creamStrokes = (state.craftCreamStrokes || []).map(stroke => ({ ...stroke, segments: stroke.segments.map(segment => segment.map(point => ({ ...point }))) }));
    const flag = state.flagPlaced ? { strokes: (state.flagStrokes || []).map(stroke => ({ ...stroke, segments: (stroke.segments || []).map(segment => segment.map(point => ({ ...point }))) })), position: { ...state.flagPosition } } : null;
    const product = normalizedIdeaProduct({
      name,
      description: 'グラスの中に' + layers.length + '段の層を重ね、フルーツや絞りアイス、オリジナルの旗で仕上げました。',
      slots: state.selections,
      craftItems: recipePlacementsForCurrentLayout(),
      toppingCoordinatesVersion: 3,
      layers,
      toppings,
      sauces,
      creamStrokes,
      flag,
      ingredients,
    }, '自分で制作');
    product.price = Math.max(0, Math.floor(Number(els['price-input'].value) || state.sellingPriceYen || 0));
    product.cost = ingredientCost();
    if (options.saleScore) product.scores = {
      taste: options.saleScore.flavor,
      visual: options.saleScore.appearance,
      originality: options.saleScore.styleMatch,
      customerFit: options.saleScore.satisfaction,
    };
    product.createdAt = new Date().toISOString();
    product.showcased = false;
    state.lastSavedCraftSignature = handmadeSignature();
    product.handmadeSignature = state.lastSavedCraftSignature;
    state.craftCompleted = true;
    saveParfait(product, name + 'を保存しました。ショーウィンドウに飾れます。', { silent: Boolean(options.silent) });
    renderSlots();
    renderPreview();
    if (options.navigate !== false) navigateTo('showcase');
    return product;
  }

  function registerProductForSale() {
    if (startingSale || serving || investing || producing || state.businessDayActive) return;
    if (state.handmadeStage !== 'complete') {
      showToast('パフェを完成させてから商品に登録してください。');
      return;
    }
    const price = Math.floor(Number(els['price-input'].value));
    if (!Number.isFinite(price) || price < 100 || price > 10000) {
      showToast('販売価格は100〜10,000円に設定してください。');
      els['price-input'].focus();
      return;
    }
    runSaleStart(() => {
      const signature = handmadeSignature();
      const savedDraft = state.products.find(item => item.handmadeSignature === signature);
      const product = state.activeProduct && state.lastSavedCraftSignature === signature
        ? state.activeProduct
        : savedDraft || saveHandmadeParfait({ silent: true, navigate: false });
      if (!product) throw new Error('完成したパフェを商品データにできませんでした。');
      product.price = price;
      const savedCopy = state.products.find(item => item.id === product.id);
      if (savedCopy) savedCopy.price = price;
      state.activeProduct = JSON.parse(JSON.stringify(product));
      state.lastResult = null;
      state.customerQueue = [];
      state.customerIndex = 0;
      state.dailySales = { revenue: 0, cost: 0, profit: 0, servings: 0, satisfaction: 0, followers: 0, customers: 0 };
      saveState();
      renderAll();
      startBusinessDayNow();
    });
  }

  function renderAiIdea() {
    const idea = state.aiIdea;
    els['ai-maker-result'].hidden = !idea;
    if (!idea) return;
    els['ai-result-name'].textContent = idea.name;
    els['ai-result-description'].textContent = idea.description;
    els['ai-result-badge'].textContent = idea.mood ? '気分：' + idea.mood : '今日のおすすめ';
    renderProductArt(els['ai-product-art'], idea);
    els['ai-layer-list'].replaceChildren();
    els['ai-topping-list'].replaceChildren();
    const hasSeparateToppings = Array.isArray(idea.toppings);
    const layers = hasSeparateToppings
      ? (Array.isArray(idea.layers) ? idea.layers : [])
      : (Array.isArray(idea.layers) ? idea.layers.filter(layer => !isToppingPlacement({ id: layer.ingredientId || layer.id })) : []);
    const toppings = hasSeparateToppings
      ? idea.toppings.filter(topping => !SAUCE_TYPES.includes(catalogItem(topping.ingredientId || topping.id)?.craftType))
      : productToppingPlacements(idea).map(placement => ({ ...placement, ingredientId: placement.id }));
    const sauces = productSauceStrokes(idea).map(stroke => ({ ingredientId: stroke.id, label: catalogItem(stroke.id)?.name || 'ソース', amount: 1 }));
    const appendRecipeRows = (container, items, topping = false) => items.forEach((layer, index) => {
      const item = catalogItem(layer.ingredientId || layer.id);
      const row = document.createElement('li');
      const number = document.createElement('span'); number.className = 'layer-number'; number.textContent = topping ? 'T' + (index + 1) : String(index + 1).padStart(2, '0');
      const icon = document.createElement('span'); icon.className = 'layer-ingredient-art';
      if (item) icon.append(makeIngredientVisual(item, layer.amount));
      const copy = document.createElement('span'); copy.className = 'layer-copy';
      const label = document.createElement('strong'); label.textContent = layer.label || layer.name || item?.name || 'ひとくち';
      const detail = document.createElement('small'); detail.textContent = (item?.name || layer.name || '素材') + (Number(layer.amount) > 1 ? ' ×' + layer.amount : '');
      copy.append(label, detail);
      row.append(number, icon, copy);
      container.append(row);
    });
    appendRecipeRows(els['ai-layer-list'], layers);
    appendRecipeRows(els['ai-topping-list'], [...toppings, ...sauces], true);
    els['ai-save-parfait'].disabled = Boolean(state.products.some(product => product.id === idea.id));
    els['ai-save-parfait'].textContent = els['ai-save-parfait'].disabled ? '保存済み ♡' : '保存する ♡';
  }

  async function generateAiIdea(event) {
    event.preventDefault();
    if (generatingIdea) return;
    generatingIdea = true;
    state.aiMood = els['ai-mood'].value;
    state.aiWish = els['ai-wish'].value.trim().slice(0, 120);
    els['ai-generate-button'].disabled = true;
    els['ai-generate-button'].textContent = '✧ パティシエが考案中…';
    els['ai-source-note'].textContent = '気分に合う素材と層の組み合わせを考えています。';
    try {
      const response = await fetch('/api/parfait/idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mood: state.aiMood, wish: state.aiWish }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.idea) throw new Error(payload.error || 'パフェ案を作れませんでした。');
      state.aiIdea = normalizedIdeaProduct(payload.idea, 'AI');
      state.aiIdea.id = window.crypto?.randomUUID?.() || 'ai-' + Date.now();
      state.aiIdea.aiEnabled = Boolean(payload.aiEnabled);
      saveState();
      renderAiIdea();
      els['ai-source-note'].textContent = payload.aiEnabled ? 'AIパティシエが気分に合わせて考案しました。' : 'おすすめパティシエのレシピを表示しています。';
      showToast('気分に合うパフェができました。');
    } catch (error) {
      showToast(error.message || 'パフェ案を読み込めませんでした。');
      els['ai-source-note'].textContent = '通信を確認して、もう一度考案してください。';
    } finally {
      generatingIdea = false;
      els['ai-generate-button'].disabled = false;
      els['ai-generate-button'].innerHTML = '<span>✧</span> この気分で考案する';
    }
  }

  function loadIdeaIntoHandmade() {
    const idea = state.aiIdea;
    if (!idea) return;
    state.craftItems = productLayerPlacements(idea);
    state.craftToppings = productToppingPlacements(idea);
    state.craftSauces = productSauceStrokes(idea);
    state.craftCreamStrokes = Array.isArray(idea.creamStrokes) ? idea.creamStrokes.map(stroke => ({ ...stroke, segments: (stroke.segments || []).map(segment => segment.map(point => ({ ...point }))) })) : [];
    state.flagStrokes = Array.isArray(idea.flag?.strokes) ? idea.flag.strokes.map(stroke => ({ ...stroke, segments: (stroke.segments || []).map(segment => segment.map(point => ({ ...point }))) })) : [];
    state.flagPlaced = Boolean(idea.flag?.strokes?.length);
    state.flagPosition = { x: Number(idea.flag?.position?.x ?? 62), y: Number(idea.flag?.position?.y ?? -1) };
    flagEraseMode = false;
    SLOT_ORDER.forEach(slot => { if (idea.slots?.[slot]) state.selections[slot] = idea.slots[slot]; });
    state.craftUndo = [];
    state.craftCompleted = false;
    state.handmadeStage = 'layers';
    state.craftStep = 'layers';
    state.lastSavedCraftSignature = '';
    state.activeItemId = state.craftItems.at(-1)?.id || '';
    state.activeTool = 'spoon';
    state.menuName = idea.name;
    els['menu-name'].value = idea.name;
    els['handmade-name'].value = idea.name;
    clearAnalysis();
    saveState();
    renderSlots();
    renderPreview();
    renderAiIdea();
    els['ai-maker-panel'].hidden = true;
    navigateTo('handmade');
    showToast('AIのレシピを制作台に読み込みました。');
  }

  function renderCollection() {
    els['collection-grid'].replaceChildren();
    els['collection-total'].textContent = state.products.length + '品';
    els['collection-empty'].hidden = state.products.length > 0;
    state.products.forEach(product => {
      const card = document.createElement('article');
      card.className = 'collection-card';
      const head = document.createElement('div');
      head.className = 'collection-card-head';
      const icon = document.createElement('span');
      icon.className = 'collection-icon';
      icon.textContent = 'パ';
      const titleWrap = document.createElement('div');
      const name = document.createElement('h3');
      name.textContent = product.name;
      const day = document.createElement('small');
      day.textContent = 'DAY ' + (Number(product.day) || 1) + ' に制作';
      titleWrap.append(name, day);
      head.append(icon, titleWrap);
      const description = document.createElement('p');
      description.className = 'collection-description';
      description.textContent = product.description || '素材の個性を重ねた、カフェ自慢のパフェ。';
      const ingredients = document.createElement('p');
      ingredients.className = 'collection-ingredients';
      ingredients.textContent = Array.isArray(product.ingredients) && product.ingredients.length
        ? [...product.ingredients.reduce((counts, item) => counts.set(item.name, (counts.get(item.name) || 0) + (Number(item.amount) || 1)), new Map())].map(([name, count]) => name + (count > 1 ? ' ×' + count : '')).join(' · ')
        : SLOT_ORDER.map(slot => {
          const item = gameData.ingredients[slot].find(candidate => candidate.id === product.slots?.[slot]);
          return item?.name || '未設定';
        }).join(' · ');
      const scoreLine = document.createElement('div');
      scoreLine.className = 'collection-scores';
      [['味', product.scores?.taste], ['見た目', product.scores?.visual], ['独創性', product.scores?.originality], ['好み', product.scores?.customerFit]].forEach(([label, value]) => {
        if (value === undefined) return;
        const score = document.createElement('span');
        score.textContent = label + ' ' + value;
        scoreLine.append(score);
      });
      const detail = document.createElement('div');
      detail.className = 'collection-economics';
      const cost = document.createElement('span');
      cost.textContent = '試作原価 ' + yen(product.cost);
      const price = document.createElement('strong');
      price.textContent = '売価 ' + yen(product.price);
      detail.append(cost, price);
      const reuse = document.createElement('button');
      reuse.type = 'button';
      reuse.className = 'collection-use';
      reuse.disabled = serving || investing || producing || analyzing;
      reuse.textContent = 'このレシピを編集する →';
      reuse.addEventListener('click', () => {
        if (serving || investing || producing || analyzing) return;
        SLOT_ORDER.forEach(slot => { state.selections[slot] = product.slots[slot]; });
        state.craftItems = productLayerPlacements(product);
        state.craftToppings = productToppingPlacements(product);
        state.craftSauces = productSauceStrokes(product);
        state.craftUndo = [];
        state.craftCompleted = false;
        state.handmadeStage = 'layers';
        state.activeItemId = state.craftItems[state.craftItems.length - 1]?.id || '';
        state.craftStep = 'layers';
        state.activeTool = 'spoon';
        state.menuName = product.name;
        state.sellingPriceYen = Number(product.price) || state.sellingPriceYen;
        els['menu-name'].value = state.menuName;
        els['price-input'].value = String(state.sellingPriceYen);
        clearAnalysis();
        renderSlots();
        renderPreview();
        renderAnalysis();
        renderProductionControls();
        saveState();
        document.getElementById('morning').scrollIntoView({ behavior: 'smooth', block: 'start' });
        showToast(product.name + 'のレシピを編集できます。');
      });
      card.append(head, description, ingredients, scoreLine, detail, reuse);
      els['collection-grid'].append(card);
    });
  }

  function renderAll() {
    renderDashboard();
    renderDailyBrief();
    renderSlots();
    renderPreview();
    renderAnalysis();
    renderProductionControls();
    renderShop();
    renderReport(state.lastResult);
    renderJournal();
    renderCollection();
    renderShowcase();
    renderAiIdea();
    renderIngredientShop();
    renderBusinessScreen();
  }

  function mountManagementSections() {
    const handmade = document.getElementById('manual-panel');
    const cafeMount = els['cafe-content-mount'];
    const shopMount = els['equipment-shop-mount'];
    const collectionMount = els['collection-mount'];
    const journalMount = document.getElementById('journal-mount');
    const nodes = [
      document.querySelector('.dashboard'),
      document.getElementById('morning'),
      document.querySelector('.cafe-section'),
    ];
    nodes.filter(Boolean).forEach(node => { cafeMount.append(node); node.hidden = false; });
    if (journalMount && els['journal-section']) {
      journalMount.append(els['journal-section']);
      els['journal-section'].hidden = false;
    }
    if (document.querySelector('.cafe-section')) document.querySelector('.cafe-section').hidden = false;
    if (els['cafe-details']) els['cafe-details'].open = true;
    const equipment = document.getElementById('shop');
    if (equipment) {
      shopMount.append(equipment);
      equipment.hidden = false;
      const details = equipment.querySelector('details');
      if (details) details.open = true;
    }
    const collection = document.getElementById('parfait-book');
    if (collection) {
      collectionMount.append(collection);
      collection.hidden = false;
    }
    const aiMaker = document.getElementById('ai-maker-panel');
    if (aiMaker) handmade.append(aiMaker);
  }

  function initializeInventory() {
    const items = Object.values(gameData.ingredients).flat();
    if (!state.unlockedIngredients.length) {
      state.unlockedIngredients = items.filter(item => item.unlockRevenue <= state.totalRevenue || STARTER_INGREDIENTS.includes(item.id)).map(item => item.id);
    }
    const retainIds = new Set([
      ...state.craftItems.map(item => item.id),
      ...state.craftToppings.map(item => item.id),
      ...state.craftSauces.map(item => item.id),
      ...state.craftCreamStrokes.map(item => item.id),
      ...Object.values(state.selections),
    ]);
    retainIds.forEach(id => { if (items.some(item => item.id === id) && !state.unlockedIngredients.includes(id)) state.unlockedIngredients.push(id); });
    if (state.inventoryNeedsMigration) {
      state.inventory = Object.fromEntries(state.unlockedIngredients.map(id => [id, STARTING_STOCK]));
      state.inventoryNeedsMigration = false;
    }
    const usage = currentRecipeUsage();
    usage.forEach((amount, id) => { state.inventory[id] = Math.max(stockFor(id), amount); });
    state.unlockedIngredients = [...new Set(state.unlockedIngredients.filter(id => items.some(item => item.id === id)))];
    syncIngredientUnlocks();
  }

  function createGuest(type, index) {
    const guest = document.createElement('div');
    guest.className = 'guest guest-' + type.className + ' walking';
    guest.style.setProperty('--guest-x', (6 + index * 11.9) + '%');
    guest.style.setProperty('--walk-delay', (index * 90) + 'ms');
    guest.setAttribute('aria-label', type.name + 'が来店');
    const bubble = document.createElement('span');
    bubble.className = 'reaction-bubble';
    bubble.textContent = 'こんにちは！';
    const avatar = document.createElement('span');
    avatar.className = 'guest-avatar';
    drawCustomerAvatar(avatar, type);
    const caption = document.createElement('small');
    caption.className = 'guest-caption';
    caption.textContent = type.name;
    guest.append(bubble, avatar, caption);
    els['guest-layer'].append(guest);
    return guest;
  }

  function wait(ms) {
    return new Promise(resolve => window.setTimeout(resolve, ms));
  }

  async function welcomeGuests(onArrival) {
    const guests = [];
    const count = 7;
    for (let index = 0; index < count; index += 1) {
      await wait(index === 0 ? 80 : 185);
      const customer = CUSTOMER_TYPES[index % CUSTOMER_TYPES.length];
      const guest = createGuest(customer, index);
      guests.push(guest);
      if (onArrival) onArrival(guest, index);
    }
    await wait(620);
    guests.forEach(guest => guest.classList.remove('walking'));
    return guests;
  }

  function addFloatingEffect(guest, message, className) {
    const effect = document.createElement('span');
    effect.className = 'float-effect ' + className;
    effect.textContent = message;
    const left = Number.parseFloat(guest.style.getPropertyValue('--guest-x')) || 50;
    effect.style.left = Math.min(92, Math.max(4, left + 2)) + '%';
    els['cafe-stage'].append(effect);
    window.setTimeout(() => effect.remove(), 1900);
  }

  function reactGuest(result, guest, index, delay = index * 210) {
    const comments = [
      result.scores.visual >= 75 ? '写真撮っちゃお📸' : 'かわいいパフェ！',
      result.scores.taste >= 76 ? '最高すぎる！😋' : 'やさしい味だね',
      result.scores.value < 42 ? '値段の割に普通かな…' : result.scores.value >= 78 ? 'この値段で大満足！' : 'ごほうびにぴったり♪',
      result.scores.trend >= 78 ? '今のトレンドど真ん中！' : 'これ気になってた！',
      result.sale.viral ? '友だちにも教えよ！' : 'また来たいな♡',
      result.scores.taste >= 72 ? '最後までおいしい〜' : 'ちょっと甘めかも…',
      result.scores.visual >= 72 ? 'ストーリーに載せよう！' : 'ほっとするおやつ時間',
    ];
    if (guest.dataset.reacted === 'true') return;
    guest.dataset.reacted = 'true';
    window.setTimeout(() => {
      const bubble = guest.querySelector('.reaction-bubble');
      bubble.textContent = comments[index % comments.length];
      bubble.classList.add('is-speaking');
      guest.classList.add('reacting');
      if (index === 0 || index === 3 || (result.sale.viral && index === 5)) addFloatingEffect(guest, '❤️ いいね！', 'like-effect');
      if (result.sale.viral && (index === 2 || index === 5)) addFloatingEffect(guest, '🔄 拡散！', 'share-effect');
      window.setTimeout(() => bubble.classList.remove('is-speaking'), 1700);
    }, delay);
  }

  function animateReactions(result, guests) {
    guests.forEach((guest, index) => reactGuest(result, guest, index));
    els['stage-status'].innerHTML = result.sale.viral ? '<i></i> 大バズり中！' : '<i></i> 本日の営業終了';
    els['stage-status'].classList.toggle('viral-status', result.sale.viral);
    els['stage-caption'].textContent = result.sale.viral
      ? '投稿が一気に拡散！店内はお祝いムードです。'
      : result.sale.customers + '人が来店。お客さんの反応をチェック！';
  }

  function setServing(isServing) {
    serving = isServing;
    els['serve-button'].disabled = isServing || investing || producing || analyzing;
    els['reset-button'].disabled = isServing || investing || producing || analyzing;
    els['serve-button'].querySelector('.serve-label').textContent = isServing ? 'お客さんをお迎え中…' : '開店して提供する';
    els['serve-button'].querySelector('.serve-arrow').textContent = isServing ? '⋯' : '→';
    els['serve-button'].classList.toggle('serving', isServing);
    renderSlots();
    renderProductionControls();
    renderShop();
    renderCollection();
  }

  function getCafePayload() {
    return {
      day: state.day,
      cash: state.cash,
      totalRevenue: state.totalRevenue,
      totalServings: state.totalServings,
      totalFollowers: state.totalFollowers,
      reviewScoreSum: state.reviewScoreSum,
      reviewCount: state.reviewCount,
      upgrades: state.upgrades,
      unlockedIngredients: state.unlockedIngredients,
    };
  }

  async function updateDailyBrief() {
    const response = await fetch('/api/game-data?day=' + encodeURIComponent(state.day) + '&totalRevenue=' + encodeURIComponent(state.totalRevenue));
    if (!response.ok) throw new Error('明日のトレンド情報を読み込めませんでした。');
    gameData = await response.json();
    syncIngredientUnlocks();
    renderDailyBrief();
    renderDashboard();
  }

  async function serveCafe() {
    if (serving || investing || producing || analyzing) return;
    const menuName = els['menu-name'].value.trim();
    const price = Math.floor(Number(els['price-input'].value));
    if (!menuName) {
      showToast('メニュー名を入力してください。');
      els['menu-name'].focus();
      return;
    }
    if (!Number.isFinite(price) || price < 100 || price > 10000) {
      showToast('価格は100〜10,000円の範囲で設定してください。');
      els['price-input'].focus();
      return;
    }
    state.menuName = menuName.slice(0, 40);
    state.sellingPriceYen = price;
    saveState();
    els['result-section'].hidden = true;
    els['cafe-details'].open = true;
    els['cafe-details'].scrollIntoView({ behavior: 'smooth', block: 'center' });
    els['guest-layer'].replaceChildren();
    els['cafe-stage'].querySelectorAll('.float-effect').forEach(item => item.remove());
    els['stage-status'].innerHTML = '<i></i> お客さん来店中';
    els['stage-status'].classList.remove('viral-status');
    els['stage-caption'].textContent = 'いらっしゃいませ！今日のパフェをお出しします。';
    setServing(true);
    try {
      const request = fetch('/api/parfait/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slots: state.selections, craftItems: craftItemsForCurrentLayout(), sauces: state.craftSauces || [], sellingPriceYen: price, menuName: state.menuName, cafe: getCafePayload() }),
      }).then(async response => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || '本日の営業を開始できませんでした。');
        return payload;
      });
      let arrivedResult = null;
      let guests = [];
      const arrivalFlow = welcomeGuests((guest, index) => {
        guests.push(guest);
        if (arrivedResult) reactGuest(arrivedResult, guest, index, 0);
      });
      const result = await request;
      arrivedResult = result;
      animateReactions(result, guests);
      guests = await arrivalFlow;
      state.cash = result.cafe.cash;
      state.day = result.cafe.day;
      state.totalRevenue = result.cafe.totalRevenue;
      state.totalProfit += result.sale.netProfit;
      state.totalServings = result.cafe.totalServings;
      state.totalFollowers = result.cafe.totalFollowers;
      state.reviewScoreSum = result.cafe.reviewScoreSum;
      state.reviewCount = result.cafe.reviewCount;
      state.overallRating = result.cafe.overallRating;
      state.lastResult = result;
      state.history.unshift({
        day: result.day,
        menuName: result.menuName,
        customers: result.sale.customers,
        servings: result.sale.servings,
        revenue: result.sale.revenue,
        profit: result.sale.netProfit,
        followersGained: result.sale.followersGained,
        score: result.scores.total,
        rating: result.review.rating,
        viral: result.sale.viral,
        date: new Intl.DateTimeFormat('ja-JP', { month: 'numeric', day: 'numeric' }).format(new Date()),
      });
      saveState();
      renderAll();
      let forecastWarning = false;
      try {
        await updateDailyBrief();
      } catch (_error) {
        forecastWarning = true;
      }
      renderAll();
      const reportMessage = result.sale.viral
        ? '大バズり！ +' + result.sale.followersGained.toLocaleString('ja-JP') + 'フォロワー、純利益 ' + yen(result.sale.netProfit) + '！'
        : '営業終了。純利益 ' + yen(result.sale.netProfit) + '、口コミ ' + result.review.rating.toFixed(1) + '★';
      showToast(reportMessage + (forecastWarning ? ' 明日のトレンド更新は次回読み込み時に行います。' : ''));
      els['result-section'].scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      els['stage-status'].innerHTML = '<i></i> 開店準備中';
      els['stage-status'].classList.remove('viral-status');
      els['stage-caption'].textContent = '通信に失敗しました。もう一度お試しください。';
      showToast(error.message || 'サーバーに接続できませんでした。');
    } finally {
      setServing(false);
    }
  }

  async function analyzeParfait() {
    if (serving || investing || producing || analyzing) return;
    if (!selectedRecipeUnlocked()) {
      showToast('解放済みの材料を選んでください。');
      return;
    }
    if (!(state.craftItems || []).length && !(state.craftToppings || []).length && !(state.craftSauces || []).length && !(state.craftCreamStrokes || []).length) {
      showToast('材料をグラスに入れてから、完成パフェを見てもらいましょう。');
      return;
    }
    analyzing = true;
    renderSlots();
    renderAnalysis();
    renderProductionControls();
    renderShop();
    renderCollection();
    const controller = new AbortController();
    const analysisTimeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const signature = recipeSignature();
      const response = await fetch('/api/parfait/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({ slots: state.selections, craftItems: craftItemsForCurrentLayout(), sauces: state.craftSauces || [], menuName: els['menu-name'].value.trim() || state.menuName, sellingPriceYen: Math.floor(Number(els['price-input'].value) || 850), cafe: getCafePayload() }),
      });
      let payload;
      try {
        payload = await response.json();
      } catch (_error) {
        throw new Error('AI分析APIから読み取れない応答が返りました（HTTP ' + response.status + '）。');
      }
      if (!response.ok) throw new Error(payload.error || 'パフェを分析できませんでした。');
      currentAnalysis = payload.analysis;
      currentAnalysis.aiEnabled = payload.aiEnabled;
      currentAnalysisSignature = signature;
      state.craftCompleted = true;
      renderPreview();
      renderAnalysis();
      renderProductionControls();
      document.querySelector('.business-panel').open = true;
      showToast('味・見た目・独創性・お客さんとの相性を分析しました。');
    } catch (error) {
      showToast(controller.signal.aborted
        ? 'AIの評価が時間切れになりました。評価を省略して販売できます。'
        : 'AIの評価に失敗しました。評価を省略して販売できます。' + (error.message ? '（' + error.message + '）' : ''));
    } finally {
      window.clearTimeout(analysisTimeout);
      analyzing = false;
      renderSlots();
      renderAnalysis();
      renderProductionControls();
      renderShop();
      renderCollection();
    }
  }

  async function registerParfait() {
    if (serving || investing || producing || analyzing) return;
    const name = els['menu-name'].value.trim();
    const price = Math.floor(Number(els['price-input'].value));
    if (!name) {
      showToast('パフェの商品名を入力してください。');
      els['menu-name'].focus();
      return;
    }
    if (!currentAnalysis || currentAnalysisSignature !== recipeSignature()) {
      showToast('先にAIの試食コメントを確認してください。');
      return;
    }
    if (!Number.isFinite(price) || price < 100 || price > 10000) {
      showToast('価格は100〜10,000円の範囲で設定してください。');
      els['price-input'].focus();
      return;
    }
    if (currentProductAlreadyRegistered()) {
      showToast('このパフェはすでに図鑑に登録されています。');
      return;
    }
    producing = true;
    renderSlots();
    renderAnalysis();
    renderProductionControls();
    renderShop();
    renderCollection();
    try {
      const response = await fetch('/api/parfait/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slots: state.selections,
          craftItems: craftItemsForCurrentLayout(),
          sauces: state.craftSauces || [],
          menuName: name,
          sellingPriceYen: price,
          analysis: currentAnalysis,
          cafe: getCafePayload(),
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'パフェを登録できませんでした。');
      state.cash = payload.cash;
      state.menuName = payload.product.name;
      state.sellingPriceYen = payload.product.price;
      const flag = state.flagPlaced ? {
        strokes: (state.flagStrokes || []).map(stroke => ({ ...stroke, segments: (stroke.segments || []).map(segment => segment.map(point => ({ ...point }))) })),
        position: { ...state.flagPosition },
      } : null;
      const product = normalizedIdeaProduct({
        ...payload.product,
        craftItems: recipePlacementsForCurrentLayout(),
        toppingCoordinatesVersion: 3,
        layers: craftItemsForLayerLayout(state.craftItems || []),
        toppings: (state.craftToppings || []).map(item => ({ ...item })),
        sauces: (state.craftSauces || []).map(normalizeSauceStroke),
        creamStrokes: (state.craftCreamStrokes || []).map(stroke => ({ ...stroke, segments: stroke.segments.map(segment => segment.map(point => ({ ...point }))) })),
        flag,
      }, '自分で制作');
      product.cost = payload.product.cost;
      product.price = payload.product.price;
      product.scores = payload.product.scores;
      state.products.unshift(product);
      state.lastSavedCraftSignature = handmadeSignature();
      state.craftCompleted = true;
      saveState();
      renderDashboard();
      renderSlots();
      renderPreview();
      renderProductionControls();
      renderCollection();
      showToast(payload.product.name + 'を図鑑に登録しました。試作費 ' + yen(payload.product.cost) + ' を支払いました。');
      navigateTo('showcase');
      document.querySelector('#parfait-book').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
      showToast(error.message || 'パフェを登録できませんでした。');
    } finally {
      producing = false;
      renderSlots();
      renderAnalysis();
      renderProductionControls();
      renderShop();
      renderCollection();
    }
  }

  async function buyUpgrade(upgrade) {
    if (serving || investing || producing || analyzing || state.businessDayActive || state.upgrades.includes(upgrade.id)) return;
    investing = true;
    els['serve-button'].disabled = true;
    els['reset-button'].disabled = true;
    renderSlots();
    renderProductionControls();
    renderShop();
    renderCollection();
    try {
      const response = await fetch('/api/cafe/invest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: upgrade.id, cafe: { cash: state.cash, upgrades: state.upgrades } }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || '設備を導入できませんでした。');
      state.cash = payload.cash;
      state.upgrades = payload.upgrades;
      saveState();
      renderDashboard();
      renderShop();
      renderSlots();
      renderPreview();
      showToast(upgrade.name + 'を導入しました！');
    } catch (error) {
      showToast(error.message || '設備を導入できませんでした。');
    } finally {
      investing = false;
      els['serve-button'].disabled = false;
      els['reset-button'].disabled = false;
      renderSlots();
      renderProductionControls();
      renderShop();
      renderCollection();
    }
  }

  async function start() {
    state = loadState(18000);
    mountManagementSections();
    try {
      const response = await fetch('/api/workshop-data');
      if (!response.ok) throw new Error('カフェデータを読み込めませんでした。');
      gameData = await response.json();
      if (!Array.isArray(state.craftToppings)) state.craftToppings = [];
      if (!Array.isArray(state.craftSauces)) state.craftSauces = [];
      if (state.needsLegacyCraftSplit) {
        const split = splitCraftPlacements(state.craftItems || []);
        state.craftItems = split.layers;
        state.craftToppings = split.toppings;
        state.craftSauces = [...state.craftSauces, ...split.sauces];
        state.needsLegacyCraftSplit = false;
        state.needsLegacySauceSplit = false;
      } else if (state.needsLegacySauceSplit) {
        const legacySauces = (state.craftItems || []).filter(item => typeof item.id === 'string' && item.id.endsWith('_sauce'));
        state.craftItems = (state.craftItems || []).filter(item => !(typeof item.id === 'string' && item.id.endsWith('_sauce')));
        state.craftSauces = [...state.craftSauces, ...legacySauces.map((item, index) => defaultSauceStroke(item.id, index, item.amount))];
        state.needsLegacySauceSplit = false;
      }
      state.craftSauces = state.craftSauces.map(normalizeSauceStroke);
      if (state.handmadeStage === 'complete' && !state.craftItems.length) state.handmadeStage = 'layers';
      initializeInventory();
      SLOT_ORDER.forEach(slot => {
        const selected = gameData.ingredients[slot].find(item => item.id === state.selections[slot]);
        if (!selected || selected.unlocked === false) state.selections[slot] = gameData.ingredients[slot].find(item => item.unlocked !== false)?.id || gameData.ingredients[slot][0].id;
      });
      if (!Array.isArray(state.craftItems)) state.craftItems = [];
      const activeItem = findCatalogItem(state.activeItemId);
      if (!activeItem || activeItem.unlocked === false) state.activeItemId = '';
      state.activeTool = toolForItem(findCatalogItem(state.activeItemId));
      els['menu-name'].value = state.menuName;
      els['price-input'].value = String(state.sellingPriceYen);
      els['handmade-name'].value = state.menuName;
      els['ai-mood'].value = state.aiMood;
      els['ai-wish'].value = state.aiWish;
      renderAll();
      document.querySelectorAll('[data-navigate]').forEach(button => button.addEventListener('click', event => {
        if (button.tagName === 'A') event.preventDefault();
        navigateTo(button.dataset.navigate);
      }));
      window.addEventListener('popstate', () => navigateTo(location.hash.slice(1), { updateHash: false }));
      window.addEventListener('hashchange', () => navigateTo(location.hash.slice(1), { updateHash: false, scroll: false }));
      els['title-start-button'].addEventListener('click', () => {
        startNewHandmadeParfait();
        navigateTo('handmade');
      });
      const initialScreen = state.businessDayActive && state.activeProduct ? 'sale' : 'home';
      navigateTo(initialScreen, { replace: true, scroll: false });
      if (state.businessDayActive && state.activeProduct) salesTimer = window.setTimeout(processNextSale, 900);
      if (state.lastResult?.aiEvaluationStatus === 'pending' && state.lastResult.product) {
        requestSaleEvaluation(state.lastResult, evaluateProduct(state.lastResult.product));
      }
      els['ai-maker-form'].addEventListener('submit', generateAiIdea);
      els['ai-mood'].addEventListener('change', () => { state.aiMood = els['ai-mood'].value; saveState(); });
      els['ai-wish'].addEventListener('input', () => { state.aiWish = els['ai-wish'].value.slice(0, 120); saveState(); });
      els['ai-save-parfait'].addEventListener('click', () => {
        if (!state.aiIdea || state.products.some(product => product.id === state.aiIdea.id)) return;
        const product = normalizedIdeaProduct(state.aiIdea, 'AI');
        saveParfait(product, product.name + 'を保存しました。ショーウィンドウに飾れます。');
      });
      els['ai-edit-recipe'].addEventListener('click', loadIdeaIntoHandmade);
      els['open-ai-maker'].addEventListener('click', () => {
        els['ai-maker-panel'].hidden = false;
        els['ai-maker-panel'].scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      els['ai-maker-close'].addEventListener('click', () => { els['ai-maker-panel'].hidden = true; });
      els['handmade-name'].addEventListener('input', () => {
        state.menuName = els['handmade-name'].value.slice(0, 40);
        els['menu-name'].value = state.menuName;
        renderPreview();
        renderSlots();
        saveState();
      });
      els['serve-button'].addEventListener('click', startBusinessDay);
      els['start-business-day'].addEventListener('click', startBusinessDay);
      els['make-order-parfait'].addEventListener('click', () => {
        if (state.businessDayActive) return;
        startNewHandmadeParfait();
        navigateTo('handmade');
      });
      els['end-business-day'].addEventListener('click', closeBusinessDay);
      els['serve-order-button'].addEventListener('click', registerProductForSale);
      els['skip-flag-button'].addEventListener('click', () => {
        if (!(state.craftItems || []).length) { showToast('先にグラスの中へ層を作ってください。'); return; }
        state.flagPlaced = false;
        finishHandmadeCreation();
      });
      els['result-next-parfait'].addEventListener('click', () => {
        if (state.businessDayActive) return;
        startNewHandmadeParfait();
        navigateTo('handmade');
      });
      els['analyze-button'].addEventListener('click', analyzeParfait);
      els['finish-craft-button'].addEventListener('click', () => {
        if (state.handmadeStage === 'layers') selectCraftStep('icecream');
        else if (state.handmadeStage === 'icecream') selectCraftStep('toppings');
        else if (state.handmadeStage === 'toppings') selectCraftStep('flag');
      });
      els['add-selected-material'].addEventListener('click', () => {
        if (state.activeItemId) addCraftMaterial(state.activeItemId);
      });
      els['new-parfait-button'].addEventListener('click', startNewHandmadeParfait);
      document.querySelectorAll('.craft-stage').forEach(button => button.addEventListener('click', () => selectCraftStep(button.dataset.step)));
      els['previous-stage'].addEventListener('click', () => {
        const index = CRAFT_STEPS.findIndex(step => step.id === state.handmadeStage);
        selectCraftStep(index > 0 ? CRAFT_STEPS[index - 1].id : 'layers');
      });
      els['portion-input'].addEventListener('input', () => {
        const value = Number(els['portion-input'].value);
        const activeItem = findCatalogItem(state.activeItemId);
        if (state.handmadeStage === 'toppings' && activeItem?.craftType === 'sauce') {
          state.sauceBrushWidth = value;
          els['portion-value'].textContent = value.toFixed(1);
          const selectedSauce = state.selectedCraftItemId.match(/^sauce:.+:(\d+)$/);
          const selectedStroke = selectedSauce ? state.craftSauces[Number(selectedSauce[1])] : null;
          if (selectedStroke?.id === activeItem.id) {
            selectedStroke.width = value;
            state.craftCompleted = false;
            clearAnalysis();
            renderPreview();
            renderAnalysis();
            renderProductionControls();
          }
        } else {
          state.craftPortion = value;
          els['portion-value'].textContent = String(value);
        }
        saveState();
      });
      els['undo-craft'].addEventListener('click', undoCraft);
      els['remove-craft'].addEventListener('click', removeSelectedCraft);
      els['return-to-editing'].addEventListener('click', () => selectCraftStep('layers'));
      els['final-save-parfait'].addEventListener('click', saveHandmadeParfait);
      const parfaitCup = document.querySelector('.parfait-cup');
      parfaitCup.addEventListener('pointerdown', event => {
        if (serving || investing || producing || analyzing || (event.pointerType === 'mouse' && event.button !== 0)) return;
        const hits = selectablePartsAt(event.clientX, event.clientY);
        const selected = cycleSelectablePart(hits, event.clientX, event.clientY);
        if (selected) {
          state.selectedCraftItemId = selected.key;
          if (selected.id) state.activeItemId = selected.id;
          renderCraftMaterialList();
          renderSlots();
          renderPreview();
          if (selected.type === 'flag') {
            flagDrag = { pointerId: event.pointerId, position: { ...state.flagPosition } };
          } else if (selected.type === 'topping') {
            const point = pointOnCup(event.clientX, event.clientY, undefined, 2);
            const element = els['cup-toppings'].querySelector('.crafted-topping[data-index="' + selected.index + '"]');
            if (point && element) toppingDrag = { pointerId: event.pointerId, index: selected.index, point, origin: { ...point }, element, moved: false };
          } else if (selected.type === 'sauce') {
            const point = pointOnStrokeSvg(event.clientX, event.clientY, els['sauce-strokes']);
            const stroke = state.craftSauces[selected.index];
            const group = els['sauce-strokes'].querySelector('g[data-index="' + selected.index + '"]');
            if (point && stroke && group) sauceDrag = { pointerId: event.pointerId, index: selected.index, origin: point, delta: { x: 0, y: 0 }, moved: false, group };
          } else if (selected.type === 'cream') {
            const point = pointOnStrokeSvg(event.clientX, event.clientY, els['cream-strokes']);
            const stroke = state.craftCreamStrokes[selected.index];
            const group = els['cream-strokes'].querySelector('g[data-index="' + selected.index + '"]');
            if (point && stroke && group) creamDrag = { pointerId: event.pointerId, index: selected.index, origin: point, delta: { x: 0, y: 0 }, moved: false, group };
          } else if (selected.type === 'layer') {
            const bounds = els['cup-layers'].getBoundingClientRect();
            const entry = craftLayerLayout(state.craftItems).entries[selected.index];
            const element = els['cup-layers'].querySelector('.crafted-layer[data-index="' + selected.index + '"]');
            const startOffset = Number(state.craftItems[selected.index].offsetY) || 0;
            if (bounds.height && entry && element) layerDrag = {
              pointerId: event.pointerId,
              index: selected.index,
              startY: event.clientY,
              startOffset,
              baseBottom: entry.layerBottom - entry.offsetY,
              maxBottom: Math.max(0, 92 - entry.layerHeight),
              height: entry.layerHeight,
              fillHeight: entry.fillHeight,
              bounds,
              element,
              moved: false,
            };
          }
          if (parfaitCup.setPointerCapture) parfaitCup.setPointerCapture(event.pointerId);
          event.preventDefault();
          return;
        }
        if (!['toppings', 'icecream'].includes(state.handmadeStage)) return;
        const active = findCatalogItem(state.activeItemId);
        const isSauce = active && SAUCE_TYPES.includes(active.craftType) && state.handmadeStage === 'toppings';
        const isCream = active && ['icecream', 'whipped'].includes(active.craftType) && state.handmadeStage === 'icecream';
        if (!isSauce && !isCream) return;
        const point = pointOnCupStroke(event.clientX, event.clientY, isSauce ? els['sauce-strokes'] : els['cream-strokes'], undefined, 2);
        if (!point) return;
        if (isSauce) {
          sauceStroke = { pointerId: event.pointerId, id: active.id, points: [point], width: Number(els['portion-input'].value) || state.sauceBrushWidth || sauceWidth(active.id) };
          renderSauceStrokes(els['sauce-strokes'], state.craftSauces, sauceStroke);
        } else {
          creamStroke = { pointerId: event.pointerId, id: active.id, width: 15, segments: [[point]], separated: false };
          renderPipedCream(els['cream-strokes'], state.craftCreamStrokes, creamStroke);
        }
        if (parfaitCup.setPointerCapture) parfaitCup.setPointerCapture(event.pointerId);
        event.preventDefault();
      });
      els['flag-canvas'].addEventListener('pointerdown', event => {
        if (state.handmadeStage !== 'flag' || serving || investing || producing || analyzing || (event.pointerType === 'mouse' && event.button !== 0)) return;
        const point = pointOnFlag(event);
        if (!point) return;
        state.flagPlaced = false;
        document.querySelector('.craft-stage[data-step="flag"]')?.classList.remove('complete');
        document.querySelector('.craft-stage[data-step="complete"]')?.setAttribute('disabled', '');
        flagStroke = { pointerId: event.pointerId, color: els['flag-color'].value, width: Number(els['flag-width'].value), eraser: flagEraseMode, segments: [[point]], separated: false };
        renderFlagGraphic(els['flag-canvas'], [...state.flagStrokes, flagStroke]);
        renderFlagOnCup();
        if (els['flag-canvas'].setPointerCapture) els['flag-canvas'].setPointerCapture(event.pointerId);
        event.preventDefault();
      });
      window.addEventListener('pointermove', event => {
        if (flagDrag?.pointerId === event.pointerId) {
          const cupBounds = document.querySelector('.parfait-cup').getBoundingClientRect();
          if (!cupBounds.width || !cupBounds.height) return;
          flagDrag.position = {
            x: Math.max(0, Math.min(100, (event.clientX - cupBounds.left) / cupBounds.width * 100)),
            y: Math.max(-45, Math.min(80, (event.clientY - cupBounds.top) / cupBounds.height * 100)),
          };
          els['parfait-flag'].style.left = flagDrag.position.x + '%';
          els['parfait-flag'].style.top = flagDrag.position.y + '%';
          event.preventDefault();
        }
        if (toppingDrag?.pointerId === event.pointerId) {
          const point = pointOnCup(event.clientX, event.clientY, undefined, 2);
          if (!point) return;
          if (Math.hypot(point.x - toppingDrag.origin.x, point.y - toppingDrag.origin.y) > .8) toppingDrag.moved = true;
          toppingDrag.point = point;
          placeToppingAt(toppingDrag.element, point);
          event.preventDefault();
        }
        if (sauceDrag?.pointerId === event.pointerId) {
          const point = pointOnStrokeSvg(event.clientX, event.clientY, els['sauce-strokes']);
          if (!point) return;
          const delta = clampStrokeTranslation([state.craftSauces[sauceDrag.index]?.points || []], point.x - sauceDrag.origin.x, point.y - sauceDrag.origin.y);
          sauceDrag.delta = delta;
          sauceDrag.moved = Math.hypot(delta.dx, delta.dy) > .45;
          sauceDrag.group.setAttribute('transform', `translate(${delta.dx} ${delta.dy})`);
          event.preventDefault();
        }
        if (creamDrag?.pointerId === event.pointerId) {
          const point = pointOnStrokeSvg(event.clientX, event.clientY, els['cream-strokes']);
          if (!point) return;
          const delta = clampStrokeTranslation(state.craftCreamStrokes[creamDrag.index]?.segments || [], point.x - creamDrag.origin.x, point.y - creamDrag.origin.y);
          creamDrag.delta = delta;
          creamDrag.moved = Math.hypot(delta.dx, delta.dy) > .45;
          creamDrag.group.setAttribute('transform', `translate(${delta.dx} ${delta.dy})`);
          event.preventDefault();
        }
        if (layerDrag?.pointerId === event.pointerId) {
          const shift = (layerDrag.startY - event.clientY) / layerDrag.bounds.height * 100;
          const nextBottom = Math.max(0, Math.min(layerDrag.maxBottom, layerDrag.baseBottom + shift));
          const offsetY = nextBottom - layerDrag.baseBottom;
          layerDrag.nextOffset = offsetY;
          layerDrag.moved = Math.abs(offsetY - layerDrag.startOffset) > .25;
          layerDrag.element.style.bottom = nextBottom + '%';
          event.preventDefault();
        }
        if (sauceStroke?.pointerId === event.pointerId) {
          if (sauceStroke.points.length >= 600) return;
          const point = pointOnCupStroke(event.clientX, event.clientY, els['sauce-strokes'], undefined, 2);
          if (!point) return;
          const previous = sauceStroke.points[sauceStroke.points.length - 1];
          if (Math.hypot(point.x - previous.x, point.y - previous.y) < 1.1) return;
          sauceStroke.points.push(point);
          renderSauceStrokes(els['sauce-strokes'], state.craftSauces, sauceStroke);
          event.preventDefault();
        }
        if (creamStroke?.pointerId === event.pointerId) {
          const point = pointOnCupStroke(event.clientX, event.clientY, els['cream-strokes'], undefined, 2);
          if (!point) { creamStroke.separated = true; return; }
          let segment = creamStroke.segments.at(-1);
          if (creamStroke.separated) {
            segment = [point];
            creamStroke.segments.push(segment);
            creamStroke.separated = false;
          } else if (segment.length < 600 && Math.hypot(point.x - segment.at(-1).x, point.y - segment.at(-1).y) >= .8) {
            segment.push(point);
          }
          renderPipedCream(els['cream-strokes'], state.craftCreamStrokes, creamStroke);
          event.preventDefault();
        }
        if (flagStroke?.pointerId === event.pointerId) {
          const point = pointOnFlag(event);
          if (!point) { flagStroke.separated = true; return; }
          let segment = flagStroke.segments.at(-1);
          if (flagStroke.separated) {
            segment = [point];
            flagStroke.segments.push(segment);
            flagStroke.separated = false;
          } else if (segment.length < 400 && Math.hypot(point.x - segment.at(-1).x, point.y - segment.at(-1).y) >= 1.1) {
            segment.push(point);
          }
          renderFlagGraphic(els['flag-canvas'], [...state.flagStrokes, flagStroke]);
          event.preventDefault();
        }
      }, { passive: false });
      window.addEventListener('pointerup', event => {
        if (flagDrag?.pointerId === event.pointerId) {
          state.flagPosition = flagDrag.position;
          flagDrag = null;
          state.craftCompleted = false;
          clearAnalysis();
          renderPreview(); renderAnalysis(); renderProductionControls(); saveState();
        }
        if (toppingDrag?.pointerId === event.pointerId) {
          const finished = toppingDrag;
          toppingDrag = null;
          if (finished.moved && state.craftToppings[finished.index]) {
            rememberCraftUndo('topping-move');
            state.craftToppings[finished.index] = { ...state.craftToppings[finished.index], x: finished.point.x, y: finished.point.y };
            state.selectedCraftItemId = 'topping:' + state.craftToppings[finished.index].id + ':' + finished.index;
            state.craftCompleted = false;
            clearAnalysis();
            renderSlots(); renderPreview(); renderAnalysis(); renderProductionControls(); saveState();
          } else if (state.craftToppings[finished.index]) {
            state.selectedCraftItemId = 'topping:' + state.craftToppings[finished.index].id + ':' + finished.index;
            renderCraftMaterialList(); renderSlots(); renderPreview();
          }
        }
        if (sauceDrag?.pointerId === event.pointerId) {
          const finished = sauceDrag;
          sauceDrag = null;
          if (finished.moved && state.craftSauces[finished.index]) {
            rememberCraftUndo('sauce-move');
            const stroke = state.craftSauces[finished.index];
            stroke.points = stroke.points.map(point => ({ x: Math.max(-12, Math.min(112, point.x + finished.delta.dx)), y: Math.max(-70, Math.min(150, point.y + finished.delta.dy)) }));
            state.craftCompleted = false;
            clearAnalysis();
            selectionTapCycle = null;
            renderSlots(); renderPreview(); renderAnalysis(); renderProductionControls(); saveState();
          } else renderPreview();
        }
        if (creamDrag?.pointerId === event.pointerId) {
          const finished = creamDrag;
          creamDrag = null;
          if (finished.moved && state.craftCreamStrokes[finished.index]) {
            rememberCraftUndo('cream-move');
            const stroke = state.craftCreamStrokes[finished.index];
            stroke.segments = stroke.segments.map(segment => segment.map(point => ({ x: Math.max(-12, Math.min(112, point.x + finished.delta.dx)), y: Math.max(-70, Math.min(150, point.y + finished.delta.dy)) })));
            state.craftCompleted = false;
            clearAnalysis();
            selectionTapCycle = null;
            renderSlots(); renderPreview(); renderAnalysis(); renderProductionControls(); saveState();
          } else renderPreview();
        }
        if (layerDrag?.pointerId === event.pointerId) {
          const finished = layerDrag;
          layerDrag = null;
          if (finished.moved && state.craftItems[finished.index]) {
            rememberCraftUndo('layer-move');
            state.craftItems[finished.index] = { ...state.craftItems[finished.index], offsetY: finished.nextOffset };
            state.selectedCraftItemId = 'layer:' + state.craftItems[finished.index].id + ':' + finished.index;
            state.craftCompleted = false;
            clearAnalysis();
            selectionTapCycle = null;
            renderSlots(); renderPreview(); renderAnalysis(); renderProductionControls(); saveState();
          } else renderPreview();
        }
        if (sauceStroke?.pointerId === event.pointerId) {
          const finished = sauceStroke;
          sauceStroke = null;
          if (finished.points.length >= 2) {
            rememberCraftUndo('sauce');
            state.craftSauces.push({ id: finished.id, width: finished.width, points: finished.points });
            state.selectedCraftItemId = 'sauce:' + finished.id + ':' + (state.craftSauces.length - 1);
            state.craftCompleted = false;
            clearAnalysis();
            renderSlots(); renderPreview(); renderAnalysis(); renderProductionControls(); saveState();
          } else renderPreview();
        }
        if (creamStroke?.pointerId === event.pointerId) {
          const finished = creamStroke;
          creamStroke = null;
          const segments = finished.segments.filter(segment => segment.length > 1);
          if (segments.length) {
            state.craftUndo.push({ type: 'cream-add' });
            state.craftUndo = state.craftUndo.slice(-20);
            state.craftCreamStrokes.push({ id: finished.id, width: finished.width, segments });
            state.selectedCraftItemId = 'cream:' + finished.id + ':' + (state.craftCreamStrokes.length - 1);
            state.craftCompleted = false;
            clearAnalysis();
            renderSlots(); renderPreview(); renderAnalysis(); renderProductionControls(); saveState();
          } else renderPreview();
        }
        if (flagStroke?.pointerId === event.pointerId) {
          const finished = flagStroke;
          flagStroke = null;
          if (finished.segments.some(segment => segment.length > 1)) {
            state.flagStrokes.push({ color: finished.color, width: finished.width, eraser: finished.eraser, segments: finished.segments });
            state.craftCompleted = false;
            clearAnalysis();
            renderFlagEditor();
            document.querySelector('.craft-stage[data-step="flag"]')?.classList.toggle('complete', state.flagPlaced);
            renderFlagGraphic(els['flag-canvas'], state.flagStrokes);
            renderFlagOnCup();
            saveState();
          } else renderFlagGraphic(els['flag-canvas'], state.flagStrokes);
        }
      });
      window.addEventListener('pointercancel', event => {
        if (flagDrag?.pointerId === event.pointerId) { flagDrag = null; renderPreview(); }
        if (toppingDrag?.pointerId === event.pointerId) { toppingDrag = null; renderPreview(); }
        if (sauceDrag?.pointerId === event.pointerId) { sauceDrag = null; renderPreview(); }
        if (creamDrag?.pointerId === event.pointerId) { creamDrag = null; renderPreview(); }
        if (layerDrag?.pointerId === event.pointerId) { layerDrag = null; renderPreview(); }
        if (sauceStroke?.pointerId === event.pointerId) { sauceStroke = null; renderPreview(); }
        if (creamStroke?.pointerId === event.pointerId) { creamStroke = null; renderPreview(); }
        if (flagStroke?.pointerId === event.pointerId) { flagStroke = null; renderFlagGraphic(els['flag-canvas'], state.flagStrokes); }
      });
      els['flag-back-button'].addEventListener('click', () => selectCraftStep('toppings'));
      els['flag-width'].addEventListener('input', () => {
        els['flag-width'].parentElement.querySelector('output').textContent = els['flag-width'].value;
      });
      els['flag-color'].addEventListener('input', () => {
        flagEraseMode = false;
        renderFlagEditor();
      });
      els['flag-eraser'].addEventListener('click', () => { flagEraseMode = !flagEraseMode; renderFlagEditor(); });
      els['flag-undo'].addEventListener('click', () => {
        if (!state.flagStrokes.length || serving || investing || producing || analyzing) return;
        state.flagStrokes.pop();
        state.flagPlaced = false;
        state.craftCompleted = false;
        document.querySelector('.craft-stage[data-step="flag"]')?.classList.remove('complete');
        document.querySelector('.craft-stage[data-step="complete"]')?.setAttribute('disabled', '');
        renderFlagEditor(); renderFlagGraphic(els['flag-canvas'], state.flagStrokes); renderFlagOnCup(); saveState();
      });
      els['place-flag-button'].addEventListener('click', () => {
        if (!(state.flagStrokes || []).some(stroke => !stroke.eraser)) return;
        state.flagPlaced = true;
        state.craftCompleted = false;
        clearAnalysis();
        finishHandmadeCreation();
      });
      els['register-button'].addEventListener('click', registerParfait);
      els['apply-ai-name'].addEventListener('click', () => {
        if (serving || investing || producing || analyzing) return;
        if (!currentAnalysis || currentAnalysisSignature !== recipeSignature()) return;
        els['menu-name'].value = currentAnalysis.productName;
        state.menuName = currentAnalysis.productName;
        renderPreview();
        renderProductionControls();
        saveState();
        showToast('AIのおすすめ商品名を反映しました。');
      });
      els['price-input'].addEventListener('input', () => {
        state.sellingPriceYen = Math.floor(Number(els['price-input'].value) || 0);
        renderEconomics();
        saveState();
      });
      els['menu-name'].addEventListener('input', () => {
        state.menuName = els['menu-name'].value.slice(0, 40);
        renderPreview();
        renderProductionControls();
        saveState();
      });
      els['reset-button'].addEventListener('click', () => {
        if (serving || investing || producing || analyzing || state.businessDayActive) return;
        if (!window.confirm('営業日誌と設備をリセットします。保存済みのパフェ作品は残ります。続けますか？')) return;
        const savedProducts = state.products.map(product => ({ ...product }));
        state = defaultState(gameData.initialCash);
        flagEraseMode = false;
        state.products = savedProducts;
        clearAnalysis();
        els['menu-name'].value = state.menuName;
        els['price-input'].value = String(state.sellingPriceYen);
        els['handmade-name'].value = state.menuName;
        els['ai-mood'].value = state.aiMood;
        els['ai-wish'].value = state.aiWish;
        gameData.dailyBrief = null;
        els['guest-layer'].replaceChildren();
        els['result-section'].hidden = true;
        fetch('/api/workshop-data').then(response => response.json()).then(data => {
          gameData = data;
          state.craftItems = [];
          state.craftToppings = [];
          state.craftSauces = [];
          state.craftCreamStrokes = [];
          state.flagStrokes = [];
          state.flagPlaced = false;
    state.flagPosition = { x: 62, y: -1 };
    state.craftOrderCustomerId = '';
          state.craftUndo = [];
          state.handmadeStage = 'layers';
          state.needsLegacyCraftSplit = false;
          state.craftCompleted = false;
          state.activeItemId = '';
          state.activeTool = 'spoon';
          renderAll();
          saveState();
          showToast('新しいカフェをオープンしました。');
        }).catch(() => showToast('トレンド情報を読み込めませんでした。'));
      });
      saveState();
    } catch (error) {
      els['serve-button'].disabled = true;
      showToast(error.message || 'ページを再読み込みしてください。');
    }
  }

  start();
})();
