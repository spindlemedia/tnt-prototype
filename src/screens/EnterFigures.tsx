import { Link } from 'react-router-dom'
import { H1, Field, Row, Card } from '../components/ui'

export default function EnterFigures({flow}:{flow:'flow4'}){
  return (
    <div>
      <H1>Enter figures</H1>
      <Card title="Prototype — 50-856">
        <p>Import‑only demo. TrueProdigy <code>TaxableValue</code> maps to <code>Line18a</code>. Additional lines and validations to follow.</p>
      </Card>
      <Row>
        <Field label="18A. Total current year taxable value" placeholder="" />
        <Field label="4. Prior‑year total adopted rate ($/100)" placeholder="" />
      </Row>
      <Row>
        <Field label="15. Refunds for years before prior year" placeholder="" />
        <Field label="33A. Anticipated collection rate (%)" placeholder="" />
      </Row>
      <div className="sidePreview">
        <div className="previewTitle">Preview — 50‑856</div>
        <p>Full math coming next — this will display NNR, debt, and voter‑approval once we wire all lines.</p>
        <p><b>Line 18A (from import)</b> 0</p>
      </div>
      <div style={{display:'flex', justifyContent:'space-between', marginTop:16}}>
        <Link className="btn ghost" to="/flow4/intake">← Back</Link>
        <Link className="btn" to="/flow4/review">Continue →</Link>
      </div>
    </div>
  )
}
