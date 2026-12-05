const id = params.get("id");
const drug = DRUGS.find((d) => slugify(d.name) === id);
const root = document.getElementById("drug");

const linkify = (s) => s.replace(/https:\/\/[^\s<]+/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);

function block(item) {
  if (Array.isArray(item)) return `<ul>${item.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>`;
  return `<p>${linkify(esc(item))}</p>`;
}

if (!drug) {
  root.innerHTML = `<h1>Không tìm thấy thuốc</h1><p>Thuốc này chưa có trong danh sách. <a href="index.html">Về trang chủ</a></p>`;
} else {
  const letter = letterOf(drug.name);
  const mono = MONOGRAPHS[id];
  document.title = `${drug.name} — Thuốc`;

  const sections = mono ? SECTIONS.filter(([key]) => mono[key]) : [];
  const toc = sections.map(([key, t]) => `<li><a href="#${key}">${t}</a></li>`).join("");
  const body = mono
    ? sections
        .map(([key, t]) => `<section id="${key}" class="${key === "canh-bao" ? "warning" : ""}"><h2>${t}</h2>${mono[key].map(block).join("")}</section>`)
        .join("")
    : `<div class="pending"><h2>Nội dung đang được cập nhật</h2><p>Thông tin chi tiết về ${esc(drug.name)} sẽ sớm có. Trong lúc chờ, hãy đọc kỹ tờ hướng dẫn sử dụng đi kèm thuốc và hỏi bác sĩ hoặc dược sĩ.</p></div>`;

  root.innerHTML = `
    <nav class="crumbs"><a href="index.html">Trang chủ</a> › <a href="danh-sach.html?chu=${letter.toLowerCase()}">Thuốc: ${letter}</a> › ${esc(drug.name)}</nav>
    <header class="drug-head">
      <h1>${esc(drug.name)}</h1>
      <p class="generic">Hoạt chất: <strong>${esc(drug.generic)}</strong></p>
      <a class="tag" href="${groupUrl(drug.group)}">${esc(drug.group)}</a>
    </header>
    <div class="mono ${mono ? "" : "no-toc"}">
      ${mono ? `<aside class="toc"><p>Nội dung</p><ol>${toc}</ol></aside>` : ""}
      <article>${body}</article>
    </div>`;
}
