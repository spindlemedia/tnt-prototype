import { Link } from 'react-router-dom'
import { H1, Field, Row } from '../components/ui'

export default function VoterApproval(){
  return (
    <div>
      <H1>Voter‑approval</H1>
      <p>M&O and debt inputs</p>
      <Row>
        <Field label="Current year M&O budget need ($)" />
        <Field label="Debt service requirement ($)" />
      </Row>
      <Row>
        <Field label="Refunds for years before prior year ($)" />
        <Field label="Anticipated collection rate (%)" />
      </Row>
      <div style={{display:'flex', justifyContent:'space-between', marginTop:16}}>
        <Link className="btn ghost" to="/flow6/nnr">← Back</Link>
        <Link className="btn" to="/flow6/adjust">Continue →</Link>
      </div>
    </div>
  )
}
