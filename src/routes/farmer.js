const express = require('express');
const router = express.Router();

const {
  getDashboard,
  createListing,
  getMyListings,
  updateListing,
  deleteListing,
  getBids,
  acceptBid,
  getOrders,
  getMandiRates,
} = require('../controllers/farmerController');

const { protect } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');
const { uploadImages } = require('../middleware/upload');
const { validate, createListingSchema, updateListingSchema } = require('../validators/listingValidator');

// All routes: Auth + Farmer role required
router.use(protect, requireRole('farmer'));

// ── Dashboard ─────────────────────────────────────────────
router.get('/dashboard',                                              getDashboard);

// ── Listings ──────────────────────────────────────────────
router.post('/listings',   uploadImages, validate(createListingSchema), createListing);
router.get('/listings',                                               getMyListings);
router.put('/listings/:id',              validate(updateListingSchema), updateListing);
router.delete('/listings/:id',                                         deleteListing);

// ── Bids ──────────────────────────────────────────────────
router.get('/bids',                                                   getBids);
router.post('/bids/:bidId/accept',                                    acceptBid);

// ── Orders ────────────────────────────────────────────────
router.get('/orders',                                                 getOrders);

// ── Market Data ───────────────────────────────────────────
router.get('/mandi-rates',                                            getMandiRates);

module.exports = router;
