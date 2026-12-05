export default function StudentList({
  students,
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  departments,
  onEdit,
  onDelete,
}) {
  return (
    <section className="card list-card">
      <div className="list-header">
        <div>
          <h2>Registered Students ({students.length})</h2>
          <p className="muted">Search, update, or remove student records below.</p>
        </div>
        <div className="filters">
          <input
            type="search"
            className="search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, roll no, or email..."
            aria-label="Search students"
          />
          <select
            className="filter-select"
            value={departmentFilter}
            onChange={(e) => onDepartmentChange(e.target.value)}
            aria-label="Filter by department"
          >
            <option value="All">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          No matching student records found. Register a student or adjust your search filter.
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Year</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <span className="pill">{student.rollNumber}</span>
                  </td>
                  <td>
                    <strong>{student.fullName}</strong>
                  </td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.department}</td>
                  <td>{student.year}</td>
                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        className="btn-sm btn-edit"
                        onClick={() => onEdit(student)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-sm btn-delete"
                        onClick={() => onDelete(student.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
