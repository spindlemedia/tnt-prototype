import { Link, useLocation } from 'react-router-dom'
import { H1 } from '../components/ui'

export default function Review({flow}:{flow:'flow4'|'flow6'}){
  const loc = useLocation()
  const back = flow==='flow4' ? '/flow4/enter' : '/flow6/adjust'
  return (
    <div>
      <H1>Review & export</H1>
      <div className="tabs">
        <button className="tab active">Summary</button>
        <button className="tab">Explain my numbers</button>
        <button className="tab">Export</button>
      </div>
      <div className="pillRow">
        <div className="pill big"><div className="title">No-new-revenue</div><div className="value">0.000000</div><div className="unit">per $100</div></div>
        <div className="pill big"><div className="title">Debt rate</div><div className="value">0.000000</div><div className="unit">per $100</div></div>
        <div className="pill big"><div className="title">Voter-approval</div><div className="value">0.000000</div><div className="unit">per $100</div></div>
      </div>
      <div style={{display:'flex', justifyContent:'space-between', marginTop:16}}>
        <Link className="btn ghost" to={back}>← Back</Link>
        <button className="btn" disabled>✓ Finish (mock)</button>
      </div>
    </div>
  )
}
