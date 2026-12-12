
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './Home'
import Prediction from './formPrediction'
import Result from './Result'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/prediction" element={<Prediction />} />
         <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
