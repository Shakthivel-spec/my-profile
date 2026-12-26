/**
 * Generated cover art for each project (there are no screenshots of these client and government systems).
 * Each one is an abstract picture of what the system does, drawn in the accent blues.
 */
type Props = { id: string; className?: string }

const Defs = ({ uid }: { uid: string }) => (
  <defs>
    <linearGradient id={`${uid}-a`} x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#89AACC" />
      <stop offset="1" stopColor="#4E85BF" />
    </linearGradient>
    <radialGradient id={`${uid}-glow`} cx="0.7" cy="0.25" r="0.8">
      <stop offset="0" stopColor="#4E85BF" stopOpacity="0.55" />
      <stop offset="0.55" stopColor="#1b2a3b" stopOpacity="0.35" />
      <stop offset="1" stopColor="#0d0d0d" stopOpacity="0" />
    </radialGradient>
  </defs>
)

function Hrms({ uid }: { uid: string }) {
  // Web app + Android app around one API core.
  return (
    <g>
      <rect x="90" y="120" width="380" height="250" rx="18" fill="#121417" stroke={`url(#${uid}-a)`} strokeWidth="2" />
      <rect x="90" y="120" width="380" height="34" rx="18" fill="#181b20" />
      {[0, 1, 2].map((i) => <circle key={i} cx={112 + i * 16} cy="137" r="4" fill="#89AACC" opacity={0.7 - i * 0.2} />)}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx="130" cy={192 + i * 42} r="12" fill="none" stroke="#89AACC" strokeOpacity="0.7" />
          <rect x="155" y={185 + i * 42} width={160 - i * 22} height="6" rx="3" fill="#f5f5f5" opacity="0.55" />
          <rect x="155" y={197 + i * 42} width={100 - i * 10} height="5" rx="2.5" fill="#888" opacity="0.5" />
          <rect x="390" y={186 + i * 42} width="56" height="14" rx="7" fill={i % 2 ? '#1d2c3d' : '#4E85BF'} opacity="0.9" />
        </g>
      ))}
      <rect x="500" y="170" width="150" height="270" rx="26" fill="#0f1114" stroke={`url(#${uid}-a)`} strokeWidth="2" />
      <circle cx="575" cy="265" r="44" fill="none" stroke="#89AACC" strokeWidth="2" strokeDasharray="6 8" />
      <circle cx="575" cy="255" r="14" fill="#89AACC" opacity="0.8" />
      <path d="M548 292c8-16 46-16 54 0" stroke="#89AACC" strokeWidth="3" fill="none" opacity="0.8" />
      <path d="M575 340c-16 0-28 12-28 27 0 21 28 43 28 43s28-22 28-43c0-15-12-27-28-27z" fill="none" stroke="#f5f5f5" strokeOpacity="0.6" strokeWidth="2" />
      <circle cx="575" cy="367" r="7" fill="#f5f5f5" opacity="0.7" />
    </g>
  )
}

function Finance({ uid }: { uid: string }) {
  // Funds flowing down four levels: Treasury, HOA, Agency, District.
  const levels = ['Treasury', 'HOA', 'Agency', 'District']
  // x of the parent node one level up, spreading children evenly over the parents.
  const px = (i: number, j: number) => 400 - (i - 1) * 70 + Math.floor((j * i) / (i + 1)) * 140
  return (
    <g>
      {levels.map((l, i) => {
        const y = 100 + i * 90
        const n = i + 1
        return (
          <g key={l}>
            {Array.from({ length: n }).map((_, j) => {
              const x = 400 - (n - 1) * 70 + j * 140
              return (
                <g key={j}>
                  {i > 0 && (
                    <path
                      d={`M${px(i, j)} ${y - 76} C ${px(i, j)} ${y - 40}, ${x} ${y - 50}, ${x} ${y - 14}`}
                      stroke={`url(#${uid}-a)`} strokeWidth="2" fill="none" opacity="0.7"
                    />
                  )}
                  <rect x={x - 42} y={y - 14} width="84" height="28" rx="14" fill={i === 0 ? '#4E85BF' : '#14181d'} stroke="#89AACC" strokeOpacity="0.6" />
                  <rect x={x - 22} y={y - 2} width={30 + ((i + j) % 3) * 8} height="4" rx="2" fill="#f5f5f5" opacity="0.7" />
                </g>
              )
            })}
          </g>
        )
      })}
    </g>
  )
}

function Hmis({ uid }: { uid: string }) {
  // Institutions on a grid, a heartbeat line, inspection status badges.
  return (
    <g>
      {Array.from({ length: 24 }).map((_, i) => {
        const c = i % 6
        const r = Math.floor(i / 6)
        const s = [0, 1, 2, 0, 1, 0][(i * 7) % 6]
        return (
          <g key={i}>
            <rect x={157 + c * 85} y={95 + r * 72} width="62" height="48" rx="10" fill="#121417" stroke="#89AACC" strokeOpacity={s === 0 ? 0.25 : 0.7} />
            <path d={`M${178 + c * 85} ${119 + r * 72}h20M${188 + c * 85} ${109 + r * 72}v20`} stroke={s === 2 ? '#4E85BF' : '#888'} strokeWidth="3" strokeLinecap="round" />
          </g>
        )
      })}
      <path
        d="M60 410 H220 L245 360 L275 450 L300 380 L320 410 H740"
        stroke={`url(#${uid}-a)`} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"
      />
      <circle cx="320" cy="410" r="6" fill="#89AACC" />
    </g>
  )
}

