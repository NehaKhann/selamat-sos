import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ExternalLink, Waves, TriangleAlert } from 'lucide-react'

const projectDashboard = 'https://jpsselgis.selangor.gov.my/portal/apps/opsdashboard/index.html#/c77f032296b345e0854405701c6f5c4f'
const waterLevelSource = 'https://publicinfobanjir.water.gov.my/aras-air/data-paras-air/'

const formatDepth = (value: number) => `${value.toFixed(2)} m`

export function FloodModel() {
  const [depth, setDepth] = useState(0.1)
  const [triggerLevel, setTriggerLevel] = useState(0.3)
  const alertTriggered = depth >= triggerLevel
  const waterlineHeight = Math.min(80, depth / 1.5 * 80)

  return <main className="flood-model-page">
    <nav className="flood-model-topline" aria-label="Page navigation">
      <Link to="/about">← About SELAMAT SOS</Link>
      <span className="flood-demo-tag">SCENARIO · NOT A LIVE WARNING</span>
    </nav>

    <header className="flood-model-heading">
      <p className="flood-eyebrow">FLOOD IMPACT VISUALIZER</p>
      <h1>See the water rise.</h1>
      <p>Explore an illustrative water-depth scenario around this tropical house. Adjust the depth and demo trigger to see when the on-screen advisory changes.</p>
    </header>

    <section className="flood-house-card" aria-label="Illustrative house flood visualization">
      <div className="flood-house-stage" style={{ '--water-height': `${waterlineHeight}%` } as CSSProperties}>
        <img src="/tropical-house-flood-reference.jpg" alt="User-provided Blender scene of a tropical house among palms, cropped to remove Blender panels" />
        <div className="flood-house-water" aria-hidden="true"><span className="flood-waterline"/></div>
        <span className="flood-house-depth"><Waves size={15} aria-hidden="true"/>{formatDepth(depth)} scenario depth</span>
        <span className="flood-house-caption">Illustrative overlay · not to scale</span>
      </div>
      <div className={`flood-alert-state${alertTriggered ? ' is-triggered' : ''}`} role="status" aria-live="polite">
        <span className="flood-alert-icon">{alertTriggered ? <TriangleAlert size={20} aria-hidden="true"/> : <Waves size={20} aria-hidden="true"/>}</span>
        <div><strong>{alertTriggered ? 'Illustrative trigger reached' : 'Below the demo trigger'}</strong><span>{alertTriggered ? `Scenario depth is at or above the selected ${formatDepth(triggerLevel)} demo threshold.` : `This scenario reaches the selected ${formatDepth(triggerLevel)} demo threshold at or above that level.`}</span></div>
        <span className="flood-alert-pill">{alertTriggered ? 'DEMO ALERT' : 'MONITOR'}</span>
      </div>
    </section>

    <section className="flood-controls" aria-label="Flood scenario controls">
      <div className="flood-control-card">
        <div className="flood-control-heading"><span className="flood-control-index">01</span><div><p className="flood-eyebrow">SCENARIO INPUT</p><h2>Water depth</h2></div><output htmlFor="flood-depth">{formatDepth(depth)}</output></div>
        <label className="flood-range-label" htmlFor="flood-depth">Illustrative depth above the model’s ground datum</label>
        <input id="flood-depth" type="range" min="0" max="1.5" step="0.05" value={depth} aria-valuetext={formatDepth(depth)} onChange={event => setDepth(Number(event.target.value))}/>
        <div className="flood-range-ends"><span>0.00 m</span><span>1.50 m</span></div>
        <p className="flood-control-note">The image has no verified scale or surveyed elevation. This value drives a visual overlay only; it is not a measurement of this property.</p>
      </div>

      <div className="flood-control-card threshold-card">
        <div className="flood-control-heading"><span className="flood-control-index">02</span><div><p className="flood-eyebrow">LOCAL DEMO RULE</p><h2>Alert trigger</h2></div><output htmlFor="flood-trigger">{formatDepth(triggerLevel)}</output></div>
        <label className="flood-range-label" htmlFor="flood-trigger">Change the illustrative trigger level</label>
        <input id="flood-trigger" type="range" min="0.1" max="0.8" step="0.05" value={triggerLevel} aria-valuetext={formatDepth(triggerLevel)} onChange={event => setTriggerLevel(Number(event.target.value))}/>
        <div className="flood-range-ends"><span>0.10 m</span><span>0.80 m</span></div>
        <p className="flood-control-note">Default 0.30 m is a configurable demo assumption—not a JPS threshold, building assessment, or recommended safety limit.</p>
      </div>
    </section>

    <section className="flood-context-grid" aria-label="Official flood information">
      <article className="flood-context-card">
        <span className="flood-source-icon"><Waves size={18} aria-hidden="true"/></span>
        <div><p className="flood-eyebrow">RIVER LEVELS · OFFICIAL</p><h2>Check station thresholds</h2><p>JPS water-level alert thresholds are specific to each monitoring station. Use the official reading and its Normal, Waspada, Amaran, and Bahaya levels; they cannot be inferred from this house image.</p><a href={waterLevelSource} target="_blank" rel="noreferrer">Open JPS Public InfoBanjir <ExternalLink size={14} aria-hidden="true"/></a></div>
      </article>
      <article className="flood-context-card project-context-card">
        <span className="flood-source-icon"><ArrowUpRight size={18} aria-hidden="true"/></span>
        <div><p className="flood-eyebrow">SELANGOR · PROJECT MAP</p><h2>Flood mitigation projects</h2><p>View JPS Selangor’s project dashboard for project locations and implementation status. Project progress is context only; it is not a live water-level or flood alert feed.</p><a href={projectDashboard} target="_blank" rel="noreferrer">Open JPS Selangor dashboard <ExternalLink size={14} aria-hidden="true"/></a></div>
      </article>
    </section>

    <footer className="flood-safety-note"><TriangleAlert size={18} aria-hidden="true"/><p><strong>Advisory prototype only.</strong> The visual and trigger are not connected to sensors, official warnings, or emergency dispatch, and cannot determine whether a location is safe. For a real emergency in Malaysia, call 999.</p></footer>
  </main>
}
