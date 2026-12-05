const normalize = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
const slugify = (s) => normalize(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const byName = (a, b) => a.name.localeCompare(b.name, "vi");
const params = new URLSearchParams(location.search);

const DRUG_LETTERS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "0-9"];
const VI_LETTERS = [..."ABCD", "Đ", ..."EFGHIJKLMNOPQRSTUVWXYZ"];

function letterOf(name) {
  const c = name.trim()[0];
  if (/[đĐ]/.test(c)) return "Đ";
  if (/\d/.test(c)) return "0-9";
  return normalize(c).toUpperCase();
}

// Search text for a drug: its name, active ingredient and Vietnamese brand names.
const drugMatches = (d, q) => [d.name, d.generic, ...(d.brands || [])].some((s) => normalize(s).includes(q));

const drugUrl = (d) => `thuoc.html?id=${slugify(d.name)}`;
const groupUrl = (g) => `nhom-thuoc.html?nhom=${slugify(g)}`;

function drugCard(d) {
  return `
    <li class="drug">
      <a class="drug-name" href="${drugUrl(d)}">${esc(d.name)}</a>
      <span class="drug-generic">${esc(d.generic)}</span>
      ${d.brands ? `<span class="drug-brands">Biệt dược: ${d.brands.map(esc).join(", ")}</span>` : ""}
      <a class="tag" href="${groupUrl(d.group)}">${esc(d.group)}</a>
    </li>`;
}

// first: optional leading chip, e.g. { label: "Phổ biến", href: "index.html", active: true }
function letterBar({ letters, available, active, href, first }) {
  const chip = first
    ? `<a class="chip ${first.active ? "active" : ""}" href="${first.href}">${first.label}</a>`
    : "";
  const items = letters.map((l) => {
    const label = l === "0-9" ? "0–9" : l;
    if (!available.has(l)) return `<span class="off">${label}</span>`;
    return `<a class="${l === active ? "active" : ""}" href="${href(l)}">${label}</a>`;
  });
  return chip + items.join("");
}

document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
