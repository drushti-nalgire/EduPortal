function Hero() {
  function handleGetStarted() {
    document.getElementById('courses')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-tag">
          SMART STUDENT MANAGEMENT
        </span>

        <h1>
          Manage Your Academic Journey
          <br />
          With EduPortal
        </h1>

        <p>
          A smarter way to manage students, explore courses,
          track attendance and discover placement opportunities.
        </p>

        <button
          className="button"
          onClick={handleGetStarted}
        >
          Explore Courses
        </button>
      </div>
    </section>
  );
}

export default Hero;