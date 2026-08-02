const express = require("express");
const router = express.Router();
const {  createMerchant,  fetchMerchantList,  deleteMerchant,  editMerchant,  insertMedia,  deleteMedia,  updateAmenity,  updateTiming,  fetchMerchantRatingReviews, createVoucher, fetchVoucherList, deleteVoucher, updateVoucher, createInterest, createAdmin, fetchAllAdmin, editAdmin, deleteAdmin, createAmenity, fetchAmenityList, updateMerchantAmenity, deleteAmenity, createCategory, fetchCategoryList, updateCategory, deleteCategory, fetchInterestList, updateInterest, deleteInterest} = require("../../Models/v1/admin.model");

const { checkApiKey, validateJoi, checkToken, checkRole} = require("../../Utilities/middleware");

const joi = require("joi");

// Merchant add by Admin
router.post(
  "/createMerchant",  checkApiKey,  checkToken, checkRole("admin", "superadmin"),
  validateJoi(
    joi.object({
      admin_id: joi.number().optional(),

      merchant_name: joi.string().required(),

      logo_image: joi.string().required(),
      cover_image: joi.string().required(),

      latitude: joi.number().required(),
      longitude: joi.number().required(),

      address: joi.string().required(),
      email: joi.string().email().required(),

      country_code: joi.string().required(),
      mobile_number: joi.string().required(),

      about_description: joi.string().required(),

      category_id: joi.number().required(),

      amenities: joi.array().items(joi.number()).required(),

      media: joi.array().items(joi.string()).required(),

      timings: joi
        .array()
        .items(
          joi.object({
            day: joi
              .string()
              .valid("mon", "tue", "wed", "thu", "fri", "sat", "sun")
              .required(),
            start_time: joi.string().required(),
            end_time: joi.string().required(),
            is_opened: joi.number().valid(0, 1).required(),
          }),
        )
        .required(),
    }),
  ),
  createMerchant,
);

// Fetch Merchant List
router.get("/fetchMerchantList", checkApiKey, checkToken, checkRole("admin", "superadmin"), fetchMerchantList);

// Delete Merchant
router.post(
  "/deleteMerchant",
  checkApiKey,
  checkToken,
  checkRole("admin", "superadmin"),
  validateJoi(
    joi.object({
      merchant_id: joi.number().required(),
    }),
  ),
  deleteMerchant,
);

router.post(
  "/editMerchant",
  checkApiKey,
  checkToken,
  checkRole("admin", "superadmin"),
  validateJoi(
    joi.object({
      merchant_id: joi.number().required(),
      merchant_name: joi.string().optional(),

      logo_image: joi.string().optional(),
      cover_image: joi.string().optional(),
      latitude: joi.number().optional(),
      longitude: joi.number().optional(),
      address: joi.string().optional(),
      email: joi.string().email().optional(),

      country_code: joi.string().optional(),
      mobile_number: joi.string().optional(),
      about_description: joi.string().optional(),
      category_id: joi.number().optional(),
      amenities: joi.array().items(joi.number()).optional(),
      media: joi.array().items(joi.string()).optional(),
      timings: joi
        .array()
        .items(
          joi.object({
            day: joi
              .string()
              .valid("mon", "tue", "wed", "thu", "fri", "sat", "sun")
              .required(),
            start_time: joi.string().required(),
            end_time: joi.string().required(),
            is_opened: joi.number().valid(0, 1).required(),
          }),
        )
        .optional(),
    }),
  ),
  editMerchant,
);

// Insert Merchant Media by Admin
router.post(
  "/insertMedia",
  checkApiKey,
  checkToken,
  validateJoi(
    joi.object({
      merchant_id: joi.number().required(),
      media_url: joi.string().required(),
    }),
  ),
  insertMedia,
);

// Delete Merchant Media by Admin
router.post(
  "/deleteMedia",
  checkApiKey,
  checkToken,
  validateJoi(
    joi.object({
      media_id: joi.number().required(),
    }),
  ),
  deleteMedia,
);

// Update Amenity by Admin
router.post(
  "/merchant/updateAmenity",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  validateJoi(
    joi.object({
      merchant_id: joi.number().required(),
      amenities: joi.array().items(joi.number()).required(),
    }),
  ),
  updateMerchantAmenity,
);

// Update Timings by Admin
router.post(
  "/updateTimings",
  checkApiKey,
  checkRole("admin", "superadmin"),
  checkToken,
  validateJoi(
    joi.object({
      merchant_id: joi.number().required(),
      timings: joi
        .array()
        .items(
          joi.object({
            day: joi
              .string()
              .valid("mon", "tue", "wed", "thu", "fri", "sat", "sun")
              .required(),
            start_time: joi.string().required(),
            end_time: joi.string().required(),
            is_opened: joi.number().valid(0, 1).required(),
          }),
        )
        .required(),
    }),
  ),
  updateTiming,
);

