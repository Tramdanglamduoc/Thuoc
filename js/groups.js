const groups = Object.values(
  DRUGS.reduce((acc, d) => {
    (acc[d.group] ??= { name: d.group, drugs: [] }).drugs.push(d);
    return acc;
  }, {})
);

const picked = groups.find((g) => slugify(g.name) === params.get("nhom"));

if (picked) {
  document.title = `${picked.name} — Thuốc`;
  document.getElementById("az").hidden = true;
  const view = document.getElementById("group-view");
  view.hidden = false;
  view.innerHTML = `
    <nav class="crumbs"><a href="index.html">Trang chủ</a> › <a href="nhom-thuoc.html">Nhóm thuốc</a> › ${esc(picked.name)}</nav>
    <h1>${esc(picked.name)}</h1>
    <p class="muted">${picked.drugs.length} thuốc trong nhóm này.</p>
    <ul class="drug-grid">${picked.drugs.sort(byName).map(drugCard).join("")}</ul>`;
} else {
  renderAZ({
    items: groups,
    mount: "az-list",
    bar: "letters",
    renderItem: (g) => `<li><a href="${groupUrl(g.name)}">${esc(g.name)}</a> <span>${g.drugs.length} thuốc</span></li>`,
  });
}
