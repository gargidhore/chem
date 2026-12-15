import { useEffect, useState } from 'react'
import Battery3D, { IntroBackdrop3D } from './components/Battery3D.jsx'

const VOLTS = [3.0, 3.6, 3.7, 3.8, 3.95, 4.2]
const volts = (soc) => {
  const p = soc * 5, i = Math.min(Math.floor(p), 4)
  return VOLTS[i] + (VOLTS[i + 1] - VOLTS[i]) * (p - i)
}

const RECYCLE = [
  ['Spent Li-ion cell', 'Collect & fully discharge for thermal safety', 'State: Decommissioned'],
  ['Mechanical shredding', 'Inert atmosphere; sieving yields black mass', 'Output: Li/Co/Ni/C powder'],
  ['Acid leaching', '2LiCoO₂ + 3H₂SO₄ + H₂O₂ → 2CoSO₄ + Li₂SO₄ + O₂ + 4H₂O', 'Hydrometallurgy'],
  ['Selective recovery', 'Solvent extraction & crystallisation; Na₂CO₃ precipitates Li₂CO₃', 'CoSO₄ · NiSO₄ · Li₂CO₃'],
  ['Cathode resynthesis', 'Co-precipitate precursor, mix Li₂CO₃, calcine', 'New LiCoO₂ / NMC'],
]

function Choice({ label, value, set, options }) {
  return (
    <div role="group" aria-label={label} className="flex gap-2">
      {options.map(([v, text]) => (
        <button key={String(v)} className="btn" aria-pressed={value === v} onClick={() => set(v)}>{text}</button>
      ))}
    </div>
  )
}

