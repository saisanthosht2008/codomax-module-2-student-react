import { useEffect, useState } from "react";

const INITIAL_FORM = {
  rollNumber: "",
  fullName: "",
  email: "",
  phone: "",
  department: "Computer Science",
  year: "3rd Year",
};

const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "Electronics & Communication",
  "Mechanical Engineering",
  "Artificial Intelligence",
];

const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

function validateForm(values) {
  const errors = {};
  if (!values.rollNumber.trim() || values.rollNumber.trim().length < 3) {
    errors.rollNumber = "Roll number must be at least 3 characters.";
  }
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = "Full name is required (min 2 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!/^\d{10}$/.test(values.phone.trim())) {
    errors.phone = "Phone number must be exactly 10 digits.";
  }
  return errors;
}

export default function AppForm({ editingStudent, onSave, onCancelEdit }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        rollNumber: editingStudent.rollNumber,
        fullName: editingStudent.fullName,
        email: editingStudent.email,
        phone: editingStudent.phone,
        department: editingStudent.department,
        year: editingStudent.year,
      });
      setErrors({});
    } else {
      setFormData(INITIAL_FORM);
      setErrors({});
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = onSave({
      ...formData,
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
    });

    if (result?.error) {
      setErrors({ rollNumber: result.error });
      return;
    }

    setFormData(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section className="card form-card">
      <h2>{editingStudent ? "Edit Student Record" : "Register New Student"}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="rollNumber">Roll Number *</label>
          <input
            id="rollNumber"
            name="rollNumber"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="e.g. CS202601"
          />
          {errors.rollNumber && <span className="error-text">{errors.rollNumber}</span>}
        </div>

        <div className="field">
          <label htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Sai Santhosh"
          />
          {errors.fullName && <span className="error-text">{errors.fullName}</span>}
        </div>

        <div className="field">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@college.edu"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="phone">Phone Number (10 digits) *</label>
          <input
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="9876543210"
            maxLength={10}
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="year">Year</label>
            <select id="year" name="year" value={formData.year} onChange={handleChange}>
              {YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingStudent ? "Update Student" : "Register Student"}
          </button>
          {editingStudent && (
            <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
