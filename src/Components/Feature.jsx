function Features() {
  return (
    <section className="features" id="features">

      <h2>Everything You Need in One Platform</h2>

      <p className="features-subtitle">
        Powerful tools designed to simplify student management
        and improve placement opportunities.
      </p>

      <div className="cards">

        <div className="card">
          <div className="feature-icon">🎓</div>
          <h3>Student Management</h3>
          <p>
            Organize student information, maintain profiles
            and manage academic records efficiently.
          </p>
        </div>

        <div className="card">
          <div className="feature-icon">📚</div>
          <h3>Course Management</h3>
          <p>
            Discover available courses and explore
            learning opportunities.
          </p>
        </div>

        <div className="card">
          <div className="feature-icon">💼</div>
          <h3>Placement Portal</h3>
          <p>
            Explore internship opportunities and
            take the next step towards your career.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Features;