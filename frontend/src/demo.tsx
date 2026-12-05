import { Link } from 'react-router-dom'
import { Notice } from './shared'

export function Demo(){
 return <section className="demo-page stack">
  <Notice/>
  <header className="stack">
   <p className="eyebrow">SELAMAT SOS WALKTHROUGH</p>
   <h1>See how SELAMAT SOS works</h1>
   <p className="lead">A short walkthrough of how a caller can share an emergency report and how a responder can review it.</p>
  </header>
  <div className="demo-video-frame">
   <video controls playsInline preload="metadata" aria-label="SELAMAT SOS demonstration video">
    <source src="/selamat-sos-demo.mp4" type="video/mp4"/>
    Your browser does not support the video element. <a href="/selamat-sos-demo.mp4">Open the video</a>.
   </video>
  </div>
  <p className="muted">The video is presented as provided; its recording source and any AI-generated content have not been independently verified.</p>
  <section className="panel stack">
   <h2>About this demo</h2>
   <p>This prototype shows caller reporting, an AI-assisted summary for human review, and a responder dashboard. Reports are fictional and all dispatcher actions are simulated.</p>
   <p className="muted">AI output may be incomplete or incorrect. It is not a confirmed emergency assessment. For a real emergency in Malaysia, call 999 yourself.</p>
   <div className="actions"><Link className="button secondary" to="/">Try the caller form</Link><Link className="button secondary" to="/dispatch/login">Open responder demo</Link></div>
  </section>
 </section>
}
