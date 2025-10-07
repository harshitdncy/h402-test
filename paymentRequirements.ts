import { PaymentRequirements } from "@bit-gpt/h402-next";

export const evmPaymentRequirementsUSDTOnBase: PaymentRequirements = {
  namespace: "evm",
  tokenAddress: "0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2", // USDT on Base
  amountRequired: 800, // 0.01 USDT
  amountRequiredFormat: "smallestUnit", // smallest unit format
  payToAddress: "0xD50453c96380561B16aBe356b84E91987b9f8AcF",
  networkId: "8453", // Base Chain ID
  description: "Get weather data with Base",
  resource: "https://example.com/resource",
  scheme: "exact",
  mimeType: "application/json",
  outputSchema: null,
  estimatedProcessingTime: 30,
  extra: null,
  maxAmountRequired: undefined,
  requiredDeadlineSeconds: undefined,
  tokenDecimals: 6,
  tokenSymbol: "USDT",
};

export const evmPaymentRequirementsUSDCOnBase: PaymentRequirements = {
  namespace: "evm",
  tokenAddress: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", // USDC on Base
  amountRequired: 7000, // 0.02 USDC
  amountRequiredFormat: "smallestUnit", // smallest unit format
  payToAddress: "0xD50453c96380561B16aBe356b84E91987b9f8AcF",
  networkId: "8453", // Base Chain ID
  description: "Get weather data with Base",
  resource: "https://example.com/resource",
  scheme: "exact",
  mimeType: "application/json",
  outputSchema: null,
  estimatedProcessingTime: 30,
  extra: null,
  maxAmountRequired: undefined,
  requiredDeadlineSeconds: undefined,
  tokenDecimals: 6,
  tokenSymbol: "USDC",
};

export const evmNativePaymentRequirementsBase: PaymentRequirements = {
  namespace: "evm",
  tokenAddress: "0x0000000000000000000000000000000000000000", // Special address for native token
  amountRequired: 200000000000000, // 0.0002 ETH
  amountRequiredFormat: "smallestUnit", // Human readable format
  payToAddress: "0xD50453c96380561B16aBe356b84E91987b9f8AcF",
  networkId: "8453", // Base Chain ID
  description: "Get weather data with Base",
  resource: "https://example.com/resource",
  scheme: "exact",
  mimeType: "application/json",
  outputSchema: null,
  estimatedProcessingTime: 30,
  extra: null,
  maxAmountRequired: undefined,
  requiredDeadlineSeconds: undefined,
  tokenDecimals: 18,
  tokenSymbol: "ETH",
};

export const evmPaymentRequirementsUSDCOnBSC: PaymentRequirements = {
  namespace: "evm",
  tokenAddress: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d", // USDC on BSC
  amountRequired: 0.002, // 0.0001 USDC
  amountRequiredFormat: "humanReadable", // Human readable format
  payToAddress: "0xD50453c96380561B16aBe356b84E91987b9f8AcF",
  networkId: "56", // BSC Chain ID
  description: "Get weather data with USDC on BSC",
  resource: "https://example.com/resource",
  scheme: "exact",
  mimeType: "application/json",
  outputSchema: null,
  estimatedProcessingTime: 30,
  extra: null,
  maxAmountRequired: undefined,
  requiredDeadlineSeconds: undefined,
  tokenDecimals: 18,
  tokenSymbol: "USDC",
};

export const evmPaymentRequirementsUSDTonBSC: PaymentRequirements = {
  namespace: "evm",
  tokenAddress: "0x55d398326f99059ff775485246999027b3197955", // USDT on BSC
  amountRequired: 0.004, // 0.0001 USDT
  amountRequiredFormat: "humanReadable", // Human readable format
  payToAddress: "0xD50453c96380561B16aBe356b84E91987b9f8AcF",
  networkId: "56", // BSC Chain ID
  description: "Get weather data with USDT on BSC",
  resource: "https://example.com/resource",
  scheme: "exact",
  mimeType: "application/json",
  outputSchema: null,
  estimatedProcessingTime: 30,
  extra: null,
  maxAmountRequired: undefined,
  requiredDeadlineSeconds: undefined,
  tokenDecimals: 18,
  tokenSymbol: "USDT",
};

