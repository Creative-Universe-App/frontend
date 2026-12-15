// Browser diagnostic only. Pass this complete function to DevTools; do not import into the app.
function componentGuide(request = {}, ...elements) {
  const key = Symbol.for("creative-universe.frontend-devtools.component-guide.v1");
  const colors = { margin: "#F59E0B", padding: "#22C55E", children: "#3B82F6" };
  const action = request.action || "show";
  if (!["show", "add", "refresh", "clear"].includes(action)) throw new Error("Unsupported guide action");
  if (action === "clear") {
    window[key]?.dispose();
    return { action, activeTargets: 0 };
  }
  const unique = (root, selector) => {
    if (typeof selector !== "string" || !selector.trim()) return null;
    const matches = root.querySelectorAll(selector);
    return matches.length === 1 ? matches[0] : null;
  };
  const isElement = el => el instanceof Element && el.ownerDocument === document;
  let record;
  if (action === "show" || action === "add") {
    const selector = request.selector || null;
    const target = elements[0] || unique(document, selector);
    if (!isElement(target) || !target.isConnected) throw new Error("Target must be a current UID or unique verified selector");
    if (selector && unique(document, selector) !== target) throw new Error("Selector does not uniquely match target");
    const childSelectors = request.childSelectors ?? null;
    const children = elements.slice(1);
    if (childSelectors !== null && (!Array.isArray(childSelectors) ||
        childSelectors.some(sel => typeof sel !== "string" || !unique(target, sel)))) {
      throw new Error("Child selectors must uniquely resolve within the target");
    }
    if (children.some(el => !isElement(el) || el === target || !target.contains(el))) {
      throw new Error("Child UIDs must belong to target");
    }
    if (childSelectors !== null && children.length) throw new Error("Use child selectors or child UIDs, not both");
    const opts = request.options || {};
    record = { target, selector, childSelectors, children, options: {
      margin: opts.margin !== false, padding: opts.padding !== false,
      children: opts.children !== false, labels: opts.labels === true,
      measurements: opts.measurements === true
    }, childMode: childSelectors !== null || children.length ? "mapped" : "DOM direct children" };
  }
  if (action === "refresh" && !window[key]) return { action, activeTargets: 0 };

  if (!window[key]) {
    const host = document.createElement("div");
    host.setAttribute("data-cu-component-guide", "v1");
    host.setAttribute("aria-hidden", "true");
    host.inert = true;
    const props = {
      all: "initial", position: "fixed", inset: "0", display: "block",
      margin: "0", padding: "0", border: "0", overflow: "hidden",
      "pointer-events": "none", "z-index": "2147483647", contain: "strict"
    };
    for (const [name, value] of Object.entries(props)) host.style.setProperty(name, value, "important");
    const shadow = host.attachShadow({ mode: "closed" });
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.style.cssText = "display:block;overflow:hidden;pointer-events:none";
    shadow.append(svg);
    document.documentElement.append(host);
    const state = { records: [], frame: 0, last: -Infinity, url: location.href };
    const px = value => /^-?(?:\d+\.?\d*|\.\d+)px$/.test(value) ? parseFloat(value) : null;
    const box = el => {
      const cs = getComputedStyle(el), rect = el.getBoundingClientRect();
      return cs.visibility === "visible" && cs.display !== "none" &&
        el.getClientRects().length && rect.width > 0 && rect.height > 0 ? { cs, rect } : null;
    };
    const transformed = el => {
      for (let e = el; e; e = e.parentElement) {
        const cs = getComputedStyle(e);
        if (cs.transform !== "none" || (cs.translate && cs.translate !== "none") ||
            (cs.rotate && cs.rotate !== "none") || (cs.scale && cs.scale !== "none") ||
            (cs.zoom && !["1", "normal"].includes(cs.zoom))) return true;
      }
      return false;
    };
    const render = () => {
      svg.replaceChildren();
      const warnings = [], counts = { margin: 0, padding: 0, children: 0 };
      let visibleTargets = 0;
      const draw = (kind, tag, attrs) => {
        const node = document.createElementNS(ns, tag);
        for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, String(value));
        if (tag !== "text") {
          node.setAttribute("fill", "none");
          node.setAttribute("stroke", colors[kind]);
          node.setAttribute("stroke-width", "1");
          node.setAttribute("stroke-dasharray", "4 3");
          node.setAttribute("vector-effect", "non-scaling-stroke");
          counts[kind]++;
        }
        svg.append(node);
        return node;
      };
      const label = (kind, x, y, text) => {
        const node = draw(kind, "text", {
          x: Math.max(3, Math.min(innerWidth - 3, x)),
          y: Math.max(12, Math.min(innerHeight - 3, y)),
          fill: colors[kind], stroke: "#111827", "stroke-width": 2.5,
          "paint-order": "stroke", "font-size": 11, "font-family": "monospace"
        });
        node.textContent = text;
      };
      const sides = (kind, bounds, values, options) => {
        const [l, t, r, b] = bounds;
        if (![l, t, r, b].every(Number.isFinite) || l > r || t > b) {
          warnings.push("Invalid " + kind + " bounds omitted"); return;
        }
        const lines = [[l,t,r,t], [r,t,r,b], [l,b,r,b], [l,t,l,b]];
        ["top","right","bottom","left"].forEach((side, i) => {
          if (values[i] === null || values[i] === 0) return;
          const [x1,y1,x2,y2] = lines[i];
          if (x1 === x2 && y1 === y2) return;
          draw(kind, "line", { x1,y1,x2,y2 });
          if (options.measurements) label(kind, (x1+x2)/2+3, (y1+y2)/2-3,
            kind + " " + side + " " + values[i] + "px");
        });
        if (options.labels && values.some(Boolean)) label(kind, l+3,t+12,kind);
      };
      for (const entry of state.records) {
        if (!entry.target?.isConnected) entry.target = unique(document, entry.selector);
        const target = entry.target;
        if (!target) { warnings.push("Target detached; rerun show if selector cannot resolve"); continue; }
        const info = box(target);
        if (!info) { warnings.push("Target has no visible box"); continue; }
        visibleTargets++;
        const { rect, cs } = info, { options } = entry;
        const edges = ["Top","Right","Bottom","Left"];
        if ((options.margin || options.padding) &&
            (target.getClientRects().length !== 1 || cs.display === "inline" || transformed(target))) {
          warnings.push("Margin/padding skipped for fragmented, inline, transformed or zoomed target");
        } else {
          if (options.margin) {
            const m = edges.map(side => px(cs["margin"+side]));
            if (m.some(v => v === null)) warnings.push("Non-pixel margin omitted");
            if (m.some(v => v < 0)) warnings.push("Negative margin shown as inward offset");
            const [mt,mr,mb,ml] = m.map(v => v ?? 0);
            sides("margin", [rect.left-ml,rect.top-mt,rect.right+mr,rect.bottom+mb],m,options);
          }
          if (options.padding) {
            const p = edges.map(side => px(cs["padding"+side]));
            if (p.some(v => v === null)) warnings.push("Non-pixel padding omitted");
            else sides("padding", [
              rect.left+target.clientLeft+p[3], rect.top+target.clientTop+p[0],
              rect.left+target.clientLeft+target.clientWidth-p[1],
              rect.top+target.clientTop+target.clientHeight-p[2]
            ],p,options);
          }
        }
        if (options.children) {
          let children;
          if (entry.childSelectors !== null) {
            children = entry.childSelectors.map(sel => unique(target,sel)).filter(Boolean);
            if (children.length !== entry.childSelectors.length) warnings.push("Some mapped child selectors no longer resolve");
          } else if (entry.children.length) {
            children = entry.children.filter(el => el.isConnected && target.contains(el));
            if (children.length !== entry.children.length) warnings.push("Some mapped child UIDs detached; rerun show");
          } else children = Array.from(target.children);
          if (children.length > 80) warnings.push("Child guide limited to 80 roots per target");
          for (const child of [...new Set(children)].slice(0,80)) {
            const info = box(child);
            if (!info) continue;
            for (const rect of child.getClientRects()) {
              if (rect.width && rect.height) draw("children","rect",{
                x:rect.left,y:rect.top,width:rect.width,height:rect.height
              });
            }
            if (options.labels) label("children",info.rect.left+3,info.rect.top+12,
              entry.childMode === "mapped" ? "Mapped child" : child.localName);
          }
        }
      }
      return { activeTargets: state.records.length, visibleTargets, counts,
        childModes: state.records.map(entry => entry.childMode), warnings: [...new Set(warnings)] };
    };
    state.refresh = render;
    state.dispose = () => {
      cancelAnimationFrame(state.frame);
      host.remove();
      if (window[key] === state) delete window[key];
    };
    // Bounded-rate updates capture scroll, resize and HMR without app listeners or storage.
    const tick = now => {
      if (!host.isConnected || location.href !== state.url) { state.dispose(); return; }
      if (now-state.last >= 100) { state.last = now; render(); }
      state.frame = requestAnimationFrame(tick);
    };
    window[key] = state;
    state.frame = requestAnimationFrame(tick);
  }
  const state = window[key];
  if (record) {
    if (action === "show") state.records = [record];
    else {
      const index = state.records.findIndex(entry => entry.target === record.target);
      if (index >= 0) state.records[index] = record;
      else if (state.records.length < 12) state.records.push(record);
      else throw new Error("Component guide target limit reached (12)");
    }
  }
  return { action, ...state.refresh() };
}
