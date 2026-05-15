import { useAuth } from "../../context/AuthContext";

import {
  useState,
  useEffect,
} from "react";

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "../../firebase/config";


function Traders() {

  const { currentUser } =
    useAuth();

  // FORM STATES
  const [name, setName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [market, setMarket] =
    useState("");

  // TRADERS STATE
  const [traders, setTraders] =
    useState([]);


  // FETCH TRADERS
  const fetchTraders =
    async () => {

      if (!currentUser) return;

      try {

        const q = query(
          collection(
            db,
            "traders"
          ),
          where(
            "agentId",
            "==",
            currentUser.uid
          )
        );

        const querySnapshot =
          await getDocs(q);

        const tradersData =
          querySnapshot.docs.map(
            (doc) => ({
              id: doc.id,
              ...doc.data(),
            })
          );

        setTraders(
          tradersData
        );

      } catch (error) {

        console.error(error);
      }
    };


  useEffect(() => {

    if (currentUser) {
      fetchTraders();
    }

  }, [currentUser]);


  // CREATE TRADER
  const handleCreateTrader =
    async () => {

      if (!currentUser) {

        alert(
          "User not logged in"
        );

        return;
      }

      // VALIDATIONS
      if (
        !name ||
        !phone ||
        !market
      ) {

        alert(
          "Please fill all fields"
        );

        return;
      }

      try {

        await addDoc(
          collection(
            db,
            "traders"
          ),
          {
            name,
            phone,
            market,

            agentId:
              currentUser.uid,

            status:
              "active",

            createdAt:
              new Date(),
          }
        );

        alert(
          "Trader Registered Successfully"
        );

        // RESET FORM
        setName("");
        setPhone("");
        setMarket("");

        fetchTraders();

      } catch (error) {

        console.error(error);
      }
    };


  return (

    <div
      style={{
        padding: "20px",
      }}
    >

      <h1>
        Trader Registration
      </h1>

      <br />

      <input
        type="text"
        placeholder="Trader Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
        style={{
          padding: "10px",
          width: "250px",
        }}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) =>
          setPhone(
            e.target.value
          )
        }
        style={{
          padding: "10px",
          width: "250px",
        }}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Market Name"
        value={market}
        onChange={(e) =>
          setMarket(
            e.target.value
          )
        }
        style={{
          padding: "10px",
          width: "250px",
        }}
      />

      <br />
      <br />

      <button
        onClick={
          handleCreateTrader
        }
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Register Trader
      </button>

      <hr />

      <h2>
        My Traders
      </h2>

      {
        traders.length === 0 ? (

          <p>
            No traders registered
          </p>

        ) : (

          traders.map((trader) => (

            <div
              key={trader.id}
              style={{
                border:
                  "1px solid #ccc",

                padding: "15px",

                marginBottom:
                  "15px",

                borderRadius:
                  "10px",

                background:
                  "#f9f9f9",
              }}
            >

              <p>
                <strong>
                  Name:
                </strong>
                {" "}
                {trader.name}
              </p>

              <p>
                <strong>
                  Phone:
                </strong>
                {" "}
                {trader.phone}
              </p>

              <p>
                <strong>
                  Market:
                </strong>
                {" "}
                {trader.market}
              </p>

              <p>
                <strong>
                  Status:
                </strong>
                {" "}
                {trader.status}
              </p>

            </div>
          ))
        )
      }

    </div>
  );
}

export default Traders;