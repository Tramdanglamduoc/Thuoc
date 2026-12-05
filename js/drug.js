const id = params.get("id");
const drug = DRUGS.find((d) => slugify(d.name) === id);
const root = document.getElementById("drug");

function block(item) {
  if (Array.isArray(item)) return `<ul>${item.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>`;
  return `<p>${esc(item)}</p>`;
}

// "2026-12-05" -> "5/12/2026" (parsed by hand so the time zone can't shift the day)
function viDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}/${m}/${y}`;
}

function sourceItem(s) {
  const pub = s.publisher ? ` <span class="muted">— ${esc(s.publisher)}</span>` : "";
  return `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>${pub}</li>`;
}

if (!drug) {
  root.innerHTML = `<h1>Không tìm thấy thuốc</h1><p>Thuốc này chưa có trong danh sách. <a href="index.html">Về trang chủ</a></p>`;
} else {
  const letter = letterOf(drug.name);
  const mono = MONOGRAPHS[id];
  document.title = `${drug.name} — Thuốc`;

  const sections = mono ? SECTIONS.filter(([key]) => mono[key]) : [];
  const sources = mono?.sources?.length ? mono.sources : null;
  const reviewed = mono?.reviewed
    ? `<p class="reviewed">Cập nhật lần cuối: <time datetime="${esc(mono.reviewed)}">${viDate(mono.reviewed)}</time></p>`
    : "";
  const toc =
    sections.map(([key, t]) => `<li><a href="#${key}">${t}</a></li>`).join("") +
    (sources ? `<li><a href="#nguon">Nguồn tham khảo</a></li>` : "");
  const sourcesSection = sources
    ? `<section id="nguon" class="sources"><h2>Nguồn tham khảo</h2><ol>${sources.map(sourceItem).join("")}</ol>${reviewed}</section>`
    : "";
  const body = mono
    ? sections
        .map(([key, t]) => `<section id="${key}" class="${key === "canh-bao" ? "warning" : ""}"><h2>${t}</h2>${mono[key].map(block).join("")}</section>`)
        .join("") + sourcesSection
    : `<div class="pending"><h2>Nội dung đang được cập nhật</h2><p>Thông tin chi tiết về ${esc(drug.name)} sẽ sớm có. Trong lúc chờ, hãy đọc kỹ tờ hướng dẫn sử dụng đi kèm thuốc và hỏi bác sĩ hoặc dược sĩ.</p></div>`;

  root.innerHTML = `
    <nav class="crumbs"><a href="index.html">Trang chủ</a> › <a href="danh-sach.html?chu=${letter.toLowerCase()}">Thuốc: ${letter}</a> › ${esc(drug.name)}</nav>
    <header class="drug-head">
      <h1>${esc(drug.name)}</h1>
      <p class="generic">Hoạt chất: <strong>${esc(drug.generic)}</strong></p>
      ${drug.brands ? `<p class="generic">Biệt dược tại Việt Nam: ${drug.brands.map(esc).join(", ")}</p>` : ""}
      <a class="tag" href="${groupUrl(drug.group)}">${esc(drug.group)}</a>
      ${reviewed}
    </header>
    <div class="mono ${mono ? "" : "no-toc"}">
      ${mono ? `<aside class="toc"><p>Nội dung</p><ol>${toc}</ol></aside>` : ""}
      <article>${body}</article>
    </div>`;
}
