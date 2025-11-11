import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Upload from './pages/Upload'
import Verification from './pages/Verification'
import Review from './pages/Review'
import Report from './pages/Report'
import RoutingDemo from './pages/RoutingDemo'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/verification/:caseId" element={<Verification />} />
        <Route path="/review/:caseId" element={<Review />} />
        <Route path="/report/:caseId" element={<Report />} />
        <Route path="/routing-demo" element={<RoutingDemo />} />
      </Routes>
    </Layout>
  )
}

export default App

// Made with Bob
