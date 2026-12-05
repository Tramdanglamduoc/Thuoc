renderAZ({
  items: [...EXCIPIENTS],
  mount: "az-list",
  bar: "letters",
  renderItem: (e) => `<li><strong>${esc(e.name)}</strong> <span>${esc(e.role)}</span></li>`,
});
