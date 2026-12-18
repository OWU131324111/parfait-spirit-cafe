(() => {
  'use strict';

  const SAVED_RECIPES_KEY = 'parfaitSpiritCafe.recipeRoom.saved.v1';
  const chatList = document.getElementById('recipe-chat-messages');
  const welcome = document.getElementById('recipe-chat-welcome');
  const loading = document.getElementById('recipe-chat-loading');
  const form = document.getElementById('recipe-chat-form');
  const input = document.getElementById('recipe-chat-input');
  const sendButton = document.getElementById('recipe-chat-send');
  const errorOutput = document.getElementById('recipe-chat-error');
  const savedList = document.getElementById('saved-recipes-list');
  const savedEmpty = document.getElementById('saved-recipes-empty');
  let conversation = [];
  let visibleMessages = [];
  let savedRecipes = readSavedRecipes();
  let isSending = false;

  function readSavedRecipes() {
    try {
      const value = JSON.parse(localStorage.getItem(SAVED_RECIPES_KEY) || '[]');
      return Array.isArray(value) ? value.filter(item => item && typeof item === 'object' && typeof item.name === 'string') : [];
    } catch (_error) {
      return [];
    }
  }

  function writeSavedRecipes() {
    try {
      localStorage.setItem(SAVED_RECIPES_KEY, JSON.stringify(savedRecipes));
      return true;
    } catch (_error) {
      return false;
    }
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function normalizeRecipe(recipe) {
    if (!recipe || typeof recipe !== 'object') return null;
    const text = value => typeof value === 'string' ? value.trim() : '';
    return {
      name: text(recipe.name),
      imageDescription: text(recipe.imageDescription),
      ingredients: Array.isArray(recipe.ingredients) ? recipe.ingredients.filter(item => item && typeof item === 'object').map(item => ({ name: text(item.name), amount: text(item.amount) })).filter(item => item.name) : [],
      steps: Array.isArray(recipe.steps) ? recipe.steps.map(text).filter(Boolean) : [],
      tips: Array.isArray(recipe.tips) ? recipe.tips.map(text).filter(Boolean) : [],
      variations: Array.isArray(recipe.variations) ? recipe.variations.map(text).filter(Boolean) : [],
      substitutions: Array.isArray(recipe.substitutions) ? recipe.substitutions.filter(item => item && typeof item === 'object').map(item => ({ missing: text(item.missing), alternatives: Array.isArray(item.alternatives) ? item.alternatives.map(text).filter(Boolean) : [] })).filter(item => item.missing && item.alternatives.length) : [],
    };
  }

  function recipeFingerprint(recipe) {
    return JSON.stringify({ name: recipe.name, ingredients: recipe.ingredients, steps: recipe.steps });
  }

  function appendListSection(parent, title, values, ordered = false) {
    if (!Array.isArray(values) || !values.length) return;
    const section = element('section', 'recipe-content-section');
    section.append(element('h4', '', title));
    const list = element(ordered ? 'ol' : 'ul', ordered ? 'recipe-step-list' : '');
    values.forEach(value => list.append(element('li', '', value)));
    section.append(list);
    parent.append(section);
  }

  function appendRecipeSections(parent, recipe) {
    if (recipe.imageDescription) parent.append(element('p', 'recipe-image-description', recipe.imageDescription));
    if (recipe.ingredients.length) {
      const section = element('section', 'recipe-content-section');
      section.append(element('h4', '', '材料と分量'));
      const list = element('ul', 'recipe-ingredient-list');
      recipe.ingredients.forEach(item => {
        const row = element('li');
        row.append(element('span', '', item.name));
        if (item.amount) row.append(element('span', '', item.amount));
        list.append(row);
      });
      section.append(list);
      parent.append(section);
    }
    appendListSection(parent, '作り方', recipe.steps, true);
    appendListSection(parent, 'おいしく作るコツ', recipe.tips);
    appendListSection(parent, 'おすすめのアレンジ', recipe.variations);
    if (recipe.substitutions.length) {
      appendListSection(parent, '材料が足りないとき', recipe.substitutions.map(item => `${item.missing}の代わりに ${item.alternatives.join('、')}`));
    }
  }

  function savedRecipeExists(recipe) {
    const fingerprint = recipeFingerprint(recipe);
    return savedRecipes.some(item => recipeFingerprint(item) === fingerprint);
  }

  function makeRecipeAnswer(recipe) {
    const card = element('section', 'recipe-answer-card');
    const heading = element('div', 'recipe-answer-heading');
    heading.append(element('span', '', '今日のレシピ提案'));
    heading.append(element('h3', '', recipe.name));
    const content = element('div', 'recipe-answer-content');
    appendRecipeSections(content, recipe);
    const save = element('button', 'recipe-save-button', savedRecipeExists(recipe) ? '保存済み ♡' : 'このレシピを保存する ♡');
    save.type = 'button';
    save.disabled = savedRecipeExists(recipe);
    save.addEventListener('click', () => {
      const alreadySaved = savedRecipeExists(recipe);
      if (!alreadySaved) {
        savedRecipes.unshift({ ...recipe, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, savedAt: new Date().toISOString() });
        if (!writeSavedRecipes()) {
          savedRecipes.shift();
          errorOutput.textContent = 'ブラウザーに保存できませんでした。ストレージ設定を確認してください。';
          return;
        }
        renderSavedRecipes();
      }
      save.textContent = '保存済み ♡';
      save.disabled = true;
    });
    content.append(save);
    card.append(heading, content);
    return card;
  }

  function renderMessages() {
    welcome.hidden = visibleMessages.length > 0;
    chatList.querySelectorAll('.recipe-chat-message').forEach(node => node.remove());
    visibleMessages.forEach(message => {
      const bubble = element('article', `recipe-chat-message ${message.role === 'user' ? 'user' : message.role === 'notice' ? 'notice' : 'assistant'}`);
      bubble.append(element('p', 'recipe-message-label', message.role === 'user' ? 'あなた' : message.role === 'notice' ? 'お知らせ' : 'AIパティシエ'));
      bubble.append(element('div', 'recipe-message-bubble', message.content));
      if (message.role === 'assistant' && message.recipe) bubble.append(makeRecipeAnswer(normalizeRecipe(message.recipe)));
      chatList.insertBefore(bubble, loading);
    });
    chatList.scrollTop = chatList.scrollHeight;
  }

  function renderSavedRecipes() {
    savedList.replaceChildren();
    savedEmpty.hidden = savedRecipes.length > 0;
    savedRecipes.forEach(recipe => {
      const details = element('details', 'saved-recipe');
      const summary = element('summary');
      summary.append(element('span', '', recipe.name));
      const date = recipe.savedAt ? new Date(recipe.savedAt) : null;
      summary.append(element('span', 'saved-recipe-date', date && !Number.isNaN(date.valueOf()) ? `保存日 · ${date.toLocaleDateString('ja-JP')}` : '保存したレシピ'));
      const content = element('div', 'saved-recipe-content');
      appendRecipeSections(content, normalizeRecipe(recipe));
      const actions = element('div', 'saved-recipe-actions');
      const remove = element('button', 'saved-recipe-delete', 'このレシピを削除');
      remove.type = 'button';
      remove.addEventListener('click', () => {
        const previous = savedRecipes;
        savedRecipes = savedRecipes.filter(item => item.id !== recipe.id);
        if (!writeSavedRecipes()) {
          savedRecipes = previous;
          errorOutput.textContent = 'ブラウザーに保存できませんでした。ストレージ設定を確認してください。';
          return;
        }
        renderSavedRecipes();
      });
      actions.append(remove);
      content.append(actions);
      details.append(summary, content);
      savedList.append(details);
    });
  }

  async function submitQuestion(question) {
    if (!question || isSending) return;
    errorOutput.textContent = '';
    isSending = true;
    sendButton.disabled = true;
    sendButton.querySelector('span').textContent = '考え中…';
    input.disabled = true;
    loading.hidden = false;
    visibleMessages.push({ role: 'user', content: question });
    renderMessages();

    try {
      const requestMessages = [...conversation, { role: 'user', content: question }].slice(-20);
      const response = await fetch('/api/recipe-room/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: requestMessages }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'AIに接続できませんでした。少し待ってからもう一度お試しください。');
      const reply = typeof result.message === 'string' ? result.message : '';
      const recipe = normalizeRecipe(result.recipe);
      const assistantContent = reply + (recipe ? `\n\n[レシピ詳細]\n${JSON.stringify(recipe)}` : '');
      conversation.push({ role: 'user', content: question }, { role: 'assistant', content: assistantContent });
      if (conversation.length > 20) conversation = conversation.slice(-20);
      visibleMessages.push({ role: 'assistant', content: reply, recipe });
      renderMessages();
    } catch (error) {
      errorOutput.textContent = error.message || 'AIに接続できませんでした。もう一度お試しください。';
    } finally {
      isSending = false;
      loading.hidden = true;
      sendButton.disabled = false;
      sendButton.querySelector('span').textContent = '送信する';
      input.disabled = false;
      input.focus();
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = '';
    submitQuestion(question);
  });

  document.querySelectorAll('[data-starter]').forEach(button => button.addEventListener('click', () => {
    input.value = button.dataset.starter || '';
    input.focus();
  }));

  input.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') form.requestSubmit();
  });

  renderSavedRecipes();
})();
