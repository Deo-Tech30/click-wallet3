export const mockMarkets = [
  {
    name: "Kabale Central Market",
    district: "Kabale",
  },

  {
    name: "Nakasero Market",
    district: "Kampala",
  },
];


export const mockUsers = [
  {
    name: "System Admin",
    phone: "0700000001",
    role: "admin",
    marketId: "none",
  },

  {
    name: "John Agent",
    phone: "0700000002",
    role: "agent",
    marketId: "kabale_market",
  },

  {
    name: "Sarah Trader",
    phone: "0700000003",
    role: "trader",
    marketId: "kabale_market",
  },
];


export const mockLoanOffers = [
  {
    agentId: "agent_001",
    marketId: "kabale_market",
    amount: 100000,
    interestRate: 10,
    durationDays: 7,
    status: "active",
  },

  {
    agentId: "agent_002",
    marketId: "nakasero_market",
    amount: 200000,
    interestRate: 15,
    durationDays: 14,
    status: "active",
  },
];


export const mockLoanApplications = [
  {
    traderId: "trader_001",
    offerId: "offer_001",
    status: "pending",
  },
];


export const mockRepayments = [
  {
    traderId: "trader_001",
    loanId: "loan_001",
    amount: 50000,
  },
];