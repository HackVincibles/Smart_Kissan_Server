/**
 * T124 — Time Locks
 * Handles delayed execution for high-stakes actions
 */
const scheduledAction = (actionFn, delayMs = 24 * 3600000) => {
  console.log(`[TimeLock] Action scheduled with ${delayMs}ms delay.`);
  return setTimeout(actionFn, delayMs);
};

module.exports = { scheduledAction };
