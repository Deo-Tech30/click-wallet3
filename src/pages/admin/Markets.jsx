import { useState } from "react";

import {
  createMarket,
} from "../../services/marketService";

import useMarkets
from "../../hooks/useMarkets";

import useAgents from "../../hooks/useAgents";


function Markets() {

  const {
    markets,
    loading,
  } = useMarkets();

  const {
  agents,
} = useAgents();

  const [name, setName] =
    useState("");

  const [district,
    setDistrict] =
    useState("");


  const handleCreateMarket =
    async () => {

      if (!name || !district) {

        alert(
          "All fields required"
        );

        return;
      }

      await createMarket({
        name,
        district,
      });

      setName("");
      setDistrict("");
    };


  return (

    <div>

      <h1>
        Markets Page
      </h1>

      <br />

      <input
        type="text"
        placeholder="Market Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="District"
        value={district}
        onChange={(e) =>
          setDistrict(e.target.value)
        }
      />

      <br />
      <br />

      <button
        onClick={handleCreateMarket}
      >
        Create Market
      </button>

      <hr />

      <h2>
        Markets List
      </h2>

      {
        loading ? (

          <p>
            Loading...
          </p>

        ) : (

          markets.map((market) => (

            <div
              key={market.id}
            >
<div>

  <p>
    {market.name}
    {" - "}
    {market.district}
  </p>

  <p>
    Agents Assigned:
    {" "}
    {
      agents.filter(
        (agent) =>
          agent.marketId ===
          market.id
      ).length
    }
  </p>

  <hr />

</div>
             

            </div>
          ))
        )
      }

    </div>
  );
}

export default Markets;