// Fetch Merchant Rating and Reviews
router.post(
  "/fetchMerchantRatingReviews",
  checkApiKey,
  checkToken,
  checkRole("admin", "superadmin"),
  validateJoi(
    joi.object({
      merchant_id: joi.number().required(),
    }),
  ),
  fetchMerchantRatingReviews,
);

// Create Voucher by Admin and Super Admin
router.post(
  "/createVoucher",
  checkApiKey,
  checkToken,
  checkRole("admin", "superadmin"),
  validateJoi(
    joi.object({
      merchant_id: joi.number().required(),
      voucher_name: joi.string().required(),
      voucher_description: joi.string().required(),
      voucher_code: joi.string().required(),
      expiry_date: joi.date().iso().required(),
      image_path: joi.string().required(),
      discount_type: joi.string().valid("percentage", "flat").required(),
      discount_amount: joi.number().required(),
    }),
  ),
  createVoucher,
);

router.post("/fetchVoucherList", checkApiKey, checkToken, checkRole("admin", "superadmin"), fetchVoucherList);

router.get(
  "/deleteVoucher/:voucher_id",
  checkApiKey,
  checkToken,
  checkRole("admin", "superadmin"),
  deleteVoucher,
);

// Update Voucher by Admin and Super Admin
router.post(
  "/updateVoucher",
  checkApiKey,
  checkToken,
  checkRole("admin", "superadmin"),
  validateJoi(
    joi.object({
      voucher_id: joi.number().required(),
      merchant_id: joi.number().optional(),
      voucher_name: joi.string().optional(),
      voucher_description: joi.string().optional(),
      voucher_code: joi.string().optional(),
      expiry_date: joi.date().iso().optional(),
      image_path: joi.string().optional(),
      discount_type: joi.string().valid("percentage", "flat").optional(),
      discount_amount: joi.number().optional(),
    }),
  ),
  updateVoucher,
);

// Create Admin by Super Admin
router.post(
  "/createAdmin",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  validateJoi(
    joi.object({
      email: joi.string().required(),
      password: joi.string().required(),
    }),
  ),
  createAdmin,
);

// Fetch All Admin by Super Admin
router.post(
  "/fetchAllAdmin",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  validateJoi(
    joi.object({
      page: joi.number().optional(),
      limit: joi.number().optional(),
    }),
    true,
  ),
  fetchAllAdmin,
);

// Edit Admin by Super Admin
router.put(
  "/editAdmin",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  validateJoi(
    joi.object({
      admin_id: joi.number().required(),
      username: joi.string().optional(),
      email: joi.string().optional(),
      password: joi.string().optional(),
    }),
  ),
  editAdmin,
);

// Delete Admin by Super Admin
router.delete(
  "/deleteAdmin",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  validateJoi(
    joi.object({
      admin_id: joi.number().required(),
    }),
  ),
  deleteAdmin,
);


// Create Amenity by Super Admin
router.post(
  "/createAmenity",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  validateJoi(
    joi.object({
      name: joi.string().required(),
      image_path: joi.string().required(),
    }),
  ),
  createAmenity,
);

// Fetch Amenity List by Super Admin
router.get("/fetchAmenityList", checkApiKey, checkToken, fetchAmenityList);

// Update Amenity by Super Admin
router.post(
  "/updateAmenity",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  validateJoi(
    joi.object({
      amenity_id: joi.number().required(),
      name: joi.string().optional(),
      image_path: joi.string().optional(),
    }),
  ),
  updateAmenity,
);

router.get(
  "/deleteAmenity/:amenity_id",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  deleteAmenity,
);

// Create Category by Super Admin
router.post(
  "/createCategory",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  validateJoi(
    joi.object({
      name: joi.string().required(),
      image_path: joi.string().required(),
    }),
  ),
  createCategory,
);

// Fetch Category List by Super Admin
router.get("/fetchCategoryList", checkApiKey, checkToken, checkRole("superadmin"), fetchCategoryList);

// Update Category by Super Admin
router.post(
  "/updateCategory",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  validateJoi(
    joi.object({
      category_id: joi.number().required(),
      name: joi.string().optional(),
      image_path: joi.string().optional(),
    }),
  ),
  updateCategory,
);

router.get(
  "/deleteCategory/:category_id",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  deleteCategory,
);


// Create Interest by Super Admin
router.post(
  "/createInterest",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  validateJoi(
    joi.object({
      name: joi.string().required(),
    }),
  ),
  createInterest,
);

// Fetch Interest List by Super Admin
router.get("/fetchInterestList", checkApiKey, checkToken, checkRole("superadmin"), fetchInterestList);

// Update Interest by Super Admin
router.post(
  "/updateInterest",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  validateJoi(
    joi.object({
      interest_id: joi.number().required(),
      name: joi.string().optional(),
    }),
  ),
  updateInterest,
);

router.get(
  "/deleteInterest/:interest_id",
  checkApiKey,
  checkToken,
  checkRole("superadmin"),
  deleteInterest,
);


module.exports = router;
