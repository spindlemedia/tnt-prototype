import { Link } from 'react-router-dom'
import { H1, Field, Row, Card } from '../components/ui'

export default function Start({flow}:{flow:'flow4'|'flow6'}){
  const next = flow === 'flow4' ? '/flow4/intake' : '/flow6/intake'
  return (
    <div>
      <H1>Start</H1>
      <p>Choose unit type, form & year</p>
      <Row>
        <Field label="Tax year" placeholder="2025" />
        <Field label="Taxing unit type" placeholder="City" />
      </Row>
      <div style={{height:12}}/>
      <Card title="Comptroller form">
        <Field label="Form" placeholder="50-856 — Taxing units (other than school/water)" />
        <p style={{fontSize:12,color:'#5f6973'}}>We’ll tailor questions and exports to the selected form.</p>
      </Card>
      <div style={{display:'flex', justifyContent:'flex-end', marginTop:16}}>
        <Link className="btn" to={next}>Continue →</Link>
      </div>
    </div>
  )
}
