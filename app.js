/**
 * Aequora Sync Official Web Platform Controller
 * Handles SPA hash routing, rich Markdown rendering, full-text fuzzy search,
 * Mobile drawer navigation, Floating TOC, Crate catalog, Invariant registry, and layout management.
 */
(function() {
  'use strict';

  // Data References
  const SPECS = window.AEQUORA_SPECS_DATA || { tiers: [], docs: [] };
  const CRATES = window.AEQUORA_CRATES_DATA || { layers: [], crates: [] };
  const INVARIANTS = window.AEQUORA_INVARIANTS_DATA || [];
  const GUIDES = window.AEQUORA_GUIDES_DATA || [];

  // DOM Elements
  const appContainer = document.getElementById('app-container');
  const mainContent = document.getElementById('main-content');
  const sidebarLeft = document.getElementById('sidebar-left');
  const sidebarNav = document.getElementById('sidebar-nav');
  const sidebarRightToc = document.getElementById('sidebar-right-toc');
  const tocList = document.getElementById('toc-list');
  const readingProgressBar = document.getElementById('reading-progress-bar');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileDrawerBackdrop = document.getElementById('mobile-drawer-backdrop');
  const mobileDrawerClose = document.getElementById('mobile-drawer-close');
  const mobileSubnavSection = document.getElementById('mobile-subnav-section');
  const mobileTocFab = document.getElementById('mobile-toc-fab');
  const mobileTocSheet = document.getElementById('mobile-toc-sheet');
  const mobileTocSheetBackdrop = document.getElementById('mobile-toc-sheet-backdrop');
  const mobileTocClose = document.getElementById('mobile-toc-close');
  const mobileTocList = document.getElementById('mobile-toc-list');

  // Search Elements
  const searchModalBackdrop = document.getElementById('search-modal-backdrop');
  const searchModalInput = document.getElementById('search-modal-input');
  const searchResultsList = document.getElementById('search-results-list');
  const searchTriggerBtn = document.getElementById('search-trigger-btn');
  const searchModalClose = document.getElementById('search-modal-close');
  const searchFiltersBar = document.getElementById('search-filters-bar');
  const mobileDrawerSearchBtn = document.getElementById('mobile-drawer-search-btn');

  // Theme Elements
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const mobileDrawerThemeBtn = document.getElementById('mobile-drawer-theme-btn');
  const mobileThemeIcon = document.getElementById('mobile-theme-icon');
  const mobileThemeText = document.getElementById('mobile-theme-text');
  const metaThemeColor = document.getElementById('meta-theme-color');

  // Invariant Modal Elements
  const invModalBackdrop = document.getElementById('inv-modal-backdrop');
  const invModalCode = document.getElementById('inv-modal-code');
  const invModalName = document.getElementById('inv-modal-name');
  const invModalBody = document.getElementById('inv-modal-body');
  const invModalClose = document.getElementById('inv-modal-close');

  const toastContainer = document.getElementById('toast-container');

  let currentRoute = '';
  let activeSelectedSearchIdx = 0;
  let searchResults = [];
  let currentSearchFilter = 'all';

  // =========================================================================
  // Toast Notifications
  // =========================================================================
  window.showToast = function(msg, icon) {
    icon = icon || '✓';
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.innerHTML = '<span style="color:var(--primary-cyan);font-weight:bold;">' + icon + '</span><span>' + msg + '</span>';
    toastContainer.appendChild(toast);
    setTimeout(function() {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(function() {
        if (toast.parentElement) toast.parentElement.removeChild(toast);
      }, 300);
    }, 2400);
  };

  // =========================================================================
  // Theme Switcher
  // =========================================================================
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aequora-theme', theme);
    const isDark = theme === 'dark';
    if (themeIcon) themeIcon.textContent = isDark ? '☀️' : '🌙';
    if (mobileThemeIcon) mobileThemeIcon.textContent = isDark ? '☀️' : '🌙';
    if (mobileThemeText) mobileThemeText.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    if (metaThemeColor) metaThemeColor.setAttribute('content', isDark ? '#060911' : '#f8fafc');
  }

  const savedTheme = localStorage.getItem('aequora-theme') || 'dark';
  setTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function() {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  if (mobileDrawerThemeBtn) {
    mobileDrawerThemeBtn.addEventListener('click', function() {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // =========================================================================
  // Mobile Off-Canvas Drawer Controller
  // =========================================================================
  function openMobileDrawer() {
    if (mobileDrawer && mobileDrawerBackdrop) {
      mobileDrawer.classList.add('open');
      mobileDrawerBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
      updateMobileDrawerSubnav();
    }
  }

  function closeMobileDrawer() {
    if (mobileDrawer && mobileDrawerBackdrop) {
      mobileDrawer.classList.remove('open');
      mobileDrawerBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', openMobileDrawer);
  }
  if (mobileDrawerClose) {
    mobileDrawerClose.addEventListener('click', closeMobileDrawer);
  }
  if (mobileDrawerBackdrop) {
    mobileDrawerBackdrop.addEventListener('click', closeMobileDrawer);
  }

  function updateMobileDrawerActiveTab(tabName) {
    document.querySelectorAll('.mobile-nav-item').forEach(function(item) {
      if (item.getAttribute('data-tab') === tabName) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  function updateMobileDrawerSubnav() {
    if (!mobileSubnavSection) return;
    const hash = window.location.hash || '#/';
    
    if (hash.startsWith('#/arch')) {
      let html = '<div class="mobile-nav-group-title">Architecture Specs (44)</div><div style="display:flex;flex-direction:column;gap:0.25rem;">';
      SPECS.docs.forEach(function(d) {
        const isCur = hash === '#/arch/' + d.id;
        const shortTitle = d.title.replace(/^Aequora Sync — Part \d+\s*—\s*/, '');
        html += '<a href="#/arch/' + d.id + '" class="sidebar-doc-link ' + (isCur ? 'active' : '') + '" onclick="window.closeMobileDrawer()">' +
          '<span class="sidebar-doc-num">Part ' + d.partNumStr + '</span>' +
          '<span>' + shortTitle + '</span>' +
        '</a>';
      });
      html += '</div>';
      mobileSubnavSection.innerHTML = html;
      mobileSubnavSection.style.display = 'flex';
    } else if (hash.startsWith('#/guides')) {
      let html = '<div class="mobile-nav-group-title">Guides & Tutorials (8)</div><div style="display:flex;flex-direction:column;gap:0.25rem;">';
      GUIDES.forEach(function(g) {
        const isCur = hash === '#/guides/' + g.id;
        html += '<a href="#/guides/' + g.id + '" class="sidebar-doc-link ' + (isCur ? 'active' : '') + '" onclick="window.closeMobileDrawer()">' +
          '<span>' + g.title + '</span>' +
        '</a>';
      });
      html += '</div>';
      mobileSubnavSection.innerHTML = html;
      mobileSubnavSection.style.display = 'flex';
    } else {
      mobileSubnavSection.innerHTML = '';
      mobileSubnavSection.style.display = 'none';
    }
  }

  window.closeMobileDrawer = closeMobileDrawer;

  // =========================================================================
  // Mobile Floating TOC Sheet Controller
  // =========================================================================
  function openMobileToc() {
    if (mobileTocSheet && mobileTocSheetBackdrop) {
      mobileTocSheet.classList.add('open');
      mobileTocSheetBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMobileToc() {
    if (mobileTocSheet && mobileTocSheetBackdrop) {
      mobileTocSheet.classList.remove('open');
      mobileTocSheetBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  if (mobileTocFab) {
    mobileTocFab.addEventListener('click', openMobileToc);
  }
  if (mobileTocClose) {
    mobileTocClose.addEventListener('click', closeMobileToc);
  }
  if (mobileTocSheetBackdrop) {
    mobileTocSheetBackdrop.addEventListener('click', closeMobileToc);
  }

  // =========================================================================
  // Reading Progress Bar
  // =========================================================================
  window.addEventListener('scroll', function() {
    if (!readingProgressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    readingProgressBar.style.width = scrolled + '%';
  }, { passive: true });

  // =========================================================================
  // Copy to Clipboard Utility
  // =========================================================================
  window.copyCode = function(button) {
    const pre = button.parentElement;
    const code = pre.querySelector('code') || pre;
    const text = code.innerText || code.textContent;
    navigator.clipboard.writeText(text).then(function() {
      const orig = button.innerText;
      button.innerText = 'Copied!';
      button.style.color = 'var(--status-success)';
      button.style.borderColor = 'var(--status-success)';
      setTimeout(function() {
        button.innerText = orig;
        button.style.color = '';
        button.style.borderColor = '';
      }, 1800);
      window.showToast('Code copied to clipboard', '✓');
    }).catch(function() {
      window.showToast('Could not copy code', '✕');
    });
  };

  window.copyCrateDep = function(crateName, version) {
    const snippet = crateName + ' = "' + (version || '0.1') + '"';
    navigator.clipboard.writeText(snippet).then(function() {
      window.showToast('Added ' + snippet + ' to clipboard', '📦');
    });
  };

  // =========================================================================
  // Invariant Modal Dialog
  // =========================================================================
  window.showInvariantModal = function(code) {
    const inv = INVARIANTS.find(function(item) { return item.code === code; });
    if (!inv) return;

    if (invModalCode) invModalCode.textContent = inv.code;
    if (invModalName) invModalName.textContent = inv.name;
    if (invModalBody) {
      invModalBody.innerHTML = `
        <div style="font-size:0.8rem;color:var(--primary-cyan);font-weight:600;text-transform:uppercase;">${inv.category}</div>
        <p style="font-size:0.95rem;color:var(--text-primary);line-height:1.6;">${inv.description}</p>
        <div style="background:var(--code-bg);border:1px solid var(--code-border);border-radius:var(--radius-md);padding:1rem;display:flex;flex-direction:column;gap:0.5rem;">
          <div style="font-size:0.75rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Verification Harness</div>
          <div style="font-size:0.8rem;display:flex;justify-content:space-between;color:var(--text-secondary);flex-wrap:wrap;gap:0.25rem;">
            <span>Model Assertion:</span>
            <code style="color:var(--primary-cyan);">${inv.modelAssertion || 'check_invariant'}</code>
          </div>
          <div style="font-size:0.8rem;display:flex;justify-content:space-between;color:var(--text-secondary);flex-wrap:wrap;gap:0.25rem;">
            <span>Property Test:</span>
            <code style="color:var(--accent-purple);">${inv.propertyTest || 'prop_invariant'}</code>
          </div>
          <div style="font-size:0.8rem;display:flex;justify-content:space-between;color:var(--text-secondary);flex-wrap:wrap;gap:0.25rem;">
            <span>Adapter Test:</span>
            <code style="color:var(--status-success);">${inv.adapterTest || 'adapter_test'}</code>
          </div>
          <div style="font-size:0.8rem;display:flex;justify-content:space-between;color:var(--text-secondary);flex-wrap:wrap;gap:0.25rem;">
            <span>Diagnostic Counter:</span>
            <code style="color:var(--status-warning);">${inv.diagnostic || 'diag_counter'}</code>
          </div>
        </div>
        <div style="display:flex;gap:0.75rem;justify-content:flex-end;margin-top:0.5rem;">
          <a href="#/invariants" class="btn-secondary" style="font-size:0.85rem;padding:0.45rem 0.9rem;" onclick="window.closeInvariantModal()">Browse All 346 Invariants</a>
        </div>
      `;
    }

    if (invModalBackdrop) {
      invModalBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeInvariantModal = function() {
    if (invModalBackdrop) {
      invModalBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  if (invModalClose) {
    invModalClose.addEventListener('click', window.closeInvariantModal);
  }
  if (invModalBackdrop) {
    invModalBackdrop.addEventListener('click', function(e) {
      if (e.target === invModalBackdrop) window.closeInvariantModal();
    });
  }

  // =========================================================================
  // Full-Text Fuzzy Search Engine
  // =========================================================================
  const SEARCH_INDEX = [];

  function buildSearchIndex() {
    SPECS.docs.forEach(function(doc) {
      SEARCH_INDEX.push({
        type: 'specs',
        typeLabel: 'Architecture Spec',
        id: doc.id,
        url: '#/arch/' + doc.id,
        title: doc.title,
        subtitle: 'Part ' + doc.partNumStr + ' — ' + doc.summary,
        content: (doc.title + ' ' + doc.summary + ' ' + doc.content).toLowerCase(),
        rawContent: doc.content
      });
    });

    CRATES.crates.forEach(function(crate) {
      SEARCH_INDEX.push({
        type: 'crates',
        typeLabel: 'Workspace Crate',
        id: crate.name,
        url: '#/crates',
        title: crate.name + ' (v' + crate.version + ')',
        subtitle: crate.description,
        content: (crate.name + ' ' + crate.description + ' ' + crate.docHeader + ' ' + (crate.traits||[]).join(' ') + ' ' + (crate.structs||[]).join(' ')).toLowerCase(),
        rawContent: crate.docHeader
      });
    });

    INVARIANTS.forEach(function(inv) {
      SEARCH_INDEX.push({
        type: 'invariants',
        typeLabel: 'Invariant Registry',
        id: inv.code,
        url: '#/invariants',
        title: inv.code + ': ' + inv.name,
        subtitle: inv.category + ' — ' + inv.description,
        content: (inv.code + ' ' + inv.name + ' ' + inv.category + ' ' + inv.description + ' ' + inv.modelAssertion + ' ' + inv.propertyTest).toLowerCase(),
        rawContent: inv.description
      });
    });

    GUIDES.forEach(function(guide) {
      SEARCH_INDEX.push({
        type: 'guides',
        typeLabel: 'Guide & Tutorial',
        id: guide.id,
        url: '#/guides/' + guide.id,
        title: guide.title,
        subtitle: guide.subtitle,
        content: (guide.title + ' ' + guide.subtitle + ' ' + guide.content).toLowerCase(),
        rawContent: guide.content
      });
    });
  }

  buildSearchIndex();

  function openSearchModal() {
    closeMobileDrawer();
    if (searchModalBackdrop && searchModalInput) {
      searchModalBackdrop.classList.add('open');
      searchModalInput.value = '';
      searchResultsList.innerHTML = '<div style="text-align:center;padding:2rem;color:var(--text-muted);font-size:0.85rem;">Type to search 44 specs, 90 crates, 346 invariants, and guides...</div>';
      activeSelectedSearchIdx = 0;
      setTimeout(function() { searchModalInput.focus(); }, 50);
      document.body.style.overflow = 'hidden';
    }
  }

  function closeSearchModal() {
    if (searchModalBackdrop) {
      searchModalBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  if (searchTriggerBtn) searchTriggerBtn.addEventListener('click', openSearchModal);
  if (mobileDrawerSearchBtn) mobileDrawerSearchBtn.addEventListener('click', openSearchModal);
  if (searchModalClose) searchModalClose.addEventListener('click', closeSearchModal);
  if (searchModalBackdrop) {
    searchModalBackdrop.addEventListener('click', function(e) {
      if (e.target === searchModalBackdrop) closeSearchModal();
    });
  }

  window.addEventListener('keydown', function(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      openSearchModal();
    }
    if (e.key === 'Escape') {
      closeSearchModal();
      closeMobileDrawer();
      closeMobileToc();
      window.closeInvariantModal();
    }
  });

  if (searchFiltersBar) {
    searchFiltersBar.querySelectorAll('.search-filter-chip').forEach(function(chip) {
      chip.addEventListener('click', function() {
        searchFiltersBar.querySelectorAll('.search-filter-chip').forEach(function(c) { c.classList.remove('active'); });
        chip.classList.add('active');
        currentSearchFilter = chip.getAttribute('data-filter');
        performSearch(searchModalInput ? searchModalInput.value : '');
      });
    });
  }

  if (searchModalInput) {
    searchModalInput.addEventListener('input', function(e) {
      performSearch(e.target.value);
    });

    searchModalInput.addEventListener('keydown', function(e) {
      const items = searchResultsList ? searchResultsList.querySelectorAll('.search-result-item') : [];
      if (items.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeSelectedSearchIdx = (activeSelectedSearchIdx + 1) % items.length;
        updateSelectedSearchResult(items);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeSelectedSearchIdx = (activeSelectedSearchIdx - 1 + items.length) % items.length;
        updateSelectedSearchResult(items);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (items[activeSelectedSearchIdx]) {
          items[activeSelectedSearchIdx].click();
        }
      }
    });
  }

  function updateSelectedSearchResult(items) {
    items.forEach(function(el, idx) {
      if (idx === activeSelectedSearchIdx) {
        el.classList.add('selected');
        el.scrollIntoView({ block: 'nearest' });
      } else {
        el.classList.remove('selected');
      }
    });
  }

  function performSearch(query) {
    query = (query || '').trim().toLowerCase();
    if (!searchResultsList) return;

    if (!query) {
      searchResultsList.innerHTML = '<div style="text-align:center;padding:2rem;color:var(--text-muted);font-size:0.85rem;">Type to search 44 specs, 90 crates, 346 invariants, and guides...</div>';
      return;
    }

    const queryTokens = query.split(/\s+/);
    searchResults = SEARCH_INDEX.filter(function(item) {
      if (currentSearchFilter !== 'all' && item.type !== currentSearchFilter) {
        return false;
      }
      return queryTokens.every(function(t) { return item.content.includes(t); });
    }).slice(0, 40);

    if (searchResults.length === 0) {
      searchResultsList.innerHTML = '<div style="text-align:center;padding:2rem;color:var(--text-muted);font-size:0.85rem;">No results found for "<strong>' + query + '</strong>"</div>';
      return;
    }

    activeSelectedSearchIdx = 0;
    searchResultsList.innerHTML = searchResults.map(function(item, idx) {
      let snippet = item.subtitle;
      return `
        <div class="search-result-item ${idx === 0 ? 'selected' : ''}" data-url="${item.url}">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span class="search-result-title">${highlightMatches(item.title, query)}</span>
            <span class="symbol-badge">${item.typeLabel}</span>
          </div>
          <div class="search-result-snippet">${highlightMatches(snippet, query)}</div>
        </div>
      `;
    }).join('');

    searchResultsList.querySelectorAll('.search-result-item').forEach(function(el) {
      el.addEventListener('click', function() {
        const url = el.getAttribute('data-url');
        closeSearchModal();
        window.location.hash = url;
      });
    });
  }

  function highlightMatches(text, query) {
    if (!query || !text) return text || '';
    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp('(' + safeQuery + ')', 'gi');
    return text.replace(regex, '<span style="color:var(--primary-cyan);text-decoration:underline;">$1</span>');
  }

  // =========================================================================
  // Markdown Custom Parser Integration
  // =========================================================================
  function renderMarkdown(md) {
    if (!window.marked) {
      return '<pre>' + md + '</pre>';
    }
    window.marked.setOptions({
      gfm: true,
      breaks: true,
      headerIds: true
    });
    
    let html = window.marked.parse(md);
    
    html = html.replace(/<pre><code/g, '<pre><button class="code-copy-btn" onclick="window.copyCode(this)">Copy</button><code');
    html = html.replace(/<table>/g, '<div class="table-scroll-wrapper"><table>');
    html = html.replace(/<\/table>/g, '</table></div>');
    html = html.replace(/(AEQ-INV-[0-9A-Z]+)/g, '<span class="inv-code-tag" onclick="window.showInvariantModal(\'$1\')">$1</span>');
    
    return html;
  }

  // =========================================================================
  // Navigation & Table of Contents
  // =========================================================================
  function setView(viewName) {
    document.body.setAttribute('data-view', viewName);
    updateActiveNavTab(viewName);
  }

  function updateActiveNavTab(activeTab) {
    document.querySelectorAll('.header-nav .nav-item').forEach(function(item) {
      if (item.getAttribute('data-tab') === activeTab) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
    updateMobileDrawerActiveTab(activeTab);
  }

  function generateTableOfContents() {
    const headings = mainContent ? mainContent.querySelectorAll('h2, h3') : [];
    
    if (headings.length === 0) {
      if (mobileTocFab) mobileTocFab.style.display = 'none';
      return;
    }

    if (tocList) tocList.innerHTML = '';
    if (mobileTocList) mobileTocList.innerHTML = '';

    headings.forEach(function(h, idx) {
      if (!h.id) {
        h.id = 'heading-' + idx;
      }
      const titleText = h.textContent.replace(/^[#\s]+/, '').replace(/^AEQ-INV-\d+\s*—\s*/, '');
      
      if (tocList) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#' + h.id;
        a.className = 'toc-link ' + (h.tagName === 'H2' ? 'toc-depth-2' : 'toc-depth-3');
        a.textContent = titleText;
        a.addEventListener('click', function(e) {
          e.preventDefault();
          h.scrollIntoView({ behavior: 'smooth' });
        });
        li.appendChild(a);
        tocList.appendChild(li);
      }

      if (mobileTocList) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = (h.tagName === 'H2' ? '• ' : '  – ') + titleText;
        a.addEventListener('click', function(e) {
          e.preventDefault();
          closeMobileToc();
          h.scrollIntoView({ behavior: 'smooth' });
        });
        li.appendChild(a);
        mobileTocList.appendChild(li);
      }
    });

    setupTocObserver();
  }

  function setupTocObserver() {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll('.toc-link').forEach(function(link) {
            if (link.getAttribute('href') === '#' + id) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, { rootMargin: '-10% 0px -70% 0px' });

    if (mainContent) {
      mainContent.querySelectorAll('h2, h3').forEach(function(h) {
        observer.observe(h);
      });
    }
  }

  // =========================================================================
  // VIEW 1: OVERVIEW PAGE
  // =========================================================================
  function renderOverviewView() {
    setView('overview');

    mainContent.innerHTML = `
      <section class="overview-hero">
        <div class="hero-pill-badge">
          <span class="sim-live-pulse"></span>
          <span>Official Architecture & API Platform v0.1.0</span>
        </div>
        <h1 class="hero-title">
          Database-Neutral<br>
          <span class="hero-title-gradient">Local-First Sync Engine</span>
        </h1>
        <p class="hero-subtitle">
          Server-authoritative synchronization for Rust. Synchronize typed domain operations and authoritative state transitions with formal 4-phase commit guarantees, zero-knowledge security, and Merkle anti-entropy self-repair.
        </p>

        <div class="hero-cta-group">
          <a href="#/arch/part-01" class="btn-primary">
            <span>Explore System Architecture (44 Specs)</span>
            <span>→</span>
          </a>
          <a href="#/simulator" class="btn-secondary">
            <span>⚡ Launch Protocol Simulator</span>
          </a>
          <a href="#/crates" class="btn-secondary">
            <span>📦 Browse 90 Workspace Crates</span>
          </a>
        </div>

        <div class="hero-code-box">
          <code>$ cargo add aequora</code>
          <button class="copy-mini-btn" onclick="navigator.clipboard.writeText('cargo add aequora'); window.showToast('Copied cargo add aequora', '📦')">Copy</button>
        </div>
      </section>

      <!-- Key Metrics Counters Grid -->
      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-number">44</div>
          <div class="stat-label">System Architecture Specs</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">90</div>
          <div class="stat-label">Production Workspace Crates</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">346</div>
          <div class="stat-label">Normative Invariants Verified</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">100%</div>
          <div class="stat-label">Deterministic Causal Replay</div>
        </div>
      </section>

      <!-- Composable 3-Axis Architecture Visualizer -->
      <div class="section-heading-wrap">
        <div class="section-pill-tag">System Topology</div>
        <h2 class="section-title">Composable 3-Axis Architecture</h2>
      </div>

      <div class="arch-visual-diagram">
        <!-- Client Node -->
        <div class="arch-visual-node">
          <div class="arch-node-header">
            <div class="arch-node-icon">📱</div>
            <div>
              <div class="arch-node-title">1. LocalStore</div>
              <div style="font-size:0.75rem;color:var(--text-muted);">Stoolap / SQLite / Custom</div>
            </div>
          </div>
          <p class="arch-node-desc">
            Local ACID transactions, optimistic domain mutation, durable outbox intent queues, and zero-latency UI rendering.
          </p>
          <div class="arch-node-pills">
            <span class="arch-node-pill">Stoolap ACID</span>
            <span class="arch-node-pill">Causal CRDT</span>
            <span class="arch-node-pill">Outbox Queue</span>
          </div>
        </div>

        <!-- Protocol Gateway -->
        <div class="arch-visual-node">
          <div class="arch-node-header">
            <div class="arch-node-icon">⚡</div>
            <div>
              <div class="arch-node-title">2. SyncTransport</div>
              <div style="font-size:0.75rem;color:var(--text-muted);">HTTPS / Axum / QUIC</div>
            </div>
          </div>
          <p class="arch-node-desc">
            Framed Postcard wire codec, pre-body admission checks, token-bucket rate limits, and end-to-end payload encryption.
          </p>
          <div class="arch-node-pills">
            <span class="arch-node-pill">Postcard Codec</span>
            <span class="arch-node-pill">QUIC Streams</span>
            <span class="arch-node-pill">Axum Server</span>
          </div>
        </div>

        <!-- Authoritative Server -->
        <div class="arch-visual-node">
          <div class="arch-node-header">
            <div class="arch-node-icon">🏛️</div>
            <div>
              <div class="arch-node-title">3. AuthoritativeStore</div>
              <div style="font-size:0.75rem;color:var(--text-muted);">PostgreSQL / Neon / Custom</div>
            </div>
          </div>
          <p class="arch-node-desc">
            Single source of truth: atomic entity versioning, append-only journals, commit ledgers, and Merkle anti-entropy trees.
          </p>
          <div class="arch-node-pills">
            <span class="arch-node-pill">PostgreSQL / Neon</span>
            <span class="arch-node-pill">Merkle Anti-Entropy</span>
            <span class="arch-node-pill">Linearized Journal</span>
          </div>
        </div>
      </div>

      <!-- Core Features Grid -->
      <div class="section-heading-wrap">
        <div class="section-pill-tag">Core Capabilities</div>
        <h2 class="section-title">Engineered for High Assurance & Scale</h2>
      </div>

      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon-wrap">🛡️</div>
          <div class="feature-title">Formal Correctness (346 Invariants)</div>
          <div class="feature-desc">Every subsystem maps to normative invariants verified continuously with property tests, model checkers, and storage adapter harnesses.</div>
        </div>

        <div class="feature-card">
          <div class="feature-icon-wrap">🔄</div>
          <div class="feature-title">Merkle Anti-Entropy Self-Repair</div>
          <div class="feature-desc">Automatic divergence detection and background repair without human intervention or data clobbering.</div>
        </div>

        <div class="feature-card">
          <div class="feature-icon-wrap">💾</div>
          <div class="feature-title">Database Neutrality & Adapter SDK</div>
          <div class="feature-desc">Pluggable backend interfaces. First-class support for PostgreSQL, Neon, SQLite, Stoolap, Turso, and Cloudflare D1.</div>
        </div>

        <div class="feature-card">
          <div class="feature-icon-wrap">🔐</div>
          <div class="feature-title">Enterprise Zero-Knowledge & GDPR</div>
          <div class="feature-desc">Cryptographic tenant isolation, tamper-evident audit chains, and automated cryptographic erasure cascades.</div>
        </div>

        <div class="feature-card">
          <div class="feature-icon-wrap">⚡</div>
          <div class="feature-title">QoS Scheduling & Backpressure</div>
          <div class="feature-desc">Hierarchical token-bucket admission control, dynamic sync subscriptions, and live presence broadcasts.</div>
        </div>

        <div class="feature-card">
          <div class="feature-icon-wrap">📱</div>
          <div class="feature-title">Cross-Platform Mobile & Desktop</div>
          <div class="feature-desc">Zero-overhead native bindings for Android (Kotlin/JNI), iOS (Swift/C-FFI), macOS, Windows, Linux, and Dioxus UI.</div>
        </div>
      </div>
    `;

    window.scrollTo(0, 0);
  }

  // =========================================================================
  // VIEW 2: ARCHITECTURE SPECIFICATIONS (44 SPECS)
  // =========================================================================
  function renderArchView(partId) {
    setView('arch');
    renderSidebarForSpecs(partId);

    const docIdx = SPECS.docs.findIndex(function(d) { return d.id === partId; });
    const doc = docIdx !== -1 ? SPECS.docs[docIdx] : SPECS.docs[0];
    const prevDoc = docIdx > 0 ? SPECS.docs[docIdx - 1] : null;
    const nextDoc = docIdx < SPECS.docs.length - 1 ? SPECS.docs[docIdx + 1] : null;

    let invariantsTagsHtml = '';
    if (doc.invariants && doc.invariants.length > 0) {
      invariantsTagsHtml = `
        <div class="doc-invariants-bar">
          <span class="doc-inv-label">Governing Invariants:</span>
          ${doc.invariants.map(function(inv) {
            return `<span class="inv-code-tag" onclick="window.showInvariantModal('${inv}')">${inv}</span>`;
          }).join('')}
        </div>
      `;
    }

    mainContent.innerHTML = `
      <div class="doc-header-card">
        <div class="doc-meta-row">
          <span class="doc-part-pill">Part ${doc.partNumStr}</span>
          <span class="doc-tier-pill">${doc.tierId.replace('-', ' ').toUpperCase()}</span>
          <span class="doc-stat-tag">⏱️ ${doc.readTime}</span>
          <span class="doc-stat-tag">📝 ${doc.wordCount.toLocaleString()} words</span>
        </div>
        <h1 class="doc-title-main">${doc.title}</h1>
        <p class="doc-summary-text">${doc.summary}</p>
        ${invariantsTagsHtml}
      </div>

      <article class="markdown-body">
        ${renderMarkdown(doc.content)}
      </article>

      <div class="doc-footer-nav">
        ${prevDoc ? `
          <a href="#/arch/${prevDoc.id}" class="doc-nav-card">
            <span class="doc-nav-direction">← Previous Specification</span>
            <span class="doc-nav-title">Part ${prevDoc.partNumStr}: ${prevDoc.title.replace(/^Aequora Sync — Part \d+\s*—\s*/, '')}</span>
          </a>
        ` : '<div></div>'}

        ${nextDoc ? `
          <a href="#/arch/${nextDoc.id}" class="doc-nav-card next">
            <span class="doc-nav-direction">Next Specification →</span>
            <span class="doc-nav-title">Part ${nextDoc.partNumStr}: ${nextDoc.title.replace(/^Aequora Sync — Part \d+\s*—\s*/, '')}</span>
          </a>
        ` : '<div></div>'}
      </div>
    `;

    generateTableOfContents();
    window.scrollTo(0, 0);
  }

  function renderSidebarForSpecs(activePartId) {
    if (!sidebarNav) return;
    let html = `
      <div class="sidebar-section-title">System Architecture (44 Specs)</div>
      <div class="crates-search-input-wrap" style="margin-bottom:1rem;">
        <span class="filter-icon">🔍</span>
        <input type="text" id="spec-sidebar-filter" class="filter-input" placeholder="Filter specs..." style="padding:0.4rem 0.6rem 0.4rem 2rem;font-size:0.8rem;">
      </div>
      <div id="spec-sidebar-list">
    `;

    SPECS.tiers.forEach(function(tier) {
      const tierDocs = SPECS.docs.filter(function(d) { return d.tierId === tier.id; });
      if (tierDocs.length === 0) return;

      html += `
        <div class="sidebar-tier-group" data-tier="${tier.id}">
          <div class="sidebar-tier-header">
            <span>${tier.title}</span>
            <span class="sidebar-doc-num">${tierDocs.length}</span>
          </div>
          <ul class="sidebar-tier-list">
            ${tierDocs.map(function(doc) {
              const isCur = doc.id === activePartId;
              const shortTitle = doc.title.replace(/^Aequora Sync — Part \d+\s*—\s*/, '');
              return `
                <li>
                  <a href="#/arch/${doc.id}" class="sidebar-doc-link ${isCur ? 'active' : ''}" data-title="${shortTitle.toLowerCase()}">
                    <span class="sidebar-doc-num">${doc.partNumStr}</span>
                    <span>${shortTitle}</span>
                  </a>
                </li>
              `;
            }).join('')}
          </ul>
        </div>
      `;
    });

    html += `</div>`;
    sidebarNav.innerHTML = html;

    const filterInput = document.getElementById('spec-sidebar-filter');
    if (filterInput) {
      filterInput.addEventListener('input', function(e) {
        const q = e.target.value.toLowerCase().trim();
        sidebarNav.querySelectorAll('.sidebar-doc-link').forEach(function(link) {
          const t = link.getAttribute('data-title') || '';
          link.parentElement.style.display = t.includes(q) ? 'block' : 'none';
        });
      });
    }
  }

  // =========================================================================
  // VIEW 3: CRATES & APIS CATALOG (90 CRATES)
  // =========================================================================
  function renderCratesView(selectedLayerId) {
    selectedLayerId = selectedLayerId || 'all';
    setView('crates');

    mainContent.innerHTML = `
      <div class="crates-catalog-header">
        <div class="section-pill-tag">Workspace Crates & APIs</div>
        <h1 class="section-title">90 Modular Rust Crates</h1>
        <p style="color:var(--text-secondary);margin-top:0.5rem;font-size:0.95rem;">
          Aequora adheres to zero-leakage crate boundaries. Browse all 90 production crates across 9 architecture layers.
        </p>

        <div class="crates-filter-bar" id="crates-layer-filter-bar">
          <button class="layer-chip ${selectedLayerId === 'all' ? 'active' : ''}" data-layer="all">
            <span>All Layers</span>
            <span class="nav-count-badge">90</span>
          </button>
          ${CRATES.layers.map(function(l) {
            const count = CRATES.crates.filter(function(c) { return c.layerId === l.id; }).length;
            return `
              <button class="layer-chip ${selectedLayerId === l.id ? 'active' : ''}" data-layer="${l.id}">
                <span>${l.name}</span>
                <span class="nav-count-badge">${count}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="crates-search-row">
          <div class="crates-search-input-wrap">
            <span class="filter-icon">🔍</span>
            <input type="text" id="crate-filter-input" class="filter-input" placeholder="Search 90 crates by name, description, traits, or structs...">
          </div>
          <div style="font-size:0.85rem;color:var(--text-muted);" id="crates-count-display">
            Showing ${CRATES.crates.length} crates
          </div>
        </div>
      </div>

      <div class="crates-grid" id="crates-grid-container"></div>
    `;

    renderCratesGrid(selectedLayerId, '');

    const layerFilterBar = document.getElementById('crates-layer-filter-bar');
    if (layerFilterBar) {
      layerFilterBar.querySelectorAll('.layer-chip').forEach(function(chip) {
        chip.addEventListener('click', function() {
          layerFilterBar.querySelectorAll('.layer-chip').forEach(function(c) { c.classList.remove('active'); });
          chip.classList.add('active');
          const layerId = chip.getAttribute('data-layer');
          const q = document.getElementById('crate-filter-input') ? document.getElementById('crate-filter-input').value : '';
          renderCratesGrid(layerId, q);
        });
      });
    }

    const searchInput = document.getElementById('crate-filter-input');
    if (searchInput) {
      searchInput.addEventListener('input', function(e) {
        const activeChip = layerFilterBar ? layerFilterBar.querySelector('.layer-chip.active') : null;
        const layerId = activeChip ? activeChip.getAttribute('data-layer') : 'all';
        renderCratesGrid(layerId, e.target.value);
      });
    }

    window.scrollTo(0, 0);
  }

  function renderCratesGrid(layerId, query) {
    const grid = document.getElementById('crates-grid-container');
    const countDisplay = document.getElementById('crates-count-display');
    if (!grid) return;

    query = (query || '').trim().toLowerCase();

    const filtered = CRATES.crates.filter(function(crate) {
      if (layerId !== 'all' && crate.layerId !== layerId) return false;
      if (!query) return true;
      const haystack = (crate.name + ' ' + crate.description + ' ' + crate.docHeader + ' ' + (crate.traits||[]).join(' ') + ' ' + (crate.structs||[]).join(' ')).toLowerCase();
      return haystack.includes(query);
    });

    if (countDisplay) {
      countDisplay.textContent = 'Showing ' + filtered.length + ' of 90 crates';
    }

    if (filtered.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--text-muted);">No crates matched your filter criteria.</div>';
      return;
    }

    grid.innerHTML = filtered.map(function(crate) {
      const layer = CRATES.layers.find(function(l) { return l.id === crate.layerId; }) || { name: 'Tooling' };
      return `
        <div class="crate-card">
          <div class="crate-card-top">
            <span class="crate-name-link">${crate.name}</span>
            <span class="crate-version-tag">v${crate.version}</span>
          </div>

          <span class="crate-layer-badge">${layer.name}</span>

          <p class="crate-desc">${crate.description}</p>

          <div class="crate-symbols-row">
            ${crate.totalTraits > 0 ? `<span class="symbol-badge">${crate.totalTraits} traits</span>` : ''}
            ${crate.totalStructs > 0 ? `<span class="symbol-badge">${crate.totalStructs} structs</span>` : ''}
            ${crate.totalEnums > 0 ? `<span class="symbol-badge">${crate.totalEnums} enums</span>` : ''}
          </div>

          <div class="crate-card-bottom">
            <span class="crate-deps-count">📦 ${crate.dependencies.length} deps</span>
            <button class="copy-crate-btn" onclick="window.copyCrateDep('${crate.name}', '${crate.version}')" title="Copy Cargo.toml snippet">
              + Cargo.toml
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // VIEW 4: INTERACTIVE PROTOCOL SIMULATOR
  // =========================================================================
  function renderSimulatorView() {
    setView('simulator');

    mainContent.innerHTML = `
      <div class="simulator-container">
        <div class="sim-header">
          <div class="section-pill-tag">Live Protocol Simulator</div>
          <h1 class="section-title">4-Phase Transaction & Conflict Engine</h1>
          <p style="color:var(--text-secondary);margin-top:0.5rem;font-size:0.95rem;max-width:750px;margin-left:auto;margin-right:auto;">
            Simulate real-world mobile/desktop writes, network drops, concurrent remote updates, CRDT/LWW conflict resolutions, and Merkle anti-entropy self-repair in real time.
          </p>
        </div>

        <!-- 3-Node Topology Canvas -->
        <div class="sim-stage-canvas">
          <!-- Stage 1: Local Client ACID Store -->
          <div class="sim-node-box" id="sim-stage-1">
            <div class="sim-node-title-wrap">
              <div class="sim-node-title">
                <span>📱</span>
                <span>Client ACID Store</span>
              </div>
              <span class="sim-node-status" id="client-node-status">ONLINE</span>
            </div>
            <div style="font-size:0.8rem;color:var(--text-muted);">Stoolap Local Persistence & Outbox</div>
            <pre class="sim-state-json" id="stage-1-content">Initializing...</pre>
          </div>

          <!-- Stage 2: Network Transport Bus -->
          <div class="sim-node-box" id="sim-stage-2">
            <div class="sim-node-title-wrap">
              <div class="sim-node-title">
                <span>⚡</span>
                <span>Network Transport</span>
              </div>
              <span class="sim-node-status" id="network-node-status">HEALTHY</span>
            </div>
            <div style="font-size:0.8rem;color:var(--text-muted);">Framed Postcard / QUIC Streams</div>
            <pre class="sim-state-json" id="stage-2-content">Ready...</pre>
          </div>

          <!-- Stage 3: Authoritative Server -->
          <div class="sim-node-box" id="sim-stage-3">
            <div class="sim-node-title-wrap">
              <div class="sim-node-title">
                <span>🏛️</span>
                <span>Server Authority</span>
              </div>
              <span class="sim-node-status" id="server-node-status">ONLINE</span>
            </div>
            <div style="font-size:0.8rem;color:var(--text-muted);">Linearized Journal & Merkle Index</div>
            <pre class="sim-state-json" id="stage-3-content">Initializing...</pre>
          </div>
        </div>

        <!-- Interactive Control Panel -->
        <div class="sim-controls-panel">
          <div class="sim-controls-title">Interactive Protocol Actions</div>
          <div class="sim-actions-grid">
            <button class="sim-btn primary" id="sim-action-write" onclick="window.AequoraSimulator.mutateLocalEntity()">
              <span>✏️</span>
              <span>Write Local Mutation</span>
            </button>

            <button class="sim-btn" id="sim-action-offline" onclick="window.AequoraSimulator.toggleOffline()">
              <span>🌐</span>
              <span id="btn-offline-label">Toggle Offline Mode</span>
            </button>

            <button class="sim-btn" id="sim-action-remote" onclick="window.AequoraSimulator.simulateRemoteCommit()">
              <span>⚡</span>
              <span>Concurrent Remote Write</span>
            </button>

            <button class="sim-btn" id="sim-action-repair" onclick="window.AequoraSimulator.runAntiEntropyRepair()">
              <span>🛡️</span>
              <span>Merkle Anti-Entropy Repair</span>
            </button>

            <button class="sim-btn" id="sim-action-compact" onclick="window.AequoraSimulator.compactOutbox()">
              <span>🧹</span>
              <span>Compact Offline Outbox</span>
            </button>

            <button class="sim-btn danger" id="sim-action-reset" onclick="window.AequoraSimulator.reset()">
              <span>🔄</span>
              <span>Reset Simulator</span>
            </button>
          </div>
        </div>

        <!-- Live Event Log Stream -->
        <div class="sim-logs-panel">
          <div class="sim-logs-title">Protocol Event Log</div>
          <div class="sim-log-entries" id="sim-log-entries"></div>
        </div>
      </div>
    `;

    if (window.AequoraSimulator) {
      window.AequoraSimulator.init();
    }

    window.scrollTo(0, 0);
  }

  // =========================================================================
  // VIEW 5: INVARIANTS REGISTRY (346 INVARIANTS)
  // =========================================================================
  function renderInvariantsView(selectedCategory) {
    selectedCategory = selectedCategory || 'all';
    setView('invariants');

    const categories = Array.from(new Set(INVARIANTS.map(function(i) { return i.category; }))).sort();

    mainContent.innerHTML = `
      <div class="invariants-header">
        <div class="section-pill-tag">Formal Verification Registry</div>
        <h1 class="section-title">346 Normative System Invariants</h1>
        <p style="color:var(--text-secondary);margin-top:0.5rem;font-size:0.95rem;">
          Every invariant in Aequora is mapped to formal model assertions, property-based tests, storage adapter compliance suites, and diagnostic anomaly counters.
        </p>

        <div class="inv-categories-bar" id="inv-categories-bar">
          <button class="inv-cat-chip ${selectedCategory === 'all' ? 'active' : ''}" data-cat="all">
            <span>All Categories</span>
            <span class="nav-count-badge">346</span>
          </button>
          ${categories.map(function(cat) {
            const count = INVARIANTS.filter(function(i) { return i.category === cat; }).length;
            return `
              <button class="inv-cat-chip ${selectedCategory === cat ? 'active' : ''}" data-cat="${cat}">
                <span>${cat}</span>
                <span class="nav-count-badge">${count}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="crates-search-row">
          <div class="crates-search-input-wrap">
            <span class="filter-icon">🔍</span>
            <input type="text" id="inv-filter-input" class="filter-input" placeholder="Search 346 invariants by code (e.g. AEQ-INV-001), name, description, or test...">
          </div>
          <div style="font-size:0.85rem;color:var(--text-muted);" id="inv-count-display">
            Showing ${INVARIANTS.length} invariants
          </div>
        </div>
      </div>

      <div class="invariants-grid" id="invariants-grid-container"></div>
    `;

    renderInvariantsGrid(selectedCategory, '');

    const catBar = document.getElementById('inv-categories-bar');
    if (catBar) {
      catBar.querySelectorAll('.inv-cat-chip').forEach(function(chip) {
        chip.addEventListener('click', function() {
          catBar.querySelectorAll('.inv-cat-chip').forEach(function(c) { c.classList.remove('active'); });
          chip.classList.add('active');
          const cat = chip.getAttribute('data-cat');
          const q = document.getElementById('inv-filter-input') ? document.getElementById('inv-filter-input').value : '';
          renderInvariantsGrid(cat, q);
        });
      });
    }

    const searchInput = document.getElementById('inv-filter-input');
    if (searchInput) {
      searchInput.addEventListener('input', function(e) {
        const activeChip = catBar ? catBar.querySelector('.inv-cat-chip.active') : null;
        const cat = activeChip ? activeChip.getAttribute('data-cat') : 'all';
        renderInvariantsGrid(cat, e.target.value);
      });
    }

    window.scrollTo(0, 0);
  }

  function renderInvariantsGrid(category, query) {
    const grid = document.getElementById('invariants-grid-container');
    const countDisplay = document.getElementById('inv-count-display');
    if (!grid) return;

    query = (query || '').trim().toLowerCase();

    const filtered = INVARIANTS.filter(function(inv) {
      if (category !== 'all' && inv.category !== category) return false;
      if (!query) return true;
      const haystack = (inv.code + ' ' + inv.name + ' ' + inv.category + ' ' + inv.description + ' ' + inv.modelAssertion + ' ' + inv.propertyTest).toLowerCase();
      return haystack.includes(query);
    });

    if (countDisplay) {
      countDisplay.textContent = 'Showing ' + filtered.length + ' of 346 invariants';
    }

    if (filtered.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--text-muted);">No invariants matched your filter criteria.</div>';
      return;
    }

    grid.innerHTML = filtered.map(function(inv) {
      return `
        <div class="inv-card" onclick="window.showInvariantModal('${inv.code}')" style="cursor:pointer;">
          <div class="inv-card-header">
            <span class="inv-card-code">${inv.code}</span>
            <span class="inv-card-cat">${inv.category}</span>
          </div>

          <div class="inv-card-name">${inv.name}</div>
          <p class="inv-card-desc">${inv.description}</p>

          <div class="inv-tests-grid">
            <div class="inv-test-row">
              <span>Model Check:</span>
              <span class="inv-test-fn">${inv.modelAssertion || 'check'}</span>
            </div>
            <div class="inv-test-row">
              <span>Property:</span>
              <span class="inv-test-fn">${inv.propertyTest || 'prop'}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // VIEW 6: GUIDES & TUTORIALS (8 GUIDES)
  // =========================================================================
  function renderGuidesView(guideId) {
    setView('guides');
    renderSidebarForGuides(guideId);

    const guideIdx = GUIDES.findIndex(function(g) { return g.id === guideId; });
    const guide = guideIdx !== -1 ? GUIDES[guideIdx] : GUIDES[0];
    const prevGuide = guideIdx > 0 ? GUIDES[guideIdx - 1] : null;
    const nextGuide = guideIdx < GUIDES.length - 1 ? GUIDES[guideIdx + 1] : null;

    mainContent.innerHTML = `
      <div class="doc-header-card">
        <div class="doc-meta-row">
          <span class="doc-part-pill">${guide.badge || 'Guide'}</span>
        </div>
        <h1 class="doc-title-main">${guide.title}</h1>
        <p class="doc-summary-text">${guide.subtitle}</p>
      </div>

      <article class="markdown-body">
        ${renderMarkdown(guide.content)}
      </article>

      <div class="doc-footer-nav">
        ${prevGuide ? `
          <a href="#/guides/${prevGuide.id}" class="doc-nav-card">
            <span class="doc-nav-direction">← Previous Guide</span>
            <span class="doc-nav-title">${prevGuide.title}</span>
          </a>
        ` : '<div></div>'}

        ${nextGuide ? `
          <a href="#/guides/${nextGuide.id}" class="doc-nav-card next">
            <span class="doc-nav-direction">Next Guide →</span>
            <span class="doc-nav-title">${nextGuide.title}</span>
          </a>
        ` : '<div></div>'}
      </div>
    `;

    generateTableOfContents();
    window.scrollTo(0, 0);
  }

  function renderSidebarForGuides(activeGuideId) {
    if (!sidebarNav) return;
    let html = `
      <div class="sidebar-section-title">Guides & Tutorials (8)</div>
      <div style="display:flex;flex-direction:column;gap:0.35rem;">
        ${GUIDES.map(function(g) {
          const isCur = g.id === activeGuideId;
          return `
            <a href="#/guides/${g.id}" class="sidebar-doc-link ${isCur ? 'active' : ''}">
              <span>${g.title}</span>
            </a>
          `;
        }).join('')}
      </div>
    `;
    sidebarNav.innerHTML = html;
  }

  // =========================================================================
  // Hash Router
  // =========================================================================
  function handleRoute() {
    const hash = window.location.hash || '#/';
    currentRoute = hash;

    if (hash === '#/' || hash === '#' || hash === '') {
      renderOverviewView();
    } else if (hash.startsWith('#/arch')) {
      const parts = hash.split('/');
      const partId = parts[2] || 'part-01';
      renderArchView(partId);
    } else if (hash.startsWith('#/crates')) {
      renderCratesView('all');
    } else if (hash.startsWith('#/simulator')) {
      renderSimulatorView();
    } else if (hash.startsWith('#/invariants')) {
      renderInvariantsView('all');
    } else if (hash.startsWith('#/guides')) {
      const parts = hash.split('/');
      const guideId = parts[2] || (GUIDES[0] ? GUIDES[0].id : 'tutorial-school-erp');
      renderGuidesView(guideId);
    } else {
      renderOverviewView();
    }
  }

  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('load', handleRoute);

})();
