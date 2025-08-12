import { Routes, Route, Navigate } from 'react-router-dom'
import Start from './screens/Start'
import Intake from './screens/Intake'
import EnterFigures from './screens/EnterFigures'
import NNRBasics from './screens/NNRBasics'
import VoterApproval from './screens/VoterApproval'
import Adjustments from './screens/Adjustments'
import Review from './screens/Review'
import WizardLayout from './components/WizardLayout'

// Two flows are available:
//  - 4-step: Start → Intake → EnterFigures → Review
//  - 6-step: Start → Intake → NNRBasics → VoterApproval → Adjustments → Review

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/flow4/start" replace />} />
      <Route path="/flow4" element={<WizardLayout flow="flow4" />}>
        <Route index element={<Navigate to="start" replace />} />
        <Route path="start" element={<Start flow="flow4" />} />
        <Route path="intake" element={<Intake flow="flow4" />} />
        <Route path="enter" element={<EnterFigures flow="flow4" />} />
        <Route path="review" element={<Review flow="flow4" />} />
      </Route>

      <Route path="/flow6" element={<WizardLayout flow="flow6" />}>
        <Route index element={<Navigate to="start" replace />} />
        <Route path="start" element={<Start flow="flow6" />} />
        <Route path="intake" element={<Intake flow="flow6" />} />
        <Route path="nnr" element={<NNRBasics />} />
        <Route path="voter" element={<VoterApproval />} />
        <Route path="adjust" element={<Adjustments />} />
        <Route path="review" element={<Review flow="flow6" />} />
      </Route>
    </Routes>
  )
}
