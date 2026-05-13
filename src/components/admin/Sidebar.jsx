import {
  Link,
} from "react-router-dom";


function Sidebar() {

  return (

    <div
      style={{
        width: "220px",
        minHeight: "100vh",
        background: "#1e293b",
        color: "white",
        padding: "20px",
      }}
    >

      <h2>
        CLIC-WALLET
      </h2>

      <hr />

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "20px",
        }}
      >

        <Link
          to="/admin"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Dashboard
        </Link>

        <Link
          to="/admin/markets"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Markets
        </Link>

        <Link
          to="/admin/agents"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Agents
        </Link>

      </nav>

    </div>
  );
}

export default Sidebar;