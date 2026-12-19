import { useState, useEffect } from 'react';

function StudentRegistration() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [studentId, setStudentId] = useState('');
  const [message, setMessage] = useState('');

  const [student, setStudent] = useState(() => {
    const savedStudents = localStorage.getItem('students');
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  const [search, setSearch] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(student));
    window.dispatchEvent(new Event('studentsUpdated'));
  }, [student]);

  // Clear Form
  function handleClear() {
    setName('');
    setEmail('');
    setAge('');
    setStudentId('');
    setMessage('');
    setEditingIndex(null);
  }

  // Delete Individual Student
  function handleDelete(index) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      const updatedStudents = student.filter(
        (item, i) => i !== index
      );

      setStudent(updatedStudents);

      if (editingIndex === index) {
        handleClear();
      } else if (editingIndex !== null && editingIndex > index) {
        setEditingIndex(editingIndex - 1);
      }

      setMessage('Student deleted successfully!');
    }
  }

  // Delete All Students
  function handleDeleteAll() {
  if (student.length === 0) {
    setMessage('There are no students to delete!');
    return;
  }

  const confirmDelete = window.confirm(
    'Are you sure you want to delete ALL students and their attendance records?'
  );

  if (confirmDelete) {
    setStudent([]);

    // Clear all attendance records
    localStorage.removeItem('attendance');

    handleClear();
    setMessage('All students and attendance records deleted successfully!');
  }
}

  // Edit Student
  function handleEdit(index) {
    const selectedStudent = student[index];

    setName(selectedStudent.name);
    setEmail(selectedStudent.email);
    setAge(selectedStudent.age);
    setStudentId(selectedStudent.studentId);

    setEditingIndex(index);
    setMessage('Editing student details...');
  }

  // Register or Update Student
  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !age || !studentId.trim()) {
      setMessage('Please fill all the fields!');
      return;
    }

    if (!/^[A-Za-z ]+$/.test(name.trim())) {
      setMessage('Name should contain only letters!');
      return;
    }

    if (Number(age) < 16 || Number(age) > 100) {
      setMessage('Age must be between 16 and 100!');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessage('Please enter a valid email address!');
      return;
    }

    if (!/^[A-Za-z0-9]+$/.test(studentId.trim())) {
      setMessage('Student ID should contain only letters and numbers!');
      return;
    }

    const duplicateEmail = student.some(
      (item, index) =>
        item.email.toLowerCase() === email.trim().toLowerCase() &&
        index !== editingIndex
    );

    if (duplicateEmail) {
      setMessage('This email is already registered!');
      return;
    }

    const duplicateId = student.some(
      (item, index) =>
        item.studentId.toLowerCase() === studentId.trim().toLowerCase() &&
        index !== editingIndex
    );

    if (duplicateId) {
      setMessage('Student ID already exists!');
      return;
    }

    const newStudent = {
      name: name.trim(),
      email: email.trim(),
      age,
      studentId: studentId.trim()
    };

    if (editingIndex !== null) {
      const updatedStudents = [...student];
      updatedStudents[editingIndex] = newStudent;

      setStudent(updatedStudents);
      setMessage('Student updated successfully!');
      setEditingIndex(null);
    } else {
      setStudent([...student, newStudent]);
      setMessage('Registration successful!');
    }

    setName('');
    setEmail('');
    setAge('');
    setStudentId('');
  }

  return (
    <div className="registration" id="registration">
      <h1>Student Registration</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Student ID"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
        />

        <button type="submit">
          {editingIndex !== null ? 'Update Student' : 'Register Student'}
        </button>

        <button type="button" onClick={handleClear}>
          Clear Form
        </button>
      </form>

      <p>{message}</p>

      <input
        type="text"
        placeholder="Search by name or student ID"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button type="button" onClick={() => setSearch('')}>
        Clear Search
      </button>

      <h2>Registered Students</h2>

      <p>Total Students: {student.length}</p>

      <button
        type="button"
        onClick={handleDeleteAll}
        disabled={student.length === 0}
      >
        Delete All Students
      </button>

      {student
        .filter((item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.studentId.toLowerCase().includes(search.toLowerCase())
        )
        .map((item) => {
          const index = student.findIndex(
            (s) => s.studentId === item.studentId
          );

          return (
            <div className="student-card" key={item.studentId}>
              <p>Name: {item.name}</p>
              <p>Email: {item.email}</p>
              <p>Age: {item.age}</p>
              <p>Student ID: {item.studentId}</p>

              <button type="button" onClick={() => handleEdit(index)}>
                Edit
              </button>

              <button type="button" onClick={() => handleDelete(index)}>
                Delete
              </button>
            </div>
          );
        })}
    </div>
  );
}

export default StudentRegistration;