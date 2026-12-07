const drugLetters = new Set(DRUGS.map((d) => letterOf(d.name)));
const grid = document.getElementById("drug-grid");
const title = document.getElementById("list-title");
const empty = document.getElementById("empty");

document.getElementById("letters").innerHTML = letterBar({
  letters: DRUG_LETTERS,
  available: drugLetters,
  href: (l) => `danh-sach.html?chu=${l.toLowerCase()}`,
  first: { label: "Phổ biến", href: "#tra-cuu", active: true },
});

function render(query = "") {
  const q = normalize(query);
  const list = q
    ? DRUGS.filter((d) => drugMatches(d, q))
    : DRUGS.filter((d) => d.popular);

  // names that start with the query first; cap the cards since the A–Z list now has ~1,800 drugs
  const starts = (d) => (normalize(d.name).startsWith(q) ? 0 : 1);
  const shown = list.sort((a, b) => starts(a) - starts(b) || byName(a, b)).slice(0, 60);
  title.textContent = q
    ? `Kết quả cho “${query}” (${list.length}${list.length > shown.length ? `, hiện ${shown.length} kết quả đầu` : ""})`
    : "Thuốc phổ biến";
  grid.innerHTML = shown.map(drugCard).join("");
  empty.hidden = list.length > 0;
}

document.getElementById("search").addEventListener("input", (e) => {
  render(e.target.value.trim());
  if (window.scrollY < 200) document.getElementById("tra-cuu").scrollIntoView({ behavior: "smooth" });
});

render();

const caption = document.getElementById("lab-caption");
const defaultCaption = caption.textContent;
document.querySelectorAll(".station").forEach((s) => {
  const show = () => (caption.textContent = s.dataset.desc);
  const hide = () => (caption.textContent = defaultCaption);
  s.addEventListener("mouseenter", show);
  s.addEventListener("focus", show);
  s.addEventListener("mouseleave", hide);
  s.addEventListener("blur", hide);
});
