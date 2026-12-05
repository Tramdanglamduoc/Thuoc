const state = { letter: null, group: null, query: "" };

const grid = document.getElementById("drug-grid");
const lettersEl = document.getElementById("letters");
const countEl = document.getElementById("count");
const emptyEl = document.getElementById("empty");
const filterEl = document.getElementById("active-filter");

const normalize = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
const firstChar = (name) => (/^\d/.test(name) ? "0-9" : name[0].toUpperCase());

function renderLetters() {
  const available = new Set(DRUGS.map((d) => firstChar(d.name)));
  const keys = ["Tất cả", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "0-9"];

  lettersEl.innerHTML = keys
    .map((k) => {
      const value = k === "Tất cả" ? "" : k;
      const disabled = value && !available.has(value) ? "disabled" : "";
      const active = (state.letter || "") === value ? "active" : "";
      return `<button class="${active} ${k === "Tất cả" ? "all" : ""}" data-letter="${value}" ${disabled}>${k === "0-9" ? "0–9" : k}</button>`;
    })
    .join("");
}

function matches(d) {
  if (state.letter && firstChar(d.name) !== state.letter) return false;
  if (state.group && d.group !== state.group) return false;
  if (state.query) {
    const q = normalize(state.query);
    return normalize(d.name).includes(q) || normalize(d.generic).includes(q);
  }
  return true;
}

function renderDrugs() {
  const list = DRUGS.filter(matches);

  grid.innerHTML = list
    .map(
      (d) => `
      <li class="drug">
        <span class="drug-name">${d.name}</span>
        <span class="drug-generic">${d.generic}</span>
        <button class="tag" data-group="${d.group}">${d.group}</button>
      </li>`
    )
    .join("");

  countEl.textContent = `${list.length} / ${DRUGS.length} thuốc`;
  emptyEl.hidden = list.length > 0;

  filterEl.hidden = !state.group;
  if (state.group) {
    filterEl.innerHTML = `Đang lọc theo nhóm: <strong>${state.group}</strong> <button data-clear>Bỏ lọc ✕</button>`;
  }
}

function renderGroups() {
  const counts = DRUGS.reduce((acc, d) => ((acc[d.group] = (acc[d.group] || 0) + 1), acc), {});
  const sorted = Object.entries(counts).sort((a, b) => a[0].localeCompare(b[0], "vi"));

  document.getElementById("groups").innerHTML = sorted
    .map(([g, n]) => `<button class="group" data-group="${g}"><span>${g}</span><small>${n} thuốc</small></button>`)
    .join("");
}

function renderExcipients() {
  document.getElementById("excipients").innerHTML = EXCIPIENTS.map(
    (e) => `<li><strong>${e.name}</strong><span>${e.role}</span></li>`
  ).join("");
}

function update() {
  renderLetters();
  renderDrugs();
}

function pickGroup(group) {
  state.group = group;
  state.letter = null;
  update();
  document.getElementById("tra-cuu").scrollIntoView({ behavior: "smooth" });
}

lettersEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  state.letter = btn.dataset.letter || null;
  update();
});

document.addEventListener("click", (e) => {
  const groupBtn = e.target.closest("[data-group]");
  if (groupBtn) return pickGroup(groupBtn.dataset.group);
  if (e.target.closest("[data-clear]")) {
    state.group = null;
    update();
  }
});

document.getElementById("search").addEventListener("input", (e) => {
  state.query = e.target.value.trim();
  if (state.query) state.letter = null;
  update();
  if (state.query && window.scrollY < 200) {
    document.getElementById("tra-cuu").scrollIntoView({ behavior: "smooth" });
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

update();
renderGroups();
renderExcipients();
