import { useState, useEffect } from 'react';

function Attendance() {
  const [students, setStudents] = useState(() => {
    return JSON.parse(localStorage.getItem('students') || '[]');
  });

  const [attendance, setAttendance] = useState(() => {
    return JSON.parse(localStorage.getItem('attendance') || '[]');
  });

  const [date, setDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  // Listen for student and attendance updates
  useEffect(() => {
    function refreshData() {
      setStudents(
        JSON.parse(localStorage.getItem('students') || '[]')
      );

      setAttendance(
        JSON.parse(localStorage.getItem('attendance') || '[]')
      );
    }

    window.addEventListener('studentsUpdated', refreshData);

    return () => {
      window.removeEventListener('studentsUpdated', refreshData);
    };
  }, []);

  // Save attendance
  useEffect(() => {
    localStorage.setItem('attendance', JSON.stringify(attendance));
  }, [attendance]);

  function markAttendance(studentId, status) {
    setAttendance((previousAttendance) => {
      const existingRecord = previousAttendance.find(
        (record) =>
          record.studentId === studentId &&
          record.date === date
      );

      if (existingRecord) {
        return previousAttendance.map((record) =>
          record.studentId === studentId &&
          record.date === date
            ? { ...record, status }
            : record
        );
      }

      return [
        ...previousAttendance,
        { studentId, date, status }
      ];
    });
  }

  function getStatus(studentId) {
    const record = attendance.find(
      (item) =>
        item.studentId === studentId &&
        item.date === date
    );

    return record ? record.status : 'Not Marked';
  }

  function getPercentage(studentId) {
    const records = attendance.filter(
      (item) => item.studentId === studentId
    );

    if (records.length === 0) return 0;

    const present = records.filter(
      (item) => item.status === 'Present'
    ).length;

    return Math.round((present / records.length) * 100);
  }

  const totalPresent = attendance.filter(
    (item) => item.date === date && item.status === 'Present'
  ).length;

  const totalAbsent = attendance.filter(
    (item) => item.date === date && item.status === 'Absent'
  ).length;

  const totalMarked = totalPresent + totalAbsent;

  const attendancePercentage = totalMarked === 0
    ? 0
    : Math.round((totalPresent / totalMarked) * 100);

  return (
    <div className="attendance" id="attendance">
      <h2>Student Attendance Management</h2>

      <label>Select Date: </label>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <div className="attendance-reports">
        <div className="attendance-report-card">
          <h3>Total Present</h3>
          <h2>{totalPresent}</h2>
        </div>

        <div className="attendance-report-card">
          <h3>Total Absent</h3>
          <h2>{totalAbsent}</h2>
        </div>

        <div className="attendance-report-card">
          <h3>Attendance Percentage</h3>
          <h2>{attendancePercentage}%</h2>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Name</th>
            <th>Status</th>
            <th>Attendance</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5">No students registered yet.</td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.studentId}>
                <td>{student.studentId}</td>
                <td>{student.name}</td>
                <td>{getStatus(student.studentId)}</td>
                <td>{getPercentage(student.studentId)}%</td>
                <td>
                  <button
                    onClick={() =>
                      markAttendance(student.studentId, 'Present')
                    }
                  >
                    Present
                  </button>

                  <button
                    onClick={() =>
                      markAttendance(student.studentId, 'Absent')
                    }
                  >
                    Absent
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;