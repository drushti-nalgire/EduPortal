import { useState } from 'react';

function InternshipApplications({ applications = [], onDelete, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editInternship, setEditInternship] = useState('');
  const [editStatus, setEditStatus] = useState('Submitted');

  function handleEdit(application) {
    setEditingId(application.id);
    setEditName(application.name);
    setEditEmail(application.email);
    setEditInternship(application.internship);
    setEditStatus(application.status);
  }

  function handleUpdate(id) {
    if (!editName.trim() || !editEmail.trim() || !editInternship) {
      alert('Please fill all the fields!');
      return;
    }

    onUpdate({
      id,
      name: editName.trim(),
      email: editEmail.trim(),
      internship: editInternship,
      status: editStatus
    });

    setEditingId(null);
  }

  function handleStatusChange(application, newStatus) {
    onUpdate({
      ...application,
      status: newStatus
    });
  }

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (confirmDelete) {
      onDelete(id);
    }
  }

  return (
    <section className="internship-applications" id="applications">
      <h2>Internship Applications Dashboard</h2>

      <h3>Total Applications: {applications.length}</h3>

      <div className="application-table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Internship</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td colSpan="5">
                  No applications submitted yet.
                </td>
              </tr>
            ) : (
              applications.map((application) => (
                <tr key={application.id}>
                  {editingId === application.id ? (
                    <>
                      <td>
                        <input
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                        />
                      </td>

                      <td>
                        <input
                          type="email"
                          value={editEmail}
                          onChange={(e) => setEditEmail(e.target.value)}
                        />
                      </td>

                      <td>
                        <select
                          value={editInternship}
                          onChange={(e) =>
                            setEditInternship(e.target.value)
                          }
                        >
                          <option value="Software Developer Intern">
                            Software Developer Intern
                          </option>
                          <option value="Data Science Intern">
                            Data Science Intern
                          </option>
                          <option value="AI/ML Intern">
                            AI/ML Intern
                          </option>
                          <option value="Web Developer Intern">
                            Web Developer Intern
                          </option>
                        </select>
                      </td>

                      <td>
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value)}
                        >
                          <option value="Submitted">Submitted</option>
                          <option value="Selected">Selected</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>

                      <td>
                        <button onClick={() => handleUpdate(application.id)}>
                          Save
                        </button>

                        <button onClick={() => setEditingId(null)}>
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{application.name}</td>
                      <td>{application.email}</td>
                      <td>{application.internship}</td>

                      <td>
                        <select
                          value={application.status}
                          onChange={(e) =>
                            handleStatusChange(application, e.target.value)
                          }
                        >
                          <option value="Submitted">Submitted</option>
                          <option value="Selected">Selected</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>

                      <td>
                        <button onClick={() => handleEdit(application)}>
                          Edit
                        </button>

                        <button
                          className="delete-application"
                          onClick={() => handleDelete(application.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default InternshipApplications;