import { useState, useEffect } from 'react'
import axios from 'axios'
import ResumeForm from './components/ResumeForm'
import ResumeList from './components/ResumeList'

const API_URL = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api/resumes`
  : 'http://localhost:5000/api/resumes'

function App() {
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  useEffect(() => {
    fetchResumes()
  }, [])

  const fetchResumes = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await axios.get(API_URL)
      setResumes(response.data.data)
    } catch (err) {
      setError('Failed to fetch resumes. Make sure the backend server is running.')
      console.error('Error fetching resumes:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddResume = async (resumeData) => {
    try {
      setError(null)
      const response = await axios.post(API_URL, resumeData)
      setResumes([response.data.data, ...resumes])
      setSuccess('Resume submitted successfully!')
      setTimeout(() => setSuccess(null), 3000)
      return true
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit resume')
      setTimeout(() => setError(null), 5000)
      return false
    }
  }

  const handleDeleteResume = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resume?')) {
      return
    }

    try {
      setError(null)
      await axios.delete(`${API_URL}/${id}`)
      setResumes(resumes.filter(resume => resume._id !== id))
      setSuccess('Resume deleted successfully!')
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete resume')
      setTimeout(() => setError(null), 5000)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>📄 Resume Screening Platform</h1>
        <p>Submit and manage candidate resumes efficiently</p>
      </header>

      <div className="container">
        {error && <div className="error">❌ {error}</div>}
        {success && <div className="success">✅ {success}</div>}

        <ResumeForm onSubmit={handleAddResume} />

        {loading ? (
          <div className="loading">Loading resumes...</div>
        ) : (
          <ResumeList resumes={resumes} onDelete={handleDeleteResume} />
        )}
      </div>
    </div>
  )
}

export default App
