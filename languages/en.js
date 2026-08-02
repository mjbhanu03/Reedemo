module.exports = {
  // Authentication and authorization
  invalidApiKey: "Invalid API key.",
  unauthorizedPerson: "Unauthorized person.",
  unauthorizedUser: "Unauthorized user.",
  unauthorizedAccess: "Unauthorized access.",
  unauthorizedMerchantAccess: "Unauthorized access for this merchant.",
  unauthorizedVoucherAccess: "Unauthorized access for this voucher.",
  invalidOrLoggedOutToken: "Invalid or logged out token.",
  tokenMissing: "Token is missing.",

  // Generic status
  internalServerError: "Internal server error.",
  badDecryption: "Invalid encrypted payload.",
  requestBodyMissing: "Request body is required.",
  validationFailed: "Request validation failed.",
  noDataFound: "No data found.",
  operationSuccessful: "Operation completed successfully.",
  operationFailed: "Operation could not be completed.",

  // Dynamic / placeholder based
  welcomeUser: "Welcome, {person}.",
  fieldRequired: "{field} is required.",
  invalidFieldValue: "Invalid value for {field}.",
  alreadyExists: "{field} already exists.",
  notFound: "{resource} not found.",
  listFetchedSuccessfully: "{resource} list fetched successfully.",
  createdSuccessfully: "{resource} created successfully.",
  updatedSuccessfully: "{resource} updated successfully.",
  deletedSuccessfully: "{resource} deleted successfully.",
  noChangesDetected: "No changes made to {resource}.",
  holdForSecondsToRegenerateOtp:
    "Please wait for {seconds} seconds to regenerate OTP.",

  // Auth flow
  signInSuccessful: "Sign in successful.",
  logInSuccessful: "Login successful.",
  loggedOutSuccessfully: "Logged out successfully.",
  passwordIncorrect: "Password is incorrect.",
  invalidPassword: "Invalid password.",
  invalidUser: "Invalid user.",
  userNotFound: "User not found.",
  adminNotFound: "Admin not found.",
  adminOrSuperAdminNotFound: "Admin or super admin not found.",
  socialIdRequired: "Social ID is required.",
  validSocialIdRequired: "Please provide a valid social ID.",
  profileSetupPending: "Profile setup is pending.",
  validateAccountPrompt: "Please validate your account.",
  setupProfilePrompt: "Please set up your profile.",
  setupProfileImagePrompt: "Please set your profile image.",
  saveInterestsPrompt: "Please save your interests.",

  // OTP flow
  otpSentSuccessfully: "OTP sent successfully.",
  otpResentSuccessfully: "OTP resent successfully.",
  otpValidatedSuccessfully: "OTP validated successfully.",
  otpInvalid: "Invalid OTP.",
  otpExpired: "OTP has expired.",
  otpNotFound: "OTP not found.",

  // Signup / profile validation
  providePassword: "Please provide password.",
  providePhoneNumber: "Please provide phone number.",
  provideProfileImage: "Please provide profile image.",
  provideFirstName: "Please provide first name.",
  provideLastName: "Please provide last name.",
  emailAlreadyExists: "Email already exists.",
  phoneAlreadyExists: "Phone number already exists.",
  emailAndPhoneAlreadyExist: "Email and phone number both already exist.",
  userNotInserted: "User could not be created.",

  // Merchant
  merchantCreatedSuccessfully: "Merchant created successfully.",
  merchantUpdatedSuccessfully: "Merchant updated successfully.",
  merchantDeletedSuccessfully: "Merchant deleted successfully.",
  merchantDetailsFetchedSuccessfully: "Merchant details fetched successfully.",
  merchantListFetchedSuccessfully: "Merchant list fetched successfully.",
  noMerchantDataFound: "No merchant data found.",
  noNearbyMerchantsFound: "No nearby merchants found.",
  nearbyMerchantsFetchedSuccessfully: "Nearby merchants fetched successfully.",
  trendingMerchantsFetchedSuccessfully:
    "Trending merchants fetched successfully.",
  noTrendingMerchantsFound: "No trending merchants found.",
  merchantFavouriteAdded: "Merchant added to favourites.",
  merchantFavouriteRemoved: "Merchant removed from favourites.",
  merchantTimingsUpdatedSuccessfully: "Merchant timings updated successfully.",
  merchantAmenitiesUpdatedSuccessfully:
    "Merchant amenities updated successfully.",
  merchantRatingsFetchedSuccessfully:
    "Merchant ratings and reviews fetched successfully.",

  // Voucher
  voucherCreatedSuccessfully: "Voucher created successfully.",
  voucherUpdatedSuccessfully: "Voucher updated successfully.",
  voucherDeletedSuccessfully: "Voucher deleted successfully.",
  vouchersFetchedSuccessfully: "Vouchers fetched successfully.",
  noVouchersFound: "No vouchers found.",
  noVouchersFoundForMerchant: "No vouchers found for this merchant.",
  voucherCodeAlreadyExistsForMerchant:
    "Voucher code already exists for this merchant.",
  voucherIdRequired: "Voucher ID is required.",
  voucherFavouriteAdded: "Voucher added to favourites.",
  voucherFavouriteRemoved: "Voucher removed from favourites.",

  // Category / amenity / interest
  categoriesFetchedSuccessfully: "Categories fetched successfully.",
  noCategoriesFound: "No categories found.",
  categoryCreatedSuccessfully: "Category created successfully.",
  categoryUpdatedSuccessfully: "Category updated successfully.",
  categoryDeletedSuccessfully: "Category deleted successfully.",
  amenityCreatedSuccessfully: "Amenity created successfully.",
  amenityUpdatedSuccessfully: "Amenity updated successfully.",
  amenityDeletedSuccessfully: "Amenity deleted successfully.",
  amenityListFetchedSuccessfully: "Amenity list fetched successfully.",
  interestListFetchedSuccessfully: "Interests fetched successfully.",
  interestsInsertedSuccessfully: "Interests saved successfully.",
  interestsNotFound: "Interests not found.",

  // Search / filter / review / location
  searchQueryRequired: "Search query is required.",
  searchResultsFetchedSuccessfully: "Search results fetched successfully.",
  noSearchResultFound: "No merchants or categories found.",
  filteredMerchantsFetchedSuccessfully:
    "Filtered merchants fetched successfully.",
  noFilteredMerchantsFound: "No merchants found matching filter criteria.",
  reviewsFetchedSuccessfully: "Reviews fetched successfully.",
  noReviewsFound: "No reviews found for this merchant.",
  reviewAddedSuccessfully: "Review added successfully.",
  reviewUpdatedSuccessfully: "Review updated successfully.",
  locationUpdatedSuccessfully: "Location updated successfully.",
  nearestVouchersFetchedSuccessfully: "Nearest vouchers fetched successfully.",

  // Admin management
  adminIdRequired: "Admin ID is mandatory.",
  adminCreatedSuccessfully: "Admin created successfully.",
  adminUpdatedSuccessfully: "Admin updated successfully.",
  adminDeletedSuccessfully: "Admin deleted successfully.",
  adminsFetchedSuccessfully: "Admins fetched successfully.",
  noAdminsFound: "No admin found.",
  unableToInsertData: "Unable to insert data.",
  unableToUpdateAdmin: "Unable to update admin.",
  unableToDeleteAdmin: "Unable to delete admin.",

  // Misc business rules
  invalidTabValue: "Invalid tab value.",
  noFieldsToUpdate: "No fields to update.",
  atLeastOneFieldRequiredForUpdate:
    "At least one field is required for update.",
  userProfileUpdatedSuccessfully: "User profile updated successfully.",
  loginUserDataFetchError: "Error while fetching logged-in user data.",
  favouriteMerchantsFetchedSuccessfully:
    "Favourite merchants fetched successfully.",
  noFavouriteMerchantsFound: "No favourite merchants found.",
  favouriteVouchersFetchedSuccessfully:
    "Favourite vouchers fetched successfully.",
  noFavouriteVouchersFound: "No favourite vouchers found.",
  ownerOnlyAction: "You are not the owner of this merchant.",
  duplicateNameExists: "Name already exists.",
};
