import { useState } from "react";

import useMarkets from "../../hooks/useMarkets";

import useAgents from "../../hooks/useAgents";

import {
  createAgent,
  updateAgentStatus,
} from "../../services/agentService";


function Agents() {

  const { markets } = useMarkets();

  const {
    agents,
    loading,
  } = useAgents();


  const [name, setName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [marketId, setMarketId] =
    useState("");


  const handleCreateAgent =
    async () => {

      if (
        !name ||
        !phone ||
        !marketId
      ) {

        alert(
          "All fields required"
        );

        return;
      }

      await createAgent({
        name,
        phone,
        marketId,
      });

      setName("");
      setPhone("");
      setMarketId("");
    };


  return (

    <div>

      <h1>
        Agents Page</h1>

      <br />

      <input
        type="text"
        placeholder="Agent Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      <br />
      <br />

      <select
        value={marketId}
        onChange={(e) =>
          setMarketId(
            e.target.value
          )
        }
      >

        <option value="">
          Select Market
        </option>

        {
          markets.map((market) => (

            <option
              key={market.id}
              value={market.id}
            >
              {market.name}
            </option>
          ))
        }

      </select>

      <br />
      <br />

      <button
        onClick={
          handleCreateAgent
        }
      >
        Create Agent
      </button>

      <hr />

      <h2>
        Agents List
      </h2>

      {
        loading ? (

          <p>
            Loading...
          </p>

        ) : (

          agents.map((agent) => (

            <div
              key={agent.id}
            >

<p>
  {agent.name}
  {" - "}
  {agent.phone}
</p>

<p>
  Status:
  {" "}
  {agent.status}
</p>

<button
  onClick={() =>
    updateAgentStatus(
      agent.id,
      agent.status === "active"
        ? "inactive"
        : "active"
    )
  }
>
  {
    agent.status === "active"
      ? "Deactivate"
      : "Activate"
  }
</button>

<hr />
              

            </div>
          ))
        )
      }

    </div>
  );
}

export default Agents;