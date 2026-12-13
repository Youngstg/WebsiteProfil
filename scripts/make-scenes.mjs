import fs from "node:fs";
import path from "node:path";
import { optimize } from "svgo";

const publicDir = path.join(process.cwd(), "public");
const sceneDir = path.join(publicDir, "scenes");
const moduleDir = path.join(process.cwd(), "src", "scenes");
const artDir = path.join(publicDir, "case-art");
fs.mkdirSync(sceneDir, { recursive: true });
fs.mkdirSync(moduleDir, { recursive: true });
fs.mkdirSync(artDir, { recursive: true });

const C = {
  cream: "#FBF0DD",
  ink: "#14122B",
  yellow: "#FFD23F",
  coral: "#F08B72",
  coralDeep: "#D86A5B",
  leaf: "#5E9B72",
  leafDeep: "#3F7154",
  sky: "#BDE6F4",
  skyDeep: "#7FC4E8",
  sea: "#2E9EA8",
  seaDeep: "#0D3048",
  night: "#11162F",
  nightSoft: "#222A53",
  moon: "#FFE6A6",
  plum: "#9A6AA6",
  plumDeep: "#6E4B7C",
  olive: "#6E8C5A",
  oliveDeep: "#4E6842",
  mist: "#DCE5D8",
  warm: "#F2C078",
  white: "#FFF9EE",
};

const sceneWidth = 1000;
const sceneHeight = 1400;

