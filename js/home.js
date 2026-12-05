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

  title.textContent = q ? `Kết quả cho “${query}” (${list.length})` : "Thuốc phổ biến";
  grid.innerHTML = list.sort(byName).map(drugCard).join("");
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