// EVM native token payment option (BNB)
export const evmNativePaymentRequirementsBNB: PaymentRequirements = {
  namespace: "evm",
  tokenAddress: "0x0000000000000000000000000000000000000000", // Special address for native token
  amountRequired: 0.0001, // 0.0005 BNB
  amountRequiredFormat: "humanReadable", // Human readable format
  payToAddress: "0xD50453c96380561B16aBe356b84E91987b9f8AcF",
  networkId: "56", // BSC Chain ID
  description: "Get weather data with BNB",
  resource: "https://example.com/resource",
  scheme: "exact",
  mimeType: "application/json",
  outputSchema: null,
  estimatedProcessingTime: 30,
  extra: null,
  maxAmountRequired: undefined,
  requiredDeadlineSeconds: undefined,
  tokenDecimals: 18,
  tokenSymbol: "BNB",
};

// Solana SPL token payment option (example with USDT)
export const solanaSplPaymentRequirementsUSDT: PaymentRequirements = {
  namespace: "solana",
  tokenAddress: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", // USDT on Solana
  amountRequired: 0.0005, // 0.003 USDT in smallest units (6 decimals)
  amountRequiredFormat: "humanReadable", // Amount is in smallest units
  payToAddress: "5enGiix5JY1Zif7GadySNQSh63jfxnapM3SBr7JJ6P6m",
  networkId: "mainnet",
  description: "Get weather data with Solana USDT",
  resource: "https://example.com/resource",
  scheme: "exact",
  mimeType: "application/json",
  outputSchema: null,
  estimatedProcessingTime: 30,
  extra: null,
  maxAmountRequired: undefined,
  requiredDeadlineSeconds: undefined,
  tokenDecimals: 6,
  tokenSymbol: "USDT",
};

// Solana SPL token payment option (example with USDC)
export const solanaSplPaymentRequirementsUSDC: PaymentRequirements = {
  namespace: "solana",
  tokenAddress: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", // USDC on Solana
  amountRequired: 0.002, // 0.0001 USDC in smallest units (6 decimals)
  amountRequiredFormat: "humanReadable", // Amount is in smallest units
  payToAddress: "5enGiix5JY1Zif7GadySNQSh63jfxnapM3SBr7JJ6P6m",
  networkId: "mainnet",
  description: "Get weather data with Solana USDC",
  resource: "https://example.com/resource",
  scheme: "exact",
  mimeType: "application/json",
  outputSchema: null,
  estimatedProcessingTime: 30,
  extra: null,
  maxAmountRequired: undefined,
  requiredDeadlineSeconds: undefined,
  tokenDecimals: 6,
  tokenSymbol: "USDC",
};

// Solana payment option (native SOL)
export const solanaNativePaymentRequirements: PaymentRequirements = {
  namespace: "solana",
  tokenAddress: "11111111111111111111111111111111", // System Program ID for native SOL
  amountRequired: 0.001, // 0.0001 SOL in lamports
  amountRequiredFormat: "humanReadable", // Human readable format
  payToAddress: "5enGiix5JY1Zif7GadySNQSh63jfxnapM3SBr7JJ6P6m",
  networkId: "mainnet",
  description: "Get weather data with Solana",
  resource: "https://example.com/resource",
  scheme: "exact",
  mimeType: "application/json",
  outputSchema: null,
  estimatedProcessingTime: 30,
  extra: null,
  maxAmountRequired: undefined,
  requiredDeadlineSeconds: undefined,
  tokenDecimals: 9,
  tokenSymbol: "SOL",
};

export const imageGenerationPaymentRequirements = [
  solanaNativePaymentRequirements,
  solanaSplPaymentRequirementsUSDC,
  solanaSplPaymentRequirementsUSDT,
  evmNativePaymentRequirementsBNB,
  evmPaymentRequirementsUSDTonBSC,
  evmPaymentRequirementsUSDCOnBSC,
  evmNativePaymentRequirementsBase,
  evmPaymentRequirementsUSDCOnBase,
  evmPaymentRequirementsUSDTOnBase,
];