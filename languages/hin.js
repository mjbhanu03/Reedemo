module.exports = {
  // Authentication and authorization
  invalidApiKey: "अमान्य API कुंजी।",
  unauthorizedPerson: "अनधिकृत व्यक्ति।",
  unauthorizedUser: "अनधिकृत उपयोगकर्ता।",
  unauthorizedAccess: "अनधिकृत पहुँच।",
  unauthorizedMerchantAccess: "इस व्यापारी के लिए अनधिकृत पहुँच।",
  unauthorizedVoucherAccess: "इस वाउचर के लिए अनधिकृत पहुँच।",
  invalidOrLoggedOutToken: "अमान्य या लॉगआउट किया हुआ टोकन।",
  tokenMissing: "टोकन उपलब्ध नहीं है।",

  // Generic status
  internalServerError: "आंतरिक सर्वर त्रुटि।",
  badDecryption: "एन्क्रिप्टेड डेटा अमान्य है।",
  requestBodyMissing: "रिक्वेस्ट बॉडी आवश्यक है।",
  validationFailed: "रिक्वेस्ट वैलिडेशन विफल हुआ।",
  noDataFound: "कोई डेटा नहीं मिला।",
  operationSuccessful: "कार्य सफलतापूर्वक पूरा हुआ।",
  operationFailed: "कार्य पूरा नहीं हो सका।",

  // Dynamic / placeholder based
  welcomeUser: "स्वागत है, {person}।",
  fieldRequired: "{field} आवश्यक है।",
  invalidFieldValue: "{field} का मान अमान्य है।",
  alreadyExists: "{field} पहले से मौजूद है।",
  notFound: "{resource} नहीं मिला।",
  listFetchedSuccessfully: "{resource} सूची सफलतापूर्वक प्राप्त हुई।",
  createdSuccessfully: "{resource} सफलतापूर्वक बनाया गया।",
  updatedSuccessfully: "{resource} सफलतापूर्वक अपडेट किया गया।",
  deletedSuccessfully: "{resource} सफलतापूर्वक हटाया गया।",
  noChangesDetected: "{resource} में कोई बदलाव नहीं हुआ।",
  holdForSecondsToRegenerateOtp:
    "OTP दोबारा बनाने के लिए कृपया {seconds} सेकंड प्रतीक्षा करें।",

  // Auth flow
  signInSuccessful: "साइन इन सफल रहा।",
  logInSuccessful: "लॉगिन सफल रहा।",
  loggedOutSuccessfully: "लॉगआउट सफल रहा।",
  passwordIncorrect: "पासवर्ड गलत है।",
  invalidPassword: "अमान्य पासवर्ड।",
  invalidUser: "अमान्य उपयोगकर्ता।",
  userNotFound: "उपयोगकर्ता नहीं मिला।",
  adminNotFound: "एडमिन नहीं मिला।",
  adminOrSuperAdminNotFound: "एडमिन या सुपर एडमिन नहीं मिला।",
  socialIdRequired: "सोशल आईडी आवश्यक है।",
  validSocialIdRequired: "कृपया मान्य सोशल आईडी दें।",
  profileSetupPending: "प्रोफाइल सेटअप लंबित है।",
  validateAccountPrompt: "कृपया अपना अकाउंट सत्यापित करें।",
  setupProfilePrompt: "कृपया अपनी प्रोफाइल सेट करें।",
  setupProfileImagePrompt: "कृपया अपनी प्रोफाइल इमेज सेट करें।",
  saveInterestsPrompt: "कृपया अपनी रुचियां सहेजें।",

  // OTP flow
  otpSentSuccessfully: "OTP सफलतापूर्वक भेजा गया।",
  otpResentSuccessfully: "OTP सफलतापूर्वक पुनः भेजा गया।",
  otpValidatedSuccessfully: "OTP सफलतापूर्वक सत्यापित हुआ।",
  otpInvalid: "अमान्य OTP।",
  otpExpired: "OTP की समय-सीमा समाप्त हो गई है।",
  otpNotFound: "OTP नहीं मिला।",

  // Signup / profile validation
  providePassword: "कृपया पासवर्ड प्रदान करें।",
  providePhoneNumber: "कृपया फोन नंबर प्रदान करें।",
  provideProfileImage: "कृपया प्रोफाइल इमेज प्रदान करें।",
  provideFirstName: "कृपया पहला नाम प्रदान करें।",
  provideLastName: "कृपया अंतिम नाम प्रदान करें।",
  emailAlreadyExists: "ईमेल पहले से मौजूद है।",
  phoneAlreadyExists: "फोन नंबर पहले से मौजूद है।",
  emailAndPhoneAlreadyExist: "ईमेल और फोन नंबर दोनों पहले से मौजूद हैं।",
  userNotInserted: "उपयोगकर्ता बनाया नहीं जा सका।",

  // Merchant
  merchantCreatedSuccessfully: "व्यापारी सफलतापूर्वक बनाया गया।",
  merchantUpdatedSuccessfully: "व्यापारी सफलतापूर्वक अपडेट किया गया।",
  merchantDeletedSuccessfully: "व्यापारी सफलतापूर्वक हटाया गया।",
  merchantDetailsFetchedSuccessfully:
    "व्यापारी का विवरण सफलतापूर्वक प्राप्त हुआ।",
  merchantListFetchedSuccessfully: "व्यापारी सूची सफलतापूर्वक प्राप्त हुई।",
  noMerchantDataFound: "व्यापारी का कोई डेटा नहीं मिला।",
  noNearbyMerchantsFound: "आस-पास कोई व्यापारी नहीं मिला।",
  nearbyMerchantsFetchedSuccessfully:
    "नजदीकी व्यापारी सफलतापूर्वक प्राप्त हुए।",
  trendingMerchantsFetchedSuccessfully:
    "ट्रेंडिंग व्यापारी सफलतापूर्वक प्राप्त हुए।",
  noTrendingMerchantsFound: "कोई ट्रेंडिंग व्यापारी नहीं मिला।",
  merchantFavouriteAdded: "व्यापारी को पसंदीदा में जोड़ा गया।",
  merchantFavouriteRemoved: "व्यापारी को पसंदीदा से हटाया गया।",
  merchantTimingsUpdatedSuccessfully: "व्यापारी का समय सफलतापूर्वक अपडेट हुआ।",
  merchantAmenitiesUpdatedSuccessfully:
    "व्यापारी की सुविधाएं सफलतापूर्वक अपडेट हुईं।",
  merchantRatingsFetchedSuccessfully:
    "व्यापारी की रेटिंग और रिव्यू सफलतापूर्वक प्राप्त हुए।",

  // Voucher
  voucherCreatedSuccessfully: "वाउचर सफलतापूर्वक बनाया गया।",
  voucherUpdatedSuccessfully: "वाउचर सफलतापूर्वक अपडेट किया गया।",
  voucherDeletedSuccessfully: "वाउचर सफलतापूर्वक हटाया गया।",
  vouchersFetchedSuccessfully: "वाउचर सफलतापूर्वक प्राप्त हुए।",
  noVouchersFound: "कोई वाउचर नहीं मिला।",
  noVouchersFoundForMerchant: "इस व्यापारी के लिए कोई वाउचर नहीं मिला।",
  voucherCodeAlreadyExistsForMerchant:
    "इस व्यापारी के लिए वाउचर कोड पहले से मौजूद है।",
  voucherIdRequired: "वाउचर आईडी आवश्यक है।",
  voucherFavouriteAdded: "वाउचर को पसंदीदा में जोड़ा गया।",
  voucherFavouriteRemoved: "वाउचर को पसंदीदा से हटाया गया।",

  // Category / amenity / interest
  categoriesFetchedSuccessfully: "श्रेणियां सफलतापूर्वक प्राप्त हुईं।",
  noCategoriesFound: "कोई श्रेणी नहीं मिली।",
  categoryCreatedSuccessfully: "श्रेणी सफलतापूर्वक बनाई गई।",
  categoryUpdatedSuccessfully: "श्रेणी सफलतापूर्वक अपडेट की गई।",
  categoryDeletedSuccessfully: "श्रेणी सफलतापूर्वक हटाई गई।",
  amenityCreatedSuccessfully: "सुविधा सफलतापूर्वक बनाई गई।",
  amenityUpdatedSuccessfully: "सुविधा सफलतापूर्वक अपडेट की गई।",
  amenityDeletedSuccessfully: "सुविधा सफलतापूर्वक हटाई गई।",
  amenityListFetchedSuccessfully: "सुविधा सूची सफलतापूर्वक प्राप्त हुई।",
  interestListFetchedSuccessfully: "रुचियां सफलतापूर्वक प्राप्त हुईं।",
  interestsInsertedSuccessfully: "रुचियां सफलतापूर्वक सहेजी गईं।",
  interestsNotFound: "रुचियां नहीं मिलीं।",

  // Search / filter / review / location
  searchQueryRequired: "खोज क्वेरी आवश्यक है।",
  searchResultsFetchedSuccessfully: "खोज परिणाम सफलतापूर्वक प्राप्त हुए।",
  noSearchResultFound: "कोई व्यापारी या श्रेणी नहीं मिली।",
  filteredMerchantsFetchedSuccessfully:
    "फिल्टर किए गए व्यापारी सफलतापूर्वक प्राप्त हुए।",
  noFilteredMerchantsFound: "फिल्टर के अनुसार कोई व्यापारी नहीं मिला।",
  reviewsFetchedSuccessfully: "रिव्यू सफलतापूर्वक प्राप्त हुए।",
  noReviewsFound: "इस व्यापारी के लिए कोई रिव्यू नहीं मिला।",
  reviewAddedSuccessfully: "रिव्यू सफलतापूर्वक जोड़ा गया।",
  reviewUpdatedSuccessfully: "रिव्यू सफलतापूर्वक अपडेट किया गया।",
  locationUpdatedSuccessfully: "लोकेशन सफलतापूर्वक अपडेट हुई।",
  nearestVouchersFetchedSuccessfully: "निकटतम वाउचर सफलतापूर्वक प्राप्त हुए।",

  // Admin management
  adminIdRequired: "एडमिन आईडी आवश्यक है।",
  adminCreatedSuccessfully: "एडमिन सफलतापूर्वक बनाया गया।",
  adminUpdatedSuccessfully: "एडमिन सफलतापूर्वक अपडेट किया गया।",
  adminDeletedSuccessfully: "एडमिन सफलतापूर्वक हटाया गया।",
  adminsFetchedSuccessfully: "एडमिन सफलतापूर्वक प्राप्त हुए।",
  noAdminsFound: "कोई एडमिन नहीं मिला।",
  unableToInsertData: "डेटा जोड़ना संभव नहीं हो सका।",
  unableToUpdateAdmin: "एडमिन अपडेट करना संभव नहीं हो सका।",
  unableToDeleteAdmin: "एडमिन हटाना संभव नहीं हो सका।",

  // Misc business rules
  invalidTabValue: "अमान्य टैब मान।",
  noFieldsToUpdate: "अपडेट के लिए कोई फील्ड नहीं है।",
  atLeastOneFieldRequiredForUpdate: "अपडेट के लिए कम से कम एक फील्ड आवश्यक है।",
  userProfileUpdatedSuccessfully: "उपयोगकर्ता प्रोफाइल सफलतापूर्वक अपडेट हुई।",
  loginUserDataFetchError: "लॉगिन उपयोगकर्ता डेटा प्राप्त करने में त्रुटि।",
  favouriteMerchantsFetchedSuccessfully:
    "पसंदीदा व्यापारी सफलतापूर्वक प्राप्त हुए।",
  noFavouriteMerchantsFound: "कोई पसंदीदा व्यापारी नहीं मिला।",
  favouriteVouchersFetchedSuccessfully:
    "पसंदीदा वाउचर सफलतापूर्वक प्राप्त हुए।",
  noFavouriteVouchersFound: "कोई पसंदीदा वाउचर नहीं मिला।",
  ownerOnlyAction: "आप इस व्यापारी के मालिक नहीं हैं।",
  duplicateNameExists: "नाम पहले से मौजूद है।",
};
