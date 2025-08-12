import { Link } from 'react-router-dom'
import { H1, Card } from '../components/ui'

export default function Intake({flow}:{flow:'flow4'|'flow6'}){
  const next = flow === 'flow4' ? '/flow4/enter' : '/flow6/nnr'
  return (
    <div>
      <H1>Data intake</H1>
      <p>Connect appraisal & tax data</p>
      <div className="grid3">
        <Card title="CAD Certification">
          <p>Upload the certified roll extract or connect via API.</p>
          <button className="btn secondary">Connect</button>
          <div className="drop">Optional: drag file here (mock)</div>
        </Card>
        <Card title="Spindle Tax System">
          <p>Pull prior‑year levy, M&O/Debt splits, collections.</p>
          <button className="btn secondary">Connect</button>
        </Card>
        <Card title="TIF / Annexation">
          <p>Provide captured value and zone info.</p>
          <button className="btn secondary">Connect</button>
        </Card>
      </div>
      <div style={{display:'flex', justifyContent:'space-between', marginTop:16}}>
        <Link className="btn ghost" to={flow==='flow4'?'/flow4/start':'/flow6/start'}>← Back</Link>
        <Link className="btn" to={next}>Continue →</Link>
      </div>
    </div>
  )
}
