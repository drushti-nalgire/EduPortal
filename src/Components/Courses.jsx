function Courses() {
  const courses = [
    {
      name: 'React JS',
      description: 'Build modern and interactive web applications.',
      icon: '⚛️'
    },
    {
      name: 'Java',
      description: 'Learn object-oriented programming and application development.',
      icon: '☕'
    },
    {
      name: 'Python',
      description: 'Develop programming skills with Python.',
      icon: '🐍'
    },
    {
      name: 'Data Science',
      description: 'Explore data analysis and data-driven solutions.',
      icon: '📊'
    },
    {
      name: 'Artificial Intelligence',
      description: 'Discover intelligent technologies and AI applications.',
      icon: '🤖'
    }
  ];

  return (
    <section className="courses" id="courses">
      <h2>Explore Our Courses</h2>

      <p className="courses-subtitle">
        Learn in-demand technologies and build skills for your future.
      </p>

      <div className="course-list">
        {courses.map((course) => (
          <div className="course-card" key={course.name}>
            <div className="course-icon">{course.icon}</div>
            <h3>{course.name}</h3>
            <p>{course.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;