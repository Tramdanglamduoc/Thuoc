// Excipient article page (ta-duoc-chi-tiet.html?id=slug). Same layout as the drug article, simpler content.
const EXC_SECTIONS = [
  ["la-gi", "Đây là chất gì?"],
  ["vai-tro", "Có trong thuốc để làm gì?"],
  ["thuoc-nao", "Thường gặp ở đâu?"],
  ["an-toan", "Có an toàn không?"],
  ["luu-y", "Ai cần để ý?"],
  ["hoi-nhanh", "Hỏi nhanh"],
];
const HANDBOOK = "Handbook of Pharmaceutical Excipients, ấn bản 6 (Rowe, Sheskey, Quinn; Pharmaceutical Press, 2009)";
const VN_BOOK = "Hoàng Ngọc Hùng, Vũ Chu Hùng. Tá dược và chất phụ gia dùng trong dược phẩm, mỹ phẩm và thực phẩm. NXB Y học, 2021";

const exId = params.get("id");
const ex = EXCIPIENTS.find((e) => slugify(e.name) === exId);
const art = ex && EXCIPIENT_ARTICLES[exId];
const exRoot = document.getElementById("excipient");

const para = (item) =>
  Array.isArray(item) ? `<ul>${item.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>` : `<p>${esc(item)}</p>`;
const countWords = (v) => (Array.isArray(v) ? v.map(countWords).reduce((a, b) => a + b, 0) : String(v).split(/\s+/).length);

if (!ex) {
  exRoot.innerHTML = `<div class="page"><h1>Không tìm thấy tá dược</h1><p>Tá dược này chưa có trong danh sách. <a href="ta-duoc.html">Xem danh sách tá dược</a></p></div>`;
} else {
  const letter = letterOf(ex.name);
  document.title = `${ex.name} — Tá dược — Thuốc`;
  exRoot.style.setProperty("--accent", DEFAULT_THEME.accent);
  exRoot.style.setProperty("--tint", DEFAULT_THEME.tint);

  const sections = art ? EXC_SECTIONS.filter(([k]) => art[k]) : [];
  const lead = art ? (art["la-gi"][0].match(/^.*?[.!?](\s|$)/) || [art["la-gi"][0]])[0].trim() : "";
  const minutes = art ? Math.max(1, Math.round(sections.reduce((n, [k]) => n + countWords(art[k]), 0) / 200)) : 0;
  const body = art
    ? sections.map(([k, title], i) => {
        let html = art[k].map(para).join("");
        if (k === "hoi-nhanh") html = html.replace(/<p>(.*?\?)/g, "<p><strong>$1</strong>");
        return `<section id="${k}" class="sec sec-${k}"><p class="sec-num">${String(i + 1).padStart(2, "0")}</p><h2>${title}</h2>${html}</section>`;
      }).join("") +
      `<section id="nguon" class="sec sec-nguon"><h2>Nguồn tham khảo</h2><ol><li>${HANDBOOK}, chuyên luận “${esc(ex.en)}”${art.page ? `, tr. ${art.page}` : ""}.</li>${art.vnPage ? `<li>${VN_BOOK}, tr. ${art.vnPage}.</li>` : ""}</ol></section>`
    : `<div class="pending"><h2>Nội dung đang được cập nhật</h2><p>Bài viết về ${esc(ex.name)} sẽ sớm có.</p></div>`;
  const toc = [...sections, ...(art ? [["nguon", "Nguồn tham khảo"]] : [])].map(([k, t]) => `<li><a href="#${k}">${t}</a></li>`).join("");

  exRoot.innerHTML = `
    <div class="progress" aria-hidden="true"><span></span></div>
    <header class="art-hero">
      <nav class="crumbs"><a href="index.html">Trang chủ</a> › <a href="ta-duoc.html#chu-${letter}">Tá dược: ${letter}</a></nav>
      <a class="kicker" href="ta-duoc.html">${esc(ex.role)}</a>
      <h1>${esc(ex.name)}</h1>
      ${lead ? `<p class="art-lead">${esc(lead)}</p>` : ""}
      ${ex.en && ex.en.toLowerCase() !== ex.name.toLowerCase() ? `<p class="art-facts"><span>Tên tiếng Anh <strong>${esc(ex.en)}</strong></span></p>` : ""}
      ${minutes ? `<p class="art-meta">${minutes} phút đọc</p>` : ""}
    </header>
    <figure class="banner">${themeBanner(DEFAULT_THEME)}</figure>
    <div class="art-body ${art ? "" : "no-toc"}">
      ${art ? `<details class="toc" open><summary>Trong bài này</summary><ol>${toc}</ol></details>` : ""}
      <article class="art-text">${body}</article>
    </div>`;

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    exRoot.classList.add("motion");
    exRoot.querySelectorAll(".s, .s2, .trace").forEach((el) => el.setAttribute("pathLength", "1"));
    const pending = [...exRoot.querySelectorAll(".sec")];
    const reveal = () => {
      for (let i = pending.length - 1; i >= 0; i--) {
        if (pending[i].getBoundingClientRect().top < innerHeight * 0.88) pending.splice(i, 1)[0].classList.add("in");
      }
    };
    addEventListener("scroll", reveal, { passive: true });
    reveal();
  }
  if (art) {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    if (matchMedia("(max-width: 1180px)").matches) exRoot.querySelector(".toc").open = false;
    const bar = exRoot.querySelector(".progress span");
    addEventListener("scroll", () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    }, { passive: true });
  }
}
