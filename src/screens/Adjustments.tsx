import { Link } from 'react-router-dom'
import { H1, Field, Card } from '../components/ui'

export default function Adjustments(){
  return (
    <div>
      <H1>Adjustments</H1>
      <p>Sales tax, pollution, unused increment</p>
      <div className="grid2">
        <Card title="Sales tax to reduce property tax">
          <p>Collects additional sales tax?</p>
          <div className="toggle">
            <span className="knob"/>
          </div>
          <p className="muted">If enabled, the app will compute the sales‑tax gain rate offset.</p>
        </Card>
        <Card title="Other adjustments">
          <Field label="Pollution control add‑on (rate)" placeholder="e.g. 0.003000" />
          <Field label="Unused increment rate" placeholder="e.g. 0.002500" />
        </Card>
      </div>
      <div className="running">
        <div className="pill"><div className="title">NNR (est.)</div><div className="value">0.000000</div><div className="unit">per $100</div></div>
        <div className="pill"><div className="title">Debt rate (est.)</div><div className="value">0.000000</div><div className="unit">per $100</div></div>
        <div className="pill"><div className="title">Voter‑approval (est.)</div><div className="value">0.000000</div><div className="unit">per $100</div></div>
      </div>
      <div style={{display:'flex', justifyContent:'space-between', marginTop:16}}>
        <Link className="btn ghost" to="/flow6/voter">← Back</Link>
        <Link className="btn" to="/flow6/review">Continue →</Link>
      </div>
    </div>
  )
}
