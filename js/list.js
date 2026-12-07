const available = new Set(DRUGS.map((d) => letterOf(d.name)));
const raw = (params.get("chu") || "a").toUpperCase();
const letter = DRUG_LETTERS.includes(raw) ? raw : "A";
const label = letter === "0-9" ? "0–9" : letter;

document.title = `Thuốc: ${label} — Thuốc`;
document.getElementById("crumb-letter").textContent = label;
document.getElementById("heading").textContent = `Thuốc: ${label}`;

document.getElementById("letters").innerHTML = letterBar({
  letters: DRUG_LETTERS,
  available,
  active: letter,
  href: (l) => `danh-sach.html?chu=${l.toLowerCase()}`,
  first: { label: "Phổ biến", href: "index.html#tra-cuu" },
});

const list = DRUGS.filter((d) => letterOf(d.name) === letter).sort(byName);
document.getElementById("intro").textContent = `${list.length} thuốc bắt đầu bằng chữ “${label}”.`;
document.getElementById("drug-list").innerHTML = list
  .map((d) => {
    // the generic is worth showing only when it differs from the name (brand names, combinations)
    const gen = d.generic.toLowerCase() === d.name.toLowerCase() ? "" : `${esc(d.generic)} · `;
    return `<li><a href="${drugUrl(d)}">${esc(d.name)}</a> <span>${gen}<a href="${groupUrl(d.group)}">${esc(d.group)}</a></span></li>`;
  })
  .join("");
document.getElementById("empty").hidden = list.length > 0;
