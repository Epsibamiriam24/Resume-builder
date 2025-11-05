function ResumeCard({ resume, onDelete }) {
  const getStatusClass = (status) => {
    return `status-badge status-${status}`
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="resume-card">
      <div className="resume-header">
        <div className="resume-info">
          <h3>{resume.name}</h3>
          <p>{resume.email}</p>
          {resume.phone && <p>📞 {resume.phone}</p>}
        </div>
        <button
          className="btn btn-danger"
          onClick={() => onDelete(resume._id)}
        >
          Delete
        </button>
      </div>

      <div className="resume-details">
        <div className="detail-item">
          <span className="detail-label">Experience</span>
          <span className="detail-value">{resume.experience} years</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Status</span>
          <span className={getStatusClass(resume.status)}>{resume.status}</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Skills</span>
          <span className="detail-value">{resume.skills}</span>
        </div>

        {resume.education && (
          <div className="detail-item">
            <span className="detail-label">Education</span>
            <span className="detail-value">{resume.education}</span>
          </div>
        )}
      </div>

      <div style={{ marginTop: '10px', fontSize: '0.85rem', color: '#999' }}>
        Submitted: {formatDate(resume.createdAt)}
      </div>
    </div>
  )
}

export default ResumeCard
