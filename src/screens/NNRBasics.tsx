import { Link } from 'react-router-dom'
import { H1, Field, Row, Card } from '../components/ui'

export default function NNRBasics(){
  return (
    <div>
      <H1>NNR basics</H1>
      <p>Enter prior‑year core fields</p>
      <Row>
        <Field label="Prior year levy (M&O)" />
        <Field label="Prior year levy (Debt)" />
      </Row>
      <Row>
        <Field label="Current year new improvements" />
        <Field label="TIF captured value" />
      </Row>
      <div style={{display:'flex', justifyContent:'space-between', marginTop:16}}>
        <Link className="btn ghost" to="/flow6/intake">← Back</Link>
        <Link className="btn" to="/flow6/voter">Continue →</Link>
      </div>
    </div>
  )
}
