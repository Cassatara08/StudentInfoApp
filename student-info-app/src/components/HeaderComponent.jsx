import { Link } from "react-router-dom";

function HeaderComponent() {
  return (
    <header style={{
      backgroundColor: "#0077cc",
      color: "white",
      padding: "15px 20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderRadius: "0 0 10px 10px"
    }}>
      <h2 style={{ margin: 0 }}>Student Info App</h2>
      <nav>
        <Link to="/" style={{ margin: "0 10px", color: "white" }}>Home</Link>
        <Link to="/students" style={{ margin: "0 10px", color: "white" }}>Students</Link>
      </nav>
    </header>
  );
}

export default HeaderComponent;
