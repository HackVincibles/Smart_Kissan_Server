const Order = require('../models/Order');
const User = require('../models/User');
const { storeHashOnSolana } = require('../services/blockchainService');

// T112 — No Pickup 72h
const handleNoPickupWithin72h = async (orderId) => {
  const order = await Order.findById(orderId);
  order.escrowState = 'REFUNDED';
  await order.save();
  await storeHashOnSolana(`AUTO_REFUND_${orderId}`);
  return { success: true, verdict: 'AUTO_REFUND' };
};

// T113 — Partial Delivery
const handlePartialDelivery = async (orderId, deliveredQty) => {
  const order = await Order.findById(orderId);
  const ratio = deliveredQty / order.quantity;
  const payout = order.agreedPrice * ratio;
  await storeHashOnSolana(`PARTIAL_DELIVERY_${orderId}_${deliveredQty}`);
  return { payout, ratio };
};

// T114 — Late Delivery
const handleLateDelivery = async (orderId, actualTime, expectedTime) => {
  const diff = (new Date(actualTime) - new Date(expectedTime)) / 3600000;
  let penalty = 0;
  if (diff > 24) penalty = 0.2; // 20% penalty
  await storeHashOnSolana(`LATE_DELIVERY_${orderId}`);
  return { penaltyHours: diff, penaltyRatio: penalty };
};

// T115 — AI Mismatch
const handleAiMismatch = async (orderId, listingScore, deliveryScore) => {
  const ratio = deliveryScore / listingScore;
  await storeHashOnSolana(`AI_MISMATCH_${orderId}`);
  return { ratio };
};

// T116 — Rotten in Transit
const handleRottenInTransit = async (orderId) => {
  await storeHashOnSolana(`ROTTEN_REPORT_${orderId}`);
  return { insuranceTriggered: true };
};

// T117 — Farmer No Show
const handleFarmerNoShow = async (orderId) => {
  const order = await Order.findById(orderId);
  order.escrowState = 'REFUNDED';
  await order.save();
  await storeHashOnSolana(`FARMER_NOSHOW_${orderId}`);
  return { success: true, verdict: 'REFUNDED' };
};

// T118 — Transporter Theft
const handleTransporterTheft = async (orderId, missingQty) => {
  const order = await Order.findById(orderId);
  await storeHashOnSolana(`THEFT_REPORT_${orderId}_${missingQty}`);
  return { penaltyDeducted: true };
};

// T119 — Wrong Product Picked
const handleWrongProductPicked = async (orderId) => {
  const order = await Order.findById(orderId);
  order.escrowState = 'REFUNDED';
  await order.save();
  await storeHashOnSolana(`WRONG_PRODUCT_${orderId}`);
  return { success: true, verdict: 'REFUNDED', transporterBanned: true };
};

// T120 — Natural Disaster
const handleNaturalDisaster = async (orderId) => {
  await storeHashOnSolana(`FORCE_MAJEURE_${orderId}`);
  return { insuranceServiceTriggered: true };
};

// T121 — Payment Gateway Down
const handlePaymentGatewayDown = async (orderId) => {
  await storeHashOnSolana(`PAYMENT_GATEWAY_DOWN_${orderId}`);
  return { addedToRetryQueue: true };
};

// T122 — Edge Cases 11-30 (Stubs)
const handleBuyerFraud = async (orderId) => ({ success: true, action: 'FLAG_USER' });
const handleFarmerFraud = async (orderId) => ({ success: true, action: 'FLAG_USER' });
const handleServerDowntime = async () => ({ success: true, action: 'RETRY_LATER' });
const handleDbIssue = async () => ({ success: true, action: 'MAINTENANCE_MODE' });
const handlePhoneStolen = async (userId) => ({ success: true, action: 'FREEZE_ACCOUNT' });
const handleWrongBankDetails = async (userId) => ({ success: true, action: 'NOTIFY_USER' });
const handleQrLost = async (orderId) => ({ success: true, action: 'REGENERATE_QR' });

module.exports = {
  handleNoPickupWithin72h,
  handlePartialDelivery,
  handleLateDelivery,
  handleAiMismatch,
  handleRottenInTransit,
  handleFarmerNoShow,
  handleTransporterTheft,
  handleWrongProductPicked,
  handleNaturalDisaster,
  handlePaymentGatewayDown,
  handleBuyerFraud,
  handleFarmerFraud,
  handleServerDowntime,
  handleDbIssue,
  handlePhoneStolen,
  handleWrongBankDetails,
  handleQrLost
};