function svgDoc(layers) {
  const body = ["sky", "far", "mid", "near", "fg"]
    .map((layer) => `<g id="${layer}">${layers[layer] ?? ""}</g>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${sceneWidth} ${sceneHeight}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
}

function cloud(x, y, scale, { spot = false, delay = 0 } = {}) {
  return `<g class="scene-cloud" transform="translate(${x} ${y}) scale(${scale})"${
    spot
      ? ' data-spot="cloud" tabindex="0" role="button" aria-label="Touch the cloud"'
      : ""
  } style="--delay:${delay}s">
    <path d="M0 30c-18 0-30-11-30-25S-18-18 0-18c6-19 24-30 44-30 22 0 40 13 46 32 20 0 35 12 35 29S110 30 90 30Z" fill="${C.white}"/>
    <path d="M-14 15h108" stroke="#D9E9EE" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <circle cx="18" cy="-16" r="9" fill="#EAF6FA"/>
  </g>`;
}

function bird(x, y, scale, { spot = false, delay = 0 } = {}) {
  return `<g class="scene-bird" transform="translate(${x} ${y}) scale(${scale})"${
    spot
      ? ' data-spot="birds" tabindex="0" role="button" aria-label="Touch the birds"'
      : ""
  } style="--delay:${delay}s">
    <path d="M-26 0c10-14 20-14 30 0 10-14 20-14 30 0" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function sun(x, y, r = 54, spot = false) {
  return `<g class="scene-sun" transform="translate(${x} ${y})"${
    spot
      ? ' data-spot="sun" tabindex="0" role="button" aria-label="Touch the morning sun"'
      : ""
  }>
    <circle r="${r * 2.4}" fill="${C.yellow}" opacity=".14"/>
    <circle r="${r * 1.7}" fill="${C.yellow}" opacity=".2"/>
    <circle r="${r}" fill="${C.yellow}"/>
    <circle cx="${-r * 0.3}" cy="${-r * 0.3}" r="${r * 0.55}" fill="#FFE9A8" opacity=".8"/>
  </g>`;
}

function moon(x, y, r = 46, spot = false) {
  return `<g class="scene-moon" transform="translate(${x} ${y})"${
    spot
      ? ' data-spot="moon" tabindex="0" role="button" aria-label="Touch the moon"'
      : ""
  }>
    <circle r="${r * 2.3}" fill="${C.moon}" opacity=".12"/>
    <circle r="${r}" fill="${C.moon}"/>
    <circle cx="${r * 0.35}" cy="${-r * 0.2}" r="${r * 0.82}" fill="#F7D68C" opacity=".5"/>
  </g>`;
}

function jamGadang(x, y, scale = 1, night = false, spotClock = false) {
  const wall = night ? "#F3DFB4" : "#FFF6E2";
  const wallShade = night ? "#D9BE8A" : "#EFE0C4";
  const roof = night ? "#8E4A4A" : "#B85C52";
  const roofDark = night ? "#6E3339" : "#94443F";
  const trim = night ? "#FFD98C" : "#F4C55C";
  const clockFace = night ? "#FFF3CE" : "#FFFDF7";
  const clockInk = C.ink;
  return `<g class="jam-gadang ${night ? "is-night" : ""}" transform="translate(${x} ${y}) scale(${scale})">
    <ellipse cx="0" cy="18" rx="190" ry="26" fill="${C.ink}" opacity=".12"/>
    <rect x="-150" y="-46" width="300" height="70" rx="16" fill="${wallShade}"/>
    <rect x="-118" y="-180" width="236" height="150" rx="12" fill="${wall}"/>
    <rect x="-118" y="-180" width="236" height="150" rx="12" fill="none" stroke="${trim}" stroke-width="4" opacity=".5"/>
    <rect x="-80" y="-160" width="160" height="60" rx="8" fill="${trim}" opacity=".22"/>
    <path d="M-178 -46h356l-26 -42H-152Z" fill="${roof}"/>
    <path d="M-158 -88h316l-26 -34H-132Z" fill="${roofDark}"/>
    <rect x="-96" y="-268" width="192" height="180" rx="10" fill="${wall}"/>
    <rect x="-66" y="-250" width="132" height="88" rx="8" fill="${trim}" opacity=".2"/>
    <g class="clock-hands"${spotClock ? ' data-spot="clock" tabindex="0" role="button" aria-label="Touch the Jam Gadang clock"' : ""}>
      <circle cx="0" cy="-206" r="46" fill="${clockFace}" stroke="${trim}" stroke-width="5"/>
      <circle cx="0" cy="-206" r="38" fill="none" stroke="${clockInk}" stroke-width="2" opacity=".35"/>
      <path d="M0 -206V-234" stroke="${clockInk}" stroke-width="4" stroke-linecap="round"/>
      <path d="M0 -206h18" stroke="${clockInk}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="0" cy="-206" r="4" fill="${clockInk}"/>
      <circle cx="0" cy="-248" r="5" fill="${clockInk}" opacity=".6"/>
      <circle cx="42" cy="-206" r="5" fill="${clockInk}" opacity=".6"/>
      <circle cx="0" cy="-164" r="5" fill="${clockInk}" opacity=".6"/>
      <circle cx="-42" cy="-206" r="5" fill="${clockInk}" opacity=".6"/>
    </g>
    <path d="M-176 -268h352l-30 -40H-146Z" fill="${roof}"/>
    <path d="M-146 -308h292l-28 -36H-118Z" fill="${roofDark}"/>
    <path d="M-60 -344c22 -26 98 -26 120 0 -38 -8 -82 -8 -120 0Z" fill="${roof}"/>
    <path d="M8 -350v-44" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <path d="M8 -394c24 -14 44 -2 58 -8l-4 22c-16 4-34 -2-54 8Z" fill="${C.yellow}"/>
    <rect x="-14" y="-46" width="28" height="52" rx="12" fill="${night ? "#F2C078" : "#7A5A45"}" opacity=".8"/>
    <rect x="-104" y="-150" width="26" height="44" rx="8" fill="${night ? C.yellow : "#9CCAD6"}" opacity="${night ? ".9" : ".7"}"/>
    <rect x="78" y="-150" width="26" height="44" rx="8" fill="${night ? C.yellow : "#9CCAD6"}" opacity="${night ? ".9" : ".7"}"/>
  </g>`;
}

function palm(x, y, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M0 0c-8 -40 -4 -84 12 -120" fill="none" stroke="#7A5A45" stroke-width="12" stroke-linecap="round"/>
    <g fill="${C.leafDeep}">
      <path d="M12 -120c-36 -26 -62 -20 -78 -2 30 -2 56 6 74 16Z"/>
      <path d="M12 -120c-4 -36 10 -56 34 -66 -8 26 -16 48 -24 62Z"/>
      <path d="M12 -120c36 -22 62 -14 76 6 -30 0 -56 6 -72 14Z"/>
      <path d="M12 -120c-26 6 -46 24 -52 48 26 -10 48 -22 62 -38Z"/>
    </g>
    <circle cx="20" cy="-116" r="7" fill="${C.yellow}"/>
  </g>`;
}

function lamp(x, y, scale = 1, spot = false) {
  return `<g class="scene-lamp" transform="translate(${x} ${y}) scale(${scale})"${
    spot
      ? ' data-spot="lamp" tabindex="0" role="button" aria-label="Touch the plaza lamp"'
      : ""
  }>
    <path d="M0 0V-96" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
    <path d="M-18 -96h36l-6 -26h-24Z" fill="${C.ink}"/>
    <circle cy="-132" r="26" fill="${C.yellow}" opacity=".18"/>
    <circle cy="-132" r="13" fill="${C.yellow}"/>
  </g>`;
}

function flag(x, y, scale = 1, spot = false) {
  return `<g class="scene-flag" transform="translate(${x} ${y}) scale(${scale})"${
    spot
      ? ' data-spot="flag" tabindex="0" role="button" aria-label="Touch the flag"'
      : ""
  }>
    <path d="M0 0V-120" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <path class="flag-cloth" d="M4 -116c30 -12 56 10 84 -2v44c-28 12-54 -10-84 2Z" fill="${C.coral}"/>
    <circle cx="46" cy="-96" r="10" fill="${C.yellow}"/>
  </g>`;
}

/* ---------------------------------- hello --------------------------------- */

const hello = svgDoc({
  sky: `${sun(812, 180, 58, true)}
    ${cloud(160, 210, 1.15, { spot: true, delay: 1.2 })}
    ${cloud(620, 120, 0.8, { delay: 2.4 })}
    ${cloud(860, 300, 0.62, { delay: 0.6 })}
    ${bird(460, 170, 1.1, { spot: true, delay: 0.4 })}
    ${bird(540, 220, 0.8, { delay: 1.8 })}
    ${bird(620, 150, 0.65, { delay: 2.2 })}
    <path d="M0 560h1000" stroke="#D7ECF2" stroke-width="2" opacity=".5"/>`,
  far: `<path d="M0 620c120 -90 210 -70 300 -120 80 -44 160 -18 230 24 70 42 150 20 240 -18 80 -34 160 -10 230 44v210H0Z" fill="#A9CDB6" opacity=".8"/>
    <path d="M0 700c150 -84 250 -24 360 -60 120 -38 220 -78 330 -30 90 40 190 6 310 -26v230H0Z" fill="#8FBBA6" opacity=".9"/>
    <path d="M0 790c130 -40 260 -10 380 -40 130 -32 260 34 380 12 90 -16 160 -8 240 12v140H0Z" fill="#6F9E88"/>`,
  mid: `<rect y="820" width="1000" height="580" fill="#E7D8BB"/>
    <path d="M0 860c180 -40 300 18 470 -16 170 -34 340 -10 530 22v534H0Z" fill="#D9C6A4" opacity=".65"/>
    ${jamGadang(300, 1080, 1.25, false, true)}
    <g transform="translate(760 900)">
      <rect x="-180" y="0" width="360" height="150" rx="14" fill="#FFF2D9"/>
      <path d="M-200 0h400l-50 -54h-300Z" fill="#B85C52"/>
      <rect x="-140" y="34" width="52" height="60" rx="8" fill="#8CC7D8"/>
      <rect x="-62" y="34" width="52" height="60" rx="8" fill="#8CC7D8"/>
      <rect x="16" y="34" width="52" height="60" rx="8" fill="#8CC7D8"/>
      <rect x="94" y="34" width="52" height="60" rx="8" fill="#8CC7D8"/>
    </g>
    <g transform="translate(520 1092)">
      <rect x="-150" y="-16" width="300" height="24" rx="12" fill="#C9AE86"/>
      <path d="M-100 8h200l-18 92h-164Z" fill="#7FB7C8" opacity=".5"/>
    </g>
    ${palm(70, 990, 1.1)}
    ${palm(895, 1010, 0.9)}
    ${flag(920, 980, 0.9, true)}`,
  near: `<rect y="1120" width="1000" height="280" fill="#CFB48B"/>
    <g stroke="#B89B72" stroke-width="3" opacity=".7">
      <path d="M0 1180h1000M0 1260h1000M0 1340h1000"/>
      <path d="M120 1120v280M340 1120v280M560 1120v280M780 1120v280"/>
    </g>
    <g class="scene-fountain" data-spot="fountain" tabindex="0" role="button" aria-label="Touch the fountain" transform="translate(620 1188)">
      <ellipse rx="118" ry="30" fill="#9DB5B5" opacity=".5"/>
      <path d="M-84 0h168l-14 48h-140Z" fill="#C7D8D6"/>
      <rect x="-10" y="-66" width="20" height="66" rx="8" fill="#C7D8D6"/>
      <path d="M0 -66c-24 -14 -30 -42 -18 -62M0 -66c24 -14 30 -42 18 -62M0 -66v-66" stroke="#8CC7D8" stroke-width="5" stroke-linecap="round" fill="none"/>
      <circle cx="-24" cy="-132" r="4" fill="#8CC7D8"/>
      <circle cx="28" cy="-120" r="3" fill="#8CC7D8"/>
    </g>
    ${lamp(150, 1200, 1)}
    <g transform="translate(780 1205)">
      <rect x="-54" y="-32" width="108" height="40" rx="12" fill="#B45C4A"/>
      <rect x="-54" y="4" width="108" height="12" rx="6" fill="#8E4438"/>
      <path d="M-34 16v56M34 16v56" stroke="#8E4438" stroke-width="5"/>
    </g>
    <g fill="${C.leafDeep}">
      <circle cx="62" cy="1198" r="22"/><circle cx="88" cy="1208" r="14"/><circle cx="42" cy="1210" r="12"/>
    </g>`,
  fg: `<g fill="${C.leaf}">
      <path d="M0 1400v-92c34 -20 58 -16 84 8 -30 10-54 44-84 84Z"/>
      <path d="M1000 1400v-110c-38 -16-66 -8-92 18 34 10 62 46 92 92Z"/>
    </g>
    ${cloud(80, 360, 0.5, { delay: 3.2 })}
    ${bird(240, 300, 0.55, { delay: 2.7 })}
    <g transform="translate(888 1320)">
      <path d="M0 0v-70" stroke="${C.ink}" stroke-width="4"/>
      <path d="M-18 -70h36l-6 -18h-24Z" fill="${C.ink}"/>
      <circle cy="-96" r="16" fill="${C.yellow}" opacity=".3"/>
    </g>`,
});

/* ---------------------------------- skills -------------------------------- */

const skills = svgDoc({
  sky: `<defs>
      <linearGradient id="sea-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#A9E8E4"/>
        <stop offset=".32" stop-color="#4FB8C4"/>
        <stop offset=".68" stop-color="#1B6D92"/>
        <stop offset="1" stop-color="#0A2A44"/>
      </linearGradient>
      <linearGradient id="sea-ray" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#FFF7D6" stop-opacity=".55"/>
        <stop offset="1" stop-color="#FFF7D6" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="1000" height="1400" fill="url(#sea-sky)"/>
    <g class="scene-rays" fill="url(#sea-ray)">
      <path d="M120 0h90L300 760H200Z" opacity=".55"/>
      <path d="M420 0h64l40 690h-88Z" opacity=".35"/>
      <path d="M760 0h120l-60 720H740Z" opacity=".3"/>
    </g>
    <g class="surface-waves" fill="none" stroke="#D8FBF7" stroke-width="6" opacity=".65">
      <path d="M0 42c60 -18 120 18 180 0s120 -18 180 0 120 18 180 0 120 -18 180 0 120 18 180 0 120 -18 180 0"/>
      <path d="M0 80c60 -18 120 18 180 0s120 -18 180 0 120 18 180 0 120 -18 180 0 120 18 180 0 120 -18 180 0" opacity=".6"/>
    </g>
    <g class="bubble-cluster" data-spot="bubbles" tabindex="0" role="button" aria-label="Pop the bubbles" transform="translate(170 150)">
      <circle cx="0" cy="0" r="16" fill="none" stroke="#E8FFFB" stroke-width="3" opacity=".8"/>
      <circle cx="34" cy="-30" r="10" fill="none" stroke="#E8FFFB" stroke-width="3" opacity=".7"/>
      <circle cx="-26" cy="-52" r="7" fill="none" stroke="#E8FFFB" stroke-width="2" opacity=".6"/>
      <circle cx="48" cy="18" r="6" fill="none" stroke="#E8FFFB" stroke-width="2" opacity=".6"/>
    </g>`,
  far: `<path d="M0 430c100 -50 160 -18 250 -58 90 -40 150 -8 230 34 70 36 150 14 220 -22 80 -42 160 -10 300 44v300H0Z" fill="#2A8A96" opacity=".55"/>
    <path d="M0 620c110 -66 200 -22 300 -60 90 -34 180 -8 260 32 80 40 170 2 250 -28 70 -26 130 -6 190 22v260H0Z" fill="#1B6A80" opacity=".6"/>
    <g transform="translate(760 610)">
      <path d="M0 0c-50 0-84 30-94 74-6 30 20 54 54 54 14 32 52 48 88 30 34 18 74 4 88 -26 40 6 68 -20 62 -52C210 34 160 4 108 0Z" fill="#144B63"/>
      <circle cx="44" cy="54" r="10" fill="#0D3346"/>
      <circle cx="126" cy="46" r="8" fill="#0D3346"/>
    </g>`,
  mid: `<g class="kelp" transform="translate(90 1390)">
      <path d="M0 0c-18 -110 24 -180 6 -280 -14 -80 26 -150 8 -220" fill="none" stroke="#2C8E76" stroke-width="18" stroke-linecap="round"/>
      <path d="M42 0c20 -80 -14 -160 10 -240 18 -60 -8 -120 8 -170" fill="none" stroke="#3AA889" stroke-width="12" stroke-linecap="round"/>
    </g>
    <g class="kelp kelp--b" transform="translate(930 1390)">
      <path d="M0 0c20 -120 -22 -190 -4 -290 14 -70 -22 -130 -4 -200" fill="none" stroke="#2C8E76" stroke-width="16" stroke-linecap="round"/>
    </g>
    <g class="coral-cave" transform="translate(0 830)">
      <path d="M0 180c80 -110 180 -150 300 -120 110 28 190 -10 290 -34 130 -32 250 10 410 80v570H0Z" fill="#0E4258"/>
      <path d="M60 240c60 -70 130 -90 200 -72" stroke="#1C6274" stroke-width="26" fill="none" stroke-linecap="round"/>
      <path d="M660 250c70 -60 150 -60 220 -20" stroke="#1C6274" stroke-width="22" fill="none" stroke-linecap="round"/>
    </g>
    <g class="lantern-fish" data-spot="lantern" tabindex="0" role="button" aria-label="Touch the lantern fish" transform="translate(300 980)">
      <path d="M-34 0c4 -26 26 -42 54 -38 26 4 44 20 48 38-4 20-22 36-48 40-28 4-50 -12-54 -40Z" fill="#123F58"/>
      <path d="M-34 0l-26 -14v28Z" fill="#1E5B70"/>
      <path d="M2 -38c4 -28 20 -44 40 -44" fill="none" stroke="#2E7C8E" stroke-width="4"/>
      <circle cx="56" cy="-60" r="20" fill="#FFE6A6" opacity=".18"/>
      <circle cx="56" cy="-60" r="10" fill="#FFE6A6"/>
      <circle cx="34" cy="-8" r="4" fill="${C.ink}"/>
    </g>
    <g class="camera-fish" data-spot="camera" tabindex="0" role="button" aria-label="Touch the camera fish" transform="translate(640 1090)">
      <path d="M-48 0c6 -26 28 -40 56 -36 26 4 42 18 46 36-4 18-20 32-46 36-28 4-50 -10-56 -36Z" fill="#1E5B70"/>
      <path d="M-48 0l-24 -14v28Z" fill="#2E7C8E"/>
      <rect x="4" y="-16" width="34" height="28" rx="8" fill="#0B2E42"/>
      <circle cx="20" cy="-2" r="9" fill="#8FE0DE"/>
      <circle cx="20" cy="-2" r="4" fill="${C.ink}"/>
      <circle cx="56" cy="-14" r="4" fill="#F2C078"/>
    </g>
    <g class="fish-school" data-spot="school" tabindex="0" role="button" aria-label="Touch the fish school" transform="translate(560 700)">
      <g fill="#7FD8D2">
        <path d="M-80 0c2 -10 14 -16 28 -14 12 2 20 8 22 14-2 6-10 12-22 14-14 2-26 -4-28 -14Z"/>
        <path d="M-20 42c2 -8 12 -14 24 -12 10 2 18 6 20 12-2 6-10 10-20 12-12 2-22 -4-24 -12Z" opacity=".8"/>
        <path d="M18 -34c2 -8 12 -14 24 -12 10 2 18 6 20 12-2 6-10 10-20 12-12 2-22 -4-24 -12Z" opacity=".7"/>
        <path d="M-14 -80c2 -7 10 -12 20 -10 8 2 14 6 16 10-2 5-8 9-16 10-10 2-18 -3-20 -10Z" opacity=".55"/>
      </g>
    </g>`,
  near: `<g class="wreck" data-spot="wreck" tabindex="0" role="button" aria-label="Touch the sunken ship" transform="translate(700 1230)">
      <path d="M-240 40c80 54 250 54 330 0l-46 110c-70 30-170 30-240 0Z" fill="#3E5C63"/>
      <path d="M-210 40V-150" stroke="#3E5C63" stroke-width="14"/>
      <path d="M-204 -140c70 -34 120 -20 170 22l-170 30Z" fill="#527078"/>
      <path d="M-204 -50h150" stroke="#527078" stroke-width="10"/>
      <circle cx="-60" cy="86" r="30" fill="#2E4950" stroke="#7C9A97" stroke-width="6"/>
      <path d="M-90 86h60M-60 56v60" stroke="#7C9A97" stroke-width="6"/>
      <circle cx="20" cy="100" r="16" fill="#2E4950"/>
      <circle cx="70" cy="96" r="10" fill="#2E4950"/>
    </g>
    <g class="treasure" data-spot="chest" tabindex="0" role="button" aria-label="Open the treasure chest" transform="translate(300 1290)">
      <ellipse rx="90" ry="18" fill="#082438" opacity=".6"/>
      <rect x="-70" y="-34" width="140" height="64" rx="12" fill="#8A5C3A"/>
      <path d="M-70 -34c0 -42 140 -42 140 0Z" fill="#A8743F"/>
      <rect x="-8" y="-28" width="16" height="28" rx="4" fill="${C.yellow}"/>
      <path d="M-70 -10h140" stroke="#5F3E2A" stroke-width="6"/>
      <circle cx="-90" cy="20" r="8" fill="${C.yellow}" opacity=".8"/>
      <circle cx="88" cy="26" r="6" fill="${C.yellow}" opacity=".7"/>
      <circle cx="60" cy="34" r="4" fill="${C.yellow}" opacity=".6"/>
    </g>
    <g class="coral-cluster" fill="#2C8E76">
      <circle cx="120" cy="1330" r="38"/><circle cx="160" cy="1350" r="26"/><circle cx="86" cy="1360" r="22"/>
    </g>
    <g class="bubble-cluster" transform="translate(820 500)">
      <circle r="10" fill="none" stroke="#CFF7F1" stroke-width="2" opacity=".6"/>
      <circle cx="26" cy="60" r="6" fill="none" stroke="#CFF7F1" stroke-width="2" opacity=".5"/>
      <circle cx="-18" cy="120" r="14" fill="none" stroke="#CFF7F1" stroke-width="2" opacity=".4"/>
    </g>`,
  fg: `<rect width="1000" height="1400" fill="#062033" opacity=".18"/>
    <path d="M0 1400v-70c120 -30 240 -6 360 -30 140 -28 260 20 380 6 100 -12 180 -4 260 12v82Z" fill="#082438"/>
    <g class="particles" fill="#BFE9E4" opacity=".5">
      <circle cx="180" cy="420" r="2"/><circle cx="360" cy="640" r="2.5"/><circle cx="720" cy="820" r="2"/><circle cx="880" cy="560" r="3"/><circle cx="480" cy="1120" r="2"/><circle cx="920" cy="1180" r="2.5"/>
    </g>`,
});

/* ----------------------------------- work --------------------------------- */

const work = svgDoc({
  sky: `<defs>
      <linearGradient id="work-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#F4F1DC"/>
        <stop offset=".55" stop-color="#DCE5D8"/>
        <stop offset="1" stop-color="#C8D6C4"/>
      </linearGradient>
      <linearGradient id="work-peak" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7D9570"/>
        <stop offset="1" stop-color="#4E6842"/>
      </linearGradient>
    </defs>
    <rect width="1000" height="1400" fill="url(#work-sky)"/>
    ${sun(790, 190, 52)}
    ${cloud(180, 180, 1, { spot: true })}
    ${cloud(560, 120, 0.7, { delay: 1.8 })}
    ${cloud(880, 320, 0.55, { delay: 2.6 })}
    ${bird(450, 220, 1, { spot: true })}
    ${bird(640, 170, 0.7, { delay: 2.1 })}`,
  far: `<path d="M0 760c130 -180 220 -270 330 -330 80 80 120 180 170 260 60 -120 130 -250 210 -330 120 130 190 270 290 400v340H0Z" fill="#C2D1BE" opacity=".75"/>
    <path d="M0 900c140 -140 240 -220 350 -260 80 90 120 190 170 280 70 -100 140 -200 230 -280 100 110 170 240 250 340v380H0Z" fill="#A9BEA4" opacity=".9"/>`,
  mid: `<path d="M0 1400V980c120 -60 220 -160 300 -280 60 -90 110 -190 180 -280 40 60 70 130 110 190 90 -60 200 -70 280 -20 40 26 80 70 130 100v710Z" fill="url(#work-peak)"/>
    <path d="M0 1400V1110c160 -60 270 -150 360 -270 50 -70 90 -140 130 -200 30 70 70 140 120 190 80 76 190 90 280 50 40 -18 70 -44 110 -60v580Z" fill="#617E54"/>
    <path d="M470 700c24 40 40 80 60 120l-30 16c-16 -40 -30 -80 -50 -116Z" fill="#F2ECD9" opacity=".7"/>
    <path d="M690 790c-18 58 -60 110 -110 150" fill="none" stroke="#F2ECD9" stroke-width="14" stroke-linecap="round" opacity=".55"/>
    <path d="M430 900c-40 60 -100 120 -180 160" fill="none" stroke="#F2ECD9" stroke-width="14" stroke-linecap="round" opacity=".55"/>
    <path d="M560 640c-6 -100 4 -190 40 -280" fill="none" stroke="#F2ECD9" stroke-width="12" stroke-linecap="round" opacity=".45"/>`,
  near: `<g class="work-post work-post--camp" data-spot="tent" tabindex="0" role="button" aria-label="Visit the base camp" transform="translate(230 1200)">
      <path d="M-80 0L0 -86 80 0Z" fill="#F2C078"/>
      <path d="M0 -86L0 0" stroke="#C58B4E" stroke-width="5"/>
      <path d="M-24 0L0 -40 24 0Z" fill="#8E5C3E"/>
      <path d="M-80 0h160" stroke="#4E6842" stroke-width="8" stroke-linecap="round"/>
      <circle cx="54" cy="-64" r="12" fill="${C.yellow}"/>
    </g>
    <g class="work-post work-post--cabin" data-spot="cabin" tabindex="0" role="button" aria-label="Visit the automata cabin" transform="translate(690 1000)">
      <rect x="-70" y="-100" width="140" height="100" rx="10" fill="#A8744A"/>
      <path d="M-96 -100L0 -170 96 -100Z" fill="#6E4B36"/>
      <rect x="-40" y="-78" width="34" height="34" rx="6" fill="#F4D48A"/>
      <rect x="10" y="-78" width="34" height="34" rx="6" fill="#F4D48A"/>
      <rect x="-18" y="-42" width="36" height="42" rx="8" fill="#5E3F2E"/>
      <g class="cabin-smoke" stroke="#EDE8DA" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7">
        <path d="M44 -176c-14 -30 16 -44 0 -74"/>
      </g>
    </g>
    <g class="work-post work-post--radio" data-spot="radio" tabindex="0" role="button" aria-label="Visit the campus radio tower" transform="translate(800 830)">
      <path d="M-44 0L0 -190 44 0Z" fill="none" stroke="#5E6D5A" stroke-width="8"/>
      <path d="M-32 -42h64M-24 -92h48M-14 -142h28" stroke="#5E6D5A" stroke-width="5"/>
      <circle cy="-196" r="10" fill="${C.coral}"/>
      <g class="signal" fill="none" stroke="${C.coral}" stroke-width="3" opacity=".6">
        <path d="M-20 -210a30 30 0 0 1 40 0"/>
        <path d="M-38 -228a56 56 0 0 1 76 0"/>
      </g>
    </g>
    <g class="work-post work-post--hand" data-spot="hand" tabindex="0" role="button" aria-label="Visit the Karla Bionic post" transform="translate(540 880)">
      <rect x="-46" y="-84" width="92" height="84" rx="14" fill="#F7E4C8"/>
      <path d="M-18 0v-48c0 -24 18 -42 36 -36 18 6 20 26 18 44" fill="none" stroke="#E89C86" stroke-width="12" stroke-linecap="round"/>
      <path d="M-6 -48c-8 -18 4 -34 18 -30" fill="none" stroke="#E89C86" stroke-width="10" stroke-linecap="round"/>
      <circle cx="30" cy="-70" r="9" fill="${C.yellow}"/>
      <path d="M-46 -84h92" stroke="#D8B88C" stroke-width="6"/>
    </g>
    <g class="work-post work-post--mast" data-spot="mast" tabindex="0" role="button" aria-label="Visit the network lab post" transform="translate(360 1050)">
      <path d="M0 0V-120" stroke="#5E6D5A" stroke-width="7"/>
      <path d="M-30 -30h60M-24 -64h48M-18 -96h36" stroke="#5E6D5A" stroke-width="4"/>
      <path d="M0 -120c-20 -18 -20 -42 0 -60 20 18 20 42 0 60Z" fill="#8FB79A"/>
      <rect x="-24" y="-152" width="48" height="24" rx="8" fill="#5E6D5A"/>
    </g>
    <g class="work-post work-post--summit" data-spot="summit" tabindex="0" role="button" aria-label="Reach the summit flag" transform="translate(560 520)">
      ${flag(0, 0, 1)}
      <circle cy="-140" r="24" fill="${C.yellow}" opacity=".2"/>
      <path d="M-36 -16h72" stroke="#F2ECD9" stroke-width="6" stroke-linecap="round" opacity=".6"/>
    </g>
    <g fill="#4E6842">
      <path d="M0 1400v-160c120 -40 240 -20 360 -50 120 -30 240 20 380 0 100 -14 190 -10 260 10v200Z"/>
    </g>`,
  fg: `<g fill="#3F593B">
      <path d="M60 1400l40 -130 40 130Z"/><path d="M140 1400l30 -96 30 96Z"/>
      <path d="M780 1400l46 -150 46 150Z"/><path d="M880 1400l28 -96 28 96Z"/>
    </g>
    <g fill="#F2C078">
      <circle cx="120" cy="1260" r="6"/><circle cx="250" cy="1320" r="4"/><circle cx="700" cy="1300" r="5"/><circle cx="900" cy="1240" r="4"/>
    </g>
    ${lamp(950, 1330, 0.8)}`,
});

/* --------------------------------- projects ------------------------------- */

const towerFloors = Array.from({ length: 7 }, (_, index) => {
  const y = 1080 - index * 132;
  return `<g class="tower-floor" data-floor="${index + 1}" transform="translate(0 ${y})">
    <rect x="490" y="-112" width="360" height="112" fill="${index === 0 ? "#F7E6D9" : "#F2DDE7"}" opacity=".92"/>
    <rect x="490" y="-112" width="360" height="112" fill="none" stroke="#7E5688" stroke-width="4" opacity=".4"/>
    <rect x="510" y="-94" width="64" height="54" rx="8" fill="#C9A9D2" opacity=".65"/>
    <rect x="590" y="-94" width="120" height="10" rx="5" fill="#B18ABB" opacity=".55"/>
    <rect x="590" y="-72" width="86" height="10" rx="5" fill="#B18ABB" opacity=".4"/>
    <rect x="760" y="-90" width="66" height="68" rx="8" fill="#B18ABB" opacity=".5"/>
    <path d="M700 -112v112" stroke="#B18ABB" stroke-width="3" opacity=".5"/>
  </g>`;
}).join("");

const projects = svgDoc({
  sky: `<defs>
      <linearGradient id="project-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#F6D9D4"/>
        <stop offset=".55" stop-color="#D9B5D4"/>
        <stop offset="1" stop-color="#8E6AA0"/>
      </linearGradient>
      <linearGradient id="project-tower" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#FFF2E4"/>
        <stop offset="1" stop-color="#E8C7D8"/>
      </linearGradient>
    </defs>
    <rect width="1000" height="1400" fill="url(#project-sky)"/>
    ${sun(180, 230, 44)}
    ${moon(820, 170, 30)}
    ${cloud(680, 260, 0.8, { spot: true })}
    ${cloud(240, 120, 0.55, { delay: 1.5 })}
    ${bird(560, 200, 0.8, { spot: true, delay: 1 })}`,
  far: `<path d="M0 1050c120 -60 220 -40 330 -90 120 -56 200 -30 300 16 80 36 160 40 240 4 60 -28 90 -70 130 -94v514H0Z" fill="#B68FB4" opacity=".55"/>
    <path d="M0 1160c140 -40 240 -16 350 -50 120 -36 220 10 330 -10 110 -20 200 0 320 30v270H0Z" fill="#8F6D96" opacity=".5"/>`,
  mid: `<g class="project-tower" transform="translate(0 0)">
      <rect x="450" y="150" width="440" height="1180" rx="18" fill="url(#project-tower)"/>
      <rect x="450" y="150" width="440" height="1180" rx="18" fill="none" stroke="#7E5688" stroke-width="7" opacity=".45"/>
      <path d="M450 200h440" stroke="#7E5688" stroke-width="6" opacity=".4"/>
      ${towerFloors}
      <rect x="450" y="140" width="440" height="46" rx="12" fill="#6E4B7C"/>
      <g class="roof-gate" data-spot="gate" tabindex="0" role="button" aria-label="Open the full project archive" transform="translate(670 116)">
        <path d="M-60 24V-12a60 60 0 0 1 120 0V24Z" fill="#6E4B7C" opacity=".3"/>
        <rect x="-32" y="0" width="64" height="24" rx="12" fill="${C.yellow}"/>
        <path d="M-12 12h24M0 0v24" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>
      </g>
      <g class="lift-shaft">
        <rect x="900" y="190" width="58" height="1140" rx="16" fill="#5E416B" opacity=".55"/>
        <path d="M929 200v1120" stroke="#E7CBE0" stroke-width="3" stroke-dasharray="6 10" opacity=".6"/>
        <g class="lift-car" data-spot="lift" tabindex="0" role="button" aria-label="Ride the lift">
          <rect x="906" y="150" width="46" height="62" rx="10" fill="${C.yellow}"/>
          <rect x="914" y="160" width="30" height="24" rx="6" fill="#FFF6DF"/>
          <path d="M929 150V130" stroke="${C.ink}" stroke-width="3"/>
        </g>
      </g>
      <g class="tower-details">
        <circle cx="480" cy="180" r="8" fill="${C.yellow}"/>
        <circle cx="510" cy="180" r="8" fill="${C.coral}"/>
        <rect x="790" y="128" width="56" height="16" rx="8" fill="#6E4B7C" opacity=".5"/>
      </g>
    </g>
    <g fill="#785B82">
      <rect x="120" y="1120" width="220" height="220" rx="16" opacity=".5"/>
      <rect x="170" y="1060" width="120" height="280" rx="12" opacity=".4"/>
      <rect x="740" y="1160" width="130" height="180" rx="14" opacity=".45"/>
    </g>`,
  near: `<path d="M0 1400v-130c130 -30 260 -10 390 -26 140 -18 260 14 380 4 110 -10 170 -2 230 12v140Z" fill="#6E4B7C" opacity=".75"/>
    <g class="street-lamps">
      ${lamp(90, 1300, 0.9)}
      ${lamp(250, 1350, 0.7)}
    </g>
    <g class="crane" data-spot="crane" tabindex="0" role="button" aria-label="Touch the rooftop crane" transform="translate(150 690)">
      <path d="M0 0V-260M-80 -260h160M0 -260l80 -50" stroke="#5E416B" stroke-width="7" stroke-linecap="round"/>
      <path d="M0 -240l80 -20" stroke="#5E416B" stroke-width="3"/>
      <rect x="72" y="-70" width="16" height="70" rx="4" fill="${C.yellow}"/>
    </g>
    <g class="bushes" fill="#6A8E6A">
      <circle cx="80" cy="1370" r="30"/><circle cx="130" cy="1380" r="22"/><circle cx="900" cy="1380" r="26"/>
    </g>`,
  fg: `<g class="confetti" fill="${C.yellow}" opacity=".8">
      <rect x="360" y="300" width="10" height="18" rx="4" transform="rotate(24 365 309)"/>
      <rect x="430" y="470" width="8" height="14" rx="4" fill="${C.coral}" transform="rotate(-18 434 477)"/>
      <rect x="930" y="620" width="10" height="16" rx="4" fill="#F2C078" transform="rotate(40 935 628)"/>
    </g>
    <path d="M0 1400v-40c180 -16 340 12 520 0 180 -12 320 -4 480 12v28Z" fill="#4E3656"/>`,
});

/* --------------------------------- honors --------------------------------- */

const starField = Array.from({ length: 48 }, (_, index) => {
  const x = (index * 173 + 40) % 980;
  const y = (index * 97 + 80) % 900;
  const r = index % 7 === 0 ? 3 : index % 3 === 0 ? 2 : 1.4;
  return `<circle class="sky-star" cx="${x}" cy="${y}" r="${r}" fill="#FFF3C4" style="--delay:${(index % 8) * 0.4}s" opacity="${0.4 + (index % 5) * 0.12}"/>`;
}).join("");

const honors = svgDoc({
  sky: `<defs>
      <linearGradient id="honor-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0B1130"/>
        <stop offset=".55" stop-color="#1B2450"/>
        <stop offset="1" stop-color="#3C3A66"/>
      </linearGradient>
      <radialGradient id="honor-glow">
        <stop offset="0" stop-color="#FFE6A6" stop-opacity=".32"/>
        <stop offset="1" stop-color="#FFE6A6" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1000" height="1400" fill="url(#honor-sky)"/>
    ${starField}
    <circle cx="760" cy="260" r="190" fill="url(#honor-glow)"/>
    ${moon(760, 260, 54, true)}
    <g class="meteor" data-spot="meteor" tabindex="0" role="button" aria-label="Catch a shooting star">
      <path d="M190 180l120 -40" stroke="#FFF3C4" stroke-width="4" stroke-linecap="round"/>
      <path d="M190 180l-70 24" stroke="#FFF3C4" stroke-width="2" stroke-linecap="round" opacity=".4"/>
      <circle cx="310" cy="140" r="5" fill="#FFF3C4"/>
    </g>
    ${cloud(180, 380, 0.7, { spot: true })}
    ${cloud(700, 480, 0.5, { delay: 2 })}
    <g class="fireflies" fill="${C.yellow}">
      <circle cx="120" cy="980" r="4"/><circle cx="250" cy="1060" r="3"/><circle cx="640" cy="1020" r="4"/><circle cx="850" cy="950" r="3"/>
    </g>`,
  far: `<path d="M0 1120c120 -90 220 -60 330 -130 100 -64 190 -30 280 30 90 60 190 30 280 -20 60 -34 90 -50 110 -60v460H0Z" fill="#1B2140"/>
    <path d="M0 1220c140 -60 250 -20 370 -60 120 -40 220 10 330 -10 100 -18 200 10 300 30v220H0Z" fill="#121731"/>
    <g fill="#FFD98C" opacity=".8">
      <circle cx="160" cy="1180" r="3"/><circle cx="220" cy="1200" r="2"/><circle cx="320" cy="1170" r="2.5"/><circle cx="710" cy="1190" r="2"/><circle cx="820" cy="1160" r="3"/>
    </g>`,
  mid: `<g class="big-balloon" data-spot="balloon" tabindex="0" role="button" aria-label="Touch the balloon" transform="translate(560 760)">
      <path d="M0 -260c-126 0 -210 100 -210 220 0 130 96 230 210 300 114 -70 210 -170 210 -300 0 -120 -84 -220 -210 -220Z" fill="#E4958B"/>
      <path d="M0 -260c-50 0 -90 96 -90 220 0 140 40 240 90 300 50 -60 90 -160 90 -300 0 -124 -40 -220 -90 -220Z" fill="${C.yellow}" opacity=".85"/>
      <path d="M0 -260c30 0 56 96 56 220 0 140 -26 240 -56 300 -30 -60 -56 -160 -56 -300 0 -124 26 -220 56 -220Z" fill="${C.coral}"/>
      <path d="M-210 0h420" stroke="#A76D6A" stroke-width="5" opacity=".5"/>
      <path d="M-120 160l40 80M120 160l-40 80M-50 220v40M50 220v40" stroke="#F4E3C4" stroke-width="4"/>
      <rect x="-72" y="240" width="144" height="90" rx="16" fill="#A8744A"/>
      <path d="M-56 250h112M-56 270h112" stroke="#8A5C3A" stroke-width="5" opacity=".6"/>
      <circle cy="-250" r="26" fill="#FFE6A6" opacity=".2"/>
      <g class="balloon-sandbags" fill="#F4D48A">
        <circle cx="-78" cy="330" r="10"/><circle cx="78" cy="330" r="10"/>
      </g>
    </g>
    <g class="small-balloon" transform="translate(220 420) scale(.45)">
      <path d="M0 -220c-100 0 -170 80 -170 180 0 100 78 186 170 240 92 -54 170 -140 170 -240 0 -100 -70 -180 -170 -180Z" fill="#8FB7D8"/>
      <rect x="-46" y="190" width="92" height="60" rx="12" fill="#A8744A"/>
    </g>`,
  near: `<path d="M0 1400v-190c120 -80 240 -60 360 -110 100 -42 200 -10 300 30 100 40 200 30 340 -10v280Z" fill="#0C1024"/>
    <g class="telescope" data-spot="telescope" tabindex="0" role="button" aria-label="Touch the telescope" transform="translate(200 1250)">
      <path d="M0 0v-80M-30 0h60" stroke="#F4D48A" stroke-width="6" stroke-linecap="round"/>
      <path d="M-42 -90l86 -30" stroke="#F4D48A" stroke-width="14" stroke-linecap="round"/>
      <circle cx="46" cy="-122" r="10" fill="#FFE6A6"/>
    </g>
    <g fill="#1C2342">
      <path d="M0 1400v-80c160 -20 300 12 460 0 160 -12 300 -40 540 0v80Z"/>
    </g>`,
  fg: `<g fill="#080B18">
      <path d="M70 1400l50 -170 50 170Z"/><path d="M780 1400l60 -190 60 190Z"/>
      <path d="M880 1400l40 -120 40 120Z"/>
    </g>
    ${lamp(940, 1340, 0.7)}
    <g class="fireflies" fill="${C.yellow}" opacity=".8">
      <circle cx="140" cy="1200" r="3"/><circle cx="480" cy="1240" r="2.5"/><circle cx="700" cy="1180" r="3"/>
    </g>`,
});

/* --------------------------------- contact -------------------------------- */

const contact = svgDoc({
  sky: `<defs>
      <linearGradient id="contact-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#15112B"/>
        <stop offset=".5" stop-color="#3B2A3E"/>
        <stop offset="1" stop-color="#6B4A48"/>
      </linearGradient>
      <radialGradient id="contact-glow">
        <stop offset="0" stop-color="#FFD98C" stop-opacity=".4"/>
        <stop offset="1" stop-color="#FFD98C" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1000" height="1400" fill="url(#contact-sky)"/>
    ${starField}
    <circle cx="800" cy="220" r="170" fill="url(#contact-glow)"/>
    ${moon(800, 220, 46, true)}
    ${cloud(230, 240, 0.7, { spot: true })}
    <g class="fireworks" fill="none" stroke="#FFD98C" stroke-width="3" opacity=".55">
      <circle cx="300" cy="300" r="26"/><circle cx="330" cy="330" r="40"/><circle cx="270" cy="340" r="34"/>
    </g>
    ${cloud(620, 420, 0.5, { delay: 2.4 })}`,
  far: `<path d="M0 950c120 -80 220 -50 330 -100 100 -46 190 -20 280 26 80 40 170 30 260 -6 60 -24 100 -50 130 -64v594H0Z" fill="#4D3543" opacity=".7"/>
    <g fill="#FFD98C" opacity=".55">
      <rect x="120" y="1040" width="12" height="16" rx="3"/><rect x="170" y="1030" width="10" height="14" rx="3"/><rect x="740" y="1060" width="12" height="16" rx="3"/><rect x="820" y="1040" width="10" height="14" rx="3"/>
    </g>`,
  mid: `<rect y="1080" width="1000" height="320" fill="#3A2B33"/>
    ${jamGadang(300, 1200, 1.15, true, true)}
    <g class="mailbox-scene" data-spot="mailbox" tabindex="0" role="button" aria-label="Open the mailbox">
      <ellipse cx="760" cy="1260" rx="160" ry="28" fill="#1C1520" opacity=".5"/>
      <rect x="660" y="1090" width="200" height="150" rx="24" fill="#B85C52"/>
      <path d="M660 1110c0 -70 200 -70 200 0Z" fill="#D86A5B"/>
      <rect x="704" y="1120" width="112" height="34" rx="17" fill="#2B1F26"/>
      <path d="M732 1138h56" stroke="#FFD98C" stroke-width="5" stroke-linecap="round"/>
      <path d="M760 1240v-90" stroke="#8E4438" stroke-width="14"/>
      <path d="M720 1180l40 -14 40 14" fill="none" stroke="#8E4438" stroke-width="8" stroke-linecap="round"/>
      <circle cx="640" cy="1220" r="10" fill="${C.yellow}" opacity=".8"/>
      <circle cx="880" cy="1210" r="8" fill="${C.yellow}" opacity=".8"/>
    </g>
    <g class="plaza-lamps">
      ${lamp(140, 1210, 1, true)}
      ${lamp(900, 1200, 0.9, true)}
    </g>
    <g class="cat" data-spot="cat" tabindex="0" role="button" aria-label="Pet the cat" transform="translate(520 1300)">
      <ellipse rx="34" ry="20" fill="#2B1F26"/>
      <circle cx="-26" cy="-8" r="14" fill="#2B1F26"/>
      <path d="M-36 -18l-6 -16 14 6M-18 -20l6 -14 6 16" fill="#2B1F26"/>
      <path d="M26 4c18 -6 30 -14 30 -26" stroke="#2B1F26" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="-30" cy="-10" r="2.5" fill="${C.yellow}"/><circle cx="-20" cy="-10" r="2.5" fill="${C.yellow}"/>
    </g>`,
  near: `<g class="plaza-floor">
      <rect y="1340" width="1000" height="60" fill="#2B1F26"/>
      <path d="M0 1340h1000" stroke="#4D3543" stroke-width="4" opacity=".6"/>
      <g stroke="#4D3543" stroke-width="3" opacity=".5">
        <path d="M100 1340v60M300 1340v60M500 1340v60M700 1340v60M900 1340v60"/>
      </g>
    </g>
    <g class="flowers" fill="#D86A5B">
      <circle cx="60" cy="1330" r="10"/><circle cx="84" cy="1340" r="7"/><circle cx="930" cy="1330" r="10"/>
    </g>`,
  fg: `<g class="fireflies" fill="${C.yellow}" opacity=".8">
      <circle cx="180" cy="1000" r="4"/><circle cx="880" cy="900" r="3"/><circle cx="720" cy="800" r="3.5"/><circle cx="420" cy="1120" r="2.5"/>
    </g>
    <path d="M0 1400v-24c160 -10 320 6 480 0 160 -6 320 -2 520 8v16Z" fill="#1C1520"/>`,
});

/* ---------------------------------- build --------------------------------- */

const scenes = { hello, skills, work, projects, honors, contact };

for (const [name, svg] of Object.entries(scenes)) {
  const result = optimize(svg, {
    path: path.join(sceneDir, `${name}.svg`),
    multipass: true,
    plugins: [
      {
        name: "preset-default",
        params: { overrides: { removeViewBox: false, cleanupIds: false } },
      },
      "sortAttrs",
    ],
  });
  fs.writeFileSync(path.join(sceneDir, `${name}.svg`), result.data);
  fs.writeFileSync(
    path.join(moduleDir, `${name}.ts`),
    `const svg = ${JSON.stringify(result.data)};\nexport default svg;\n`,
  );
  console.log(`${name}.svg ${(result.data.length / 1024).toFixed(1)} KB`);
}

/* ------------------------- project gallery accents ------------------------ */

const galleryPalettes = {
  "karla-aac": ["#F6C6B8", "#B85C52"],
  "sibi-recognition": ["#C9D8F2", "#3F5F9E"],
  cutesnaps: ["#F3C9DD", "#9A6AA6"],
  kosmatch: ["#CBE5D4", "#4E8060"],
  carecircle: ["#F4D9B8", "#B8863B"],
  "km-itera": ["#D8E0F2", "#4A5F8E"],
};

for (const [id, [soft, strong]] of Object.entries(galleryPalettes)) {
  const first = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600">
    <rect width="960" height="600" rx="32" fill="${C.cream}"/>
    <rect x="56" y="56" width="848" height="488" rx="26" fill="${soft}"/>
    <rect x="116" y="132" width="320" height="250" rx="22" fill="${C.white}"/>
    <rect x="152" y="172" width="180" height="18" rx="9" fill="${strong}" opacity=".7"/>
    <rect x="152" y="208" width="248" height="12" rx="6" fill="${strong}" opacity=".35"/>
    <rect x="152" y="236" width="210" height="12" rx="6" fill="${strong}" opacity=".35"/>
    <rect x="152" y="292" width="116" height="44" rx="22" fill="${strong}"/>
    <circle cx="628" cy="262" r="118" fill="${C.white}" opacity=".75"/>
    <circle cx="628" cy="262" r="76" fill="${strong}" opacity=".28"/>
    <path d="M560 262h136M628 194v136" stroke="${strong}" stroke-width="8" stroke-linecap="round"/>
    <rect x="500" y="420" width="360" height="20" rx="10" fill="${strong}" opacity=".35"/>
    <rect x="500" y="456" width="240" height="16" rx="8" fill="${strong}" opacity=".25"/>
  </svg>`;
  const second = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600">
    <rect width="960" height="600" rx="32" fill="${soft}"/>
    <circle cx="132" cy="120" r="54" fill="${C.white}" opacity=".8"/>
    <rect x="72" y="216" width="816" height="300" rx="26" fill="${C.white}" opacity=".9"/>
    <g stroke="${strong}" stroke-width="4" fill="none">
      <path d="M150 424c80 -100 160 60 240 -40s160 40 240 -40 160 40 200 -20"/>
      <path d="M150 466h640" opacity=".4"/>
    </g>
    <g fill="${strong}">
      <circle cx="150" cy="424" r="12"/><circle cx="390" cy="384" r="12"/><circle cx="630" cy="344" r="12"/><circle cx="830" cy="324" r="12"/>
    </g>
    <g fill="${strong}" opacity=".35">
      <rect x="150" y="260" width="220" height="16" rx="8"/><rect x="150" y="292" width="150" height="12" rx="6"/>
    </g>
    <rect x="620" y="252" width="200" height="42" rx="21" fill="${strong}" opacity=".2"/>
    <rect x="642" y="266" width="156" height="14" rx="7" fill="${strong}" opacity=".5"/>
  </svg>`;
  for (const [index, svg] of [first, second].entries()) {
    const result = optimize(svg, { multipass: true });
    fs.writeFileSync(path.join(artDir, `${id}-${index + 1}.svg`), result.data);
  }
}

console.log("Generated six layered scenes, inline modules, and project gallery art.");