function IntroSlide({ onEnter }) {
  const [exiting, setExiting] = useState(false)
  const triggerEnter = () => {
    if (exiting) return
    setExiting(true)
    setTimeout(onEnter, 480)
  }

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerEnter() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [exiting])

  return (
    <section
      className={`fixed inset-0 z-50 flex items-center overflow-hidden bg-[#080e1a] transition-all duration-500 ${
        exiting ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      <div className="absolute inset-0">
        <IntroBackdrop3D />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#080e1af2_0%,#080e1acc_44%,transparent_75%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-12 lg:px-16">
        <div className="max-w-xl text-left">
          <p className="animate-title-1 inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-slate-950/70 px-4 py-1.5 text-[11px] font-semibold tracking-widest text-cyan-300 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" />
            ENGINEERING CHEMISTRY · ELECTROCHEMISTRY &amp; ENERGY STORAGE
          </p>

          <h1 className="animate-title-2 title-shimmer mt-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-6xl">
            LITHIUM-ION BATTERY
          </h1>
          <p className="animate-title-2 mt-3 text-lg font-medium tracking-wide text-slate-200 sm:text-2xl">
            Electrochemical Mechanism &amp; Cell Architecture
          </p>

          <p className="animate-title-3 mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            Explore 3D Li⁺ intercalation across graphite and layered transition-metal oxide electrodes,
            real-time redox half-reactions, and closed-loop hydrometallurgical recycling.
          </p>

          <div className="animate-title-3 mt-6 flex flex-wrap gap-2.5 text-xs text-slate-200">
            {['3D Crystal Intercalation', 'Live e⁻ & Li⁺ Transport', '18650 · Pouch · Prismatic', 'Circular Recycling'].map((tag) => (
              <span key={tag} className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur-sm">{tag}</span>
            ))}
          </div>

          <div className="animate-title-4 mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={triggerEnter}
              className="enter-btn cursor-pointer rounded-full border border-cyan-200/70 bg-gradient-to-r from-cyan-300 via-sky-300 to-teal-300 px-8 py-3.5 text-sm font-bold tracking-wide text-slate-950 sm:text-base"
            >
              Enter Interactive 3D Lab →
            </button>
            <span className="text-xs text-slate-400">Press Enter or click to launch</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [mode, setMode] = useState('discharge')
  const [soc, setSoc] = useState(0.7)
  const [exploded, setExploded] = useState(false)
  const [geometry, setGeometry] = useState('cylindrical')
  const [activeStep, setActiveStep] = useState(2)

  const dis = mode === 'discharge'
  const arrow = dis ? '→' : '←'
  const currentV = volts(soc)
  const vPct = Math.round(((currentV - 3.0) / 1.2) * 100)

  const reactions = [
    {
      role: dis ? 'OXIDATION · ANODE' : 'REDUCTION · CATHODE',
      accent: dis ? 'border-orange-400/70 text-orange-300' : 'border-emerald-400/70 text-emerald-300',
      badge: dis ? 'bg-orange-400/15 text-orange-300' : 'bg-emerald-400/15 text-emerald-300',
      name: 'Graphite (Cu collector side)',
      eq: `LiₓC₆ ${arrow} C₆ + xLi⁺ + xe⁻`,
    },
    {
      role: dis ? 'REDUCTION · CATHODE' : 'OXIDATION · ANODE',
      accent: dis ? 'border-emerald-400/70 text-emerald-300' : 'border-orange-400/70 text-orange-300',
      badge: dis ? 'bg-emerald-400/15 text-emerald-300' : 'bg-orange-400/15 text-orange-300',
      name: 'Metal oxide (Al collector side)',
      eq: `Li₁₋ₓCoO₂ + xLi⁺ + xe⁻ ${arrow} LiCoO₂`,
    },
  ]

  if (showIntro) {
    return <IntroSlide onEnter={() => setShowIntro(false)} />
  }

  return (
    <main className="poster-enter mx-auto max-w-[1520px] p-4 lg:p-6">
      <header className="mb-4 flex flex-col items-center justify-between gap-3 border-b border-cyan-300/35 pb-4 lg:flex-row lg:text-left">
        <div className="text-center lg:text-left">
          <h1 className="title-shimmer text-2xl font-bold lg:text-4xl">
            LITHIUM-ION BATTERY: ELECTROCHEMICAL MECHANISM &amp; CELL ARCHITECTURE
          </h1>
          <p className="mt-1.5 text-sm italic text-slate-300">
            Interactive 3D Visualization of Intercalation, Redox Half-Reactions &amp; Circular Recycling
          </p>
        </div>
        <div className="no-print flex shrink-0 items-center gap-2">
          <button
            onClick={() => window.print()}
            className="cursor-pointer rounded-full border border-emerald-300/40 bg-emerald-300/15 px-4 py-1.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-300/25"
          >
            ⎙ Save Poster PDF
          </button>
          <button
            onClick={() => setShowIntro(true)}
            className="cursor-pointer rounded-full border border-cyan-300/35 bg-cyan-300/10 px-4 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-300/20"
          >
            ↺ Replay Intro Slide
          </button>
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-[1fr_400px]">
        <div className="flex flex-col gap-4">
          <section className="card relative h-[520px] !p-0 overflow-hidden lg:h-auto lg:min-h-[640px] lg:flex-1">
            <div className="absolute inset-0">
              <Battery3D mode={mode} soc={soc} exploded={exploded} geometry={geometry} />
            </div>
            <div className="pointer-events-none absolute left-3 top-3 rounded-xl border border-white/10 bg-slate-950/65 px-3 py-2 text-xs text-slate-200 backdrop-blur-md">
              <div><span className="text-cyan-300">●</span> Li⁺ in LiPF₆ / organic carbonate electrolyte</div>
              <div><span className="text-yellow-300">●</span> e⁻ through external circuit only</div>
              <div className="mt-1 text-[11px] text-slate-400">Drag to rotate · Scroll to zoom</div>
            </div>
            <div className="pointer-events-none absolute right-3 top-3 rounded-xl border border-cyan-300/25 bg-slate-950/65 px-3 py-1.5 text-right backdrop-blur-md">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Cell Potential</div>
              <div className="text-lg font-bold text-cyan-300">{currentV.toFixed(2)} V</div>
            </div>
          </section>

          <section className="card grid gap-3 sm:grid-cols-2">
            <Choice label="Reaction mode" value={mode} set={setMode} options={[['discharge', 'Discharge (galvanic)'], ['charge', 'Charge (electrolytic)']]} />
            <Choice label="Layer view" value={exploded} set={setExploded} options={[[false, 'Assembled'], [true, 'Exploded layers']]} />
            <label className="text-sm">
              <div className="flex items-center justify-between">
                <span>State of charge: <b>{Math.round(soc * 100)}%</b></span>
                <span className="text-xs font-semibold text-cyan-300">{currentV.toFixed(2)} V</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={Math.round(soc * 100)}
                onChange={(e) => setSoc(e.target.value / 100)}
                className="mt-2 w-full accent-cyan-300"
              />
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 via-cyan-300 to-emerald-400 transition-all duration-150"
                  style={{ width: `${Math.max(4, vPct)}%` }}
                />
              </div>
            </label>
            <Choice label="Cell geometry" value={geometry} set={setGeometry} options={[['cylindrical', 'Cylindrical 18650'], ['pouch', 'Pouch'], ['prismatic', 'Prismatic']]} />
          </section>
        </div>

        <aside className="flex flex-col gap-4">
          <section className="card">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">{dis ? 'Discharge' : 'Charge'} Half-Reactions</h2>
              <span className="rounded-full border border-yellow-300/35 bg-yellow-300/10 px-2.5 py-0.5 text-[11px] font-semibold text-yellow-200">
                e⁻: {dis ? 'Cu → Al' : 'Al → Cu'}
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              {reactions.map((r) => (
                <div key={r.name} className={`rounded-xl border-l-2 bg-black/30 p-3 ${r.accent}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-300">{r.name}</span>
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wider ${r.badge}`}>{r.role}</span>
                  </div>
                  <p className="mt-1.5 font-mono text-[14px] text-slate-100">{r.eq}</p>
                </div>
              ))}

              <div className="rounded-xl border border-cyan-300/30 bg-cyan-950/30 p-3">
                <div className="flex items-center justify-between text-xs text-cyan-200">
                  <span>Overall Cell (E° ≈ 3.7 V)</span>
                  <span>x ≈ {soc.toFixed(2)}</span>
                </div>
                <p className="mt-1 font-mono text-[14px] font-semibold text-white">
                  LiₓC₆ + Li₁₋ₓCoO₂ {arrow} C₆ + LiCoO₂
                </p>
              </div>
            </div>

            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              Schematic model: practical LiCoO₂ cells cycle ~50% of Li⁺; the voltage curve is illustrative.
            </p>
          </section>

          <section className="card">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Closed-Loop Recycling</h2>
              <span className="rounded-full border border-emerald-300/35 bg-emerald-300/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                ↻ Circular Flow
              </span>
            </div>

            <ol className="mt-3 space-y-1.5">
              {RECYCLE.map(([title, text, badge], i) => {
                const selected = activeStep === i
                return (
                  <li key={title}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(i)}
                      className={`w-full cursor-pointer rounded-xl border p-2.5 text-left transition ${
                        selected
                          ? 'border-emerald-300/50 bg-emerald-400/10'
                          : 'border-white/10 bg-black/20 hover:border-emerald-300/30'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                          selected ? 'bg-emerald-300 text-slate-950' : 'bg-emerald-300/20 text-emerald-200'
                        }`}>
                          {i + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-slate-100">{title}</p>
                            <span className="truncate text-[10px] font-medium text-emerald-300/90">{badge}</span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-300">{text}</p>
                        </div>
                      </div>
                    </button>
                  </li>
                )
              })}
            </ol>

            <p className="mt-3 text-xs font-medium text-emerald-300">
              ↻ Resynthesized LiCoO₂ / NMC re-enters new cell manufacturing, closing the material loop.
            </p>
          </section>
        </aside>
      </div>
    </main>
  )
}
