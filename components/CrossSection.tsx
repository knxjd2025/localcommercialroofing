// The site's signature element: a labeled roof-system cross-section rendered
// as a technical detail drawing, with a title block like a submittal sheet.
// Parameterized entirely by the layers data format defined in lib/systems.ts,
// so every system page (and the home hero) draws from data/systems/<slug>.json.
//
// Layer numbers in the drawing key to the adjacent LayerSchedule table
// (components/LayerSchedule.tsx); full names never render inside the SVG so
// the drawing stays legible at mobile widths.

import type { SystemLayer } from '@/lib/systems';

const STACK_X = 36;
const STACK_W = 396;
const LABEL_X = 464;
const CIRCLE_X = 492;
const SVG_W = 720;

const ROLE_FILL: Record<SystemLayer['role'], string> = {
  membrane: '#DFE8EA',
  coating: '#E8EDEE',
  surfacing: '#D8DDDE',
  ply: '#8A7A6B',
  coverboard: '#CDD6D9',
  insulation: '#F3E3BE',
  'vapor-retarder': '#35464C',
  deck: '#93A0A5',
};

function layerHeight(weight: number): number {
  return Math.min(84, Math.max(10, Math.round(26 * weight)));
}

// Label circles need breathing room even when adjacent layers are thin:
// push label positions apart to a minimum gap, then pull back inside bounds.
// Leader lines run from the true layer midpoint to the (possibly shifted) label.
function distributeLabels(mids: number[], minGap: number, lo: number, hi: number): number[] {
  const ys = [...mids];
  for (let i = 1; i < ys.length; i++) {
    ys[i] = Math.max(ys[i], ys[i - 1] + minGap);
  }
  const overflow = ys[ys.length - 1] - hi;
  if (overflow > 0) {
    for (let i = 0; i < ys.length; i++) ys[i] -= overflow;
  }
  for (let i = ys.length - 2; i >= 0; i--) {
    ys[i] = Math.min(ys[i], ys[i + 1] - minGap);
  }
  if (ys[0] < lo) {
    const shift = lo - ys[0];
    for (let i = 0; i < ys.length; i++) {
      ys[i] = Math.min(ys[i] + shift, i === ys.length - 1 ? hi : ys[i] + shift);
    }
  }
  return ys;
}

function deckProfilePath(x: number, yTop: number, yBot: number, width: number): string {
  const topW = 14;
  const botW = 14;
  const slope = 8;
  let d = `M ${x} ${yTop}`;
  let xi = x;
  const end = x + width;
  while (xi < end) {
    d += ` L ${xi + topW} ${yTop} L ${xi + topW + slope} ${yBot} L ${xi + topW + slope + botW} ${yBot} L ${xi + topW + 2 * slope + botW} ${yTop}`;
    xi += topW + 2 * slope + botW;
  }
  return d;
}

