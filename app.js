{
  const D = window.PORTFOLIO;
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isTodo = (v) => !v || /^\s*TODO:/i.test(String(v));
  // "TODO: ..." menjadi kotak kuning "Lengkapi"
  const t = (v) => !v ? "" : isTodo(v) ? `<mark class="todo">${esc(String(v).replace(/^\s*TODO:\s*/i, ""))}</mark>` : esc(v);
  const safeUrl = (u) => /^(https?:|mailto:|assets\/|\.\/)/i.test(String(u || "")) ? u : "";
  const imgs = (p) => (p.images || []).map((x) => typeof x === "string" ? { src: x, caption: "" } : x).filter((x) => safeUrl(x.src));
  const bg = (src, pos) => safeUrl(src) ? `background-image:url('${encodeURI(src)}');${pos && /^[\w\s%.-]+$/.test(pos) ? `background-position:${pos};` : ""}` : "";
  const setBg = (sel, src) => { const el = $(sel); if (el && safeUrl(src)) el.style.backgroundImage = `url('${encodeURI(src)}')`; };
  const ext = (url, label, cls = "line") => `<a class="btn ${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`;
  const cap = (x) => x && !isTodo(x) ? x : "";
  const byId = (id) => D.projects.find((p) => p.id === id);

  /* ---------- hero ---------- */
  const realName = isTodo(D.name) ? "" : D.name;
  const first = isTodo(D.shortName) ? "Hello" : D.shortName;
  $("#brandScript").textContent = first;
  $("#heroScript").textContent = first;
  $("#heroName").textContent = realName;
  $("#heroRole").textContent = D.role;
  $("#heroStatus").textContent = D.status || "Open to work";
  $("#heroIntro").innerHTML = t(D.intro);
  $("#footName").textContent = (realName || "Portofolio") + " · " + D.role;
  setBg("#heroPhoto", D.photo);
  setBg("#aboutPhoto", D.photoAbout || D.photo);
  const cut = $("#nicheCut");
  if (cut && safeUrl(D.photoNiche)) cut.src = D.photoNiche;
  setBg("#contactPhoto", D.photoContact);
  const cv = safeUrl(D.contact.cv);
  const heroCv = $("#heroCv");
  if (cv) { heroCv.href = cv; heroCv.target = "_blank"; heroCv.rel = "noopener"; } else heroCv.textContent = "Kontak";

  /* ---------- ticker ---------- */
  const words = (D.ticker || D.skills).map((w) => `<span>${esc(w)}</span><span>✦</span>`).join("");
  $("#ticker").innerHTML = words + words;

  /* ---------- who am i ---------- */
  $("#aboutText").innerHTML = D.about.map((x) => `<p>${t(x)}</p>`).join("");
  $("#facts").innerHTML = (D.facts || []).map((f) => `<div><b>${esc(f.big)}</b><span>${esc(f.small)}</span></div>`).join("");
  $("#places").innerHTML = (D.places || []).map((x) => `<span>${esc(x)}</span>`).join("");

  /* ---------- niche ---------- */
  const half = Math.ceil((D.expertise || []).length / 2);
  $("#nicheL").innerHTML = (D.expertise || []).slice(0, half).map((x) => `<li>${esc(x)}</li>`).join("");
  $("#nicheR").innerHTML = (D.expertise || []).slice(half).map((x) => `<li>${esc(x)}</li>`).join("");
  $("#nicheLead").innerHTML = t(D.nicheLead);
  $("#skillsList").innerHTML = D.skills.map((x) => `<li>${esc(x)}</li>`).join("");
  $("#tools").innerHTML = t(D.tools);

  const metrics = (p) => (p.metrics || []).map((m) => `<span><b>${t(m.value)}</b> ${esc(m.label)}</span>`).join("");
  /* ---------- content phones ---------- */
  $("#phones").innerHTML = D.projects.map((p) => {
    const im = p.cover && safeUrl(p.cover) ? { src: p.cover, pos: p.coverPos } : imgs(p)[0];
    const motion = p.kind === "audio" || p.kind === "reels" ? `<span class="play"></span>` : "";
    const chip = p.sticker ? `<span class="chip">${esc(p.sticker)}</span>` : "";
    const screen = im
      ? `<span class="screen" style="${bg(im.src, im.pos)}">${chip}${motion}</span>`
      : `<span class="screen reel">${chip}<span class="word">${esc(p.word || (p.kind === "reels" ? "Reels" : p.title))}</span><span class="play"></span></span>`;
    return `<button class="ph" type="button" data-open="${esc(p.id)}" aria-label="Detail ${esc(p.title)}">
      ${screen}
      <span class="label">${esc(p.title)}</span>
      <span class="desc">${esc(p.category)}</span>
      ${p.metrics ? `<span class="met">${metrics(p)}</span>` : ""}
    </button>`;
  }).join("");

  /* ---------- results dashboard ---------- */
  const bars = (list, scale) => `<div class="bars">${(list || []).map((b) => {
    const w = Math.max(2, Math.min(100, (b.value / scale) * 100));
    return `<div class="bar" title="${esc(b.label)}: ${esc(b.text)}"><span class="bl">${esc(b.label)}</span><span class="track"><span class="fill" style="width:${w}%"></span></span><b>${esc(b.text)}</b></div>`;
  }).join("")}</div>`;
  const R = D.results || {};
  $("#dash").innerHTML = ["reel", "live"].filter((k) => R[k]).map((k) => {
    const r = R[k];
    return `<article class="dcard">
      <p class="dnote">${esc(r.note)}</p>
      <h3>${esc(r.title)}</h3>
      <p class="hero-num"><b>${esc(r.hero.value)}</b><span>${esc(r.hero.label)}</span></p>
      <div class="tiles">${r.tiles.map((x) => `<div><b>${esc(x.value)}</b><span>${esc(x.label)}</span></div>`).join("")}</div>
      ${bars(r.bars, r.scale)}
      ${r.quote ? `<blockquote class="dquote">${esc(r.quote)}<cite>${esc(r.quoteBy)}</cite></blockquote>` : ""}
      <p class="dfoot">${esc(r.foot)}</p>
      ${safeUrl(r.url) ? ext(r.url, "Tonton reels-nya") : ""}
    </article>`;
  }).join("");

  /* ---------- content plan ---------- */
  const P = D.plan;
  if (P) {
    $("#planLead").textContent = P.lead;
    const max = (l) => Math.max(...l.map((x) => x.value));
    const hbars = (title, l, unit) => `<div class="pchart"><h3>${esc(title)}</h3>${l.map((x) => `<div class="bar" title="${esc(x.label)}: ${x.value} ${esc(unit)}"><span class="bl">${esc(x.label)}</span><span class="track"><span class="fill" style="width:${(x.value / max(l)) * 100}%"></span></span><b>${x.value}</b></div>`).join("")}</div>`;
    $("#planBody").innerHTML = `
      <div class="pcharts">
        ${hbars("Mix konten sebulan", P.mix, "slot")}
        ${hbars("Pilar konten Instagram", P.pillars, "konten")}
      </div>
      <div class="pside">
        <h3>KPI yang dikejar</h3>
        <ol class="kpi">${P.kpi.map((k) => `<li><b>${esc(k.title)}</b><span>${esc(k.text)}</span></li>`).join("")}</ol>
        ${(P.topics||[]).length ? `<h3>Contoh topik di kalender</h3><ul class="topics">${P.topics.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${safeUrl(P.url) ? ext(P.url, "Buka content plan lengkap", "pink") : ""}
      </div>`;
  }

  /* ---------- recognition ---------- */
  const G = D.recognition;
  if (G) {
    $("#recog").innerHTML = `
      <div class="recog-img" style="${bg(G.image)}" role="img" aria-label="Kezia menerima sertifikat magang dari Simetrie"></div>
      <div>
        <h2 class="together"><span class="script">proof of</span><span class="big pink-t">Recognition</span></h2>
        ${G.score ? `<p class="rscore"><b>${esc(G.score)}</b><span>${esc(G.scoreLabel || "")}</span></p>` : ""}
        <blockquote class="rq">“${esc(G.quote)}”</blockquote>
        <p class="rby">${esc(G.by)}</p>
      </div>`;
  }

  /* ---------- case studies ---------- */
  $("#case").innerHTML = (D.caseStudies || []).map((c, i) => {
    const p = byId(c.id);
    if (!p) return "";
    const links = (p.links || []).filter((l) => safeUrl(l.url));
    const dark = i % 2 === 1;
    return `<section class="case ${dark ? "dark" : "light"}${i % 2 ? " flip" : ""}">
      <div class="wrap case-in">
        <div class="case-img" style="${bg(c.image)}${c.position ? `background-position:${esc(c.position)};` : ""}" role="img" aria-label="${esc(p.title)}"><span class="tagc">${esc(p.category)}</span></div>
        <div>
          <h2 class="case-title"><span class="big">Case</span><span class="script">Study</span></h2>
          <p class="case-name">${esc(p.title)} · ${esc(p.subtitle)}</p>
          <p class="case-text">${esc(c.text)}</p>
          <div class="case-stats">${c.stats.map((s) => `<div><b>${t(s.big)}</b><span>${esc(s.small)}</span></div>`).join("")}</div>
          <div class="case-cta">
            <button class="btn ${dark ? "pink" : "ink"}" type="button" data-open="${esc(p.id)}">Lihat detail</button>
            ${links.map((l) => ext(l.url, l.label)).join("")}
          </div>
        </div>
      </div>
    </section>`;
  }).join("");

  /* ---------- on stage ---------- */
  const ev = byId("event");
  if (ev) {
    $("#stageText").innerHTML = t(ev.summary);
    $("#stageGrid").innerHTML = imgs(ev).map((x) => `<button class="shot" type="button" data-open="event"><span class="img" style="${bg(x.src, x.pos)}"></span><span class="cap">${t(x.caption) || esc(ev.title)}</span></button>`).join("");
  }

  /* ---------- experience ---------- */
  const AGENCY = ["pansus", "simetrie"];
  $("#timeline").innerHTML = D.experience.map((e) => {
    const has = !!byId(e.id);
    const agency = AGENCY.includes(e.id);
    return `<li class="job${agency ? " agency" : ""}">
      <div class="when">${t(e.period)}</div>
      <h3>${esc(e.role)}${agency ? `<span class="badge">AGENCY</span>` : ""}</h3>
      <p class="org">${esc(e.org)}</p>
      <ul>${e.points.map((x) => `<li>${t(x)}</li>`).join("")}</ul>
      ${has ? `<button class="open" type="button" data-open="${esc(e.id)}">Lihat karya →</button>` : ""}
    </li>`;
  }).join("");

  /* ---------- publication ---------- */
  $("#articles").innerHTML = (D.articles || []).map((a) => {
    const url = safeUrl(a.url);
    const det = a.detail && byId(a.detail);
    return `<article class="pub">
      <div class="pub-shot" style="${bg(a.image)}" role="img" aria-label="Screenshot ${esc(a.title)}"></div>
      <div>
        <p class="tag">${t(a.outlet)}</p>
        <h3${(a.title || "").length > 120 ? ' class="long"' : ""}>${t(a.title)}</h3>
        <p>${t(a.date)}</p>
        ${a.blurb ? `<p class="pub-blurb">${t(a.blurb)}</p>` : ""}
        <div class="pub-stats">${(a.stats || []).map((s) => `<span>${esc(s)}</span>`).join("")}</div>
        <div class="case-cta">
          ${url ? ext(url, "Baca artikel", "ink") : ""}
          ${det ? `<button class="btn line" type="button" data-open="${esc(a.detail)}">Detail riset</button>` : ""}
        </div>
      </div>
    </article>`;
  }).join("");

  /* ---------- what i bring ---------- */
  $("#offer").innerHTML = (D.offer || []).map((o) => `<div class="card">
      <h3>${esc(o.title)}</h3>
      <p class="lead">${esc(o.lead)}</p>
      <ul>${o.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <a class="btn pink" href="#contact">Hubungi aku</a>
    </div>`).join("");

  /* ---------- contact ---------- */
  const C = D.contact;
  const emailOk = !isTodo(C.email) && /@/.test(C.email);
  const li = safeUrl(C.linkedin), ig = safeUrl(C.instagram), old = safeUrl(C.oldPortfolio);
  $("#contactRow").innerHTML = [
    emailOk ? `<a class="btn ink" href="mailto:${esc(C.email)}">Kirim email</a><button class="btn line" type="button" id="copyEmail">Salin email</button>` : `<mark class="todo">Isi alamat email</mark>`,
    li ? ext(li, "LinkedIn", "pink") : `<mark class="todo">Tambahkan URL LinkedIn</mark>`,
    cv ? ext(cv, "Lihat CV") : "",
    ig ? ext(ig, "Instagram") : "",
    old ? ext(old, "Arsip portofolio") : ""
  ].join("") + (emailOk ? `<p class="contact-email">${esc(C.email)}</p>` : "");
  const copyBtn = $("#copyEmail");
  if (copyBtn) copyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(C.email); $("#copied").textContent = "Alamat email tersalin."; }
    catch { $("#copied").textContent = "Tidak bisa menyalin otomatis. Email: " + C.email; }
  });

  /* ---------- project detail (modal) ---------- */
  const modal = $("#modal"), sheet = modal.querySelector(".sheet");
  const N = D.projects.length;
  let current = -1, lastFocus = null;
  const render = (i) => {
    const p = D.projects[i], im = imgs(p);
    current = i;
    $("#mCat").textContent = p.category;
    $("#mTitle").textContent = p.title;
    $("#mSub").textContent = p.subtitle;
    $("#mMedia").innerHTML = im.length
      ? `<div class="slides" id="slides" tabindex="0" aria-label="Galeri karya">${im.map((x, k) => `<figure><img src="${esc(x.src)}" alt="${esc(cap(x.caption) || p.title + " " + (k + 1))}" loading="lazy">${x.caption ? `<figcaption>${t(x.caption)}</figcaption>` : ""}</figure>`).join("")}</div>
         ${im.length > 1 ? `<div class="slide-ctl"><button type="button" data-s="-1">← Sebelumnya</button><span id="slideNo">1 / ${im.length}</span><button type="button" data-s="1">Berikutnya →</button></div>` : ""}`
      : `<div class="empty-media"><b>${esc(p.word || (p.kind === "reels" ? "Reels" : p.title))}</b><small>${esc(p.category)}</small></div>`;
    const links = (p.links || []).filter((l) => safeUrl(l.url));
    $("#mContent").innerHTML = `
      <p>${t(p.summary)}</p>
      ${p.context ? `<h3>Konteks</h3><p>${t(p.context)}</p>` : ""}
      <h3>Yang aku kerjakan</h3><ul>${p.did.map((x) => `<li>${t(x)}</li>`).join("")}</ul>
      ${p.metrics ? `<h3>Performa</h3><p class="met">${metrics(p)}</p>` : ""}
      ${p.result ? `<h3>Hasil</h3><p>${t(p.result)}</p>` : ""}
      ${links.length ? `<div class="links">${links.map((l, k) => ext(l.url, l.label, k ? "line" : "pink")).join("")}</div>` : ""}`;
    $("#mPrev").textContent = "← " + D.projects[(i - 1 + N) % N].title;
    $("#mNext").textContent = D.projects[(i + 1) % N].title + " →";
    sheet.scrollTop = 0;
  };
  const open = (id) => {
    const i = D.projects.findIndex((p) => p.id === id);
    if (i < 0) return;
    if (modal.hidden) lastFocus = document.activeElement;
    render(i);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    sheet.focus();
  };
  const close = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (location.hash.startsWith("#p-")) history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus) lastFocus.focus();
  };
  const go = (id) => { if (location.hash === "#p-" + id) open(id); else location.hash = "p-" + id; };
  const slide = (dir) => {
    const s = $("#slides");
    if (!s) return;
    const n = s.children.length, w = s.clientWidth + 10;
    const k = Math.max(0, Math.min(n - 1, Math.round(s.scrollLeft / w) + dir));
    s.scrollTo({ left: k * w, behavior: "smooth" });
    const no = $("#slideNo");
    if (no) no.textContent = `${k + 1} / ${n}`;
  };
  document.addEventListener("click", (ev) => {
    const o = ev.target.closest("[data-open]");
    if (o) { ev.preventDefault(); go(o.dataset.open); return; }
    if (ev.target.closest("[data-close]")) close();
    const s = ev.target.closest("[data-s]");
    if (s) slide(+s.dataset.s);
  });
  $("#mPrev").addEventListener("click", () => go(D.projects[(current - 1 + N) % N].id));
  $("#mNext").addEventListener("click", () => go(D.projects[(current + 1) % N].id));
  document.addEventListener("keydown", (ev) => {
    if (modal.hidden) return;
    if (ev.key === "Escape") close();
    if (ev.key === "ArrowRight") slide(1);
    if (ev.key === "ArrowLeft") slide(-1);
    if (ev.key === "Tab") {
      const f = [...sheet.querySelectorAll("button,a[href],[tabindex='0']")].filter((x) => x.offsetParent);
      if (!f.length) return;
      if (ev.shiftKey && document.activeElement === f[0]) { ev.preventDefault(); f[f.length - 1].focus(); }
      else if (!ev.shiftKey && document.activeElement === f[f.length - 1]) { ev.preventDefault(); f[0].focus(); }
    }
  });
  const route = () => { const h = location.hash.slice(1); if (h.startsWith("p-")) open(h.slice(2)); else close(); };
  window.addEventListener("hashchange", route);
  route();

  /* ---------- nav ---------- */
  const menu = $("#menu"), menuBtn = $("#menuBtn");
  const setMenu = (on) => { menu.classList.toggle("open", on); menuBtn.setAttribute("aria-expanded", on); menuBtn.textContent = on ? "Tutup" : "Menu"; };
  menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (ev) => { if (ev.target.closest("a")) setMenu(false); });
  const navLinks = [...menu.querySelectorAll("a")];
  if ("IntersectionObserver" in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id)); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id], main div[id=case]").forEach((s) => navObs.observe(s));
  }

  /* ---------- draft banner ---------- */
  const todos = document.querySelectorAll("mark.todo").length;
  let dismissed = false;
  try { dismissed = sessionStorage.getItem("draftClosed") === "1"; } catch {}
  if (todos && !dismissed) { $("#todoCount").textContent = todos; $("#draft").hidden = false; }
  $("#draftClose").addEventListener("click", () => { $("#draft").hidden = true; try { sessionStorage.setItem("draftClosed", "1"); } catch {} });
}
