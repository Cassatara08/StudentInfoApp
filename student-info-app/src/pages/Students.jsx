import { useEffect, useState } from "react";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isFormVisible, setIsFormVisible] = useState(false);
  const [formMode, setFormMode] = useState("add"); // "add" or "edit"
  const [currentStudent, setCurrentStudent] = useState({ id: null, name: "", course: "", year: "" });

  // Fetch students
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch students");
        return res.json();
      })
      .then((data) => {
        const mapped = data.map((s) => ({
          id: s.id,
          name: s.name,
          course: "Information Technology",
          year: "3rd Year",
        }));
        setStudents(mapped);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Show add form
  const handleAddStudent = () => {
    setFormMode("add");
    setCurrentStudent({ id: null, name: "", course: "", year: "" });
    setIsFormVisible(true);
  };

  // Show edit form
  const handleEditStudent = (student) => {
    setFormMode("edit");
    setCurrentStudent(student);
    setIsFormVisible(true);
  };

  // Delete student
  const handleDeleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  // Submit form
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formMode === "add") {
      const newStudent = { ...currentStudent, id: Date.now() };
      setStudents([newStudent, ...students]);
    } else if (formMode === "edit") {
      setStudents(students.map((s) => (s.id === currentStudent.id ? currentStudent : s)));
    }
    setIsFormVisible(false);
  };

  if (loading) return <p style={{ textAlign: "center", color: "#0077cc" }}>Loading students...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>Error: {error}</p>;

  return (
    <div style={{ width: "90%", maxWidth: "900px", margin: "20px auto" }}>
      <h1>Students</h1>

      <button
        onClick={handleAddStudent}
        style={{
          padding: "8px 15px",
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "15px"
        }}
      >
        Add Student
      </button>

      {students.map((student) => (
        <div
          key={student.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            margin: "10px 0",
            padding: "15px",
            backgroundColor: "white",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div>
            <h3 style={{ margin: "0 0 5px 0" }}>{student.name}</h3>
            <p style={{ margin: "2px 0" }}><strong>Course:</strong> {student.course}</p>
            <p style={{ margin: "2px 0" }}><strong>Year:</strong> {student.year}</p>
          </div>
          <div>
            <button
              onClick={() => handleEditStudent(student)}
              style={{
                marginRight: "5px",
                padding: "5px 10px",
                backgroundColor: "#ffc107",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Edit
            </button>
            <button
              onClick={() => handleDeleteStudent(student.id)}
              style={{
                padding: "5px 10px",
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      {/* Modal/Form */}
      {isFormVisible && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
          <form
            onSubmit={handleFormSubmit}
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              width: "300px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.3)"
            }}
          >
            <h2 style={{ textAlign: "center" }}>{formMode === "add" ? "Add Student" : "Edit Student"}</h2>
            <label>
              Name:
              <input
                type="text"
                value={currentStudent.name}
                onChange={(e) => setCurrentStudent({ ...currentStudent, name: e.target.value })}
                required
                style={{ width: "100%", padding: "5px", margin: "5px 0" }}
              />
            </label>
            <label>
              Course:
              <input
                type="text"
                value={currentStudent.course}
                onChange={(e) => setCurrentStudent({ ...currentStudent, course: e.target.value })}
                required
                style={{ width: "100%", padding: "5px", margin: "5px 0" }}
              />
            </label>
            <label>
              Year:
              <input
                type="text"
                value={currentStudent.year}
                onChange={(e) => setCurrentStudent({ ...currentStudent, year: e.target.value })}
                required
                style={{ width: "100%", padding: "5px", margin: "5px 0" }}
              />
            </label>
            <div style={{ textAlign: "center", marginTop: "10px" }}>
              <button
                type="submit"
                style={{
                  padding: "5px 15px",
                  backgroundColor: "#0077cc",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginRight: "10px"
                }}
              >
                {formMode === "add" ? "Add" : "Save"}
              </button>
              <button
                type="button"
                onClick={() => setIsFormVisible(false)}
                style={{
                  padding: "5px 15px",
                  backgroundColor: "#6c757d",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Students;
