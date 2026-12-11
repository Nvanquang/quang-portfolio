// A common circuit artwork feeds both the SVG print and the WebGL board textures.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const directory = fileURLToPath(new URL("../public/core/", import.meta.url));
mkdirSync(directory, { recursive: true });
const write = (name, value) => writeFileSync(directory + name, value);
const outline = "8,0 248,0 256,8 256,248 248,256 8,256 0,248 0,8";
const accents = ["#a4facc", "#89b8a9", "#b6b7a5", "#d38255"];
const fills = [["#364e47","#172e27"],["#353e3b","#141b1a"],["#454741","#222621"],["#493c32","#251e19"]];
function board(index) {
  const chipMarks = [
    '<path d="m107 120 21-10 21 10-21 11Z"/><path d="m107 127 21 11 21-11m-42 8 21 11 21-11"/>',
    '<path d="m116 116-11 12 11 12m24-24 11 12-11 12m-9-31-7 38"/>',
    '<ellipse cx="128" cy="116" rx="20" ry="7"/><path d="M108 116v24c0 9 40 9 40 0v-24m-40 12c0 9 40 9 40 0"/>',
    '<path d="M108 109h40v15h-40zm0 23h40v15h-40zM114 116h5m-5 23h5"/>',
  ];
  const accent = accents[index];
  const [light, dark] = fills[index];
  const marks = [];
  // Mirrored bus runs with individual terminals, chip packages, and test points.
  for (let side = 0; side < 4; side++) {
    const bus = [];
    for (let j = 0; j < 10; j++) {
      const x = 83 + j * 8, end = 17 + (j * 11 + side * 5 + index * 7) % 34;
      const turn = 53 + (j % 4) * 4;
      bus.push(`<path d="M${x} 83V${turn+7}l7 -7V${end}" fill="none" stroke="${accent}" stroke-width="${j%3===0?1.4:.75}" opacity="${.39 + (j % 4)*.13}"/><circle cx="${x+7}" cy="${end}" r="1.7" stroke="${accent}" stroke-width=".85" fill="${dark}"/>`);
    }
    for (let j = 0; j < 10; j++) {
      bus.push(`<path d="M${83+j*10} 5v3" stroke="${accent}" stroke-width="3" opacity=".65"/>`);
    }
    for(let j = 0; j < 5; j++) {
      const x = 30 + j * 8;
      bus.push(`<rect x="${x}" y="23" width="4" height="10" fill="#131a17"/><path d="M${x} 24h4m-4 8h4" stroke="#b0afa1" stroke-width="2"/>`);
    }
    marks.push(`<g transform="rotate(${side*90} 128 128)">${bus.join("")}<rect x="23" y="43" width="39" height="18" rx="1" fill="#101916" stroke="#66756a"/><path d="M27 48h14M27 51h21" stroke="#84988c" stroke-width="1"/><circle cx="14" cy="14" r="5.5" fill="#18211d" stroke="#93a397"/><path d="m11 14h6" stroke="#97ad9d"/></g>`);
  }
  return `<defs><linearGradient id="f${index}" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient><pattern id="g${index}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0V8" fill="none" stroke="${accent}" stroke-width=".35" opacity=".25"/></pattern></defs>
  <polygon points="${outline}" fill="url(#f${index})" stroke="${accent}" stroke-width="2"/>
  <polygon points="${outline}" fill="url(#g${index})"/><rect x="6" y="6" width="244" height="244" rx="8" fill="none" stroke="${accent}" stroke-width=".7" opacity=".75"/>
  ${marks.join("")}
  <rect x="78" y="78" width="100" height="100" rx="5" stroke="${accent}" fill="${dark}"/><rect x="84" y="84" width="88" height="88" rx="3" fill="none" stroke="${accent}" opacity=".4"/>
  <rect x="94" y="94" width="68" height="68" rx="2" fill="#1b2823" stroke="${accent}" stroke-width="1.4"/>
  <g fill="none" stroke="${accent}" stroke-width="2.8" stroke-linejoin="round">${chipMarks[index]}</g>
  <path d="M81 76h34M138 181h32" stroke="${accent}" stroke-width="2"/>`;
}
const sides = [3.35,3.48,3.61,3.78], heights = [1.62,.54,-.54,-1.62];
const scale = 71, cx = 217, cy = 211, sin = .455, cos = Math.sqrt(1-sin*sin);
function project(x,y,z) { return [cx + scale*(.8*x-.6*z),cy+scale*(sin*(.6*x+.8*z)-cos*y)]; }
const panels = [];
for (let i = 3; i >= 0; i--) {
  const art = board(i);
  write(`board-${i}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="512" height="512">${art}</svg>`);
  const s = sides[i], y = heights[i];
  const [x0,y0] = project(-s/2,y,-s/2);
  const matrix = `matrix(${scale*.8*s/256} ${scale*sin*.6*s/256} ${-scale*.6*s/256} ${scale*sin*.8*s/256} ${x0} ${y0})`;
  const lower = [ [-1,-1],[1,-1],[1,1],[-1,1] ].map(([x,z])=>project(x*s/2,y,z*s/2).join(",")).join(" ");
  let posts = "";
  for (const a of [-1,1]) for (const b of [-1,1]) {
    const [x,v] = project(a*1.18,y,b*1.18);
    if(i>0) posts += `<path d="M${x} ${v}v-68" stroke="#9edcbd" opacity=".36" stroke-dasharray="2 4"/><circle cx="${x}" cy="${v}" r="2" fill="#b9ffdb"/>`;
  }
  panels.push(`<polygon points="${lower}" transform="translate(0 8)" fill="${i===3?"#4b3025":"#202b27"}" stroke="${accents[i]}" stroke-width=".8"/><polygon points="${lower}" transform="translate(0 4)" fill="#242c28" stroke="#6e796f" stroke-width=".6"/><g transform="${matrix}">${art}</g>${posts}`);
}
write("poster.svg",`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 420">${panels.join("")}</svg>`);
