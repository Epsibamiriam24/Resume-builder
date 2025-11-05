import ResumeCard from './ResumeCard'

function ResumeList({ resumes, onDelete }) {
  if (resumes.length === 0) {
    return (
      <div className="resume-list">
        <h2>Submitted Resumes ({resumes.length})</h2>
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <p>No resumes submitted yet. Be the first to submit!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="resume-list">
      <h2>Submitted Resumes ({resumes.length})</h2>
      {resumes.map((resume) => (
        <ResumeCard key={resume._id} resume={resume} onDelete={onDelete} />
      ))}
    </div>
  )
}

export default ResumeList
