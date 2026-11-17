// Built-in animated art for projects that have no screenshots.
// Every number shown here comes from the project's own results.

export function LedgerVisual() {
  const rows = [
    ['TX-1042', 'acct 07 → 31', '-120.00', '+120.00'],
    ['TX-1043', 'acct 12 → 07', '-48.50', '+48.50'],
    ['TX-1044', 'acct 31 → 22', '-310.00', '+310.00'],
    ['TX-1045', 'acct 22 → 12', '-15.25', '+15.25'],
    ['TX-1046', 'acct 44 → 07', '-999.99', '+999.99'],
    ['TX-1047', 'acct 07 → 44', '-62.00', '+62.00'],
  ]
  return (
    <div className="vis ledger" aria-hidden="true">
      <div className="ledger-head"><span>debit</span><span>credit</span><b>Σ = 0.00</b></div>
      <div className="ledger-rows"><div className="ledger-scroll">
        {[...rows, ...rows].map((r, i) => (
          <div className="lrow" key={i}>
            <span className="id">{r[0]}</span><span className="who">{r[1]}</span>
            <span className="dr">{r[2]}</span><span className="cr">{r[3]}</span>
          </div>
        ))}
      </div></div>
      <div className="ledger-bars">
        <div><i style={{ '--w': '100%' }} /><span>pessimistic · 603 tps</span></div>
        <div><i style={{ '--w': '22%' }} /><span>optimistic · 132 tps</span></div>
      </div>
    </div>
  )
}

// A noisy GPS track with the Kalman-smoothed path drawing over it.
export function TrackVisual() {
  const pts = []
  const smooth = []
  for (let i = 0; i <= 40; i++) {
    const t = i / 40
    const x = 20 + t * 360
    const y = 150 + Math.sin(t * Math.PI * 2.2) * 70 - t * 30
    const n = Math.sin(i * 12.9898) * 43758.5453
    const r = (n - Math.floor(n) - 0.5) * 34
    const n2 = Math.sin(i * 78.233) * 12345.678
    const r2 = (n2 - Math.floor(n2) - 0.5) * 22
    pts.push([x + r2, y + r])
    smooth.push([x, y])
  }
  const d = (arr) => arr.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
  return (
    <div className="vis track" aria-hidden="true">
      <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeOpacity=".08" />
          </pattern>
        </defs>
        <rect width="400" height="280" fill="url(#grid)" />
        <path d={d(pts)} className="raw" />
        {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.4" className="fix" style={{ animationDelay: `${i * 0.05}s` }} />)}
        <path d={d(smooth)} className="kal" pathLength="1" />
      </svg>
      <div className="track-legend">
        <span><i className="l1" /> raw fixes · RMS 8.51 m</span>
        <span><i className="l2" /> Kalman · RMS 5.85 m</span>
      </div>
    </div>
  )
}

export function ProjectArt({ p, single = false }) {
  if (p.visual === 'ledger') return <LedgerVisual />
  if (p.visual === 'track') return <TrackVisual />
  const imgs = single ? p.images.slice(0, 1) : p.images
  return (
    <div className={`vis shots n${imgs.length}`}>
      {imgs.map((src, i) => <img key={src} src={src} alt={i === 0 ? `${p.name} screenshot` : ''} loading="lazy" />)}
    </div>
  )
}
