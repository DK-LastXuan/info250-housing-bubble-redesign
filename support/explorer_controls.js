// Python controller SHA-256: 295c697521bbbfda8b093edcbf21fb85ac519ce50cce6054c067131d57d6c265
function mount_explorer() {
  const doc = window.document;
  const cities = window.JSON.parse(doc.getElementById("city-data").textContent);
  const stage = doc.getElementById("stage");
  const svg = doc.querySelector("#stage svg");
  const parts = Array.prototype.slice.call(svg.querySelectorAll('[id^="city-"]'));
  const tiers = Array.prototype.slice.call(doc.querySelectorAll(".tier-btn"));
  const chooser = doc.getElementById("city-select");
  const back = doc.getElementById("back");
  const forward = doc.getElementById("next");
  const play = doc.getElementById("play");
  const reset = doc.getElementById("reset");
  const jumpMaps = doc.getElementById("jump-maps");
  const status = doc.getElementById("status");
  const position = doc.getElementById("ordinal");
  const hint = status.textContent;
  const state = { index: -1, tier: "ALL", clock: null, hover: "" };
  const byKey = {};
  for (let i = 0; i < cities.length; i += 1) {
    byKey[cities[i].key] = i;
  }
  for (const part of parts) {
    part.classList.add("city-part");
  }
  function chip(tag, content, classname, color) {
    const el = doc.createElement(tag);
    el.textContent = content;
    el.className = classname;
    if (color) el.style.background = color;
    status.appendChild(el);
  }
  function stopTour() {
    if (state.clock !== null) {
      window.clearInterval(state.clock);
      state.clock = null;
    }
    play.setAttribute("aria-pressed", "false");
    doc.getElementById("play-icon").textContent = "▶";
    doc.getElementById("play-label").textContent = "Play tour";
  }
  function render() {
    const i = state.index;
    const hasCity = i >= 0;
    const hasTier = state.tier !== "ALL" && !hasCity;
    const key = hasCity ? cities[i].key : "";
    svg.classList.toggle("dimmed", hasCity || hasTier);
    svg.classList.toggle("mode-city", hasCity);
    svg.classList.toggle("mode-tier", hasTier);
    for (const part of parts) {
      const show = (hasCity && part.dataset.city === key) || (hasTier && part.dataset.risk === state.tier);
      part.classList.toggle("highlighted", show);
    }
    for (const tier of tiers) {
      const on = !hasCity && tier.dataset.tier === state.tier;
      tier.classList.toggle("active", on);
      tier.setAttribute("aria-pressed", on ? "true" : "false");
    }
    chooser.value = key;
    position.textContent = (hasCity ? String(i + 1) : "—") + " / " + String(cities.length);
    back.disabled = hasCity && i === 0;
    forward.disabled = hasCity && i === cities.length - 1;
    reset.disabled = !hasCity && !hasTier;
    status.textContent = "";
    if (hasCity) {
      const c = cities[i];
      chip("span", "", "swatch", c.color);
      chip("strong", "#" + String(c.rank) + " " + c.name, "", "");
      chip("span", "(" + c.area + ")", "", "");
      chip("span", "·", "sep", "");
      chip("strong", c.score, "", "");
      chip("span", "index points", "", "");
      chip("span", "·", "sep", "");
      chip("span", c.risk + " (" + c.band + ")", "", "");
      if (c.tie) {
        chip("span", "·", "sep", "");
        chip("span", c.tie, "", "");
      }
      if (c.note) {
        chip("span", "·", "sep", "");
        chip("span", c.note, "note", "");
      }
    } else if (hasTier) {
      const members = cities.filter((c) => c.risk === state.tier);
      const c = members[0];
      const names = members.map((m) => m.name + " (" + m.score + ")");
      chip("span", "", "swatch", c.color);
      chip("span", c.risk + " (" + c.band + "): " + String(members.length) + " cities — " + names.join(", "), "", "");
    } else {
      status.textContent = hint;
    }
  }
  function choose(i) {
    stopTour();
    state.tier = "ALL";
    state.index = i;
    render();
  }
  function clear() {
    stopTour();
    state.index = -1;
    state.tier = "ALL";
    render();
  }
  function chooseTier(ev) {
    stopTour();
    const picked = ev.currentTarget.dataset.tier;
    state.index = -1;
    state.tier = (state.tier === picked && picked !== "ALL") ? "ALL" : picked;
    render();
  }
  function dropdown() {
    if (chooser.value) choose(byKey[chooser.value]);
    else clear();
  }
  function mapClick(ev) {
    const part = ev.target.closest("[data-city]");
    if (part) {
      const i = byKey[part.dataset.city];
      choose(state.index === i ? -1 : i);
    } else if (state.index >= 0 || state.tier !== "ALL") {
      clear();
    }
  }
  function hover(key) {
    if (key !== state.hover) {
      state.hover = key;
      for (const part of parts) {
        part.classList.toggle("hovered", part.dataset.city === key);
      }
    }
  }
  function over(ev) {
    const target = ev.target.closest("[data-city]");
    hover(target ? target.dataset.city : "");
  }
  function previous() {
    if (state.index < 0) choose(cities.length - 1);
    else if (state.index > 0) choose(state.index - 1);
  }
  function after() {
    if (state.index < cities.length - 1) choose(state.index + 1);
  }
  function tick() {
    if (state.index < cities.length - 1) {
      state.index += 1;
      render();
    } else {
      stopTour();
    }
  }
  function togglePlay() {
    if (state.clock !== null) {
      stopTour();
      return;
    }
    state.tier = "ALL";
    state.index = state.index >= cities.length - 1 ? 0 : state.index + 1;
    render();
    play.setAttribute("aria-pressed", "true");
    doc.getElementById("play-icon").textContent = "❚❚";
    doc.getElementById("play-label").textContent = "Pause";
    state.clock = window.setInterval(tick, 2200);
  }
  function toggleMapsScroll() {
    if (!stage) return;
    const maxScroll = stage.scrollWidth - stage.clientWidth;
    if (maxScroll <= 0) return;
    if (stage.scrollLeft < maxScroll * 0.45) {
      stage.scrollLeft = Math.round(maxScroll);
      jumpMaps.textContent = "← View ranking";
    } else {
      stage.scrollLeft = 0;
      jumpMaps.textContent = "View maps →";
    }
  }
  function keyboard(ev) {
    if (ev.key === "Escape") {
      clear();
    } else if (!(ev.altKey || ev.ctrlKey || ev.metaKey || ev.target.closest("select,input,textarea"))) {
      if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        back.click();
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        forward.click();
      }
    }
  }
  function visibility() {
    if (doc.hidden) stopTour();
  }
  for (const tier of tiers) tier.addEventListener("click", chooseTier);
  chooser.addEventListener("change", dropdown);
  back.addEventListener("click", previous);
  forward.addEventListener("click", after);
  reset.addEventListener("click", clear);
  play.addEventListener("click", togglePlay);
  if (jumpMaps) jumpMaps.addEventListener("click", toggleMapsScroll);
  svg.addEventListener("click", mapClick);
  svg.addEventListener("pointerover", over);
  svg.addEventListener("pointerleave", () => hover(""));
  doc.addEventListener("keydown", keyboard);
  doc.addEventListener("visibilitychange", visibility);
  render();
}
