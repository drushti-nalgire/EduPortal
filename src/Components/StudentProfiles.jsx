import { useState } from 'react';

function StudentProfiles() {
  const [searchTerm, setSearchTerm] = useState('');

  const students = JSON.parse(
    localStorage.getItem('students') || '[]'
  );

  const attendance = JSON.parse(
    localStorage.getItem('attendance') || '[]'
  );

  function getAttendancePercentage(studentId) {
    const records = attendance.filter(
      (record) => record.studentId === studentId
    );

    if (records.length === 0) {
      return 0;
    }

    const present = records.filter(
      (record) => record.status === 'Present'
    ).length;

    return Math.round(
      (present / records.length) * 100
    );
  }

  function exportStudents() {
    if (students.length === 0) {
      alert('No students available to export!');
      return;
    }

    let csv = 'Name,Student ID,Email,Age,Attendance\n';

    for (let i = 0; i < students.length; i++) {
      const student = students[i];

      const percentage = getAttendancePercentage(
        student.studentId
      );

      csv +=
        '"' + student.name + '",' +
        '"' + student.studentId + '",' +
        '"' + student.email + '",' +
        '"' + student.age + '",' +
        '"' + percentage + '%"\n';
    }

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'Student_Profiles.csv';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  const filteredStudents = students.filter((student) =>
    String(student.name)
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||
    String(student.studentId)
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="student-profiles" id="student-profiles">

      <h2>Student Profiles</h2>

      <button onClick={exportStudents}>
        Export Students to CSV
      </button>

      <input
        type="text"
        placeholder="Search by student name "
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="profile-list">
{filteredStudents.length === 0 ? (
  searchTerm.trim() !== '' && (
    <p>No student profile available yet.</p>
  )
) : (

          filteredStudents.map((student) => (
            <div
              className="profile-card"
              key={student.studentId}
            >

              <h3>{student.name}</h3>

              <p>
                <strong>Student ID:</strong> {student.studentId}
              </p>

              <p>
                <strong>Email:</strong> {student.email}
              </p>

              <p>
                <strong>Age:</strong> {student.age}
              </p>

              <p>
                <strong>Attendance:</strong>{' '}
                {getAttendancePercentage(student.studentId)}%
              </p>

            </div>
          ))

        )}

      </div>

    </div>
  );
}

export default StudentProfiles;