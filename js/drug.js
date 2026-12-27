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
  // printed books have no url
  const title = s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>` : esc(s.title);
  return `<li>${title}${pub}</li>`;
}

const firstSentence = (s) => (s.match(/^.*?[.!?](\s|$)/) || [s])[0].trim();
const words = (v) => (Array.isArray(v) ? v.map(words).reduce((a, b) => a + b, 0) : String(v).split(/\s+/).length);

function sectionBody(key, items) {
  if (key === "biet-duoc") return `<ul class="brand-list">${items.flat().map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`;
  let html = items.map(block).join("");
  // highlighter-pen effect on the single most important sentence of the page
  if (key === "canh-bao") html = html.replace(/^<p>(.*?)<\/p>/, "<p><mark>$1</mark></p>");
  // Q&A: each paragraph opens with its question, set in bold
  if (key === "hoi-nhanh") html = html.replace(/<p>(.*?\?)/g, "<p><strong>$1</strong>");
  if (key === "qua-lieu") return html + `<a class="call" href="tel:115">Gọi cấp cứu 115</a>`;
  return html;
}

function section([key, title], n, items) {
  return `
    <section id="${key}" class="sec sec-${key}">
      <p class="sec-num">${String(n).padStart(2, "0")}</p>
      <h2>${title}</h2>
      ${spotArt(key)}${sectionBody(key, items)}
    </section>`;
}

if (!drug) {
  root.innerHTML = `<div class="page"><h1>Không tìm thấy thuốc</h1><p>Thuốc này chưa có trong danh sách. <a href="index.html">Về trang chủ</a></p></div>`;
} else {
  const letter = letterOf(drug.name);
  const mono = MONOGRAPHS[id];
  const theme = themeFor(drug.group);
  document.title = `${drug.name} — Thuốc`;
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--tint", theme.tint);

  const sections = mono ? SECTIONS.filter(([key]) => mono[key]) : [];
  const sources = mono?.sources?.length ? mono.sources : null;
  const lead = mono?.["cong-dung"] ? firstSentence(mono["cong-dung"][0]) : "";
  const minutes = mono ? Math.max(1, Math.round(sections.reduce((n, [k]) => n + words(mono[k]), 0) / 200)) : 0;
  const meta = [
    mono?.reviewed && `Cập nhật <time datetime="${esc(mono.reviewed)}">${viDate(mono.reviewed)}</time>`,
    minutes && `${minutes} phút đọc`,
  ].filter(Boolean).join(" · ");

  const tocItems = [...sections, ...(sources ? [["nguon", "Nguồn tham khảo"]] : [])];
  const toc = tocItems.map(([key, t]) => `<li><a href="#${key}">${t}</a></li>`).join("");

  const body = mono
    ? sections.map((s, i) => section(s, i + 1, mono[s[0]])).join("") +
      (sources
        ? `<section id="nguon" class="sec sec-nguon"><h2>Nguồn tham khảo</h2><ol>${sources.map(sourceItem).join("")}</ol></section>`
        : "")
    : `<div class="pending"><h2>Nội dung đang được cập nhật</h2><p>Thông tin chi tiết về ${esc(drug.name)} sẽ sớm có. Trong lúc chờ, hãy đọc kỹ tờ hướng dẫn sử dụng đi kèm thuốc và hỏi bác sĩ hoặc dược sĩ.</p>${drug.mp ? `<p>Đọc trước bản tiếng Anh: <a href="https://medlineplus.gov/druginfo/meds/${drug.mp}.html" target="_blank" rel="noopener">${esc(drug.name)} trên MedlinePlus</a>.</p>` : ""}</div>`;

  const facts = [
    `Hoạt chất <strong>${esc(drug.generic)}</strong>`,
    drug.brands && `Biệt dược <strong>${drug.brands.map(esc).join(", ")}</strong>`,
  ].filter(Boolean).map((f) => `<span>${f}</span>`).join("");

  root.innerHTML = `
    <div class="progress" aria-hidden="true"><span></span></div>
    <header class="art-hero">
      <nav class="crumbs"><a href="index.html">Trang chủ</a> › <a href="danh-sach.html?chu=${letter.toLowerCase()}">Thuốc: ${letter}</a></nav>
      <a class="kicker" href="${groupUrl(drug.group)}">${esc(drug.group)}</a>
      <h1>${esc(drug.name)}</h1>
      ${lead ? `<p class="art-lead">${esc(lead)}</p>` : ""}
      <p class="art-facts">${facts}</p>
      ${meta ? `<p class="art-meta">${meta}</p>` : ""}
    </header>
    <figure class="banner">${themeBanner(theme)}</figure>
    <div class="art-body ${mono ? "" : "no-toc"}">
      ${mono ? `<details class="toc" open><summary>Trong bài này</summary><ol>${toc}</ol></details>` : ""}
      <article class="art-text">${body}</article>
    </div>`;

  // Motion: outlines draw themselves in, sections rise into view. Skipped for people who ask for less motion.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("motion");
    root.querySelectorAll(".s, .s2, .trace").forEach((el) => el.setAttribute("pathLength", "1"));
    // Checked on every scroll (not IntersectionObserver): a section the reader has reached or jumped past
    // must never stay hidden, even if the browser throttled callbacks.
    const pending = [...root.querySelectorAll(".sec")];
    const reveal = () => {
      for (let i = pending.length - 1; i >= 0; i--) {
        if (pending[i].getBoundingClientRect().top < innerHeight * 0.88) pending.splice(i, 1)[0].classList.add("in");
      }
    };
    addEventListener("scroll", reveal, { passive: true });
    reveal();
  }

  if (mono) {
    // the sections are built by this script, so the browser's own jump to #hash happened too early
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    const bar = root.querySelector(".progress span");
    const links = new Map([...root.querySelectorAll(".toc a")].map((a) => [a.hash.slice(1), a]));
    const tocBox = root.querySelector(".toc");
    if (matchMedia("(max-width: 1180px)").matches) tocBox.open = false;

    addEventListener("scroll", () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    }, { passive: true });

    // Highlight the section currently being read in the table of contents.
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.removeAttribute("aria-current"));
        links.get(e.target.id)?.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    root.querySelectorAll(".sec").forEach((s) => io.observe(s));
  }
}
