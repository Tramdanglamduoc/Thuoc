// One look per family of drug groups, so articles on the same topic share colours and illustration.
// Classes inside the SVGs: .t tint fill, .a accent fill, .w white fill, .s accent stroke (see style.css).
const THEMES = {
  "giam-dau": {
    accent: "#c4572f", tint: "#fbe6dc",
    groups: ["Giảm đau, hạ sốt", "Giảm đau opioid", "Đau nửa đầu", "Giãn cơ"],
    art: `<circle class="t" cx="170" cy="130" r="112"/>
      <rect class="w s" x="66" y="34" width="38" height="156" rx="19"/>
      <rect class="a" x="78" y="100" width="14" height="100" rx="7"/>
      <circle class="a" cx="85" cy="200" r="28"/>
      <path class="s" d="M104 62h16M104 86h16M104 110h16"/>
      <circle class="w s" cx="214" cy="98" r="46"/><path class="s" d="M176 98h76"/>
      <g transform="rotate(-32 222 196)"><rect class="w s" x="176" y="178" width="92" height="36" rx="18"/><path class="a" d="M222 180h28a16 16 0 0 1 0 32h-28z"/></g>`,
  },
  "khang-sinh": {
    accent: "#2c7d55", tint: "#dcf1e5",
    groups: ["Kháng sinh"],
    art: `<circle class="t" cx="165" cy="130" r="112"/>
      <g transform="rotate(-20 110 95)"><rect class="w s" x="62" y="72" width="96" height="44" rx="22"/><path class="s" d="M62 94c-14 0-14-18-28-18M158 94c14 0 14 18 28 18"/></g>
      <circle class="a" cx="214" cy="78" r="16"/><circle class="a" cx="244" cy="96" r="16"/><circle class="a" cx="222" cy="112" r="16"/><circle class="a" cx="252" cy="130" r="16"/>
      <g transform="rotate(25 112 196)"><rect class="w s" x="66" y="178" width="92" height="36" rx="18"/><path class="a" d="M112 180h28a16 16 0 0 1 0 32h-28z"/></g>
      <circle class="w s" cx="214" cy="196" r="30"/><path class="s" d="M196 178l36 36"/>`,
  },
  "tim-mach": {
    accent: "#bd3a48", tint: "#fadfe2",
    groups: ["Tim mạch"],
    art: `<circle class="t" cx="160" cy="130" r="112"/>
      <path class="w s" d="M160 218C64 156 68 62 126 66c20 2 32 18 34 34 2-16 14-32 34-34 58-4 62 90-34 152z"/>
      <path class="s" d="M28 140h86l14-34 20 70 18-56 12 20h114"/>`,
  },
  "chuyen-hoa": {
    accent: "#6a4bb5", tint: "#e8e1f7",
    groups: ["Đái tháo đường", "Nội tiết, tránh thai"],
    art: `<circle class="t" cx="160" cy="130" r="112"/>
      <path class="w s" d="M118 44c34 46 58 78 58 112a58 58 0 0 1-116 0c0-34 24-66 58-112z"/>
      <path class="w s" d="M232 92l34 20v40l-34 20-34-20v-40z"/>
      <path class="s" d="M232 132v40M198 152l-26 16"/>
      <circle class="a" cx="118" cy="160" r="12"/>`,
  },
  "than-kinh": {
    accent: "#3b4fae", tint: "#e0e5f8",
    groups: ["Chống trầm cảm", "Thần kinh", "An thần, giải lo âu", "Giấc ngủ", "Chống loạn thần", "Kích thích thần kinh trung ương", "Điều trị nghiện opioid"],
    art: `<circle class="t" cx="160" cy="130" r="112"/>
      <path class="s" d="M80 90L150 70L230 96L200 170L120 186L80 90M150 70L160 130L200 170M160 130L120 186M160 130L230 96M80 90L160 130"/>
      <circle class="w s" cx="80" cy="90" r="16"/><circle class="w s" cx="150" cy="70" r="13"/><circle class="w s" cx="230" cy="96" r="18"/>
      <circle class="w s" cx="200" cy="170" r="14"/><circle class="w s" cx="120" cy="186" r="16"/><circle class="a" cx="160" cy="130" r="20"/>`,
  },
  "tieu-hoa": {
    accent: "#a66a12", tint: "#f8ebd2",
    groups: ["Tiêu hoá", "Tiết niệu"],
    art: `<circle class="t" cx="160" cy="130" r="112"/>
      <path class="w s" d="M120 48v40c0 20-50 30-50 80 0 36 30 56 64 56 40 0 60-24 76-52 14-24 40-30 40-52"/>
      <circle class="a" cx="226" cy="70" r="12"/><circle class="a" cx="252" cy="104" r="8"/><circle class="a" cx="210" cy="104" r="7"/>`,
  },
  "mien-dich": {
    accent: "#16807d", tint: "#d8f0ee",
    groups: ["Miễn dịch, sinh học", "Ung thư", "Dị ứng", "Hô hấp"],
    art: `<circle class="t" cx="160" cy="130" r="112"/>
      <path class="s" d="M110 200v-60l-32-40M110 140l32-40"/><circle class="a" cx="78" cy="100" r="10"/><circle class="a" cx="142" cy="100" r="10"/>
      <path class="s" d="M222 92v-40l-22-26M222 52l22-26"/>
      <circle class="w s" cx="224" cy="164" r="42"/><circle class="a" cx="224" cy="164" r="14"/>`,
  },
};

