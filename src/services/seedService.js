import { createMarket } from "./marketService";
import { createUser } from "./userService";
import { createLoanOffer } from "./loanOfferService";
import { createLoanApplication } from "./loanApplicationService";
import { createRepayment } from "./repaymentService";

import {
  mockMarkets,
  mockUsers,
  mockLoanOffers,
  mockLoanApplications,
  mockRepayments,
} from "../data/mockData";


// SEED DATABASE
export const seedDatabase = async () => {

  try {

    // MARKETS
    for (const market of mockMarkets) {
      await createMarket(market);
    }


    // USERS
    for (const user of mockUsers) {
      await createUser(user);
    }


    // LOAN OFFERS
    for (const offer of mockLoanOffers) {
      await createLoanOffer(offer);
    }


    // LOAN APPLICATIONS
    for (const application of mockLoanApplications) {
      await createLoanApplication(application);
    }


    // REPAYMENTS
    for (const repayment of mockRepayments) {
      await createRepayment(repayment);
    }

    console.log("Database seeded successfully");

  } catch (error) {

    console.error(
      "Database seeding error:",
      error
    );
  }
};