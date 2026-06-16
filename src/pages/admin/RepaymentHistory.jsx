import { useEffect, useState } from "react";
import { getRepaymentHistory } from "../../services/repaymentService";

function RepaymentHistory({ applicationId }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await getRepaymentHistory(applicationId);
      setHistory(data);
    };

    if (applicationId) load();
  }, [applicationId]);

  return (
    <div style={{ padding: 20, background: "#fff" }}>
      <h2>Repayment Ledger</h2>

      {history.length === 0 ? (
        <p>No repayment history yet</p>
      ) : (
        history.map((h) => (
          <div
            key={h.id}
            style={{
              borderBottom: "1px solid #ddd",
              padding: "10px 0",
            }}
          >
            <p>Amount: {h.paymentAmount}</p>
            <p>Balance: {h.newBalance}</p>
            <p>Status: {h.status}</p>
            <p>
              Date:{" "}
              {h.createdAt?.toDate?.().toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default RepaymentHistory;