/*
  Renders the page from data.js and runs the network map.

  Security notes (worth mentioning in an interview):
  - Content is inserted with textContent, never innerHTML, so nothing in
    data.js can inject markup or script (no DOM XSS).
  - Links are checked against an allowlist of schemes (http, https, mailto).
  - External links open with rel="noopener noreferrer".
  - The Content-Security-Policy in index.html only allows this site's own
    scripts, so an injected <script> tag wouldn't run anyway.
*/
(function () {
  "use strict";

  const data = window.PORTFOLIO;
  if (!data) return;

  const entries = new Map((data.entries || []).map((e) => [e.id, e]));
  const zones = data.zones || {};
  const SVG_NS = "http://www.w3.org/2000/svg";

  // ---------- helpers ----------
  function el(tag, attrs, text) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== undefined && v !== null && v !== false) node.setAttribute(k, v);
      }
    }
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function safeUrl(url) {
    try {
      const u = new URL(url, window.location.href);
      return ["http:", "https:", "mailto:"].includes(u.protocol) ? u.href : null;
    } catch (e) {
      return null;
    }
  }

  function link(item) {
    const href = safeUrl(item.url);
    if (!href) return el("span", null, item.label);
    const a = el("a", { href, class: item.primary ? "button" : null }, item.label);
    if (href.startsWith("http") && new URL(href).origin !== window.location.origin) {
      a.rel = "noopener noreferrer";
      a.target = "_blank";
    }
    return a;
  }

  function colorOf(entry) {
    return entry && entry.zone && zones[entry.zone] ? zones[entry.zone].color : "ink";
  }

  function list(items, className, label) {
    const ul = el("ul", { class: className, "aria-label": label });
    items.forEach((t) => ul.append(el("li", null, t)));
    return ul;
  }

  // ---------- simple fields ----------
  document.querySelectorAll("[data-field]").forEach((node) => {
    const value = data[node.dataset.field];
    if (value) node.textContent = value;
  });
  document.querySelectorAll("[data-field-paragraphs]").forEach((node) => {
    node.replaceChildren(...(data[node.dataset.fieldParagraphs] || []).map((p) => el("p", null, p)));
  });
  document.querySelectorAll('[data-list="links"]').forEach((ul) => {
    ul.replaceChildren(...(data.links || []).map((l) => { const li = el("li"); li.append(link(l)); return li; }));
  });

  const hl = document.querySelector('[data-list="highlights"]');
  if (hl) {
    hl.replaceChildren(...(data.highlights || []).map((h) => {
      const li = el("li");
      const a = el("a", { href: h.href && h.href.startsWith("#") ? h.href : null });
      a.append(el("strong", null, h.title), el("span", null, h.detail));
      li.append(a);
      return li;
    }));
  }

  // ---------- sections ----------
  function renderProject(e) {
    const art = el("article", { class: "entry", id: `entry-${e.id}`, "data-color": colorOf(e) });
    const side = el("div", { class: "entry-side" });
    if (e.zone && zones[e.zone]) side.append(el("span", { class: "zone-chip" }, zones[e.zone].label));
    side.append(el("h3", null, e.title));
    if (e.tag) side.append(el("p", { class: "meta" }, e.tag));

    const body = el("div", { class: "entry-body" });
    if (e.summary) body.append(el("p", { class: "summary" }, e.summary));
    if (e.why) body.append(el("p", { class: "why" }, e.why));
    if (e.did && e.did.length) body.append(list(e.did, "did", "What I did"));
    if (e.tools && e.tools.length) body.append(list(e.tools, "tools", "Tools and frameworks"));
    if (e.links && e.links.length) {
      const div = el("div", { class: "entry-links" });
      e.links.forEach((l) => div.append(link(l)));
      body.append(div);
    }
    art.append(side, body);
    return art;
  }

  function renderJob(e) {
    const art = el("article", { class: "entry", id: `entry-${e.id}`, "data-color": colorOf(e) });
    const side = el("div", { class: "entry-side" });
    side.append(el("h3", null, e.title));
    if (e.place) side.append(el("p", { class: "meta" }, e.place));
    const roles = el("ul", { class: "roles meta" });
    (e.roles || []).forEach((r) => {
      const li = el("li");
      li.append(el("strong", null, r.title), document.createTextNode(r.dates));
      roles.append(li);
    });
    side.append(roles);

    const body = el("div", { class: "entry-body" });
    if (e.summary) body.append(el("p", { class: "summary" }, e.summary));
    if (e.did && e.did.length) body.append(list(e.did, "did", "What I do"));
    if (e.tools && e.tools.length) body.append(list(e.tools, "tools", "Tools and frameworks"));
    art.append(side, body);
    return art;
  }

  function renderOther(e) {
    const div = el("div", { class: "other", id: `entry-${e.id}` });
    div.append(el("h3", null, e.title));
    if (e.tag) div.append(el("p", { class: "meta" }, e.tag));
    if (e.summary) div.append(el("p", null, e.summary));
    if (e.tools && e.tools.length) div.append(list(e.tools, "tools", "Tools"));
    return div;
  }

  function renderCert(e) {
    const li = el("li", { id: `entry-${e.id}`, class: e.status === "planned" ? "is-planned" : null });
    li.append(el("span", { class: "cred-title" }, e.title), el("span", { class: "cred-meta" }, e.date));
    if (e.summary) li.append(el("p", { class: "cred-note" }, e.summary));
    return li;
  }

  const renderers = { projects: renderProject, experience: renderJob, other: renderOther, certs: renderCert };
  document.querySelectorAll("[data-section]").forEach((container) => {
    const kind = container.dataset.section;
    const items = (data.entries || []).filter((e) => e.section === kind);
    container.replaceChildren(...items.map(renderers[kind]));
  });

  const edu = document.querySelector('[data-list="education"]');
  if (edu) {
    edu.replaceChildren(...(data.education || []).map((d) => {
      const li = el("li");
      li.append(el("span", { class: "cred-title" }, d.degree), el("span", { class: "cred-meta" }, `${d.school}, ${d.dates}`));
      if (d.notes) li.append(el("p", { class: "cred-note" }, d.notes));
      return li;
    }));
  }

  const skills = document.querySelector('[data-list="skills"]');
  if (skills) {
    skills.replaceChildren(...(data.skills || []).map((g) => {
      const div = el("div");
      const dd = el("dd");
      dd.append(list(g.items, null, null));
      div.append(el("dt", null, g.group), dd);
      return div;
    }));
  }

  // ---------- network map ----------
  const map = document.querySelector("[data-map]");
  const panel = document.querySelector("[data-panel]");
  const svg = map && map.querySelector(".cables");
  if (!map || !panel || !svg) return;

  const buttons = [];

  function nodeButton(n, extraClass) {
    const b = el("button", { type: "button", class: `node ${extraClass || ""}`.trim(), "aria-pressed": "false", "aria-controls": "map-panel" });
    b.append(el("span", { class: "node-label" }, n.label));
    if (n.caption) b.append(el("span", { class: "node-caption" }, n.caption));
    b.addEventListener("click", () => select(b, n.entry, true));
    b.dataset.entry = n.entry;
    buttons.push(b);
    return b;
  }

  // Core
  const core = el("div", { class: "core", "data-color": "ink" });
  core.append(nodeButton(data.core || { label: "Me", entry: "about" }));
  map.append(core);

  // Zones
  const zoneEls = {};
  Object.entries(zones).forEach(([id, z]) => {
    const box = el("div", { class: "zone", "data-zone": id, "data-color": z.color, role: "group", "aria-label": z.label });
    box.style.gridArea = id;
    const tab = el("div", { class: "zone-tab" });
    tab.append(el("strong", null, z.label));
    if (z.host) tab.append(el("span", null, z.host));
    const nodes = el("div", { class: "zone-nodes" });
    (data.nodes || []).filter((n) => n.zone === id).forEach((n) => nodes.append(nodeButton(n)));
    box.append(tab, nodes);
    map.append(box);
    zoneEls[id] = box;
  });

  // Panel
  panel.id = "map-panel";
  function renderPanel(entry) {
    const color = entry.section === "about" ? "ink" : colorOf(entry);
    panel.setAttribute("data-color", color);
    const kids = [];
    const zoneLabel = entry.zone && zones[entry.zone] ? zones[entry.zone].label : "About me";
    kids.push(el("span", { class: "panel-zone" }, zoneLabel));
    kids.push(el("h3", null, entry.title));
    const tag = entry.tag || (entry.roles && entry.roles[0] ? `${entry.roles[0].title}, ${entry.roles[0].dates}` : entry.date);
    if (tag) kids.push(el("p", { class: "panel-tag" }, tag));
    if (entry.summary) kids.push(el("p", { class: "panel-summary" }, entry.summary));
    const hl = entry.highlights || (entry.did || []).slice(0, 3);
    if (hl.length) kids.push(list(hl, "panel-highlights", "Highlights"));
    const target = entry.section === "about" ? "#about" : `#entry-${entry.id}`;
    const label = entry.section === "about" ? "Read more about me" : "Read the full write-up";
    if (document.querySelector(target)) kids.push(el("a", { class: "panel-more", href: target }, label));
    panel.replaceChildren(...kids);
  }

  function select(button, entryId, fromClick) {
    const entry = entries.get(entryId);
    if (!entry) return;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    renderPanel(entry);
    if (fromClick && window.matchMedia("(max-width: 1060px)").matches) {
      const r = panel.getBoundingClientRect();
      if (r.top > window.innerHeight - 120) panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  const start = buttons.find((b) => b.dataset.entry === data.startEntry) || buttons[0];
  select(start, start.dataset.entry, false);

  // Cables
  let drawn = false;
  function drawCables() {
    const m = map.getBoundingClientRect();
    const rel = (r) => ({ l: r.left - m.left, r: r.right - m.left, t: r.top - m.top, b: r.bottom - m.top, cx: (r.left + r.right) / 2 - m.left, cy: (r.top + r.bottom) / 2 - m.top });
    const c = rel(core.getBoundingClientRect());
    const phone = window.matchMedia("(max-width: 700px)").matches;
    const paths = [];

    if (phone) {
      // A bundle of cables runs down the left edge, one per zone.
      Object.keys(zoneEls).forEach((id, i) => {
        const z = rel(zoneEls[id].getBoundingClientRect());
        const x = 3 + i * 4;
        const y = z.t + 12 + i * 2;
        paths.push({ color: zones[id].color, d: `M ${c.l} ${c.cy - 8 + i * 4} H ${x} V ${y} H ${z.l}`, end: [z.l, y] });
      });
    } else {
      const rowGapMid = (() => {
        const topZones = ["lab", "cloud"].filter((id) => zoneEls[id]).map((id) => rel(zoneEls[id].getBoundingClientRect()).b);
        const lowZones = ["work", "grc", "tools"].filter((id) => zoneEls[id]).map((id) => rel(zoneEls[id].getBoundingClientRect()).t);
        return (Math.max(c.b, ...topZones) + Math.min(...lowZones)) / 2;
      })();
      Object.keys(zoneEls).forEach((id) => {
        const z = rel(zoneEls[id].getBoundingClientRect());
        if (z.t >= c.b) { // below core: handled last
          below(z, id);
        } else if (z.r <= c.l) { // left of core
          paths.push({ color: zones[id].color, d: `M ${c.l} ${c.cy} H ${(c.l + z.r) / 2} V ${Math.min(Math.max(c.cy, z.t + 20), z.b - 20)} H ${z.r}`, end: [z.r, Math.min(Math.max(c.cy, z.t + 20), z.b - 20)] });
        } else if (z.l >= c.r) { // right of core
          paths.push({ color: zones[id].color, d: `M ${c.r} ${c.cy} H ${(c.r + z.l) / 2} V ${Math.min(Math.max(c.cy, z.t + 20), z.b - 20)} H ${z.l}`, end: [z.l, Math.min(Math.max(c.cy, z.t + 20), z.b - 20)] });
        } else {
          below(z, id);
        }
      });
      function below(z, id) { // down to a bus, across, down into the zone
        const offset = z.cx < c.cx - 5 ? -14 : z.cx > c.cx + 5 ? 14 : 0;
        const busY = rowGapMid + offset * 0.6;
        const x = z.cx < c.cx - 5 || z.cx > c.cx + 5 ? z.r - 40 : z.cx;
        paths.push({ color: zones[id].color, d: `M ${c.cx + offset} ${c.b} V ${busY} H ${x} V ${z.t}`, end: [x, z.t] });
      }
    }

    svg.replaceChildren();
    paths.forEach((p, i) => {
      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("data-color", p.color);
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", p.d);
      const dot = document.createElementNS(SVG_NS, "circle");
      dot.setAttribute("cx", p.end[0]);
      dot.setAttribute("cy", p.end[1]);
      dot.setAttribute("r", "4.5");
      g.append(path, dot);
      svg.append(g);
      if (!drawn) {
        path.style.setProperty("--len", String(Math.ceil(path.getTotalLength())));
        path.style.setProperty("--delay", `${i * 90}ms`);
      }
    });
    if (!drawn) {
      svg.classList.add("draw");
      drawn = true;
    } else {
      svg.classList.remove("draw");
    }
  }

  // Wait for fonts so the boxes have their final size before the cables animate in.
  let layoutReady = false;
  const ro = new ResizeObserver(() => { if (layoutReady) drawCables(); });
  ro.observe(map);
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  fontsReady.then(() => { layoutReady = true; drawCables(); });

  // ---------- for the curious ----------
  console.log(
    "%cRecon mode on.%c\nThere's a flag hidden on this site.\nHint: start with what the robots were told not to read.",
    "font: 700 16px sans-serif; color: #c8323c;",
    "font: 13px sans-serif;"
  );
})();
