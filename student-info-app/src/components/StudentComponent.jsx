function StudentComponent({ name, course, year }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      margin: "10px 0",
      padding: "15px",
      backgroundColor: "white",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      <h3 style={{ margin: "0 0 5px 0" }}>{name}</h3>
      <p style={{ margin: "2px 0" }}><strong>Course:</strong> {course}</p>
      <p style={{ margin: "2px 0" }}><strong>Year:</strong> {year}</p>
      <button
        style={{
          marginTop: "10px",
          padding: "5px 10px",
          backgroundColor: "#0077cc",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
        onClick={() => alert(`You clicked ${name}`)}
      >
        Click Me
      </button>
    </div>
  );
}

export default StudentComponent;
