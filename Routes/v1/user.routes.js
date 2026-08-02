const express = require("express");
const router = express.Router();
const {  updateLocation,  nearestVouchers,  fetchCategories,  fetchTrendingMerchants,  fetchNearbyMerchants,  favouriteMerchant,  searchMerchants,  filterMerchants,  fetchMerchantDetails,  fetchVouchers,  fetchRatingReviews,  fetchSingleVoucher,  insertRatingReview,  favouriteVoucher,  fetchFavourites,
} = require("../../Models/v1/user.model");
const {
  checkApiKey,
  validateJoi,
  checkToken,
  checkRole
} = require("../../Utilities/middleware");
const joi = require("Joi");

// Update user location
router.post("/updateLocation", checkApiKey, checkToken, validateJoi(
    joi.object({
      latitude: joi.number().required(),
      longitude: joi.number().required(),
    }),
  ), checkRole('user'), updateLocation);

// Nearest Vouchers
router.get("/fetchNearestVouchers", checkApiKey, checkToken, checkRole('user'), nearestVouchers);

// Fetch Categories
router.get("/fetchCategories", checkApiKey, checkToken, checkRole('user'), fetchCategories);

// Fetch Trending Merchants
router.get("/fetchTrendingMerchants", checkApiKey, checkToken, checkRole('user'), fetchTrendingMerchants);

// Fetch Nearby Merchants
router.get("/fetchNearbyMerchants", checkApiKey, checkToken, checkRole('user'), fetchNearbyMerchants);

// Favorite/Unfavorite Merchant
router.post(
  "/favouriteMerchant",
  checkApiKey,
  checkToken,
  validateJoi(
    joi.object({
      merchant_id: joi.number().required(),
    }),
  ),
  checkRole('user'),
  favouriteMerchant,
);

// Search Merchants by Name or Category
router.post(
  "/searchMerchants",
  checkApiKey,
  checkToken,
  validateJoi(
    joi.object({
      search_query: joi.string().required(),
    }),
  ),
  checkRole('user'),
  searchMerchants,
);

// Filter Merchants by Category and/or Distance and/or Rating
router.post(
  "/filterMerchants",
  checkApiKey,
  checkToken,
  validateJoi(
    joi.object({
      category: joi.array().items(joi.number()).optional(),
      minDistance: joi.number().optional(),
      maxDistance: joi.number().optional(),
      sort_by: joi.string().optional(),
      amenities: joi.array().items(joi.number()).optional(),
    }),
    true,
  ),
  checkRole('user'),
  filterMerchants,
);

// Fetch Merchant Details
router.post(
  "/fetchMerchantDetails",
  checkApiKey,
  checkToken,
  validateJoi(
    joi.object({
      id: joi.number().required(),
    }),
  ),
  checkRole('user'),
  fetchMerchantDetails,
);

// Fetch Voucher Details
router.post(
  "/fetchVoucher",
  checkApiKey,
  checkToken,
  validateJoi(
    joi.object({
      id: joi.number().required(),
    }),
  ),
  checkRole('user'),
  fetchVouchers,
);

// Fetch Reviews and Ratings for a Merchant
router.post(
  "/fetchMerchantReviews",
  checkApiKey,
  checkToken,
  validateJoi(
    joi.object({
      id: joi.number().required(),
    }),
  ),
  checkRole('user'),
  fetchRatingReviews,
);

// Fetch Single Voucher Details
router.post(
  "/fetchSingleVoucher",
  checkApiKey,
  checkToken,
  validateJoi(
    joi.object({
      id: joi.number().required(),
    }),
  ),
  checkRole('user'),
  fetchSingleVoucher,
);

// Insert Rating and Review for a Merchant
router.post(
  "/insertRatingReview",
  checkApiKey,
  checkToken,
  validateJoi(
    joi.object({
      merchant_id: joi.number().required(),
      rating: joi.number().min(1).max(5).required(),
      comment: joi.string().optional(),
    }),
  ),
  insertRatingReview,
);

// Favorite/Unfavorite Voucher
router.post(
  "/favouriteVoucher",
  checkApiKey,
  checkToken,
  validateJoi(
    joi.object({
      voucher_id: joi.number().required(),
    }),
  ),
  checkRole('user'),
  favouriteVoucher,
);

// Fetch Favorite
router.post(
  "/fetchFavourites",
  checkApiKey,
  checkToken,
  validateJoi(
    joi.object({
      tab: joi.string().valid("merchants", "vouchers").required(),
      page: joi.number().integer().min(1).default(1),
      size: joi.number().integer().min(1).max(100).default(10),
    }),
  ),
  checkRole('user'),
  fetchFavourites,
);

module.exports = router;
