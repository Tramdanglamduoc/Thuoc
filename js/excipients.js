renderAZ({
  items: [...EXCIPIENTS],
  mount: "az-list",
  bar: "letters",
  renderItem: (e) => {
    const en = e.en && e.en.toLowerCase() !== e.name.toLowerCase() ? `${esc(e.en)} · ` : "";
    return `<li><a href="ta-duoc-chi-tiet.html?id=${slugify(e.name)}"><strong>${esc(e.name)}</strong></a> <span>${en}${esc(e.role)}</span></li>`;
  },
});
