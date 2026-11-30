export const RESPONSIVE_APPS_SCRIPT_HTML = `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <base target="_top">
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>OMEGA SYLLABUS 2026</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --surface2: #f1f5f9;
      --line: #e2e8f0;
      --accent: #b45309;
      --accent-soft: rgba(180, 83, 9, 0.1);
      --accent-fg: #ffffff;
      --tx: #0f172a;
      --mu: #475569;
      --hdr: rgba(248, 250, 252, 0.92);
    }
    html.dark {
      --bg: #0b1426;
      --surface: #132038;
      --surface2: #192946;
      --line: #243656;
      --accent: #e0b04b;
      --accent-soft: rgba(224, 176, 75, 0.14);
      --accent-fg: #140e02;
      --tx: #f2f4f8;
      --mu: #9aa8c2;
      --hdr: rgba(11, 20, 38, 0.9);
    }
    *, *::before, *::after { box-sizing: border-box; }
    html { background: var(--bg); color: var(--tx); -webkit-text-size-adjust: 100%; }
    body {
      margin: 0;
      min-height: 100vh;
      background: var(--bg);
      color: var(--tx);
      font: 15px/1.55 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      overflow-x: hidden;
    }
    h1, h2, h3 { font-family: 'Playfair Display', Georgia, serif; margin: 0; }
    button, input, select { font: inherit; color: inherit; }

    .wrap { max-width: 1200px; margin: 0 auto; padding: 0 16px; }

    /* Compact 3-zone header capped well below 15% mobile height */
    .hdr {
      position: sticky;
      top: 0;
      z-index: 20;
      background: var(--hdr);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--line);
    }
    .hdr-in {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      min-height: 54px;
      padding: 8px 16px;
    }
    .brand {
      all: unset;
      cursor: pointer;
      font-family: 'Playfair Display', Georgia, serif;
      font-weight: 700;
      font-size: 1.05rem;
      letter-spacing: -0.01em;
      white-space: nowrap;
      flex-shrink: 0;
      min-height: 40px;
      display: inline-flex;
      align-items: center;
    }
    .hdr-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 44px;
      padding: 10px 16px;
      border-radius: 10px;
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--tx);
      font-weight: 600;
      font-size: 0.875rem;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.16s, border-color 0.16s, transform 0.16s;
    }
    .btn:hover, .btn:focus-visible { border-color: var(--accent); outline: none; }
    .btn.primary { background: var(--accent); color: var(--accent-fg); border-color: transparent; }
    .btn.sm { min-height: 40px; padding: 8px 12px; font-size: 0.8125rem; }

    .hero { padding: 32px 0 24px; max-width: 720px; }
    .kicker { font-size: 0.8125rem; color: var(--mu); margin-bottom: 8px; }
    .hero h1 { font-size: clamp(1.75rem, 4vw, 2.75rem); line-height: 1.15; text-wrap: balance; }
    .hero p { color: var(--mu); margin: 12px 0 0; font-size: 1rem; }

    /* Responsive Class Grid: 2 cols mobile, 3-4 cols tablet, 5 cols desktop */
    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      padding-bottom: 40px;
    }
    @media (min-width: 640px) {
      .wrap, .hdr-in { padding-left: 24px; padding-right: 24px; }
      .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    }
    @media (min-width: 768px) {
      .grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    }
    @media (min-width: 1024px) {
      .grid { grid-template-columns: repeat(5, minmax(0, 1fr)); }
    }

    .scard {
      all: unset;
      box-sizing: border-box;
      cursor: pointer;
      min-height: 132px;
      padding: 18px 14px;
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 14px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      transition: transform 0.16s, border-color 0.16s;
    }
    .scard:hover, .scard:focus-visible { transform: translateY(-2px); border-color: var(--accent); outline: none; }
    .avatar {
      min-width: 48px;
      height: 44px;
      padding: 0 10px;
      border-radius: 10px;
      display: inline-grid;
      place-items: center;
      background: var(--accent-soft);
      color: var(--accent);
      font-family: 'Playfair Display', Georgia, serif;
      font-weight: 700;
      font-size: 1rem;
    }
    .scard .nm { font-weight: 700; font-size: 1.05rem; }
    .scard .view { font-size: 0.8125rem; color: var(--mu); }

    /* Detail Layout: Single column on Mobile/Tablet, Two-column Sidebar + Main on Desktop */
    .detail-layout {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      padding: 20px 0 40px;
    }
    @media (min-width: 1024px) {
      .detail-layout {
        grid-template-columns: 260px minmax(0, 1fr);
        align-items: start;
        gap: 28px;
      }
      .rail { position: sticky; top: 76px; }
    }

    .panel {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 14px;
      padding: 18px;
    }
    .stats {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-top: 14px;
      padding-top: 14px;
      border-top: 1px solid var(--line);
    }
    .stat b {
      display: block;
      font-family: 'JetBrains Mono', monospace;
      font-variant-numeric: tabular-nums;
      font-size: 1.35rem;
    }
    .stat span { font-size: 0.78rem; color: var(--mu); }

    .jump-list { display: none; margin-top: 16px; border-top: 1px solid var(--line); padding-top: 12px; }
    @media (min-width: 1024px) { .jump-list { display: grid; gap: 4px; } }
    .jump-btn {
      all: unset;
      box-sizing: border-box;
      cursor: pointer;
      padding: 8px 10px;
      border-radius: 8px;
      font-size: 0.84rem;
      color: var(--mu);
      display: flex;
      justify-content: space-between;
      gap: 8px;
      min-height: 38px;
      align-items: center;
    }
    .jump-btn:hover, .jump-btn.active { background: var(--surface2); color: var(--tx); font-weight: 600; }

    /* Responsive Filter Toolbar */
    .tools {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
      margin-bottom: 12px;
    }
    @media (min-width: 640px) {
      .tools { grid-template-columns: 1fr 220px auto; }
    }
    input[type="search"], select {
      min-height: 44px;
      padding: 10px 14px;
      border-radius: 10px;
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--tx);
      width: 100%;
    }
    input[type="search"]:focus, select:focus { outline: 2px solid var(--accent); border-color: transparent; }

    /* Mobile Horizontal Subject Filter Strip */
    .chip-track {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 8px;
      margin-bottom: 10px;
      -webkit-overflow-scrolling: touch;
    }
    .chip-track::-webkit-scrollbar { display: none; }
    .tab-btn {
      flex: none;
      min-height: 40px;
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--line);
      background: var(--surface);
      color: var(--mu);
      font-size: 0.8125rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }
    .tab-btn.active { background: var(--accent); color: var(--accent-fg); border-color: transparent; }

    /* Subject Accordions (Zero-Pill, Hairline Border) */
    .subj {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 14px;
      margin-bottom: 14px;
      overflow: hidden;
    }
    .subj > summary {
      list-style: none;
      cursor: pointer;
      padding: 16px 18px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      min-height: 56px;
    }
    .subj > summary::-webkit-details-marker { display: none; }
    .subj-title { font-family: 'Playfair Display', Georgia, serif; font-size: 1.125rem; font-weight: 700; }
    .subj-meta { font-size: 0.8125rem; color: var(--mu); margin-top: 2px; }
    .chev { color: var(--mu); transition: transform 0.18s; flex-shrink: 0; }
    .subj[open] .chev { transform: rotate(180deg); }

    .les-wrap { border-top: 1px solid var(--line); }
    .les-head, .les-row {
      display: grid;
      grid-template-columns: 64px minmax(0, 1fr);
      gap: 12px;
      padding: 10px 18px;
      align-items: baseline;
    }
    @media (min-width: 640px) {
      .les-head, .les-row { grid-template-columns: 88px minmax(0, 1fr); gap: 16px; }
    }
    .les-head {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--mu);
      background: var(--surface2);
      border-bottom: 1px solid var(--line);
    }
    .les-row { border-bottom: 1px solid var(--line); }
    .les-row:last-child { border-bottom: 0; }
    .les-no {
      font-family: 'JetBrains Mono', monospace;
      font-variant-numeric: tabular-nums;
      font-size: 0.84rem;
      font-weight: 600;
      color: var(--accent);
    }
    .les-detail { overflow-wrap: anywhere; }

    .empty { text-align: center; padding: 40px 16px; border: 1px dashed var(--line); border-radius: 14px; color: var(--mu); }
    .loader { display: flex; gap: 10px; justify-content: center; align-items: center; padding: 48px; color: var(--mu); }
    .spin { width: 22px; height: 22px; border: 2.5px solid var(--line); border-top-color: var(--accent); border-radius: 50%; animation: sp 0.8s linear infinite; }
    @keyframes sp { to { transform: rotate(360deg); } }
    [hidden] { display: none !important; }
    .foot { border-top: 1px solid var(--line); padding: 24px 16px; text-align: center; font-size: 0.8125rem; color: var(--mu); }
    .print-only { display: none; }

    @media print {
      @page { margin: 14mm; }
      body { background: #fff !important; color: #000 !important; font-size: 10.5pt; }
      .no-print, .hdr, .foot, #loader, #home, .rail-actions, .tools, .chip-track { display: none !important; }
      .print-only { display: block !important; text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 14px; }
      .detail-layout { display: block !important; padding: 0; }
      .panel, .subj { background: #fff !important; color: #000 !important; border-color: #94a3b8 !important; }
      .les-no, .subj-meta { color: #1e293b !important; }
      .les-row { break-inside: avoid; page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <header class="hdr no-print">
    <div class="wrap hdr-in">
      <button class="brand" id="homeLink" type="button">OMEGA SYLLABUS 2026</button>
      <div class="hdr-actions">
        <button class="btn sm" id="themeBtn" type="button" aria-label="Toggle color theme">Light / Dark</button>
        <button class="btn sm primary" id="hdrPrintBtn" type="button" hidden>Print PDF</button>
      </div>
    </div>
  </header>

  <main class="wrap">
    <section id="home">
      <div class="hero">
        <div class="kicker">2 in 1 Omega Public School and Kindergarten · Academic Year 2026</div>
        <h1>Explore the Final Examination Syllabus</h1>
        <p>Select your class to view subjects, teacher assignments, and examination lessons across mobile, tablet, or desktop.</p>
      </div>
      <div id="classGrid" class="grid"></div>
    </section>

    <section id="detail" hidden>
      <div class="print-only">
        <strong>2 in 1 Omega Public School and Kindergarten</strong><br>
        Final Examination Syllabus 2026 — <span id="prClass"></span>
      </div>

      <div class="detail-layout">
        <aside class="rail">
          <div class="panel">
            <button class="btn sm no-print" id="backBtn" type="button" style="width:100%;margin-bottom:14px">&larr; All Classes</button>
            <h2 id="dName" style="font-size:1.5rem"></h2>
            <div style="font-size:0.84rem;color:var(--mu);margin-top:4px">Final Examination 2026</div>
            <div id="statsBox" class="stats"></div>
            <div id="jumpList" class="jump-list no-print"></div>
            <div class="rail-actions no-print" style="display:grid;gap:8px;margin-top:14px">
              <button class="btn sm primary" id="printBtn" type="button">Download / Print PDF</button>
              <button class="btn sm" id="toggleAllBtn" type="button">Collapse All</button>
            </div>
          </div>
        </aside>

        <div>
          <div id="tools" class="tools no-print">
            <input id="q" type="search" placeholder="Search lesson number, topic, or subject…" aria-label="Search syllabus">
            <select id="fSubj" aria-label="Filter by subject"></select>
            <button class="btn" id="clearBtn" type="button">Clear</button>
          </div>
          <div id="chipTrack" class="chip-track no-print"></div>
          <div id="result" style="font-size:0.84rem;color:var(--mu);margin-bottom:12px" class="no-print"></div>
          <div id="syl"></div>
        </div>
      </div>
    </section>

    <div id="loader" class="loader" hidden><div class="spin"></div><span>Loading syllabus…</span></div>
  </main>

  <footer class="foot no-print">
    &copy; 2026 2 in 1 Omega Public School and Kindergarten
  </footer>

  <script>
    var S = { classes: [], data: null, req: 0, allOpen: true };
    function $(id) { return document.getElementById(id); }
    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }
    function busy(on) { $('loader').hidden = !on; }
    function call(fn, args, ok) {
      var r = google.script.run.withSuccessHandler(ok).withFailureHandler(function (e) {
        busy(false);
        $('syl').innerHTML = '<div class="empty">' + esc(e && e.message ? e.message : e) + '</div>';
      });
      r[fn].apply(r, args || []);
    }

    $('themeBtn').addEventListener('click', function () {
      document.documentElement.classList.toggle('dark');
    });

    function loadHome() {
      busy(true);
      $('classGrid').innerHTML = '';
      call('getAppData', [], function (d) {
        busy(false);
        if (!d || !d.ok) {
          $('classGrid').innerHTML = '<div class="empty">' + esc((d && d.error) || 'Could not load classes.') + '</div>';
          return;
        }
        S.classes = d.classes || [];
        if (!S.classes.length) {
          $('classGrid').innerHTML = '<div class="empty">No class syllabus tabs found yet.</div>';
          return;
        }
        $('classGrid').innerHTML = S.classes.map(function (c, i) {
          return '<button class="scard" type="button" data-i="' + i + '">' +
            '<div class="avatar">' + esc(c.name) + '</div>' +
            '<div><div class="nm">Class ' + esc(c.name) + '</div><div class="view">View Syllabus &rarr;</div></div>' +
            '</button>';
        }).join('');
      });
    }

    $('classGrid').addEventListener('click', function (e) {
      var b = e.target.closest('.scard');
      if (b) openClass(S.classes[+b.getAttribute('data-i')]);
    });

    function show(detail) {
      $('home').hidden = detail;
      $('detail').hidden = !detail;
      $('hdrPrintBtn').hidden = !detail;
      window.scrollTo(0, 0);
    }

    function goHome() {
      S.req++;
      busy(false);
      show(false);
    }

    function openClass(c) {
      show(true);
      S.data = null;
      S.allOpen = true;
      var token = ++S.req;
      $('dName').textContent = 'Class ' + c.name;
      $('prClass').textContent = 'Class ' + c.name;
      $('statsBox').innerHTML = '';
      $('jumpList').innerHTML = '';
      $('chipTrack').innerHTML = '';
      $('syl').innerHTML = '';
      $('result').textContent = '';
      $('tools').hidden = true;
      busy(true);

      call('getClassSyllabus', [c.name], function (d) {
        if (token !== S.req) return;
        busy(false);
        if (!d || !d.ok) {
          $('syl').innerHTML = '<div class="empty">' + esc((d && d.error) || 'Failed to load syllabus.') + '</div>';
          return;
        }
        S.data = d;
        $('tools').hidden = false;
        $('statsBox').innerHTML =
          '<div class="stat"><b>' + d.stats.subjects + '</b><span>Subjects</span></div>' +
          '<div class="stat"><b>' + d.stats.lessons + '</b><span>Lessons</span></div>';

        $('fSubj').innerHTML = '<option value="">All subjects</option>' +
          d.subjects.map(function (s) { return '<option>' + esc(s.subject) + '</option>'; }).join('');

        $('q').value = '';
        render();
      });
    }

    function renderChipsAndJump(fs) {
      var d = S.data;
      if (!d) return;
      var items = [{ label: 'All Subjects', val: '' }].concat(
        d.subjects.map(function (s) { return { label: s.subject, val: s.subject }; })
      );
      $('chipTrack').innerHTML = items.map(function (it) {
        return '<button type="button" class="tab-btn' + (fs === it.val ? ' active' : '') + '" data-subj="' + esc(it.val) + '">' + esc(it.label) + '</button>';
      }).join('');
      $('jumpList').innerHTML = items.map(function (it) {
        return '<button type="button" class="jump-btn' + (fs === it.val ? ' active' : '') + '" data-subj="' + esc(it.val) + '">' +
          '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(it.label) + '</span></button>';
      }).join('');
    }

    function render() {
      var d = S.data;
      if (!d) return;
      var q = $('q').value.trim().toLowerCase();
      var fs = $('fSubj').value;
      var shown = 0;
      var html = '';

      renderChipsAndJump(fs);

      d.subjects.forEach(function (s) {
        if (fs && s.subject !== fs) return;
        var whole = q && s.subject.toLowerCase().indexOf(q) > -1;
        var ls = s.lessons.filter(function (l) {
          return !q || whole || String(l.no).toLowerCase().indexOf(q) > -1 || String(l.detail).toLowerCase().indexOf(q) > -1;
        });
        if (!ls.length) return;
        shown += ls.length;

        var metaParts = [ls.length + (ls.length === 1 ? ' lesson' : ' lessons')];
        if (s.teacher) metaParts.unshift(s.teacher);

        html += '<details class="subj"' + (S.allOpen ? ' open' : '') + '>' +
          '<summary>' +
            '<div><div class="subj-title">' + esc(s.subject) + '</div><div class="subj-meta">' + esc(metaParts.join(' · ')) + '</div></div>' +
            '<span class="chev">&#9662;</span>' +
          '</summary>' +
          '<div class="les-wrap">' +
            '<div class="les-head"><span>Lesson</span><span>Details</span></div>' +
            ls.map(function (l) {
              return '<div class="les-row"><span class="les-no">' + esc(l.no || '—') + '</span><span class="les-detail">' + esc(l.detail) + '</span></div>';
            }).join('') +
          '</div>' +
        '</details>';
      });

      $('syl').innerHTML = html || '<div class="empty">No lessons match your search or selected subject.</div>';
      $('result').textContent = shown + ' of ' + d.stats.lessons + ' lessons shown';
    }

    function selectSubject(val) {
      $('fSubj').value = val;
      render();
    }

    $('chipTrack').addEventListener('click', function (e) {
      var b = e.target.closest('[data-subj]');
      if (b) selectSubject(b.getAttribute('data-subj'));
    });
    $('jumpList').addEventListener('click', function (e) {
      var b = e.target.closest('[data-subj]');
      if (b) selectSubject(b.getAttribute('data-subj'));
    });
    $('q').addEventListener('input', render);
    $('fSubj').addEventListener('change', render);
    $('clearBtn').addEventListener('click', function () { $('q').value = ''; $('fSubj').value = ''; render(); });
    $('backBtn').addEventListener('click', goHome);
    $('homeLink').addEventListener('click', goHome);
    $('toggleAllBtn').addEventListener('click', function () {
      S.allOpen = !S.allOpen;
      $('toggleAllBtn').textContent = S.allOpen ? 'Collapse All' : 'Expand All';
      document.querySelectorAll('details.subj').forEach(function (el) { el.open = S.allOpen; });
    });

    function openAllAndPrint() {
      document.querySelectorAll('details.subj').forEach(function (el) { el.open = true; });
      window.print();
    }
    $('printBtn').addEventListener('click', openAllAndPrint);
    $('hdrPrintBtn').addEventListener('click', openAllAndPrint);
    window.addEventListener('beforeprint', function () {
      document.querySelectorAll('details.subj').forEach(function (el) { el.open = true; });
    });

    loadHome();
  </script>
</body>
</html>`;

export const APPS_SCRIPT_JSON_SNIPPET = `// Optional: Add to Code.gs to serve JSON when ?format=json is passed
function doGet(e) {
  if (e && e.parameter && e.parameter.format === 'json') {
    var payload = e.parameter.className
      ? getClassSyllabus(e.parameter.className)
      : getAppData();
    return ContentService
      .createTextOutput(JSON.stringify(payload))
      .setMimeType(ContentService.MimeType.JSON);
  }
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('OMEGA SYLLABUS 2026')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}`;
