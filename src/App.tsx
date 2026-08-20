import { useEffect, useMemo, useState } from 'react'
import './App.css'

type Current = 'spark' | 'current' | 'anchor'
type Gesture = 'touch' | 'tend' | 'rest' | null
type Fragment = { id: number; text: string; current: Current; x: number; y: number; gesture: Gesture }

const storeKey = 'undercurrent-fragments'
const seedFragments: Fragment[] = [
  { id: 1, text: 'Ask Jo about the library idea', current: 'spark', x: 19, y: 24, gesture: null },
  { id: 2, text: 'That feeling after the train ride', current: 'current', x: 45, y: 43, gesture: 'touch' },
  { id: 3, text: 'Replace the kitchen light', current: 'anchor', x: 73, y: 29, gesture: null },
  { id: 4, text: 'Read the short story again', current: 'spark', x: 31, y: 70, gesture: 'rest' },
  { id: 5, text: 'Shape the small workshop', current: 'current', x: 66, y: 67, gesture: 'tend' },
]

const currentCopy: Record<Current, { label: string; sentence: string }> = {
  spark: { label: 'Spark', sentence: 'A signal worth keeping open.' },
  current: { label: 'Current', sentence: 'Something with an active pull.' },
  anchor: { label: 'Anchor', sentence: 'A weight that asks to be seen.' },
}

