import { Link } from "react-router-dom";


function AgentLayout({
  children,
}) {

  return (

    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >

      <div
        style={{
          width: "220px",
          padding: "20px",
          borderRight:
            "1px solid #ccc",
          background: "#f5f5f5",
        }}
      >

        <h2>
          AGENT PANEL
        </h2>

        <nav>

          <p>
            <Link
              to="/agent/traders"
            >
              Traders
            </Link>
          </p>

          <p>
            <Link
              to="/agent/offers"
            >
              Loan Offers
            </Link>
          </p>

        </nav>

      </div>

      <div
        style={{
          flex: 1,
          padding: "20px",
        }}
      >

        {children}

      </div>

    </div>
  );
}

export default AgentLayout;