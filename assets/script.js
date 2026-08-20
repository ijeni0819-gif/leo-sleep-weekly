// Leo 睡眠实验室周报 - 客户端搜索
// 数据源: feed.json
// 用法: 主页 index.html 顶部搜索框(#searchInput)实时过滤卡片

(function () {
  'use strict';

  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  // 缓存 feed 数据
  let feedCache = null;

  async function loadFeed() {
    if (feedCache) return feedCache;
    try {
      const res = await fetch('feed.json');
      feedCache = await res.json();
    } catch (e) {
      console.error('[search] feed.json 加载失败', e);
      feedCache = { weeks: [] };
    }
    return feedCache;
  }

  // 高亮匹配文字
  function highlight(text, query) {
    if (!query) return text;
    const re = new RegExp('(' + query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    return text.replace(re, '<mark>$1</mark>');
  }

  // 渲染过滤结果
  function renderResults(matches, query) {
    const container = document.getElementById('searchResults');
    if (!container) return;

    if (!query) {
      container.innerHTML = '';
      container.style.display = 'none';
      return;
    }

    if (matches.length === 0) {
      container.innerHTML = '<p class="search-empty">没找到匹配信号。试试别的关键词?</p>';
      container.style.display = 'block';
      return;
    }

    const html = matches.map(m => `
      <article class="search-item">
        <div class="card-meta">
          <span class="tag tag-${m.tag.toLowerCase()}">${m.tag}</span>
          <span class="source">${m.source}</span>
          <span class="dot">·</span>
          <span>${m.weekUrl ? `<a href="${m.weekUrl}">${m.weekId}</a>` : m.weekId}</span>
        </div>
        <h3>${highlight(m.title, query)}</h3>
        <p class="card-summary">${highlight(m.summary, query)}</p>
      </article>
    `).join('');
    container.innerHTML = html;
    container.style.display = 'block';
  }

  // 防抖
  let debounceTimer = null;
  function onSearch() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(async () => {
      const query = searchInput.value.trim().toLowerCase();
      if (!query) {
        renderResults([], '');
        return;
      }
      const feed = await loadFeed();
      const matches = [];
      feed.weeks.forEach(week => {
        week.cards.forEach(card => {
          const haystack = (card.title + ' ' + card.source + ' ' + card.summary).toLowerCase();
          if (haystack.includes(query)) {
            matches.push({
              ...card,
              weekId: week.id,
              weekUrl: week.url,
            });
          }
        });
      });
      renderResults(matches, query);
    }, 200);
  }

  searchInput.addEventListener('input', onSearch);

  // ⌘K / Ctrl+K 快捷键
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
    if (e.key === 'Escape' && document.activeElement === searchInput) {
      searchInput.value = '';
      onSearch();
      searchInput.blur();
    }
  });
})();
