/**
 * Aequora Sync Official Web Platform Controller
 * Handles SPA hash routing, rich Markdown rendering, full-text fuzzy search,
 * Crate catalog filtering, Invariant registry, and layout management.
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
  const searchModalBackdrop = document.getElementById('search-modal-backdrop');
  const searchModalInput = document.getElementById('search-modal-input');
  const searchResultsList = document.getElementById('search-results-list');
  const searchTriggerBtn = document.getElementById('search-trigger-btn');
  const searchModalClose = document.getElementById('search-modal-close');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const metaThemeColor = document.getElementById('meta-theme-color');
  const toastContainer = document.getElementById('toast-container');

  let currentRoute = '';
  let activeSelectedSearchIdx = 0;
  let searchResults = [];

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
  function initTheme() {
    const saved = localStorage.getItem('aequora-theme') || 'dark';
    setTheme(saved);
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aequora-theme', theme);
    if (themeIcon) {
      themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#060911' : '#f8fafc');
    }
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    setTheme(cur === 'dark' ? 'light' : 'dark');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }
  initTheme();

  // =========================================================================
  // Mobile Sidebar Drawer
  // =========================================================================
  if (mobileMenuToggle && sidebarLeft) {
    mobileMenuToggle.addEventListener('click', function() {
      sidebarLeft.classList.toggle('open');
    });
  }

  // Close sidebar on navigation click on mobile
  if (sidebarLeft) {
    sidebarLeft.addEventListener('click', function(e) {
      if (e.target.tagName === 'A' && window.innerWidth <= 900) {
        sidebarLeft.classList.remove('open');
      }
    });
  }

  // =========================================================================
  // Reading Progress Bar
  // =========================================================================
  window.addEventListener('scroll', function() {
    if (!readingProgressBar) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) {
      readingProgressBar.style.width = '0%';
      return;
    }
    const scrollPos = window.scrollY;
    const pct = Math.min(100, Math.max(0, (scrollPos / docHeight) * 100));
    readingProgressBar.style.width = pct + '%';
  });

  // =========================================================================
  // Copy Code Helper
  // =========================================================================
  window.copyCode = function(button) {
    const pre = button.parentElement;
    const code = pre.querySelector('code');
    if (!code) return;
    navigator.clipboard.writeText(code.innerText).then(function() {
      const originalText = button.textContent;
      button.textContent = '✓ Copied!';
      button.style.color = 'var(--status-success)';
      window.showToast('Copied code snippet to clipboard!');
      setTimeout(function() {
        button.textContent = originalText;
        button.style.color = '';
      }, 2000);
    });
  };

  window.copyCargoAdd = function(crateName, e) {
    if (e) e.stopPropagation();
    const cmd = 'cargo add ' + crateName;
    navigator.clipboard.writeText(cmd).then(function() {
      window.showToast('Copied: `' + cmd + '` to clipboard!', '📦');
    });
  };

  // =========================================================================
  // Search Modal (Cmd+K / Ctrl+K)
  // =========================================================================
  function openSearch() {
    if (!searchModalBackdrop) return;
    searchModalBackdrop.classList.add('open');
    if (searchModalInput) {
      searchModalInput.value = '';
      searchModalInput.focus();
    }
    performSearch('');
  }

  function closeSearch() {
    if (!searchModalBackdrop) return;
    searchModalBackdrop.classList.remove('open');
  }

  if (searchTriggerBtn) searchTriggerBtn.addEventListener('click', openSearch);
  if (searchModalClose) searchModalClose.addEventListener('click', closeSearch);
  if (searchModalBackdrop) {
    searchModalBackdrop.addEventListener('click', function(e) {
      if (e.target === searchModalBackdrop) closeSearch();
    });
  }

  window.addEventListener('keydown', function(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      if (searchModalBackdrop.classList.contains('open')) {
        closeSearch();
      } else {
        openSearch();
      }
    }
    if (e.key === 'Escape' && searchModalBackdrop && searchModalBackdrop.classList.contains('open')) {
      closeSearch();
    }
  });

  function performSearch(query) {
    query = query.trim().toLowerCase();
    searchResults = [];

    if (!query) {
      // Default quick suggestions
      searchResults.push({
        type: 'Specification',
        title: 'Part 01: Formal Correctness & Invariant Registry',
        route: '#/arch/part-01',
        snippet: 'Executable invariant registry, state machine model checking, and deterministic simulation harness.'
      });
      searchResults.push({
        type: 'Interactive Tool',
        title: 'Interactive Protocol Simulator',
        route: '#/simulator',
        snippet: 'Visual step-by-step simulator of the 4-phase synchronization transaction cycle.'
      });
      searchResults.push({
        type: 'Crate Reference',
        title: 'aequora-client',
        route: '#/crates/aequora-client',
        snippet: 'One-shot client synchronization and atomic reconciliation engine.'
      });
      searchResults.push({
        type: 'Tutorial',
        title: 'Building a Production-Grade Local-First School ERP',
        route: '#/guides/tutorial-school-erp',
        snippet: 'Step-by-step verified tutorial with Stoolap, Axum, PostgreSQL, and offline conflict reconciliation.'
      });
      searchResults.push({
        type: 'Invariant Registry',
        title: 'AEQ-INV-001 — Idempotent Authority',
        route: '#/invariants',
        snippet: 'One operation identifier produces at most one authoritative logical effect.'
      });
    } else {
      // Search Specs
      SPECS.docs.forEach(function(doc) {
        if (doc.title.toLowerCase().includes(query) || doc.content.toLowerCase().includes(query)) {
          let snippet = doc.title;
          const idx = doc.content.toLowerCase().indexOf(query);
          if (idx !== -1) {
            snippet = doc.content.substring(Math.max(0, idx - 40), Math.min(doc.content.length, idx + 100)).replace(/[\r\n]+/g, ' ');
          }
          searchResults.push({
            type: 'Architecture Spec',
            title: 'Part ' + doc.partNumStr + ': ' + doc.title.replace(/^#\s*/, ''),
            route: '#/arch/' + doc.id,
            snippet: snippet
          });
        }
      });

      // Search Crates
      CRATES.crates.forEach(function(c) {
        if (c.name.toLowerCase().includes(query) || c.description.toLowerCase().includes(query) || (c.traits && c.traits.some(function(t) { return t.toLowerCase().includes(query); }))) {
          searchResults.push({
            type: 'Crate API',
            title: c.name,
            route: '#/crates/' + c.name,
            snippet: c.description + ' (Traits: ' + (c.traits.slice(0, 4).join(', ') || 'none') + ')'
          });
        }
      });

      // Search Invariants
      INVARIANTS.forEach(function(inv) {
        if (inv.code.toLowerCase().includes(query) || inv.name.toLowerCase().includes(query) || inv.description.toLowerCase().includes(query)) {
          searchResults.push({
            type: 'Invariant',
            title: inv.code + ' — ' + inv.name,
            route: '#/invariants',
            snippet: inv.description
          });
        }
      });

      // Search Guides
      GUIDES.forEach(function(g) {
        if (g.title.toLowerCase().includes(query) || g.subtitle.toLowerCase().includes(query)) {
          searchResults.push({
            type: 'Guide',
            title: g.title,
            route: '#/guides/' + g.id,
            snippet: g.subtitle
          });
        }
      });
    }

    renderSearchResults();
  }

  function renderSearchResults() {
    if (!searchResultsList) return;
    if (searchResults.length === 0) {
      searchResultsList.innerHTML = '<div style="padding:1.5rem;text-align:center;color:var(--text-muted);font-size:0.9rem;">No matching specifications, crates, or invariants found.</div>';
      return;
    }

    activeSelectedSearchIdx = 0;
    searchResultsList.innerHTML = searchResults.slice(0, 12).map(function(res, idx) {
      return '<div class="search-result-item ' + (idx === 0 ? 'selected' : '') + '" data-idx="' + idx + '" onclick="window.location.hash=\'' + res.route + '\'; document.getElementById(\'search-modal-backdrop\').classList.remove(\'open\');">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span class="search-result-title">' + res.title + '</span>' +
          '<span style="font-size:0.65rem;text-transform:uppercase;color:var(--text-muted);border:1px solid var(--border-subtle);padding:2px 6px;border-radius:4px;">' + res.type + '</span>' +
        '</div>' +
        '<div class="search-result-snippet">' + res.snippet + '</div>' +
      '</div>';
    }).join('');
  }

  if (searchModalInput) {
    searchModalInput.addEventListener('input', function(e) {
      performSearch(e.target.value);
    });

    searchModalInput.addEventListener('keydown', function(e) {
      const items = searchResultsList.querySelectorAll('.search-result-item');
      if (!items.length) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        items[activeSelectedSearchIdx].classList.remove('selected');
        activeSelectedSearchIdx = (activeSelectedSearchIdx + 1) % items.length;
        items[activeSelectedSearchIdx].classList.add('selected');
        items[activeSelectedSearchIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        items[activeSelectedSearchIdx].classList.remove('selected');
        activeSelectedSearchIdx = (activeSelectedSearchIdx - 1 + items.length) % items.length;
        items[activeSelectedSearchIdx].classList.add('selected');
        items[activeSelectedSearchIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const selected = searchResults[activeSelectedSearchIdx];
        if (selected) {
          window.location.hash = selected.route;
          closeSearch();
        }
      }
    });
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
    
    // Inject code copy buttons into <pre> blocks
    html = html.replace(/<pre><code/g, '<pre><button class="code-copy-btn" onclick="window.copyCode(this)">Copy</button><code');
    
    // Highlight Invariant references like AEQ-INV-001
    html = html.replace(/(AEQ-INV-\d+)/g, '<a href="#/invariants" class="inv-code-tag">$1</a>');
    
    return html;
  }

  // =========================================================================
  // Navigation & Routing
  // =========================================================================
  function updateActiveNavTab(activeTab) {
    document.querySelectorAll('.header-nav .nav-item').forEach(function(item) {
      if (item.getAttribute('data-tab') === activeTab) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  function generateTableOfContents() {
    if (!tocList) return;
    const headings = mainContent.querySelectorAll('h2, h3');
    if (headings.length === 0) {
      if (sidebarRightToc) sidebarRightToc.style.display = 'none';
      return;
    }
    if (sidebarRightToc) sidebarRightToc.style.display = 'block';

    tocList.innerHTML = '';
    headings.forEach(function(h, idx) {
      if (!h.id) {
        h.id = 'heading-' + idx;
      }
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + h.id;
      a.className = 'toc-link ' + (h.tagName === 'H2' ? 'toc-depth-2' : 'toc-depth-3');
      a.textContent = h.textContent.replace(/^[#\s]+/, '').replace(/^AEQ-INV-\d+\s*—\s*/, '');
      a.addEventListener('click', function(e) {
        e.preventDefault();
        h.scrollIntoView({ behavior: 'smooth' });
      });
      li.appendChild(a);
      tocList.appendChild(li);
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

    mainContent.querySelectorAll('h2, h3').forEach(function(h) {
      observer.observe(h);
    });
  }

  // =========================================================================
  // Views Renderers
  // =========================================================================

  // VIEW 1: OVERVIEW / HERO
  function renderOverviewView() {
    updateActiveNavTab('overview');
    if (sidebarLeft) sidebarLeft.style.display = 'none';
    if (sidebarRightToc) sidebarRightToc.style.display = 'none';

    mainContent.innerHTML = `
      <section class="hero-section">
        <div class="hero-pill-badge">
          <span>⚡ Aequora Release 0.1.0 • Edition 2024 • Rust 1.87+</span>
        </div>
        <h1 class="hero-title">Database-Neutral Local-First Sync Engine</h1>
        <p class="hero-subtitle">
          Server-authoritative synchronization for Rust. Synchronize typed domain operations and authoritative state transitions—not SQL queries, database pages, or vendor-specific write-ahead logs.
        </p>
        <div class="hero-cta-group">
          <a href="#/arch/part-01" class="btn-primary">Explore System Architecture (36 Specs) →</a>
          <a href="#/simulator" class="btn-secondary">Launch Protocol Simulator 🚀</a>
          <a href="#/crates" class="btn-secondary">Browse 66 Workspace Crates 📦</a>
        </div>
      </section>

      <!-- Architecture Topology Diagram -->
      <section class="arch-diagram-card">
        <div class="arch-diagram-header">
          <h2>Composable 3-Axis Architecture</h2>
          <p style="color:var(--text-secondary);font-size:0.9rem;">
            Local persistence, authoritative storage, and network transport are completely decoupled composition axes.
          </p>
        </div>

        <div class="diagram-nodes-grid">
          <div class="diagram-node">
            <div class="diagram-node-title">1. LocalStore</div>
            <div class="diagram-node-sub">Stoolap / SQLite / Custom</div>
            <p style="font-size:0.8rem;color:var(--text-secondary);margin-top:0.5rem;">
              Local ACID transactions, optimistic domain mutation & durable outbox queue.
            </p>
          </div>

          <div class="diagram-arrow">
            <span>AEQ1 Frame</span>
            <span>─────▶</span>
            <span>◀─────</span>
            <span>Postcard</span>
          </div>

          <div class="diagram-node" style="border-color:var(--primary-cyan);box-shadow:var(--shadow-glow);">
            <div class="diagram-node-title" style="color:var(--primary-cyan);">2. SyncTransport</div>
            <div class="diagram-node-sub">HTTPS / Axum / QUIC</div>
            <p style="font-size:0.8rem;color:var(--text-secondary);margin-top:0.5rem;">
              Framed Postcard wire codec, pre-body admission checks, token-bucket rate limits.
            </p>
          </div>

          <div class="diagram-arrow">
            <span>Authoritative</span>
            <span>─────▶</span>
            <span>◀─────</span>
            <span>Commit</span>
          </div>

          <div class="diagram-node">
            <div class="diagram-node-title">3. AuthoritativeStore</div>
            <div class="diagram-node-sub">PostgreSQL / Neon / Custom</div>
            <p style="font-size:0.8rem;color:var(--text-secondary);margin-top:0.5rem;">
              Single source of truth: atomic entity, version, journal, result-ledger & audit commits.
            </p>
          </div>
        </div>
      </section>

      <!-- Core Guarantees & Features Grid -->
      <h2 style="font-family:var(--font-heading);font-size:1.8rem;margin:3rem 0 1rem;text-align:center;">
        Engineering Guarantees & Formal Invariants
      </h2>

      <div class="feature-grid">
        <div class="feature-card">
          <div class="feature-icon-box">🛡️</div>
          <h3>Idempotent Authority</h3>
          <p>
            Stable <code>OperationId</code> idempotency guarantees that retried network requests produce at most one logical effect (<code>AEQ-INV-001</code>).
          </p>
        </div>

        <div class="feature-card">
          <div class="feature-icon-box">⚡</div>
          <h3>Atomic Local Intent</h3>
          <p>
            Optimistic domain mutation and outbox enqueuing happen in a single local ACID transaction. A committed mutation cannot be lost on crash (<code>AEQ-INV-002</code>).
          </p>
        </div>

        <div class="feature-card">
          <div class="feature-icon-box">🔄</div>
          <h3>Anti-Entropy Self-Repair</h3>
          <p>
            Merkle tree range exchanges continuously compute cryptographic state fingerprints to detect divergence and self-heal missing events without downtime (<code>AEQ-INV-017</code>).
          </p>
        </div>

        <div class="feature-card">
          <div class="feature-icon-box">🚦</div>
          <h3>Deterministic QoS Scheduling</h3>
          <p>
            Prioritized adaptive queue scheduling adapts to battery, network quality, and tenant quotas while guaranteeing freedom from starvation (<code>AEQ-INV-037</code>).
          </p>
        </div>

        <div class="feature-card">
          <div class="feature-icon-box">🔐</div>
          <h3>Zero-Knowledge Cryptography</h3>
          <p>
            End-to-end payload encryption, envelope keys, asymmetric signatures, and verifiable audit trails protect data before it ever hits the wire (<code>AEQ-INV-060</code>).
          </p>
        </div>

        <div class="feature-card">
          <div class="feature-icon-box">📦</div>
          <h3>Resumable Snapshot Bootstrap</h3>
          <p>
            Bounded chunked streaming bootstrap with atomic final installation allows fresh or degraded clients to fast-forward state smoothly (<code>AEQ-INV-048</code>).
          </p>
        </div>
      </div>

      <!-- Quick Start Snippet -->
      <section style="margin:3rem 0;">
        <h2 style="font-family:var(--font-heading);font-size:1.8rem;margin-bottom:1rem;">
          Minimal In-Process Quick Start
        </h2>
        <pre><button class="code-copy-btn" onclick="window.copyCode(this)">Copy</button><code>use aequora::{
    client::{ClientConfig, ClientSyncEngine},
    clock::TestClock,
    conflict::RejectConflicts,
    executor::AuthContext,
    protocol::SessionMetadata,
    server::{ExchangeService, SyncServer},
    testkit::{AllowAllExecutor, InMemoryAuthoritativeStore, InMemoryLocalStore, InProcessTransport},
    types::{ActorId, DeviceId, NodeId, SessionId, SyncScopeId, TenantId},
};
use std::sync::Arc;

#[tokio::main]
async fn main() -> Result&lt;(), Box&lt;dyn std::error::Error&gt;&gt; {
    let tenant = TenantId::new();
    let actor = ActorId::new();
    let device = DeviceId::new();
    let scope = SyncScopeId::new();
    let session = SessionMetadata {
        session_id: SessionId::new(),
        device_id: device,
        actor_id: actor,
        tenant_id: tenant,
        scope_id: scope,
        partitions: Vec::new(),
    };
    let auth = AuthContext { actor_id: actor, tenant_id: tenant, device_id: device };

    // Spin up server authority with in-memory store
    let authority = Arc::new(InMemoryAuthoritativeStore::default());
    let server: Arc&lt;dyn ExchangeService&gt; = Arc::new(SyncServer::new(
        authority,
        Arc::new(AllowAllExecutor),
        Arc::new(RejectConflicts),
        Arc::new(TestClock::new(NodeId::new(), 1_000)),
    ));

    // Spin up client sync engine
    let engine = ClientSyncEngine::new(
        InMemoryLocalStore::default(),
        InProcessTransport::new(server, auth),
        ClientConfig::new(session),
    );

    // Execute one-shot local-to-authoritative sync cycle
    let result = engine.sync_once().await?;
    println!("Sync succeeded! Progress: {:?}", result);
    Ok(())
}</code></pre>
      </section>
    `;
  }

  // VIEW 2: ARCHITECTURE SPECIFICATIONS (36 SPECS)
  function renderArchView(partId) {
    updateActiveNavTab('arch');
    if (sidebarLeft) sidebarLeft.style.display = 'flex';

    renderSidebarForSpecs(partId);

    const docIdx = SPECS.docs.findIndex(function(d) { return d.id === partId; });
    const doc = docIdx !== -1 ? SPECS.docs[docIdx] : SPECS.docs[0];
    const prevDoc = docIdx > 0 ? SPECS.docs[docIdx - 1] : null;
    const nextDoc = docIdx < SPECS.docs.length - 1 ? SPECS.docs[docIdx + 1] : null;

    const tier = SPECS.tiers.find(function(t) { return t.id === doc.tierId; }) || SPECS.tiers[0];
    const renderedHtml = renderMarkdown(doc.content);

    mainContent.innerHTML = `
      <article class="doc-article">
        <div class="breadcrumb-bar">
          <a href="#/arch/part-01">System Architecture</a>
          <span>/</span>
          <span>${tier.title.split(':')[0]}</span>
          <span>/</span>
          <span style="color:var(--primary-cyan);">Part ${doc.partNumStr}</span>
        </div>

        <header class="doc-header">
          <div class="doc-meta-tags">
            <span class="doc-tier-badge">${tier.title}</span>
            <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted);">sys-arch/${doc.fileName}</span>
          </div>
          <h1 class="doc-title">${doc.title.replace(/^#\s*/, '')}</h1>
          <p style="color:var(--text-secondary);font-size:0.95rem;">${tier.desc}</p>
        </header>

        <div class="doc-content">
          ${renderedHtml}
        </div>

        <!-- Next / Previous Doc Navigation Footer -->
        <div class="doc-footer-nav">
          ${prevDoc ? `
            <a href="#/arch/${prevDoc.id}" class="doc-nav-card">
              <span class="doc-nav-label">← Previous Specification</span>
              <span class="doc-nav-title">Part ${prevDoc.partNumStr}: ${prevDoc.title.replace(/^#\s*/, '').split(':')[1] || prevDoc.title.replace(/^#\s*/, '')}</span>
            </a>
          ` : `<div></div>`}

          ${nextDoc ? `
            <a href="#/arch/${nextDoc.id}" class="doc-nav-card" style="text-align:right;">
              <span class="doc-nav-label">Next Specification →</span>
              <span class="doc-nav-title">Part ${nextDoc.partNumStr}: ${nextDoc.title.replace(/^#\s*/, '').split(':')[1] || nextDoc.title.replace(/^#\s*/, '')}</span>
            </a>
          ` : `<div></div>`}
        </div>
      </article>
    `;

    generateTableOfContents();
    window.scrollTo(0, 0);
  }

  function renderSidebarForSpecs(activePartId) {
    if (!sidebarNav) return;
    sidebarNav.innerHTML = `
      <div class="sidebar-section-title">System Architecture (36 Specs)</div>
      <div class="filter-input-wrap" style="margin-bottom:0.75rem;">
        <span class="filter-icon">🔍</span>
        <input type="text" class="filter-input" id="sidebar-filter" placeholder="Filter 36 specs..." oninput="window.filterSidebar(this.value)">
      </div>
      <div id="sidebar-tier-list">
        ${SPECS.tiers.map(function(tier) {
          const tierDocs = SPECS.docs.filter(function(d) { return d.tierId === tier.id; });
          return `
            <div class="tier-group">
              <div class="tier-group-header">
                <span>${tier.title.split(':')[0]}</span>
                <span class="tier-badge">${tierDocs.length} Specs</span>
              </div>
              <ul class="tier-parts-list">
                ${tierDocs.map(function(d) {
                  const isActive = d.id === activePartId;
                  return `
                    <li class="tier-part-item ${isActive ? 'active' : ''}">
                      <a href="#/arch/${d.id}">
                        <span class="part-num-tag">${d.partNumStr}</span>
                        <span>${d.title.replace(/^#\s*/, '').split(':')[1] || d.title.replace(/^#\s*/, '')}</span>
                      </a>
                    </li>
                  `;
                }).join('')}
              </ul>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  window.filterSidebar = function(query) {
    query = query.toLowerCase();
    document.querySelectorAll('.tier-part-item').forEach(function(item) {
      const txt = item.textContent.toLowerCase();
      item.style.display = txt.includes(query) ? 'flex' : 'none';
    });
  };

  // VIEW 3: CRATES & API REFERENCE (66 CRATES)
  function renderCratesView(selectedCrateName) {
    updateActiveNavTab('crates');
    if (sidebarLeft) sidebarLeft.style.display = 'none';
    if (sidebarRightToc) sidebarRightToc.style.display = 'none';

    mainContent.innerHTML = `
      <div class="crates-catalog-header">
        <h1>Workspace Crates & Public API Matrix</h1>
        <p style="color:var(--text-secondary);font-size:1rem;">
          Explore all 66 modular crates comprising the Aequora local-first synchronization ecosystem.
        </p>
      </div>

      <div class="crates-search-bar">
        <div class="filter-input-wrap" style="flex:1;">
          <span class="filter-icon">🔍</span>
          <input type="text" class="filter-input" placeholder="Search 66 crates, structs, traits, methods..." oninput="window.filterCratesByKeyword(this.value)">
        </div>
      </div>

      <div class="layer-filter-chips">
        <button class="layer-chip active" onclick="window.filterCrateLayer('all', this)">All Crates (66)</button>
        ${CRATES.layers.map(function(l) {
          const count = CRATES.crates.filter(function(c) { return c.layerId === l.id; }).length;
          return `<button class="layer-chip" onclick="window.filterCrateLayer('${l.id}', this)">${l.name.split(',')[0]} (${count})</button>`;
        }).join('')}
      </div>

      <div class="crates-grid" id="crates-grid-container">
        ${CRATES.crates.map(function(c) {
          const layer = CRATES.layers.find(function(l) { return l.id === c.layerId; }) || { name: 'Tooling' };
          return `
            <div class="crate-card" data-layer="${c.layerId}" id="crate-${c.name}">
              <div class="crate-card-header">
                <span class="crate-name">${c.name}</span>
                <span class="crate-layer-badge">${layer.name.split(',')[0]}</span>
              </div>
              
              <div class="crate-copy-install" onclick="window.copyCargoAdd('${c.name}', event)" title="Click to copy cargo add">
                <span>📦</span>
                <span>cargo add ${c.name}</span>
                <span style="color:var(--text-muted);font-size:0.65rem;">📋</span>
              </div>

              <p class="crate-desc">${c.description}</p>
              
              ${c.traits && c.traits.length > 0 ? `
                <div style="font-size:0.75rem;font-weight:700;color:var(--text-muted);margin-top:0.25rem;">Core Traits:</div>
                <div class="crate-api-pills">
                  ${c.traits.slice(0, 8).map(function(t) {
                    return `<span class="api-pill trait">trait ${t}</span>`;
                  }).join('')}
                </div>
              ` : ''}

              ${c.structs && c.structs.length > 0 ? `
                <div style="font-size:0.75rem;font-weight:700;color:var(--text-muted);margin-top:0.25rem;">Key Types & Structs:</div>
                <div class="crate-api-pills">
                  ${c.structs.slice(0, 10).map(function(s) {
                    return `<span class="api-pill struct">struct ${s}</span>`;
                  }).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    if (selectedCrateName) {
      setTimeout(function() {
        const el = document.getElementById('crate-' + selectedCrateName);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.style.borderColor = 'var(--primary-cyan)';
          el.style.boxShadow = 'var(--shadow-glow)';
        }
      }, 200);
    }
  }

  window.filterCrateLayer = function(layerId, btn) {
    document.querySelectorAll('.layer-chip').forEach(function(c) { c.classList.remove('active'); });
    if (btn) btn.classList.add('active');

    document.querySelectorAll('.crate-card').forEach(function(card) {
      if (layerId === 'all' || card.getAttribute('data-layer') === layerId) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  };

  window.filterCratesByKeyword = function(query) {
    query = query.toLowerCase();
    document.querySelectorAll('.crate-card').forEach(function(card) {
      const txt = card.textContent.toLowerCase();
      card.style.display = txt.includes(query) ? 'flex' : 'none';
    });
  };

  // VIEW 4: INTERACTIVE SIMULATOR
  function renderSimulatorView() {
    updateActiveNavTab('simulator');
    if (sidebarLeft) sidebarLeft.style.display = 'none';
    if (sidebarRightToc) sidebarRightToc.style.display = 'none';

    mainContent.innerHTML = `
      <div class="simulator-container">
        <div class="simulator-hero">
          <h1>Interactive Protocol & Transaction Simulator</h1>
          <p style="color:var(--text-secondary);font-size:1rem;">
            Test offline mutations, simulated packet loss, concurrent conflict resolution, and anti-entropy self-repair in real-time.
          </p>
        </div>

        <div class="sim-controls-panel">
          <button class="sim-btn sim-btn-primary" onclick="window.AequoraSim.executeLocalMutation('Present')">
            ✏️ Local Write: Alice = Present
          </button>
          <button class="sim-btn sim-btn-primary" onclick="window.AequoraSim.executeLocalMutation('Absent')">
            ✏️ Local Write: Alice = Absent
          </button>
          <button class="sim-btn" id="sim-btn-offline" onclick="window.AequoraSim.toggleOffline()">
            🔌 Go Offline
          </button>
          <button class="sim-btn" id="sim-btn-drop" onclick="window.AequoraSim.toggleNetworkDrop()">
            ⚠️ Simulate Response Drop
          </button>
          <button class="sim-btn" onclick="window.AequoraSim.simulateConflict()">
            ⚔️ Simulate Remote Conflict
          </button>
          <button class="sim-btn" onclick="window.AequoraSim.runAntiEntropyRepair()">
            🌳 Merkle Anti-Entropy Check
          </button>
          <button class="sim-btn" onclick="window.AequoraSim.reset()" style="margin-left:auto;">
            ↺ Reset Simulator
          </button>
        </div>

        <!-- 4 Stage Visual Canvas -->
        <div class="sim-stage-canvas">
          <div class="sim-stage-card" id="sim-stage-1">
            <span class="sim-stage-badge">Phase 1: Local ACID Tx</span>
            <div class="sim-stage-title">Stoolap LocalStore</div>
            <div class="sim-stage-content" id="stage-1-content">Loading...</div>
          </div>

          <div class="sim-stage-card" id="sim-stage-2">
            <span class="sim-stage-badge">Phase 2: Transport Framing</span>
            <div class="sim-stage-title">AEQ1 Postcard Wire</div>
            <div class="sim-stage-content" id="stage-2-content">Loading...</div>
          </div>

          <div class="sim-stage-card" id="sim-stage-3">
            <span class="sim-stage-badge">Phase 3: Authoritative Tx</span>
            <div class="sim-stage-title">Postgres Authority</div>
            <div class="sim-stage-content" id="stage-3-content">Loading...</div>
          </div>

          <div class="sim-stage-card" id="sim-stage-4">
            <span class="sim-stage-badge">Phase 4: Reconciliation</span>
            <div class="sim-stage-title">Client Reconciler</div>
            <div class="sim-stage-content" id="stage-4-content">Loading...</div>
          </div>
        </div>

        <!-- Simulator Terminal Log -->
        <div class="sim-log-terminal">
          <div class="sim-log-header">
            <span>SIMULATOR PROTOCOL LOG</span>
            <span>AEQUORA EVENT STREAM</span>
          </div>
          <div id="sim-log-entries"></div>
        </div>
      </div>
    `;

    if (window.AequoraSim) {
      window.AequoraSim.init();
    }
  }

  // VIEW 5: INVARIANTS REGISTRY TABLE
  function renderInvariantsView() {
    updateActiveNavTab('invariants');
    if (sidebarLeft) sidebarLeft.style.display = 'none';
    if (sidebarRightToc) sidebarRightToc.style.display = 'none';

    mainContent.innerHTML = `
      <div>
        <h1 style="font-family:var(--font-heading);font-size:2.25rem;margin-bottom:0.4rem;">
          Normative Invariant Registry
        </h1>
        <p style="color:var(--text-secondary);font-size:1rem;margin-bottom:1.5rem;">
          The cross-layer formal correctness specification for Aequora (${INVARIANTS.length} formal invariants).
        </p>

        <div class="filter-input-wrap" style="max-width:400px;margin-bottom:1.5rem;">
          <span class="filter-icon">🔍</span>
          <input type="text" class="filter-input" placeholder="Search invariants (e.g. AEQ-INV-001, Idempotent)..." oninput="window.filterInvariants(this.value)">
        </div>

        <table class="invariants-table">
          <thead>
            <tr>
              <th style="width:140px;">Identifier</th>
              <th style="width:240px;">Invariant Name</th>
              <th>Formal Specification & Safety Guarantee</th>
            </tr>
          </thead>
          <tbody id="invariants-table-body">
            ${INVARIANTS.map(function(inv) {
              return `
                <tr class="inv-row">
                  <td><span class="inv-code-tag">${inv.code}</span></td>
                  <td style="font-weight:600;color:var(--text-primary);">${inv.name}</td>
                  <td>${inv.description}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  window.filterInvariants = function(query) {
    query = query.toLowerCase();
    document.querySelectorAll('.inv-row').forEach(function(row) {
      const txt = row.textContent.toLowerCase();
      row.style.display = txt.includes(query) ? 'table-row' : 'none';
    });
  };

  // VIEW 6: GUIDES & PLAYBOOKS
  function renderGuidesView(guideId) {
    updateActiveNavTab('guides');
    if (sidebarLeft) sidebarLeft.style.display = 'flex';

    guideId = guideId || GUIDES[0].id;
    const guide = GUIDES.find(function(g) { return g.id === guideId; }) || GUIDES[0];

    // Render sidebar
    if (sidebarNav) {
      sidebarNav.innerHTML = `
        <div class="sidebar-section-title">Guides & Playbooks</div>
        <ul class="tier-parts-list" style="margin-top:0.5rem;">
          ${GUIDES.map(function(g) {
            const isActive = g.id === guide.id;
            return `
              <li class="tier-part-item ${isActive ? 'active' : ''}">
                <a href="#/guides/${g.id}">
                  <span>📖</span>
                  <span>${g.title}</span>
                </a>
              </li>
            `;
          }).join('')}
        </ul>
      `;
    }

    const renderedHtml = renderMarkdown(guide.content);

    mainContent.innerHTML = `
      <article class="doc-article">
        <header class="doc-header">
          <div class="doc-meta-tags">
            <span class="doc-tier-badge">${guide.badge}</span>
          </div>
          <h1 class="doc-title">${guide.title}</h1>
          <p style="color:var(--text-secondary);font-size:1.05rem;">${guide.subtitle}</p>
        </header>

        <div class="doc-content">
          ${renderedHtml}
        </div>
      </article>
    `;

    generateTableOfContents();
    window.scrollTo(0, 0);
  }

  // =========================================================================
  // Router
  // =========================================================================
  function handleRoute() {
    const hash = window.location.hash || '#/';
    currentRoute = hash;

    if (hash === '#/' || hash === '' || hash === '#') {
      renderOverviewView();
    } else if (hash.startsWith('#/arch')) {
      const parts = hash.split('/');
      const partId = parts[2] || 'part-01';
      renderArchView(partId);
    } else if (hash.startsWith('#/crates')) {
      const parts = hash.split('/');
      const crateName = parts[2] || null;
      renderCratesView(crateName);
    } else if (hash.startsWith('#/simulator')) {
      renderSimulatorView();
    } else if (hash.startsWith('#/invariants')) {
      renderInvariantsView();
    } else if (hash.startsWith('#/guides')) {
      const parts = hash.split('/');
      const guideId = parts[2] || null;
      renderGuidesView(guideId);
    } else {
      renderOverviewView();
    }
  }

  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('DOMContentLoaded', handleRoute);

})();
