import { useAuth } from "../../context/AuthContext";
import { useEffect, useState } from "react";

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db } from "../../firebase/config";


function Offers() {

  // AUTH
  const { currentUser } = useAuth();

  // STATES
  const [amount, setAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [durationDays, setDurationDays] = useState("");

  const [offers, setOffers] = useState([]);

  console.log("CURRENT USER:", currentUser);


  // FETCH OFFERS
  const fetchOffers = async () => {

    if (!currentUser) return;

    try {

      const q = query(
        collection(db, "loanOffers"),
        where(
          "agentId",
          "==",
          currentUser.uid
        )
      );

      const querySnapshot =
        await getDocs(q);

      const offersData =
        querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

      setOffers(offersData);

    } catch (error) {

      console.error(error);
    }
  };


  useEffect(() => {

    if (currentUser) {
      fetchOffers();
    }

  }, [currentUser]);


  // CREATE OFFER
  const handleCreateOffer =
    async () => {

      if (!currentUser) {

        alert("User not logged in");

        return;
      }

      // VALIDATIONS
      if (
        !amount ||
        !interestRate ||
        !durationDays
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
            "loanOffers"
          ),
          {
            amount:
              Number(amount),

            interestRate:
              Number(
                interestRate
              ),

            durationDays:
              Number(
                durationDays
              ),

            status:
              "active",

            agentId:
              currentUser.uid,

            createdAt:
              new Date(),
          }
        );

        alert(
          "Offer Created Successfully"
        );

        setAmount("");
        setInterestRate("");
        setDurationDays("");

        fetchOffers();

      } catch (error) {

        console.error(error);
      }
    };


  // DELETE OFFER
  const handleDeleteOffer =
    async (offerId) => {

      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this offer?"
        );

      if (!confirmDelete) return;

      try {

        await deleteDoc(
          doc(
            db,
            "loanOffers",
            offerId
          )
        );

        alert(
          "Offer Deleted Successfully"
        );

        fetchOffers();

      } catch (error) {

        console.error(error);
      }
    };


  // EDIT OFFER
  const handleEditOffer =
    async (offer) => {

      const newAmount =
        prompt(
          "Enter New Amount",
          offer.amount
        );

      if (!newAmount) return;

      const newInterestRate =
        prompt(
          "Enter New Interest Rate",
          offer.interestRate
        );

      if (!newInterestRate) return;

      const newDurationDays =
        prompt(
          "Enter New Duration Days",
          offer.durationDays
        );

      if (!newDurationDays) return;

      const newStatus =
        prompt(
          "Enter New Status",
          offer.status
        );

      if (!newStatus) return;

      try {

        await updateDoc(
          doc(
            db,
            "loanOffers",
            offer.id
          ),
          {
            amount:
              Number(newAmount),

            interestRate:
              Number(
                newInterestRate
              ),

            durationDays:
              Number(
                newDurationDays
              ),

            status:
              newStatus,
          }
        );

        alert(
          "Offer Updated Successfully"
        );

        fetchOffers();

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
        Loan Offer Creation
      </h1>

      <br />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) =>
          setAmount(e.target.value)
        }
        style={{
          padding: "10px",
          width: "250px",
        }}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Interest Rate"
        value={interestRate}
        onChange={(e) =>
          setInterestRate(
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
        type="number"
        placeholder="Duration Days"
        value={durationDays}
        onChange={(e) =>
          setDurationDays(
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
          handleCreateOffer
        }
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Create Offer
      </button>

      <hr />

      <h2>
        Offers List
      </h2>

      {
        offers.length === 0 ? (

          <p>
            No offers available
          </p>

        ) : (

          offers.map((offer) => (

            <div
              key={offer.id}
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
                  Amount:
                </strong>
                {" "}
                {offer.amount}
              </p>

              <p>
                <strong>
                  Interest:
                </strong>
                {" "}
                {offer.interestRate}%
              </p>

              <p>
                <strong>
                  Duration:
                </strong>
                {" "}
                {
                  offer.durationDays
                } Days
              </p>

              <p>
                <strong>
                  Status:
                </strong>
                {" "}
                {offer.status}
              </p>

              <p>
                <strong>
                  Agent:
                </strong>
                {" "}
                {offer.agentId}
              </p>

              <button
                onClick={() =>
                  handleEditOffer(
                    offer
                  )
                }
                style={{
                  padding:
                    "8px 15px",
                  marginRight:
                    "10px",
                  cursor:
                    "pointer",
                }}
              >
                Edit
              </button>

              <button
                onClick={() =>
                  handleDeleteOffer(
                    offer.id
                  )
                }
                style={{
                  padding:
                    "8px 15px",
                  cursor:
                    "pointer",
                }}
              >
                Delete
              </button>

            </div>
          ))
        )
      }

    </div>
  );
}

export default Offers;