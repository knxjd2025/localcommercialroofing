// Generates public/og-default.png (1200x630) from an inline SVG using sharp.
// Run once with `npm run og` and commit the PNG. The design repeats the
// cross-section signature: layer stack, title block, mono labels.

import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#F6F8F8"/>
  <rect x="24" y="24" width="1152" height="582" fill="#FFFFFF" stroke="#1F272B" stroke-width="3"/>
  <rect x="36" y="36" width="1128" height="558" fill="none" stroke="#B9C6CA" stroke-width="1.5"/>

  <text x="72" y="120" font-family="Menlo, monospace" font-size="22" letter-spacing="6" fill="#54646C">INDEPENDENT COMMERCIAL ROOFING REFERENCE</text>
  <text x="68" y="215" font-family="Helvetica Neue, Arial, sans-serif" font-size="76" font-weight="700" fill="#1F272B">Local Commercial Roofing</text>
  <text x="72" y="275" font-family="Helvetica Neue, Arial, sans-serif" font-size="30" fill="#54646C">System cross-sections, honest cost ranges, lifecycle tools.</text>

  <line x1="72" y1="330" x2="740" y2="330" stroke="#1F272B" stroke-width="5"/>
  <rect x="72" y="335" width="668" height="28" fill="#CDD6D9"/>
  <rect x="72" y="367" width="668" height="62" fill="#F3E3BE" stroke="#C08312" stroke-width="1.5"/>
  <line x1="90" y1="429" x2="60" y2="399" stroke="#C08312" stroke-width="2" opacity="0"/>
  <rect x="72" y="433" width="668" height="10" fill="#35464C"/>
  <path d="M 72 480 l 40 0 l 18 24 l 44 0 l 18 -24 l 44 0 l 18 24 l 44 0 l 18 -24 l 44 0 l 18 24 l 44 0 l 18 -24 l 44 0 l 18 24 l 44 0 l 18 -24 l 40 0" fill="none" stroke="#5B6B72" stroke-width="6"/>

  <g font-family="Menlo, monospace" font-size="20" fill="#1F272B">
    <circle cx="800" cy="344" r="18" fill="#FFFFFF" stroke="#1F272B" stroke-width="2"/>
    <text x="794" y="351">1</text>
    <text x="830" y="351" fill="#54646C">MEMBRANE</text>
    <circle cx="800" cy="398" r="18" fill="#FFFFFF" stroke="#1F272B" stroke-width="2"/>
    <text x="794" y="405">2</text>
    <text x="830" y="405" fill="#54646C">INSULATION R-25</text>
    <circle cx="800" cy="492" r="18" fill="#FFFFFF" stroke="#1F272B" stroke-width="2"/>
    <text x="794" y="499">3</text>
    <text x="830" y="499" fill="#54646C">STEEL DECK</text>
  </g>

  <line x1="24" y1="548" x2="1176" y2="548" stroke="#1F272B" stroke-width="2"/>
  <text x="72" y="583" font-family="Menlo, monospace" font-size="22" letter-spacing="3" fill="#1F272B">LCO-REF-01</text>
  <text x="420" y="583" font-family="Menlo, monospace" font-size="20" letter-spacing="3" fill="#54646C">LOCALCOMMERCIALROOFING.ORG</text>
  <text x="1010" y="583" font-family="Menlo, monospace" font-size="20" letter-spacing="3" fill="#54646C">SCALE: NTS</text>
</svg>
`;

const out = path.join(process.cwd(), 'public', 'og-default.png');
await sharp(Buffer.from(svg)).png().toFile(out);
console.log(`Wrote ${out}`);