function TnFd({ uid }: { uid: string }) {
  // Embeddings cloud feeding an agent chain: retriever, query builder, SQL generator, synthesizer.
  const pts = Array.from({ length: 46 }).map((_, i) => {
    const a = i * 2.39996
    const r = 18 + Math.sqrt(i) * 19
    return [230 + Math.cos(a) * r, 250 + Math.sin(a) * r * 0.85] as const
  })
  const agents = ['Retriever', 'Query', 'SQL', 'Synth']
  return (
    <g>
      {pts.map(([x, y], i) =>
        i % 5 === 0 ? <line key={`l${i}`} x1={x} y1={y} x2="230" y2="250" stroke="#89AACC" strokeOpacity="0.18" /> : null,
      )}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 7 === 0 ? 5 : 2.6} fill={i % 7 === 0 ? '#89AACC' : '#f5f5f5'} opacity={i % 7 === 0 ? 0.95 : 0.45} />
      ))}
      <path d="M370 250 H420" stroke={`url(#${uid}-a)`} strokeWidth="2" strokeDasharray="4 6" />
      {agents.map((a, i) => (
        <g key={a}>
          <rect x="430" y={130 + i * 68} width="200" height="46" rx="23" fill={i === 3 ? '#4E85BF' : '#121417'} stroke="#89AACC" strokeOpacity="0.6" />
          <text x="530" y={158 + i * 68} textAnchor="middle" fill="#f5f5f5" fontSize="15" fontFamily="Inter, sans-serif" letterSpacing="1">{a}</text>
          {i < 3 && <path d={`M530 ${176 + i * 68} v22`} stroke="#89AACC" strokeOpacity="0.6" strokeWidth="2" />}
        </g>
      ))}
    </g>
  )
}

const Line = ({ d, uid, w = 2, o = 1 }: { d: string; uid: string; w?: number; o?: number }) => (
  <path d={d} stroke={`url(#${uid}-a)`} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} />
)

function Commerce({ uid }: { uid: string }) {
  // Product grid, cart and a payment card.
  return (
    <g>
      {[0, 1, 2].map((c) => [0, 1].map((r) => (
        <g key={`${c}${r}`}>
          <rect x={190 + c * 110} y={110 + r * 130} width="92" height="112" rx="12" fill="#121417" stroke="#89AACC" strokeOpacity="0.35" />
          <rect x={202 + c * 110} y={122 + r * 130} width="68" height="52" rx="8" fill="#4E85BF" opacity={0.15 + ((c + r) % 3) * 0.2} />
          <rect x={202 + c * 110} y={184 + r * 130} width="48" height="5" rx="2.5" fill="#f5f5f5" opacity="0.6" />
          <rect x={202 + c * 110} y={196 + r * 130} width="28" height="5" rx="2.5" fill="#89AACC" opacity="0.8" />
        </g>
      )))}
      <g transform="translate(470 300) rotate(-8)">
        <rect width="170" height="104" rx="14" fill="#0f1114" stroke={`url(#${uid}-a)`} strokeWidth="2" />
        <rect x="18" y="22" width="30" height="22" rx="4" fill="#89AACC" opacity="0.8" />
        <rect x="18" y="66" width="120" height="7" rx="3.5" fill="#f5f5f5" opacity="0.5" />
      </g>
      <Line uid={uid} d="M520 150 h26 l22 72 h70 l16 -50 h-100" w={3} />
      <circle cx="585" cy="240" r="7" fill="#89AACC" /><circle cx="630" cy="240" r="7" fill="#89AACC" />
    </g>
  )
}

function Automation({ uid }: { uid: string }) {
  // Two gears and a sync loop.
  const gear = (cx: number, cy: number, r: number, teeth: number) => {
    let d = ''
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * Math.PI * 2
      const rr = i % 2 ? r : r + 14
      d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)} `
    }
    return d + 'Z'
  }
  return (
    <g>
      <path d={gear(330, 230, 78, 12)} fill="#121417" stroke={`url(#${uid}-a)`} strokeWidth="2" />
      <circle cx="330" cy="230" r="26" fill="none" stroke="#89AACC" strokeWidth="2" />
      <path d={gear(480, 330, 52, 9)} fill="#121417" stroke="#89AACC" strokeOpacity="0.6" strokeWidth="2" />
      <circle cx="480" cy="330" r="16" fill="#4E85BF" opacity="0.8" />
      <Line uid={uid} d="M470 140 a110 110 0 0 1 120 110" w={2.5} o={0.8} />
      <path d="M582 236 l8 16 l12 -14" stroke="#89AACC" strokeWidth="2.5" fill="none" />
    </g>
  )
}

