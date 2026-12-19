function Navbar() {
  function scrollToSection(e, sectionId) {
    e.preventDefault();

    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    } else if (sectionId === 'registration') {
      alert('Please log in as Admin to access Student Registration.');
      document.getElementById('admin-login')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>EduPortal</h2>
        <span>Student Management System</span>
      </div>

      <div className="navbar-links">
        <a href="#home" onClick={(e) => scrollToSection(e, 'home')}>
          Home
        </a>

        <a href="#courses" onClick={(e) => scrollToSection(e, 'courses')}>
          Courses
        </a>

        <a href="#registration" onClick={(e) => scrollToSection(e, 'registration')}>
          Registration
        </a>

        <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>
          Contact
        </a>
      </div>
    </nav>
  );
}

export default Navbar;