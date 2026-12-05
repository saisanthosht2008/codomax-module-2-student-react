import { useEffect, useMemo, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

const STORAGE_KEY = "codomax_react_students_v1";

const DEFAULT_STUDENTS = [
  {
    id: "stu-1",
    rollNumber: "CS202601",
    fullName: "Sai Santhosh",
    email: "saisanthosh@panimalar.edu",
    phone: "9876543210",
    department: "Computer Science",
    year: "3rd Year",
  },
  {
    id: "stu-2",
    rollNumber: "IT202614",
    fullName: "Ananya Krishnan",
    email: "ananya.k@panimalar.edu",
    phone: "9845012345",
    department: "Information Technology",
    year: "2nd Year",
  },
];

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : DEFAULT_STUDENTS;
    } catch {
      return DEFAULT_STUDENTS;
    }
  });
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const departments = useMemo(() => {
    return Array.from(new Set(students.map((s) => s.department))).sort();
  }, [students]);

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return students.filter((student) => {
      const matchesDept =
        departmentFilter === "All" || student.department === departmentFilter;
      const matchesQuery =
        !query ||
        student.fullName.toLowerCase().includes(query) ||
        student.rollNumber.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query);
      return matchesDept && matchesQuery;
    });
  }, [students, searchQuery, departmentFilter]);

  const handleSaveStudent = (payload) => {
    const duplicate = students.find(
      (s) =>
        s.rollNumber.toLowerCase() === payload.rollNumber.toLowerCase() &&
        s.id !== editingStudent?.id
    );
    if (duplicate) {
      return { error: `Roll number ${payload.rollNumber} is already registered.` };
    }

    if (editingStudent) {
      setStudents((prev) =>
        prev.map((s) => (s.id === editingStudent.id ? { ...s, ...payload } : s))
      );
      setStatusMessage(`Updated record for ${payload.fullName}.`);
      setEditingStudent(null);
    } else {
      const newStudent = {
        id: `stu-${Date.now()}`,
        ...payload,
      };
      setStudents((prev) => [newStudent, ...prev]);
      setStatusMessage(`Registered ${payload.fullName} (${payload.rollNumber}).`);
    }
    return { ok: true };
  };

  const handleDeleteStudent = (id) => {
    const target = students.find((s) => s.id === id);
    if (!target) return;
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (editingStudent?.id === id) {
      setEditingStudent(null);
    }
    setStatusMessage(`Removed ${target.fullName} (${target.rollNumber}).`);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <div>
            <p className="eyebrow">Codomax Internship • Module 02</p>
            <h1>Student Registration &amp; Management</h1>
          </div>
          <div className="stats-badge">
            Total Students: <strong>{students.length}</strong>
          </div>
        </div>
      </header>

      <main className="container main-grid">
        {statusMessage && (
          <div className="toast" role="status">
            <span>{statusMessage}</span>
            <button type="button" onClick={() => setStatusMessage("")}>
              ×
            </button>
          </div>
        )}

        <div className="layout">
          <StudentForm
            editingStudent={editingStudent}
            onSave={handleSaveStudent}
            onCancelEdit={() => setEditingStudent(null)}
          />
          <StudentList
            students={filteredStudents}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            departmentFilter={departmentFilter}
            onDepartmentChange={setDepartmentFilter}
            departments={departments}
            onEdit={setEditingStudent}
            onDelete={handleDeleteStudent}
          />
        </div>
      </main>
    </div>
  );
}