function Crm({ uid }: { uid: string }) {
  // Lead funnel.
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${240 + i * 40} ${110 + i * 70} H${560 - i * 40} L${540 - i * 40} ${168 + i * 70} H${260 + i * 40} Z`} fill={i === 3 ? '#4E85BF' : '#121417'} stroke={`url(#${uid}-a)`} strokeOpacity={0.9 - i * 0.1} strokeWidth="1.5" />
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <circle key={i} cx={250 + i * 38} cy="84" r="7" fill="#f5f5f5" opacity={0.25 + (i % 3) * 0.2} />
      ))}
      <circle cx="400" cy="420" r="9" fill="#89AACC" />
      <Line uid={uid} d="M400 390 v20" />
    </g>
  )
}

function Marketing({ uid }: { uid: string }) {
  // Upload arrow over a rising campaign chart.
  return (
    <g>
      <Line uid={uid} d="M190 380 L280 330 L350 350 L440 260 L520 280 L610 170" w={3} />
      {[[280, 330], [350, 350], [440, 260], [520, 280], [610, 170]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="6" fill="#0d0d0d" stroke="#89AACC" strokeWidth="2" />
      ))}
      <rect x="320" y="100" width="160" height="110" rx="16" fill="#121417" stroke="#89AACC" strokeOpacity="0.5" />
      <path d="M400 180 v-52 M380 146 l20 -20 l20 20" stroke="#89AACC" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M190 410 H610" stroke="#f5f5f5" strokeOpacity="0.2" />
    </g>
  )
}

function DataScan({ uid, seed }: { uid: string; seed: number }) {
  // Table rows being scanned, with a price line.
  return (
    <g>
      <rect x="200" y="100" width="400" height="300" rx="16" fill="#121417" stroke="#89AACC" strokeOpacity="0.35" />
      {Array.from({ length: 7 }).map((_, r) => (
        <g key={r}>
          <rect x="222" y={124 + r * 38} width={70 + ((r * seed) % 5) * 12} height="7" rx="3.5" fill="#f5f5f5" opacity="0.45" />
          <rect x="400" y={124 + r * 38} width="60" height="7" rx="3.5" fill="#888" opacity="0.5" />
          <rect x="520" y={124 + r * 38} width="56" height="7" rx="3.5" fill="#89AACC" opacity={r === 3 ? 1 : 0.35} />
        </g>
      ))}
      <rect x="200" y="226" width="400" height="34" fill="#4E85BF" opacity="0.18" />
      <Line uid={uid} d="M200 243 H600" w={1.5} />
    </g>
  )
}

function Workflow({ uid }: { uid: string }) {
  // Checklist plus a location pin.
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="200" y={110 + i * 72} width="260" height="52" rx="14" fill="#121417" stroke="#89AACC" strokeOpacity="0.35" />
          <circle cx="228" cy={136 + i * 72} r="11" fill={i < 2 ? '#4E85BF' : 'none'} stroke="#89AACC" strokeWidth="1.5" />
          {i < 2 && <path d={`M222 ${136 + i * 72} l4 5 l8 -9`} stroke="#fff" strokeWidth="2" fill="none" />}
          <rect x="252" y={132 + i * 72} width={150 - i * 18} height="7" rx="3.5" fill="#f5f5f5" opacity="0.5" />
        </g>
      ))}
      <path d="M560 170c-30 0-52 22-52 50 0 40 52 82 52 82s52-42 52-82c0-28-22-50-52-50z" fill="#0f1114" stroke={`url(#${uid}-a)`} strokeWidth="2.5" />
      <circle cx="560" cy="220" r="14" fill="#89AACC" />
      <ellipse cx="560" cy="330" rx="46" ry="10" fill="none" stroke="#89AACC" strokeOpacity="0.4" strokeDasharray="4 6" />
    </g>
  )
}

const ART: Record<string, (p: { uid: string; seed: number }) => JSX.Element> = {
  hrms: Hrms,
  'nhm-finance': Finance,
  'nhm-hmis': Hmis,
  'tn-fd': TnFd,
  tender: DataScan,
  pmis: Workflow,
  nippon: Automation,
  shopyfest: Commerce,
  bea: Commerce,
  amazon: Automation,
  navilu: Crm,
  blue: Marketing,
  eprice: DataScan,
  aws: DataScan,
  protocol: Workflow,
}

export default function ProjectArt({ id, className = '' }: Props) {
  const uid = `art-${id}`
  const Art = ART[id]
  const seed = [...id].reduce((s, c) => s + c.charCodeAt(0), 0) % 11 + 2
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <Defs uid={uid} />
      <rect width="800" height="500" fill="#0d0d0d" />
      <rect width="800" height="500" fill={`url(#${uid}-glow)`} />
      <g transform="translate(400 250) scale(0.82) translate(-400 -250)">
        {Art ? <Art uid={uid} seed={seed} /> : <Marketing uid={uid} />}
      </g>
    </svg>
  )
}
