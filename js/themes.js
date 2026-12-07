// One look per family of drug groups, so articles on the same topic share colours and illustration.
// Classes inside the SVGs (see style.css):
//   colour: .t tint fill, .a accent fill, .w white fill, .s accent stroke, .f faint stroke
//   motion: .float bob, .beat heartbeat, .trace a pulse running along a line, .rise level going up and down,
//           .glow soft pulse, .spin slow turn, .wiggle sway. Animated shapes never carry their own
//           transform attribute (CSS would replace it), so position them with a wrapping <g>.
const THEMES = {
  "giam-dau": {
    accent: "#c4572f", tint: "#fbe6dc",
    groups: ["Giảm đau, hạ sốt", "Giảm đau opioid", "Đau nửa đầu", "Giãn cơ"],
    art: `<circle class="t" cx="160" cy="130" r="118"/>
      <path class="f" d="M40 46q12-12 24 0t24 0M232 34q12-12 24 0t24 0"/>
      <path class="trace" d="M40 46q12-12 24 0t24 0M232 34q12-12 24 0t24 0"/>
      <rect class="w s" x="70" y="40" width="40" height="160" rx="20"/>
      <rect class="a rise" x="83" y="96" width="14" height="104" rx="7"/>
      <circle class="a" cx="90" cy="204" r="30"/>
      <path class="s" d="M110 70h16M110 96h16M110 122h16M110 148h16"/>
      <g class="float"><circle class="w s" cx="216" cy="104" r="48"/><path class="s" d="M176 104h80"/></g>
      <g transform="rotate(-32 226 204)"><g class="float" style="animation-delay:-2s"><rect class="w s" x="180" y="186" width="94" height="36" rx="18"/><path class="a" d="M227 188h29a16 16 0 0 1 0 32h-29z"/></g></g>`,
  },
  "khang-sinh": {
    accent: "#2c7d55", tint: "#dcf1e5",
    groups: ["Kháng sinh"],
    art: `<circle class="t" cx="160" cy="130" r="118"/>
      <g transform="rotate(-18 112 92)"><g class="wiggle"><rect class="w s" x="62" y="70" width="100" height="44" rx="22"/>
        <path class="s" d="M62 92c-14 0-14-18-30-18M162 92c14 0 14 18 30 18"/><circle class="a" cx="92" cy="92" r="6"/><circle class="a" cx="128" cy="88" r="5"/></g></g>
      <g class="float"><circle class="a" cx="222" cy="78" r="17"/><circle class="a" cx="252" cy="98" r="17"/><circle class="a" cx="228" cy="114" r="17"/><circle class="a" cx="258" cy="134" r="15"/></g>
      <path class="f" d="M40 214h40M50 196h30"/>
      <g transform="rotate(-12 140 204)"><g class="float" style="animation-delay:-1.5s"><rect class="w s" x="92" y="186" width="96" height="38" rx="19"/><path class="a" d="M140 188h29a17 17 0 0 1 0 34h-29z"/></g></g>
      <g class="glow"><circle class="w s" cx="236" cy="196" r="30"/><path class="s" d="M215 175l42 42"/></g>`,
  },
  "tim-mach": {
    accent: "#bd3a48", tint: "#fadfe2",
    groups: ["Tim mạch"],
    art: `<circle class="t" cx="160" cy="130" r="118"/>
      <g class="beat"><path class="w s" d="M160 222C60 158 64 60 124 64c22 2 34 18 36 36 2-18 14-34 36-36 60-4 64 94-36 158z"/>
        <path class="t" d="M104 98c4-14 16-20 26-18"/></g>
      <path class="f" d="M20 144h92l14-36 20 74 18-60 12 22h124"/>
      <path class="trace" d="M20 144h92l14-36 20 74 18-60 12 22h124"/>
      <g class="float"><path class="a" d="M262 54c8 10 12 16 12 22a12 12 0 0 1-24 0c0-6 4-12 12-22z"/></g>
      <g class="float" style="animation-delay:-2.5s"><path class="a" d="M54 196c6 8 9 12 9 17a9 9 0 0 1-18 0c0-5 3-9 9-17z"/></g>`,
  },
  "chuyen-hoa": {
    accent: "#6a4bb5", tint: "#e8e1f7",
    groups: ["Đái tháo đường", "Nội tiết, tránh thai"],
    art: `<circle class="t" cx="160" cy="130" r="118"/>
      <g class="float"><path class="w s" d="M118 40c36 48 60 80 60 116a60 60 0 0 1-120 0c0-36 24-68 60-116z"/>
        <path class="t" d="M86 166a32 32 0 0 0 30 30"/></g>
      <g transform="translate(236 132)"><g class="spin"><path class="w s" d="M0-40l35 20v40L0 40-35 20v-40z"/><circle class="a" cx="0" cy="0" r="9"/></g></g>
      <g class="glow"><circle class="a" cx="250" cy="58" r="8"/></g><g class="glow" style="animation-delay:-1s"><circle class="a" cx="276" cy="210" r="6"/></g>
      <g class="glow" style="animation-delay:-2s"><circle class="a" cx="196" cy="222" r="7"/></g>`,
  },
  "than-kinh": {
    accent: "#3b4fae", tint: "#e0e5f8",
    groups: ["Chống trầm cảm", "Thần kinh", "An thần, giải lo âu", "Giấc ngủ", "Chống loạn thần", "Kích thích thần kinh trung ương", "Điều trị nghiện opioid"],
    art: `<circle class="t" cx="160" cy="130" r="118"/>
      <path class="f" d="M74 88L150 64L240 94L206 176L118 194L74 88M150 64L160 130L206 176M160 130L118 194M160 130L240 94M74 88L160 130"/>
      <path class="trace" d="M74 88L160 130L206 176M150 64L160 130L118 194M240 94L160 130"/>
      <circle class="w s" cx="74" cy="88" r="17"/><circle class="w s" cx="150" cy="64" r="14"/><circle class="w s" cx="240" cy="94" r="19"/>
      <circle class="w s" cx="206" cy="176" r="15"/><circle class="w s" cx="118" cy="194" r="17"/>
      <g class="glow"><circle class="a" cx="160" cy="130" r="22"/></g>`,
  },
  "tieu-hoa": {
    accent: "#a66a12", tint: "#f8ebd2",
    groups: ["Tiêu hoá", "Tiết niệu"],
    art: `<circle class="t" cx="160" cy="130" r="118"/>
      <path class="w s" d="M116 40v44c0 22-54 32-54 86 0 38 32 60 68 60 44 0 64-26 80-56 14-26 42-32 42-56"/>
      <path class="t" d="M80 170c0 26 22 40 48 40"/>
      <g class="float"><circle class="w s" cx="232" cy="64" r="13"/></g><g class="float" style="animation-delay:-1.5s"><circle class="w s" cx="262" cy="104" r="9"/></g>
      <g class="float" style="animation-delay:-3s"><circle class="w s" cx="210" cy="108" r="8"/></g>`,
  },
  "mien-dich": {
    accent: "#16807d", tint: "#d8f0ee",
    groups: ["Miễn dịch, sinh học", "Ung thư", "Dị ứng", "Hô hấp"],
    art: `<circle class="t" cx="160" cy="130" r="118"/>
      <g class="float"><path class="s" d="M104 206v-60l-32-40M104 146l32-40"/><circle class="a" cx="72" cy="106" r="11"/><circle class="a" cx="136" cy="106" r="11"/></g>
      <g class="float" style="animation-delay:-2s"><path class="s" d="M220 96V56l-22-26M220 56l22-26"/><circle class="a" cx="198" cy="30" r="8"/><circle class="a" cx="242" cy="30" r="8"/></g>
      <g class="glow"><circle class="w s" cx="226" cy="170" r="44"/><circle class="a" cx="226" cy="170" r="15"/></g>
      <circle class="a" cx="196" cy="146" r="4"/><circle class="a" cx="254" cy="196" r="5"/>`,
  },
};