export default function CrossSection({
  layers,
  title,
  sheetCode,
  animate = false,
  className = '',
}: {
  layers: SystemLayer[];
  title: string;
  sheetCode: string;
  animate?: boolean;
  className?: string;
}) {
  const id = sheetCode.toLowerCase().replace(/[^a-z0-9]/g, '');
  const heights = layers.map((l) => layerHeight(l.weight));
  const stackTop = 34;
  const stackH = heights.reduce((a, b) => a + b, 0);
  const titleBlockY = stackTop + stackH + 18;
  const titleBlockH = 34;
  const svgH = titleBlockY + titleBlockH + 10;

  const ariaLabel = `Cross-section drawing of ${title}. Layers from top to bottom: ${layers
    .map((l) => `${l.n}, ${l.label}`)
    .join('; ')}.`;

  let y = stackTop;
  const bands = layers.map((layer, i) => {
    const h = heights[i];
    const band = { layer, y, h, mid: y + h / 2 };
    y += h;
    return band;
  });

  const labelYs = distributeLabels(
    bands.map((b) => b.mid),
    28,
    stackTop + 6,
    stackTop + stackH + 4
  );

  return (
    <div className={`w-full ${className}`}>
      <svg
        viewBox={`0 0 ${SVG_W} ${svgH}`}
        role="img"
        aria-label={ariaLabel}
        className="h-auto w-full"
      >
        <defs>
          <pattern id={`${id}-hatch`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#C08312" strokeWidth="1.4" opacity="0.55" />
          </pattern>
          <pattern id={`${id}-dots`} width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="#54646C" opacity="0.5" />
          </pattern>
          <pattern id={`${id}-ballast`} width="16" height="10" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="2.4" fill="none" stroke="#54646C" strokeWidth="0.9" opacity="0.65" />
            <circle cx="12" cy="7" r="1.8" fill="none" stroke="#54646C" strokeWidth="0.9" opacity="0.5" />
          </pattern>
          <pattern id={`${id}-speckle`} width="14" height="12" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="4" r="0.9" fill="#54646C" opacity="0.5" />
            <circle cx="10" cy="9" r="0.9" fill="#54646C" opacity="0.4" />
            <path d="M 6 10 l 2.4 0 l -1.2 -2 z" fill="none" stroke="#54646C" strokeWidth="0.6" opacity="0.4" />
          </pattern>
          <clipPath id={`${id}-stack`}>
            <rect x={STACK_X} y={stackTop} width={STACK_W} height={stackH} />
          </clipPath>
        </defs>

        {/* Drawing frame with inner hairline, submittal style */}
        <rect x="6" y="6" width={SVG_W - 12} height={svgH - 12} fill="#FFFFFF" stroke="#1F272B" strokeWidth="1.5" />
        <rect x="12" y="12" width={SVG_W - 24} height={svgH - 24} fill="none" stroke="#B9C6CA" strokeWidth="0.75" />

        {/* Layer bands */}
        {bands.map(({ layer, y: by, h }, i) => {
          const fill = layer.fill || ROLE_FILL[layer.role];
          const delay = animate ? { style: { animationDelay: `${i * 90 + 120}ms` } } : {};
          const cls = animate ? 'layer-build' : undefined;
          const isSteelDeck = layer.role === 'deck' && !layer.fill;
          return (
            <g key={layer.n} className={cls} {...delay}>
              {isSteelDeck ? (
                <g clipPath={`url(#${id}-stack)`}>
                  <rect x={STACK_X} y={by} width={STACK_W} height={h} fill="#EDF1F2" />
                  <path
                    d={deckProfilePath(STACK_X, by + 3, by + h - 3, STACK_W)}
                    fill="none"
                    stroke="#5B6B72"
                    strokeWidth="2.5"
                  />
                </g>
              ) : (
                <>
                  <rect x={STACK_X} y={by} width={STACK_W} height={h} fill={fill} stroke="#54646C" strokeWidth="0.75" />
                  {layer.role === 'insulation' && (
                    <rect x={STACK_X} y={by} width={STACK_W} height={h} fill={`url(#${id}-hatch)`} stroke="none" />
                  )}
                  {layer.role === 'coverboard' && (
                    <rect x={STACK_X} y={by} width={STACK_W} height={h} fill={`url(#${id}-dots)`} stroke="none" />
                  )}
                  {layer.role === 'surfacing' && (
                    <rect x={STACK_X} y={by} width={STACK_W} height={h} fill={`url(#${id}-ballast)`} stroke="none" />
                  )}
                  {layer.role === 'deck' && layer.fill && (
                    <rect x={STACK_X} y={by} width={STACK_W} height={h} fill={`url(#${id}-speckle)`} stroke="none" />
                  )}
                </>
              )}
              {/* Weathering surface gets the heavy top line */}
              {i === 0 && (
                <line x1={STACK_X} y1={by} x2={STACK_X + STACK_W} y2={by} stroke="#1F272B" strokeWidth="2.5" />
              )}
              {/* Leader line and layer number */}
              <line x1={STACK_X + STACK_W} y1={bands[i].mid} x2={LABEL_X} y2={labelYs[i]} stroke="#54646C" strokeWidth="0.9" />
              <circle cx={CIRCLE_X} cy={labelYs[i]} r="12.5" fill="#FFFFFF" stroke="#1F272B" strokeWidth="1.25" />
              <text
                x={CIRCLE_X}
                y={labelYs[i] + 4}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="12"
                fontWeight="600"
                fill="#1F272B"
              >
                {layer.n}
              </text>
            </g>
          );
        })}

        {/* Title block */}
        <line x1="6" y1={titleBlockY} x2={SVG_W - 6} y2={titleBlockY} stroke="#1F272B" strokeWidth="1.25" />
        <line x1="180" y1={titleBlockY} x2="180" y2={svgH - 6} stroke="#B9C6CA" strokeWidth="0.75" />
        <line x1="560" y1={titleBlockY} x2="560" y2={svgH - 6} stroke="#B9C6CA" strokeWidth="0.75" />
        <text x="24" y={titleBlockY + 22} fontFamily="var(--font-mono)" fontSize="12" fontWeight="600" fill="#1F272B" letterSpacing="1">
          {sheetCode}
        </text>
        <text x="196" y={titleBlockY + 22} fontFamily="var(--font-mono)" fontSize="10.5" fill="#54646C" letterSpacing="1">
          {title.toUpperCase().slice(0, 44)}
        </text>
        <text x="576" y={titleBlockY + 22} fontFamily="var(--font-mono)" fontSize="10.5" fill="#54646C" letterSpacing="1">
          SCALE: NTS
        </text>
      </svg>
    </div>
  );
}
