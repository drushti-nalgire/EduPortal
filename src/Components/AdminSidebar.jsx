function AdminSidebar() {
  function scrollToSection(sectionId) {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-brand">
        <h2>EduPortal</h2>
        <p>ADMINISTRATION</p>
      </div>

      <div className="sidebar-menu">
        <h4>MAIN MENU</h4>

        <nav>
          <button onClick={() => scrollToSection('admin-dashboard')}>
            📊 Dashboard
          </button>

          <button onClick={() => scrollToSection('registration')}>
            🎓 Students
          </button>

          <button onClick={() => scrollToSection('student-profiles')}>
            👤 Student Profiles
          </button>

          <button onClick={() => scrollToSection('attendance')}>
            📅 Attendance
          </button>

          <button onClick={() => scrollToSection('courses')}>
            📚 Courses
          </button>

          <button onClick={() => scrollToSection('placement')}>
            💼 Placements
          </button>

          <button onClick={() => scrollToSection('internship-form')}>
            📝 Internship Form
          </button>

          <button onClick={() => scrollToSection('applications')}>
            📋 Applications
          </button>
        </nav>
      </div>
    </aside>
  );
}

export default AdminSidebar;