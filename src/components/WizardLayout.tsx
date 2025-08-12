import { Link, Outlet, useLocation } from 'react-router-dom'
import Logo from '/Spindlemedia_Name+Mark-Stacked_Color_RGB-Transparent.png'

const brandBlue = '#007CAA'
const ink = '#0b0c0e'

type Props = { flow: 'flow4' | 'flow6' }

const steps4 = [
  { key:'start', label:'Start', help:'Choose unit type, form & year' },
  { key:'intake', label:'Data intake', help:'Import CSV or connect systems' },
  { key:'enter', label:'Enter figures', help:'Answer questions for your form' },
  { key:'review', label:'Review & export', help:'Diffs, validation, and downloads' },
] as const

const steps6 = [
  { key:'start', label:'Start', help:'Create or resume a TNT filing' },
  { key:'intake', label:'Data intake', help:'Connect appraisal & tax data' },
  { key:'nnr', label:'NNR basics', help:'Enter prior-year core fields' },
  { key:'voter', label:'Voter-approval', help:'M&O and debt inputs' },
  { key:'adjust', label:'Adjustments', help:'Sales tax, pollution, unused increment' },
  { key:'review', label:'Review & export', help:'Validate, explain, publish' },
] as const

export default function WizardLayout({flow}:Props){
  const location = useLocation()
  const steps = flow === 'flow4' ? steps4 : steps6
  const current = steps.findIndex(s => location.pathname.includes('/'+s.key))
  const progress = Math.round(((current+1)/steps.length)*100)

  return (
    <div className="layout">
      <header className="header">
        <img src={Logo} alt="Spindlemedia" width={140}/>
        <div className="env">Prototype</div>
      </header>

      <div className="content">
        <aside className="side">
          <h2>Truth-in-Taxation</h2>
          <ol className="stepper">
            {steps.map((s, i) => {
              const done = i < current
              const active = i === current
              const base = flow === 'flow4' ? '/flow4' : '/flow6'
              return (
                <li key={s.key} className={active ? 'active' : done ? 'done' : ''}>
                  <Link to={`${base}/${s.key}`}>
                    <span className="num">{i+1}</span>
                    <div className="info">
                      <div className="label">{s.label}</div>
                      <div className="help">{s.help}</div>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ol>
        </aside>

        <main className="main">
          <div className="proto-note">
            Prototype — Single-file mockup — formulas and data are illustrative.
          </div>
          <div className="card">
            <div className="progress"><div style={{width: progress+'%'}}/></div>
            <Outlet/>
          </div>
        </main>
      </div>
    </div>
  )
}
