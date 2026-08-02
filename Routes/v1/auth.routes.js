const express = require("express");
const router = express.Router();
const {  userSignin,  adminSignin,  logout,  userSignup,  validateOtp,  generateOtp,  setProfile,  fetchInterests,  setInterests,  updateUserProfile} = require("../../Models/v1/auth.model");
const {checkApiKey, validateJoi, checkToken, checkRole, decryption} = require("../../Utilities/middleware");
const joi = require("Joi");

// User Sign up
router.post(
  "/user/signup",
  checkApiKey,
  validateJoi(
    joi.object({
      email: joi.string().email().required(),
      password: joi.string().optional(),
      country_code: joi.string().optional(),
      mobile_number: joi.string().optional(),
      first_name: joi.string().optional(),
      last_name: joi.string().optional(),
      login_type: joi.string().required(),
      profile_image: joi.string().uri().optional(),
      social_id: joi.string().optional(),
    }),
  ),
  userSignup,
);

// User Generate Otp
router.post(
  "/user/generateOtp",
  checkApiKey,
  validateJoi(
    joi.object({
      otp_purpose: joi.string().required(),
      field: joi.string().required(),
    }),
  ),
  generateOtp,
);

// User Step-2: Validate OTP
router.post(
  "/user/validateOtp",
  validateJoi(
    joi.object({
      field: joi.number().required(),
      otp: joi.number().required(),
      country_code: joi.string().required(),
      otp_purpose: joi.string().required(),
    }),
  ),
  validateOtp,
);

// User Step-3: Set Profile
router.post(
  "/user/setProfile",
  checkApiKey,
  validateJoi(
    joi.object({
      first_name: joi.string().optional(),
      last_name: joi.string().optional(),
      address: joi.string().optional(),
      dob: joi.date().optional(),
      gender: joi.string().optional(),
      profile_image: joi.string().uri().optional(),
      id: joi.number().optional(),
    }),
    true,
  ),
  setProfile,
);

// Fetch Interest
router.get("/fetchInterests", checkApiKey, fetchInterests);

// User step-4: Set Interest
router.post(
  "/user/setInterests",
  checkApiKey,
  validateJoi(
    joi.object({
      user_id: joi.number().required(),
      interests: joi.array().required(),
      device_token: joi.string().required(),
      device_type: joi.string().required(),
      device_name: joi.string().required(),
      device_model: joi.string().required(),
      os_version: joi.string().required(),
      uuid: joi.string().required(),
      ip: joi.string().required(),
    }),
  ),
  setInterests,
);

// User Sign In
router.post(
  "/signin",
  checkApiKey,
  decryption,
  validateJoi(
    joi.object({
      field: joi.string().optional(),
      password: joi.string().optional(),
      device_token: joi.string().required(),
      device_type: joi.string().required(),
      device_name: joi.string().required(),
      device_model: joi.string().required(),
      os_version: joi.string().required(),
      uuid: joi.string().required(),
      ip: joi.string().required(),
      login_type: joi.string().required(),
      social_id: joi.string().optional(),
    }),
  ),
  userSignin,
);

// User, Admin, Super Admin Logout
router.get("/logout", checkApiKey, checkToken, logout);

// Admin Sign In
router.post(
  "/admin/signin",
  checkApiKey,
  decryption,
  validateJoi(
    joi.object({
      field: joi.required(),
      password: joi.string().required(),
      role: joi.string().valid("admin", "superadmin").required(),
      device_token: joi.string().required(),
      device_type: joi.string().required(),
      device_name: joi.string().required(),
      device_model: joi.string().required(),
      os_version: joi.number().required(),
      uuid: joi.string().required(),
      ip: joi.string().required(),
    }),
  ),
  adminSignin,
);

// update user profile
router.put(
  "/user/updateProfile",
  checkApiKey,
  checkToken,
  checkRole("user"),
  validateJoi(
    joi.object({
      first_name: joi.string().optional(),
      last_name: joi.string().optional(),
      address: joi.string().optional(),
      dob: joi.date().optional(),
      gender: joi.string().optional(),
      profile_image: joi.string().uri().optional(),
    }),
    true,
  ),
  updateUserProfile
);

module.exports = router;
