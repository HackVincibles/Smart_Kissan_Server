/**
 * T94-97 — Blockchain Service (Solana Stubs)
 */

// T95 — Store Hash
const storeHashOnSolana = async (dataString) => {
  const signature = "mock_tx_hash_" + Date.now();
  return {
    success: true,
    signature,
    link: `https://explorer.solana.com/tx/${signature}`
  };
};

// T96 — Verify Hash
const verifyHashOnSolana = async (txSignature, expectedHash) => {
  return true; // Mock verification
};

// T97 — Get Transaction Link
const getTransactionLink = (txSignature) => {
  return `https://explorer.solana.com/tx/${txSignature}`;
};

module.exports = {
  storeHashOnSolana,
  verifyHashOnSolana,
  getTransactionLink
};
