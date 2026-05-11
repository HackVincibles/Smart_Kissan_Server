/**
 * T123 — MultiSigManager
 * Handles administrative overrides requiring consensus
 */
class MultiSigManager {
  constructor() {
    this.requests = new Map();
  }

  requestOverride(actionId, userId) {
    this.requests.set(actionId, {
      approvals: new Set([userId]),
      status: 'PENDING',
      createdAt: new Date()
    });
    return { success: true, approvals: 1 };
  }

  approveOverride(actionId, userId) {
    const req = this.requests.get(actionId);
    if (!req) throw new Error('Override request not found');
    
    req.approvals.add(userId);
    
    if (req.approvals.size >= 3) {
      req.status = 'EXECUTED';
      return { status: 'EXECUTED', approvals: req.approvals.size };
    }
    
    return { status: 'PENDING', approvals: req.approvals.size };
  }

  executeOverride(actionId) {
    const req = this.requests.get(actionId);
    if (req?.status === 'EXECUTED') return true;
    return false;
  }
}

module.exports = new MultiSigManager();
