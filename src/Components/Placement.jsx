function Placement({ onApply }) {
  const jobs = [
    {
      title: 'Software Developer Intern',
      category: 'Software Development',
      icon: '💻'
    },
    {
      title: 'Data Science Intern',
      category: 'Data and Analytics',
      icon: '📊'
    },
    {
      title: 'AI/ML Intern',
      category: 'Artificial Intelligence',
      icon: '🤖'
    },
    {
      title: 'Web Developer Intern',
      category: 'Web Development',
      icon: '🌐'
    }
  ];

  function handleApply(job) {
    onApply(job);

    document.getElementById('internship-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  return (
    <section className="placement" id="placement">
      <h2>Explore Career Opportunities</h2>

      <p className="placement-subtitle">
        Find internship opportunities and take your first step
        towards a successful career.
      </p>

      <div className="placement-list">
        {jobs.map((job) => (
          <div className="placement-card" key={job.title}>
            <div className="placement-icon">{job.icon}</div>

            <span className="placement-category">
              {job.category}
            </span>

            <h3>{job.title}</h3>

            <p>
              Gain practical experience and develop
              industry-relevant skills.
            </p>

            <button onClick={() => handleApply(job.title)}>
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Placement;