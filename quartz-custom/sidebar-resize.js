(function () {
  // Preserve the Explorer's scroll position across SPA nav. The actual
  // vertical scroll container is .explorer-content, not .sidebar.left —
  // see custom.scss: overflow-x:auto + overflow-y:visible computes BOTH to
  // auto per the CSS overflow spec. Quartz rebuilds the Explorer's tree DOM
  // on every nav (clearing .explorer-ul, then asynchronously repopulating
  // nested <ul> elements via fetch), which clamps .explorer-content's
  // scrollTop to 0 — visually "jumping" the tree back to its start even
  // though its expand/collapse state (and thus its height) is unchanged.
  //
  // Restoring scrollTop must happen after the rebuild settles: a
  // MutationObserver with subtree:true catches the nested <ul> mutations,
  // and a short debounce re-applies scrollTop on every mutation until the
  // (multi-step, async) rebuild stops changing the tree.
  var savedTop = null;

  document.addEventListener('click', function (e) {
    var a = e.target.closest('.sidebar.left a');
    if (!a) return;
    var content = document.querySelector('.explorer-content');
    savedTop = content ? content.scrollTop : null;
  }, true);

  document.addEventListener('nav', function () {
    // .center scrolls independently (see custom.scss) — reset it so a
    // newly loaded page starts at the top regardless of the sidebar's depth.
    var center = document.querySelector('.center');
    if (center) center.scrollTop = 0;

    // Scroll to anchor after the reset. The browser's native anchor scroll
    // targets window, not .center, so direct URL navigation with a #hash
    // lands at the top. We fix this by manually scrolling .center.
    var hash = window.location.hash;
    if (hash) {
      requestAnimationFrame(function () {
        var el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el && center) {
          center.scrollTop = el.getBoundingClientRect().top - center.getBoundingClientRect().top;
        }
      });
    }

    if (savedTop === null) return;
    var top = savedTop;
    savedTop = null;

    var ul = document.querySelector('.explorer-ul');
    var content = document.querySelector('.explorer-content');
    if (!ul || !content) return;

    var settleTimer = null;
    var obs = new MutationObserver(function () {
      content.scrollTop = top;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(function () {
        obs.disconnect();
        content.scrollTop = top;
      }, 150);
    });
    obs.observe(ul, { childList: true, subtree: true });

    setTimeout(function () { obs.disconnect(); }, 3000);
  });

  // Footer: Quartz renders it as a row below #quartz-body's columns, but
  // .center scrolls independently at 100vh, so the footer no longer lines up
  // with the end of the article and the page-level scrollbar (now hidden,
  // see custom.scss) used to be the only way to reach it. Hide the original
  // and append a clone to the end of .center's content instead, so it
  // scrolls in with the article. Re-run on every nav since .center's content
  // (and possibly the footer itself) is replaced.
  var FOOTER_CLONE_CLASS = 'footer-in-center';

  function relocateFooter() {
    var footer = document.querySelector('#quartz-body > footer, #quartz-body > .footer');
    var center = document.querySelector('.center');
    if (!footer || !center) return;

    footer.style.setProperty('display', 'none', 'important');

    var oldClone = center.querySelector('.' + FOOTER_CLONE_CLASS);
    if (oldClone) oldClone.remove();

    var clone = footer.cloneNode(true);
    clone.classList.add(FOOTER_CLONE_CLASS);
    clone.style.removeProperty('display');
    center.appendChild(clone);
  }

  // Book covers: a book page whose content starts with a single image
  // (the cover, e.g. books/<slug>/cover.jpg) gets that image moved to the
  // top of the right sidebar, above Graph View — so it stays visible while
  // reading, independent of the Properties panel's collapsed state.
  // Books without such a leading image are left untouched.
  function relocateCover() {
    console.log('[cover-debug] relocateCover called, readyState=', document.readyState, 'slug=', document.body.dataset.slug);
    if (!document.body.dataset.slug || document.body.dataset.slug.indexOf('books/') !== 0) { console.log('[cover-debug] bail: not a book page'); return; }

    var rightSidebar = document.querySelector('.sidebar.right');
    var mdView = document.querySelector('.markdown-preview-view');
    var firstBlock = mdView && mdView.firstElementChild;
    console.log('[cover-debug] rightSidebar=', !!rightSidebar, 'mdView=', !!mdView, 'firstBlock=', firstBlock && firstBlock.outerHTML.slice(0,150));
    if (!rightSidebar || !firstBlock) { console.log('[cover-debug] bail: missing rightSidebar or firstBlock'); return; }

    // Quartz wraps each top-level markdown block in a div (e.g. class "el-p"
    // for a paragraph) — unwrap one level to find the actual <p>, if present.
    var firstP = firstBlock.tagName === 'P' ? firstBlock : firstBlock.querySelector(':scope > p');
    console.log('[cover-debug] firstP=', !!firstP, 'childrenLen=', firstP && firstP.children.length);
    if (!firstP || firstP.children.length !== 1) { console.log('[cover-debug] bail: no matching firstP'); return; }

    // The cover image is itself wrapped in a <span class="internal-embed ...">
    // (Quartz's embed syntax) — unwrap that too to reach the actual <img>.
    var child = firstP.firstElementChild;
    var img = child.tagName === 'IMG' ? child
      : child.tagName === 'SPAN' ? child.querySelector(':scope > img') : null;
    console.log('[cover-debug] childTag=', child.tagName, 'img=', !!img);
    if (!img) { console.log('[cover-debug] bail: no img found'); return; }

    img.classList.add('book-cover');
    rightSidebar.insertBefore(img, rightSidebar.firstChild);
    firstBlock.remove();
    console.log('[cover-debug] SUCCESS: relocated', img.src);
  }

  var LEFT_KEY = 'sidebar-left-width';
  var RIGHT_KEY = 'sidebar-right-width';
  var LEFT_DEFAULT = 600, LEFT_MIN = 160, LEFT_MAX = 900;
  var RIGHT_DEFAULT = 400, RIGHT_MIN = 160, RIGHT_MAX = 700;

  var leftWidth, rightWidth, rightSidebarVisible;

  function getQuartzBody() {
    return document.getElementById('quartz-body');
  }

  function getSaved(key, def, min, max) {
    var w = parseInt(localStorage.getItem(key));
    return w >= min && w <= max ? w : def;
  }

  function applyWidths() {
    var body = getQuartzBody();
    if (!body) return;
    body.style.gridTemplateColumns = rightSidebarVisible
      ? leftWidth + 'px 1fr ' + rightWidth + 'px'
      : leftWidth + 'px 1fr';
  }

  // growsLeft: true when dragging the handle left increases the sidebar's width
  // (right sidebar, whose handle sits on its left edge). False for the left
  // sidebar, whose handle is on its right edge and grows when dragged right.
  function makeHandle(id, sidebar, min, max, storageKey, getWidth, setWidth, growsLeft) {
    var existing = document.getElementById(id);
    if (existing) existing.remove();

    var handle = document.createElement('div');
    handle.id = id;
    handle.className = 'sidebar-drag-handle';
    sidebar.appendChild(handle);

    handle.addEventListener('mousedown', function (e) {
      e.preventDefault();
      var startX = e.clientX;
      var startWidth = getWidth();
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';

      function onMove(e) {
        var delta = e.clientX - startX;
        var raw = growsLeft ? startWidth - delta : startWidth + delta;
        setWidth(Math.min(max, Math.max(min, raw)));
        applyWidths();
      }

      function onUp() {
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
        localStorage.setItem(storageKey, getWidth());
      }

      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    });
  }

  function init() {
    console.log('[cover-debug] init called, readyState=', document.readyState, 'innerWidth=', window.innerWidth);
    if (window.innerWidth < 1200) return;

    leftWidth = getSaved(LEFT_KEY, LEFT_DEFAULT, LEFT_MIN, LEFT_MAX);
    rightWidth = getSaved(RIGHT_KEY, RIGHT_DEFAULT, RIGHT_MIN, RIGHT_MAX);

    // Folder/tag pages render an empty .sidebar.right (no Graph/Backlinks —
    // see quartz.config.yaml's right: [] for those page types). Collapse its
    // grid column instead of reserving 400px of dead space for it.
    var rightSidebar = document.querySelector('.sidebar.right');
    rightSidebarVisible = !!rightSidebar && rightSidebar.children.length > 0;
    if (rightSidebar && !rightSidebarVisible) {
      rightSidebar.style.setProperty('display', 'none', 'important');
    }

    applyWidths();

    var leftSidebar = document.querySelector('.sidebar.left');
    if (leftSidebar) {
      makeHandle('sidebar-drag-handle-left', leftSidebar, LEFT_MIN, LEFT_MAX, LEFT_KEY,
        function () { return leftWidth; },
        function (w) { leftWidth = w; },
        false);
    }

    if (rightSidebarVisible) {
      makeHandle('sidebar-drag-handle-right', rightSidebar, RIGHT_MIN, RIGHT_MAX, RIGHT_KEY,
        function () { return rightWidth; },
        function (w) { rightWidth = w; },
        true);
    }

    relocateFooter();
    relocateCover();
  }

  document.addEventListener('DOMContentLoaded', function () { console.log('[cover-debug] DOMContentLoaded fired'); init(); });
  document.addEventListener('nav', function () { console.log('[cover-debug] nav event fired'); init(); });
  console.log('[cover-debug] script top-level executed, readyState=', document.readyState);
})();