const DEFAULT_THEME = { accent: "#1e5e9c", tint: "#d8e8f6", art: THEMES["giam-dau"].art };

const themeFor = (group) => Object.values(THEMES).find((t) => t.groups.includes(group)) || DEFAULT_THEME;

// Wide banner under the title: the family's illustration on a backdrop of drifting pills (one scene, 2–3 colours).
const PILL_SCATTER = [
  [70, 70, -30], [180, 270, 20], [330, 60, 60], [640, 290, -50], [790, 80, 15], [880, 250, -20], [520, 300, 80], [90, 250, 40],
];
function themeBanner(t) {
  const pills = PILL_SCATTER.map(([x, y, r], i) =>
    `<g transform="translate(${x} ${y}) rotate(${r})"><g class="float" style="animation-delay:${-i * 0.9}s">` +
    `<rect class="${i % 2 ? "w s" : "w s2"}" x="-26" y="-11" width="52" height="22" rx="11"/>` +
    `${i % 3 ? "" : `<path class="a" d="M0 -9h15a9 9 0 0 1 0 18h-15z"/>`}</g></g>`
  ).join("");
  const dots = [[260, 160], [720, 170], [420, 300], [600, 110], [140, 160], [850, 160], [700, 40]]
    .map(([x, y], i) => `<g class="glow" style="animation-delay:${-i * 0.7}s"><circle class="a" cx="${x}" cy="${y}" r="5"/></g>`).join("");
  return `<svg class="banner-art" viewBox="0 0 960 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect class="t" width="960" height="340"/>${pills}${dots}
    <g transform="translate(330 34) scale(0.98)">${t.art.replace('class="t"', 'class="w"')}</g></svg>`;
}

// Spot illustrations floated beside a section, shared by every article. They draw themselves in when read.
const SPOTS = {
  "cach-dung": `<circle class="t" cx="100" cy="98" r="80"/>
    <rect class="w s" x="44" y="40" width="70" height="112" rx="8"/><path class="t" d="M48 82h62v64a4 4 0 0 1-4 4H52a4 4 0 0 1-4-4z"/><path class="s" d="M44 82h70"/>
    <g class="float"><circle class="w s" cx="150" cy="124" r="24"/><path class="s" d="M130 124h40"/></g>
    <circle class="w s" cx="150" cy="54" r="24"/><path class="s" d="M150 40v14l10 7"/>`,
  "bao-quan": `<circle class="t" cx="100" cy="98" r="80"/>
    <rect class="w s" x="36" y="40" width="128" height="118" rx="10"/><path class="s" d="M36 100h128"/>
    <rect class="a" x="54" y="58" width="24" height="36" rx="5"/><rect class="w s" x="92" y="54" width="30" height="40" rx="6"/>
    <circle class="a" cx="64" cy="130" r="12"/><rect class="w s" x="94" y="116" width="56" height="28" rx="14"/>`,
  "tac-dung-phu": `<circle class="t" cx="100" cy="98" r="80"/>
    <path class="f" d="M16 100h44l16-40 22 80 18-50 12 10h56"/><path class="trace" d="M16 100h44l16-40 22 80 18-50 12 10h56"/>`,
};
const spotArt = (key) => (SPOTS[key] ? `<svg class="spot" viewBox="0 0 200 196" aria-hidden="true">${SPOTS[key]}</svg>` : "");
