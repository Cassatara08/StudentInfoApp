function Home() {
  return (
    <div
      style={{
        width: "90%",
        maxWidth: "900px",
        margin: "30px auto",
        textAlign: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          backgroundColor: "#0077cc",
          color: "white",
          padding: "40px 20px",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          marginBottom: "30px",
        }}
      >
        <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
          Welcome to Student Info App
        </h1>
        <p style={{ fontSize: "1.2rem" }}>
          Manage students, courses, and years easily using React and Vite.
        </p>
      </div>

      {/* Features Cards */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        {/* Card 1 */}
        <div
          style={{
            flex: "1 1 250px",
            backgroundColor: "#28a745",
            color: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            minWidth: "200px",
            textAlign: "center",
          }}
        >
          <h2>View Students</h2>
          <p>See all your students and their details in one place.</p>
        </div>

        {/* Card 2 */}
        <div
          style={{
            flex: "1 1 250px",
            backgroundColor: "#ffc107",
            color: "#333",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            minWidth: "200px",
            textAlign: "center",
          }}
        >
          <h2>Add Students</h2>
          <p>Easily add new students with name, course, and year details.</p>
        </div>

        {/* Card 3 */}
        <div
          style={{
            flex: "1 1 250px",
            backgroundColor: "#17a2b8",
            color: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            minWidth: "200px",
            textAlign: "center",
          }}
        >
          <h2>Edit & Delete</h2>
          <p>Update or remove students whenever needed with just a click.</p>
        </div>
      </div>

      {/* Footer/Note */}
      <p
        style={{
          marginTop: "30px",
          fontStyle: "italic",
          color: "#555",
          fontSize: "0.9rem",
        }}
      >
       
      </p>
    </div>
  );
}

export default Home;
