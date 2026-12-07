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
const themeArt = (t) => `<svg class="art" viewBox="0 0 320 260" aria-hidden="true">${t.art}</svg>`;

// Small line icons for article sections (24×24, drawn with currentColor).
const SECTION_ICONS = {
  "canh-bao": "M12 3l10 18H2zM12 10v5M12 18h.01",
  "cong-dung": "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8z",
  "cach-dung": "M7 3h10l-1 18H8zM7.5 9h9",
  "cong-dung-khac": "M12 5v14M5 12h14",
  "than-trong": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
  "an-uong": "M6 3v8a2 2 0 0 0 4 0V3M8 11v10M16 3c-2 2-2 7 0 9v9",
  "quen-lieu": "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 7v5l3 2",
  "tac-dung-phu": "M3 12h4l3-7 4 14 3-7h4",
  "bao-quan": "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
  "qua-lieu": "M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z",
  "thong-tin-khac": "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zM12 11v6M12 7.5h.01",
  "biet-duoc": "M3 12V4h8l10 10-8 8zM7.5 8.5h.01",
  nguon: "M5 4h11l3 3v13H5zM9 10h6M9 14h6",
};
const sectionIcon = (key) =>
  `<svg class="sec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${SECTION_ICONS[key] || SECTION_ICONS["thong-tin-khac"]}"/></svg>`;
