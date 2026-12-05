// Shared A–Z page for drug groups and excipients: everything grouped under letter headings.
function renderAZ({ items, renderItem, mount, bar }) {
  const byLetter = {};
  items.sort(byName).forEach((it) => (byLetter[letterOf(it.name)] ??= []).push(it));

  document.getElementById(bar).innerHTML = letterBar({
    letters: VI_LETTERS,
    available: new Set(Object.keys(byLetter)),
    href: (l) => `#chu-${l}`,
  });

  document.getElementById(mount).innerHTML = VI_LETTERS.filter((l) => byLetter[l])
    .map((l) => `<section class="az-section" id="chu-${l}"><h2>${l}</h2><ul>${byLetter[l].map(renderItem).join("")}</ul></section>`)
    .join("");
}
