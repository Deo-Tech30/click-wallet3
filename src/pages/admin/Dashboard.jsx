import useMarkets from "../../hooks/useMarkets";

import useAgents from "../../hooks/useAgents";


function Dashboard() {

  const {
    markets,
    loading: marketsLoading,
  } = useMarkets();

  const {
    agents,
    loading: agentsLoading,
  } = useAgents();


  return (

    <div>

      <h1>
        ADMIN DASHBOARD
      </h1>

      <hr />

      {
        marketsLoading ||
        agentsLoading ? (

          <p>
            Loading Dashboard...
          </p>

        ) : (

          <div>

            <h2>
              Total Markets:
              {" "}
              {markets.length}
            </h2>

            <h2>
              Total Agents:
              {" "}
              {agents.length}
            </h2>

          </div>
        )
      }

    </div>
  );
}

export default Dashboard;