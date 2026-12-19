function Dashboard({ applications = [] }) {
  const students = JSON.parse(
    localStorage.getItem('students') || '[]'
  );

  const courses = [
    'React JS',
    'Java',
    'Python',
    'Data Science',
    'Artificial Intelligence'
  ];

  const submittedCount = applications.filter(
    (app) => app.status === 'Submitted'
  ).length;

  const selectedCount = applications.filter(
    (app) => app.status === 'Selected'
  ).length;

  const rejectedCount = applications.filter(
    (app) => app.status === 'Rejected'
  ).length;

  const recentApplications = [...applications]
    .slice(-5)
    .reverse();

  return (
    <section className="dashboard" id="admin-dashboard">

      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome to your EduPortal administration panel.</p>
      </div>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <div className="dashboard-card-icon">🎓</div>
          <h2>Total Students</h2>
          <h1>{students.length}</h1>
          <p>Registered students</p>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-icon">📚</div>
          <h2>Total Courses</h2>
          <h1>{courses.length}</h1>
          <p>Available courses</p>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-icon">📋</div>
          <h2>Total Applications</h2>
          <h1>{applications.length}</h1>
          <p>Internship applications</p>
        </div>

      </div>

      <div className="application-status-summary">
        <h2>Application Status Summary</h2>

        <div className="dashboard-cards">

          <div className="dashboard-card status-submitted">
            <h2>Submitted</h2>
            <h1>{submittedCount}</h1>
          </div>

          <div className="dashboard-card status-selected">
            <h2>Selected</h2>
            <h1>{selectedCount}</h1>
          </div>

          <div className="dashboard-card status-rejected">
            <h2>Rejected</h2>
            <h1>{rejectedCount}</h1>
          </div>

        </div>
      </div>

      <div className="recent-applications">
        <h2>Recent Internship Applications</h2>

        {recentApplications.length === 0 ? (
          <p>No recent applications available.</p>
        ) : (
          recentApplications.map((application) => (
            <div
              className="recent-application-card"
              key={application.id}
            >
              <h3>{application.name}</h3>
              <p><strong>Email:</strong> {application.email}</p>
              <p><strong>Internship:</strong> {application.internship}</p>
              <p><strong>Status:</strong> {application.status}</p>
            </div>
          ))
        )}
      </div>

    </section>
  );
}

export default Dashboard;