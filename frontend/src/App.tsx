import { Routes, Route } from 'react-router-dom'
import { LoginPage } from './components/LoginPage'
import { AppPage } from './components/AppPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/app" element={<AppPage />} />
    </Routes>
  )
}

export default App
