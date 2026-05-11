/**
 * T110 — OrderStateMachine
 * Validates and executes state changes for orders
 */
class OrderStateMachine {
  constructor() {
    this.states = {
      BID_PLACED:       ['PENDING_PAYMENT', 'CANCELLED'],
      PENDING_PAYMENT:  ['PAID_ESCROW', 'CANCELLED'],
      PAID_ESCROW:      ['PICKUP_ASSIGNED', 'CANCELLED'],
      PICKUP_ASSIGNED:  ['PICKED_UP', 'CANCELLED'],
      PICKED_UP:        ['IN_TRANSIT'],
      IN_TRANSIT:       ['DELIVERED'],
      DELIVERED:        ['COMPLETED', 'DISPUTED'],
      DISPUTED:         ['REFUNDED', 'COMPLETED'],
      COMPLETED:        [],
      CANCELLED:        [],
      REFUNDED:         [],
    };
  }

  transition(currentState, nextState) {
    const allowed = this.states[currentState] || [];
    if (!allowed.includes(nextState)) {
      throw new Error(`State machine error: Cannot transition from ${currentState} to ${nextState}`);
    }
    return true;
  }
}

module.exports = new OrderStateMachine();
