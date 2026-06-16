import { useEffect, useState } from "react";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../../firebase/config";

function AuditTrail() {
  const [logs, setLogs] = useState([]);
  const [actionFilter, setActionFilter] =
    useState("all");
  const [search, setSearch] =
    useState("");

  useEffect(() => {
    const q = query(
      collection(db, "auditLogs"),
      orderBy("timestamp", "desc")
    );

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map(
          (doc) => ({
            id: doc.id,
            ...doc.data(),
          })
        );

        setLogs(data);
      },
      (error) => {
        console.error(
          "Audit listener error:",
          error
        );
      }
    );

    return () => unsub();
  }, []);

  const filteredLogs =
    logs.filter((log) => {

      const matchesAction =
        actionFilter === "all"
          ? true
          : log.action === actionFilter;

      const searchText =
        search.toLowerCase();

      const matchesSearch =
        String(
          log.targetId || ""
        )
          .toLowerCase()
          .includes(searchText) ||

        String(
          log.performedBy || ""
        )
          .toLowerCase()
          .includes(searchText);

      return (
        matchesAction &&
        matchesSearch
      );
    });

  return (
    <div
      style={{
        padding: "20px",
        background: "#f4f6f9",
        minHeight: "100vh",
      }}
    >
      <h1>
        Audit Trail
      </h1>

      {/* FILTER BAR */}

      <div
        style={{
          background: "#fff",
          padding: "15px",
          marginBottom: "20px",
          borderRadius: "10px",
          display: "flex",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Search User or Loan ID..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          style={{
            flex: 1,
            padding: "10px",
          }}
        />

        <select
          value={actionFilter}
          onChange={(e) =>
            setActionFilter(
              e.target.value
            )
          }
          style={{
            padding: "10px",
          }}
        >
          <option value="all">
            All Actions
          </option>

          <option value="REPAYMENT">
            Repayments
          </option>

          <option value="STATUS_APPROVED">
            Approved
          </option>

          <option value="STATUS_REJECTED">
            Rejected
          </option>

          <option value="STATUS_ACTIVE">
            Activated
          </option>

          <option value="STATUS_COMPLETED">
            Completed
          </option>
        </select>
      </div>

      {/* SUMMARY */}

      <div
        style={{
          background: "#fff",
          padding: "15px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        <strong>
          Total Audit Events:
        </strong>{" "}
        {filteredLogs.length}
      </div>

      {/* TABLE */}

      <div
        style={{
          background: "#fff",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse:
              "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background:
                  "#e9ecef",
              }}
            >
              <th
                style={{
                  padding: "12px",
                }}
              >
                Action
              </th>

              <th
                style={{
                  padding: "12px",
                }}
              >
                User
              </th>

              <th
                style={{
                  padding: "12px",
                }}
              >
                Loan ID
              </th>

              <th
                style={{
                  padding: "12px",
                }}
              >
                Time
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredLogs.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  style={{
                    padding:
                      "20px",
                    textAlign:
                      "center",
                  }}
                >
                  No audit records found
                </td>
              </tr>
            ) : (
              filteredLogs.map(
                (log) => (
                  <tr
                    key={log.id}
                  >
                    <td
                      style={{
                        padding:
                          "12px",
                      }}
                    >
                      {
                        log.action
                      }
                    </td>

                    <td
                      style={{
                        padding:
                          "12px",
                      }}
                    >
                      {
                        log.performedBy
                      }
                    </td>

                    <td
                      style={{
                        padding:
                          "12px",
                      }}
                    >
                      {
                        log.targetId
                      }
                    </td>

                    <td
                      style={{
                        padding:
                          "12px",
                      }}
                    >
                      {log.timestamp
                        ? new Date(
                            log.timestamp.seconds *
                              1000
                          ).toLocaleString()
                        : "-"}
                    </td>
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AuditTrail;