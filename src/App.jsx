import { useState } from 'react';
import './App.css';

import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import Features from './Components/Feature';
import Footer from './Components/Footer';
import StudentRegistration from './Components/StudentRegistration';
import Dashboard from './Components/Dashboard';
import Courses from './Components/Courses';
import Placement from './Components/Placement';
import InternshipForm from './Components/InternshipForm';
import InternshipApplications from './Components/InternshipApplications';
import AdminLogin from './Components/AdminLogin';
import ApplicationChart from './Components/ApplicationChart';
import AdminSidebar from './Components/AdminSidebar';
import Attendance from './Components/Attendance';
import StudentProfiles from './Components/StudentProfiles';
import AdminProfile from './Components/AdminProfile';

function App() {
  const [selectedInternship, setSelectedInternship] = useState('');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const [applications, setApplications] = useState(() => {
    return JSON.parse(localStorage.getItem('applications') || '[]');
  });

  function addApplication(application) {
    setApplications((previousApplications) => {
      const updatedApplications = [
        ...previousApplications,
        application
      ];

      localStorage.setItem(
        'applications',
        JSON.stringify(updatedApplications)
      );

      return updatedApplications;
    });
  }

  function deleteApplication(id) {
    const updatedApplications = applications.filter(
      (application) => application.id !== id
    );

    setApplications(updatedApplications);

    localStorage.setItem(
      'applications',
      JSON.stringify(updatedApplications)
    );
  }

  function updateApplication(updatedApplication) {
    const updatedApplications = applications.map((application) =>
      application.id === updatedApplication.id
        ? updatedApplication
        : application
    );

    setApplications(updatedApplications);

    localStorage.setItem(
      'applications',
      JSON.stringify(updatedApplications)
    );
  }

  return (
    <div>
      <Navbar />

      <Hero />
      <Features />

      <Courses />

      <Placement onApply={setSelectedInternship} />

      <InternshipForm
        key={selectedInternship}
        selectedInternship={selectedInternship}
        setSelectedInternship={setSelectedInternship}
        onSubmitApplication={addApplication}
      />
      

      {isAdminLoggedIn ? (
        <>
          <AdminSidebar />

          <div className="admin-main">
            <Dashboard applications={applications} />

            <ApplicationChart applications={applications} />

            <StudentRegistration/>

            <Attendance />

            <StudentProfiles />

            <InternshipApplications
              applications={applications}
              onDelete={deleteApplication}
              onUpdate={updateApplication}
            />

            <AdminProfile
              onLogout={() => setIsAdminLoggedIn(false)}
            />

            <button onClick={() => setIsAdminLoggedIn(false)}>
              Admin Logout
            </button>
          </div>
        </>
      ) : (
        <AdminLogin onLogin={() => setIsAdminLoggedIn(true)} />
      )}

      <Footer />
    </div>
  );
}

export default App;