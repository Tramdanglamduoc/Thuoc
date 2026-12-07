// One look per family of drug groups, so articles on the same topic share colours and illustration.
// Classes inside the SVGs (see style.css):
//   colour: .t tint fill, .a accent fill, .w white fill, .s accent stroke, .f faint stroke
//   motion: .float bob, .beat heartbeat, .trace a pulse running along a line, .rise level going up and down,
//           .glow soft pulse, .spin slow turn, .wiggle sway. Animated shapes never carry their own
//           transform attribute (CSS would replace it), so position them with a wrapping <g>.
const THEMES = {
  "giam-dau": {
    accent: "#c4572f", tint: "#fbe6dc",
    groups: ["Giảm đau, hạ sốt", "Giảm đau opioid", "Đau nửa đầu", "Giãn cơ", "Cơ xương khớp"],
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
    groups: ["Kháng sinh", "Kháng virus", "Kháng nấm", "Ký sinh trùng, sốt rét"],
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
    groups: ["Tim mạch", "Máu, chống đông"],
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
    groups: ["Đái tháo đường", "Nội tiết, tránh thai", "Vitamin, khoáng chất", "Bệnh chuyển hoá", "Giảm cân"],
    art: `<circle class="t" cx="160" cy="130" r="118"/>
      <g class="float"><path class="w s" d="M118 40c36 48 60 80 60 116a60 60 0 0 1-120 0c0-36 24-68 60-116z"/>
        <path class="t" d="M86 166a32 32 0 0 0 30 30"/></g>
      <g transform="translate(236 132)"><g class="spin"><path class="w s" d="M0-40l35 20v40L0 40-35 20v-40z"/><circle class="a" cx="0" cy="0" r="9"/></g></g>
      <g class="glow"><circle class="a" cx="250" cy="58" r="8"/></g><g class="glow" style="animation-delay:-1s"><circle class="a" cx="276" cy="210" r="6"/></g>
      <g class="glow" style="animation-delay:-2s"><circle class="a" cx="196" cy="222" r="7"/></g>`,
  },
  "than-kinh": {
    accent: "#3b4fae", tint: "#e0e5f8",
    groups: ["Chống trầm cảm", "Thần kinh", "An thần, giải lo âu", "Giấc ngủ", "Chống loạn thần", "Kích thích thần kinh trung ương", "Điều trị nghiện opioid", "Cai thuốc lá", "Gây mê, gây tê"],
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
    groups: ["Miễn dịch, sinh học", "Ung thư", "Dị ứng", "Hô hấp", "Vắc xin", "Da liễu", "Mắt, tai", "Liệu pháp gen, tế bào"],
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
  // a glass of water with a capsule dropping beside it, and a small clock for "when to take it"
  "cach-dung": `<circle class="t" cx="100" cy="98" r="80"/>
    <path class="w s" d="M54 66l13 100q1 6 7 6h44q6 0 7-6l13-100z"/>
    <path class="t" d="M59 100q9-7 18 0t18 0t18 0t18 0l-7.5 64q-1 4-5 4H72q-4 0-5-4z"/>
    <path class="f" d="M68 80l8 70"/>
    <g class="float"><circle class="w s" cx="86" cy="138" r="4"/></g><g class="float" style="animation-delay:-2s"><circle class="w s" cx="108" cy="122" r="3"/></g>
    <g transform="translate(158 54) rotate(40)"><g class="float" style="animation-delay:-1s"><rect class="w s" x="-25" y="-11" width="50" height="22" rx="11"/><path class="a" d="M0 -8.5h14a8.5 8.5 0 0 1 0 17h-14z"/></g></g>
    <circle class="w s" cx="164" cy="146" r="21"/><path class="s" d="M164 134v12l8 5"/>`,
  // a medicine cabinet (cross on the door) with a bottle and a box, plus "no heat" and "no damp" signs
  "bao-quan": `<circle class="t" cx="100" cy="98" r="80"/>
    <rect class="w s" x="30" y="32" width="104" height="136" rx="10"/>
    <path class="a" d="M76 44h12v10h10v12H88v10H76V66H66V54h10z"/>
    <path class="s" d="M30 92h104M30 160h104"/>
    <rect class="a" x="48" y="104" width="22" height="10" rx="3"/><rect class="w s" x="44" y="113" width="30" height="45" rx="7"/>
    <rect class="w s" x="84" y="122" width="38" height="36" rx="5"/><path class="f" d="M92 136h22M92 146h14"/>
    <g class="glow"><circle class="w s" cx="168" cy="64" r="20"/><circle class="a" cx="168" cy="64" r="5.5"/><path class="ray" d="M168 53v3M168 72v3M157 64h3M176 64h3M160.5 56.5l2 2M173.5 69.5l2 2M175.5 56.5l-2 2M162.5 69.5l-2 2"/><path class="s" d="M154 50l28 28"/></g>
    <g class="glow" style="animation-delay:-1.3s"><circle class="w s" cx="168" cy="128" r="20"/><path class="a" d="M168 116c6 7 8 10 8 14a8 8 0 0 1-16 0c0-4 2-7 8-14z"/><path class="s" d="M154 114l28 28"/></g>`,
  // a person feeling unwell: dizzy swirl, rash dots, and an alert badge
  "tac-dung-phu": `<circle class="t" cx="100" cy="98" r="80"/>
    <path class="w s" d="M38 170c0-32 24-54 54-54s54 22 54 54z"/>
    <circle class="w s" cx="92" cy="82" r="30"/>
    <path class="s" d="M76 80q6 6 12 0M96 80q6 6 12 0M84 98q4-4 8 0t8 0"/>
    <g transform="translate(56 46)"><g class="glow"><path class="a" d="M0-8l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z"/></g></g><g transform="translate(124 38)"><g class="glow" style="animation-delay:-1.2s"><path class="a" d="M0-6l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/></g></g>
    <circle class="a" cx="72" cy="140" r="4"/><circle class="a" cx="86" cy="152" r="4"/><circle class="a" cx="106" cy="142" r="4"/><circle class="a" cx="64" cy="156" r="3.5"/>
    <g class="glow"><circle class="a" cx="152" cy="54" r="21"/><rect class="w" x="149" y="40" width="6" height="18" rx="3"/><circle class="w" cx="152" cy="65" r="3.5"/></g>`,
};
const spotArt = (key) => (SPOTS[key] ? `<svg class="spot" viewBox="0 0 200 196" aria-hidden="true">${SPOTS[key]}</svg>` : "");