const DEFAULT_THEME = { accent: "#1e5e9c", tint: "#d8e8f6", art: THEMES["giam-dau"].art };

const themeFor = (group) => Object.values(THEMES).find((t) => t.groups.includes(group)) || DEFAULT_THEME;
// Wide banner under the title: the family's illustration on a scattered-pill backdrop (one scene, 2–3 colours).
const PILL_SCATTER = [
  [70, 70, -30], [180, 270, 20], [330, 60, 60], [640, 290, -50], [790, 80, 15], [880, 250, -20], [520, 40, 80],
];
function themeBanner(t) {
  const pills = PILL_SCATTER.map(([x, y, r], i) =>
    `<g transform="translate(${x} ${y}) rotate(${r})"><rect class="${i % 2 ? "w s" : "w s2"}" x="-26" y="-11" width="52" height="22" rx="11"/>${i % 3 ? "" : `<path class="a" d="M0 -9h15a9 9 0 0 1 0 18h-15z"/>`}</g>`
  ).join("");
  const dots = [[260, 160], [720, 170], [420, 300], [600, 110], [120, 190], [850, 160]]
    .map(([x, y]) => `<circle class="a" cx="${x}" cy="${y}" r="5"/>`).join("");
  return `<svg class="banner-art" viewBox="0 0 960 340" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <rect class="t" width="960" height="340"/>${pills}${dots}
    <g transform="translate(334 40) scale(0.96)">${t.art.replace('class="t"', 'class="w"')}</g></svg>`;
}

// Spot illustrations floated beside a section, shared by every article.
const SPOTS = {
  "cach-dung": `<rect class="w s" x="40" y="40" width="70" height="110" rx="8"/><path class="t" d="M44 80h62v62a4 4 0 0 1-4 4H48a4 4 0 0 1-4-4z"/><path class="s" d="M40 80h70"/>
    <circle class="w s" cx="150" cy="120" r="26"/><path class="s" d="M128 120h44"/><circle class="w s" cx="150" cy="50" r="26"/><path class="s" d="M150 36v14l10 7"/>`,
  "bao-quan": `<rect class="w s" x="30" y="30" width="140" height="130" rx="10"/><path class="s" d="M30 95h140"/>
    <rect class="t" x="50" y="50" width="26" height="40" rx="5"/><rect class="w s" x="90" y="46" width="30" height="44" rx="6"/><path class="a" d="M90 60h30v12H90z"/>
    <circle class="a" cx="60" cy="130" r="12"/><rect class="w s" x="90" y="112" width="60" height="30" rx="15"/>`,
  "tac-dung-phu": `<circle class="t" cx="100" cy="95" r="70"/><path class="s" d="M20 100h40l16-40 22 80 18-50 12 10h52"/>`,
};
const spotArt = (key) => (SPOTS[key] ? `<svg class="spot" viewBox="0 0 200 190" aria-hidden="true">${SPOTS[key]}</svg>` : "");
