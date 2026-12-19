import { useState } from 'react';

function InternshipForm({
  selectedInternship,
  setSelectedInternship,
  onSubmitApplication
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [internship, setInternship] = useState(selectedInternship || '');
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !internship) {
      setMessage('Please fill all the fields!');
      return;
    }

    const newApplication = {
      id: Date.now(),
      name: trimmedName,
      email: trimmedEmail,
      internship: internship,
      status: 'Submitted'
    };

    onSubmitApplication(newApplication);

    setMessage('Internship application submitted successfully!');

    setName('');
    setEmail('');
    setInternship('');
    setSelectedInternship('');
  }

  return (
    <section className="internship-form" id="internship-form">
      <h2>Start Your Career Journey</h2>

      <p className="internship-subtitle">
        Apply for an internship and take the first step
        towards gaining practical experience.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Your Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Your Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <select
          value={internship}
          onChange={(e) => setInternship(e.target.value)}
        >
          <option value="">Select Internship</option>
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

        <button type="submit">Submit Application</button>
      </form>

      {message && <p className="form-message">{message}</p>}
    </section>
  );
}

export default InternshipForm;