export default function App() {
  const [fragments, setFragments] = useState<Fragment[]>(seedFragments)
  const [selectedId, setSelectedId] = useState(2)
  const [ready, setReady] = useState(false)
  const [composerOpen, setComposerOpen] = useState(false)
  const [fragmentText, setFragmentText] = useState('')
  const [newCurrent, setNewCurrent] = useState<Current>('spark')

  useEffect(() => {
    const saved = localStorage.getItem(storeKey)
    if (saved) {
      try { setFragments(JSON.parse(saved) as Fragment[]) } catch { localStorage.removeItem(storeKey) }
    }
    setReady(true)
  }, [])
  useEffect(() => { if (ready) localStorage.setItem(storeKey, JSON.stringify(fragments)) }, [fragments, ready])

  const selected = fragments.find((fragment) => fragment.id === selectedId) ?? fragments[0]
  const counts = useMemo(() => ({ spark: fragments.filter((f) => f.current === 'spark').length, current: fragments.filter((f) => f.current === 'current').length, anchor: fragments.filter((f) => f.current === 'anchor').length }), [fragments])
  function setGesture(gesture: Gesture) { if (selected) setFragments((items) => items.map((item) => item.id === selected.id ? { ...item, gesture } : item)) }
  function addFragment() {
    const text = fragmentText.trim()
    if (!text) return
    const positions = [[82, 72], [12, 54], [56, 18], [83, 48], [39, 82]]
    const [x, y] = positions[fragments.length % positions.length]
    const created = { id: Date.now(), text, current: newCurrent, x, y, gesture: null as Gesture }
    setFragments((items) => [...items, created]); setSelectedId(created.id); setFragmentText(''); setComposerOpen(false)
  }

  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#top"><span className="brand-loop">∿</span><span>UNDERCURRENT</span></a><div className="top-meta"><span>A private attention map</span><button type="button" onClick={() => setComposerOpen(true)}>+ Capture a signal</button></div></header>
    <main id="top">
      <section className="intro"><div><p className="eyebrow">Attention cartography / 01</p><h1>NOTICE WHAT<br />IS <em>MOVING</em><br />BELOW.</h1></div><p>Not every thought needs to become a task. Map the fragments first, then choose the smallest relationship you want to have with one of them.</p></section>
      <section className="legend"><div><span className="legend-orb spark" /><p><b>{counts.spark}</b> sparks</p><small>Signals worth keeping open</small></div><div><span className="legend-orb current" /><p><b>{counts.current}</b> currents</p><small>Something with an active pull</small></div><div><span className="legend-orb anchor" /><p><b>{counts.anchor}</b> anchors</p><small>Weights that ask to be seen</small></div><button onClick={() => { setFragments(seedFragments); setSelectedId(2) }}>Reset the sample map ↻</button></section>
      <section className="map-layout"><div className="map-panel"><div className="map-head"><div><p className="eyebrow">The current field</p><h2>No rankings. No queue.</h2></div><span>select any signal</span></div><div className="map-canvas"><svg className="field-lines" viewBox="0 0 1000 640" aria-hidden="true"><path d="M-10 152 C170 47 255 252 439 154 S752 12 1020 124" /><path d="M-20 318 C144 204 269 433 503 300 S765 216 1010 312" /><path d="M-20 492 C183 387 287 599 541 464 S774 389 1020 480" /><circle cx="509" cy="319" r="169" /><circle cx="509" cy="319" r="284" /></svg>{fragments.map((fragment) => <button key={fragment.id} className={`signal ${fragment.current} ${selected?.id === fragment.id ? 'selected' : ''} ${fragment.gesture ? 'has-gesture' : ''}`} style={{ left: `${fragment.x}%`, top: `${fragment.y}%` }} onClick={() => setSelectedId(fragment.id)}><span className="signal-core">{fragment.gesture === 'touch' ? '·' : fragment.gesture === 'tend' ? '×' : fragment.gesture === 'rest' ? '—' : ''}</span><i>{fragment.text}</i></button>)}<span className="axis-label west">LOW PULL</span><span className="axis-label east">STRONG PULL</span><span className="axis-label north">UNFORMED</span><span className="axis-label south">READY</span></div></div>
      {selected && <aside className="selection-panel"><div className="selection-top"><span className={`current-chip ${selected.current}`}>{currentCopy[selected.current].label}</span><span className="selection-index">0{fragments.findIndex((f) => f.id === selected.id) + 1}</span></div><p className="selected-copy">{selected.text}</p><p className="current-description">{currentCopy[selected.current].sentence}</p><div className="relationship"><p className="eyebrow">Choose a relationship</p><button className={selected.gesture === 'touch' ? 'active touch' : ''} onClick={() => setGesture('touch')}><span>01</span><b>Touch it</b><small>Two minutes. No outcome required.</small></button><button className={selected.gesture === 'tend' ? 'active tend' : ''} onClick={() => setGesture('tend')}><span>02</span><b>Tend it</b><small>Give it one deliberate next move.</small></button><button className={selected.gesture === 'rest' ? 'active rest' : ''} onClick={() => setGesture('rest')}><span>03</span><b>Let it rest</b><small>Keep it visible, without asking now.</small></button></div>{selected.gesture && <div className="gesture-note">Marked as <b>{selected.gesture === 'touch' ? 'touched' : selected.gesture === 'tend' ? 'tended' : 'resting'}</b>. You can change this any time.</div>}</aside>}</section>
      <section className="how-it-works"><div><span>01</span><b>Capture</b><p>Save the fragment before it has to justify itself.</p></div><div><span>02</span><b>Locate</b><p>Give it a current, not an artificial priority.</p></div><div><span>03</span><b>Relate</b><p>Choose a small gesture—not a productivity promise.</p></div></section>
    </main><footer><span>UNDERCURRENT / BROWSER-LOCAL / NO SCORE</span><span>Your map lives in this browser.</span></footer>
    {composerOpen && <div className="modal-backdrop" onMouseDown={() => setComposerOpen(false)}><section className="composer" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}><button className="close" onClick={() => setComposerOpen(false)}>×</button><p className="eyebrow">A new signal</p><h2>What is asking for a little space?</h2><textarea autoFocus value={fragmentText} onChange={(event) => setFragmentText(event.target.value)} placeholder="A half-formed thought is enough." /><div className="current-picker">{(['spark', 'current', 'anchor'] as Current[]).map((current) => <button className={newCurrent === current ? `chosen ${current}` : ''} key={current} onClick={() => setNewCurrent(current)}><span className={`legend-orb ${current}`} />{currentCopy[current].label}</button>)}</div><button className="place-button" onClick={addFragment}>Place it in the field →</button></section></div>}
  </div>
}
