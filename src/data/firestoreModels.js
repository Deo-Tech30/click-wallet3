export const firestoreModels = {
  users: {
    name: "",
    phone: "",
    role: "",
    marketId: "",
    createdAt: "",
  },

  markets: {
    name: "",
    district: "",
    createdAt: "",
  },

  loanOffers: {
    agentId: "",
    marketId: "",
    amount: 0,
    interestRate: 0,
    durationDays: 0,
    status: "active",
  },

  loanApplications: {
    traderId: "",
    offerId: "",
    status: "pending",
    appliedAt: "",
  },

  repayments: {
    traderId: "",
    loanId: "",
    amount: 0,
    paidAt: "",
  },
};