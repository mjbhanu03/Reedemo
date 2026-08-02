const common = require("../../Utilities/common.js");
const { sendResponse } = require("../../Utilities/middleware.js");
const conn = require("../../Config/db.js");
const md5 = require("md5");

// Create Merchant by Admin
const createMerchant = async (req, res) => {
    try {
        let admin_id = null

        // Check role and set admin_id accordingly
        if(req.loginUser.role === "admin"){
          admin_id = req.loginUser.admin_id
        } else if(req.loginUser.role === "superadmin"){
          admin_id = req.body.admin_id
          if(!admin_id){
            return sendResponse(req, res, 401, 0, "Admin Id is mandatory", {})
          }
        }
        
        const { 
            merchant_name, logo_image, cover_image, latitude, longitude, 
            address, email, country_code, mobile_number, about_description, 
            category_id, amenities, media, timings 
        } = req.body;

        // Check email existence
        const [isExist] = await conn.query(
            "SELECT email FROM tbl_merchants WHERE email = ? or (mobile_number = ? and country_code = ?)",
            [email, mobile_number, country_code]
        );

        if (isExist.length > 0) {
          if(email === isExist[0].email){
            return sendResponse(req, res, 200, 0, "Email already exists", {}) ;
          }else if(mobile_number === isExist[0].mobile_number && country_code === isExist[0].country_code){
            return sendResponse(req, res, 200, 0, "Mobile number already exists", {}) ;
          }
        }
        let merchantObj = {
          merchant_name: merchant_name,
          admin_id: admin_id,
          logo_image: logo_image,
          cover_image: cover_image,
          latitude: latitude,
          longitude: longitude,
          address: address,
          email: email,
          country_code: country_code,
          mobile_number: mobile_number,
          about_description: about_description,
          category_id: category_id
        }

        // Insert merchant
        const [result] = await conn.query("INSERT INTO tbl_merchants set ?",[merchantObj]);
        
        if (result && result.affectedRows > 0) {
            const merchantId = result.insertId;
            
            // Insert amenities
            if (amenities && Array.isArray(amenities) && amenities.length > 0) {
                const amenityValues = amenities.map(amenityId => [merchantId, amenityId]);
                await conn.query(
                    "INSERT INTO tbl_merchant_amenities (merchant_id, amenity_id) VALUES ?",
                    [amenityValues]
                );
            }
            
            // Insert media
            if (media && Array.isArray(media) && media.length > 0) {
                const mediaValues = media.map(mediaPath => [merchantId, mediaPath]);
                await conn.query(
                    "INSERT INTO tbl_merchant_media (merchant_id, media_url) VALUES ?",
                    [mediaValues]
                );
            }
            
            // Insert timings - FIXED
            if (timings && Array.isArray(timings) && timings.length > 0) {
                const timingValues = timings.map(timing => [
                    merchantId, 
                    timing.day, 
                    timing.start_time, 
                    timing.end_time, 
                    timing.is_opened ?? 1  // Default to 1 if not provided
                ]);
                
                await conn.query(
                    "INSERT INTO tbl_merchant_timing (merchant_id, day, start_time, end_time, is_opened) VALUES ?",
                    [timingValues]
                );
            }
            
            // Fetch merchant data
            const merchantData = await common.fetchMerchants(merchantId);
            console.log('Merchant Data:', merchantData);


            return sendResponse(req, res, 200, 1, "Merchant created successfully", merchantData);
        }

    } catch (error) {
        console.log("Error in createMerchant:", error);
        return sendResponse(req, res, 500, 0, "Internal Server Error", { message: error.message });
    }
};

// Fetch Merchant List by Admin & Super Admin
const fetchMerchantList = async (req, res) => {
  try {
    let page = req.body?.page ? req.body.page : 1;
    let size = req.body?.size ? req.body.size : 10;
    const offset = (page - 1) * size; 
    const role = req.loginUser.role
    let admin_id = null

    if(role === "admin"){
      admin_id = req.loginUser.admin_id
    } else{
      if(!req.body.admin_id){
        return sendResponse(req, res, 401, 0, "Admin Id is mandatory", {})
      }
      admin_id = req.body.admin_id
    }

    const [merchantList] = await conn.query(
      `SELECT
      tbl_merchants.id,
    tbl_merchants.merchant_name,
    tbl_merchants.logo_image,
    tbl_merchants.cover_image,
    tbl_merchants.latitude,
    tbl_merchants.longitude,
    tbl_merchants.address,
    tbl_merchants.email,
    tbl_merchants.country_code,
    tbl_merchants.mobile_number,
    tbl_merchants.about_description,
    (
    SELECT
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'media_url',
                tbl_merchant_media.media_url
            )
        )
    FROM
        tbl_merchant_media
    WHERE
        tbl_merchants.id = tbl_merchant_media.merchant_id
) media,
    (
    SELECT
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'start_time',
                tbl_merchant_timing.start_time,
                'end_time',
                tbl_merchant_timing.end_time,
                'day',
            	tbl_merchant_timing.day
            )
        )
    FROM
        tbl_merchant_timing
    WHERE
        tbl_merchants.id = tbl_merchant_timing.merchant_id and tbl_merchant_timing.is_active=1 and tbl_merchant_timing.is_delete=0
) timings,
    (
    SELECT
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'amenities_name',
                tbl_amenities.name,
                'amenities_image',
                tbl_amenities.image
            )
        )
    FROM
        tbl_amenities
        join tbl_merchant_amenities on tbl_merchant_amenities.amenity_id=tbl_amenities.id
    WHERE
        tbl_merchants.id = tbl_merchant_amenities.merchant_id and tbl_merchant_amenities.is_active=1 and tbl_merchant_amenities.is_delete=0
) amenities
FROM
    tbl_merchants
where tbl_merchants.is_active=1 and tbl_merchants.is_delete=0 and tbl_merchants.admin_id=? limit ?,?`,
      [admin_id, offset, size]
    );

    if(merchantList[0]){
      return sendResponse(req, res, 200, 1, "Merchant List Fetched Successfully", { merchantList });
    }else{
      return sendResponse(req, res, 200, 3, "No Data Found For Merchant List", {});
    }
  }
    catch (error) { 
      console.log("Error in fetchMerchantList:", error);
      return sendResponse(req, res, 500, 0, "Internal Server Error", { message: error.message });
    }
};

// Delete Merchant by Admin
const deleteMerchant = async (req, res) => {
  try {    
    const role = req.loginUser.role;
    if (role === "user") {
      return sendResponse(req, res, 401, 0, "Unauthorized Access", {});
    }

    const merchant_id = req.body.merchant_id;
    const [result] = await conn.query(
      "UPDATE tbl_merchants SET is_active=0, is_delete=1 WHERE id=?",
      [merchant_id]
    );
    if (result && result.affectedRows > 0) {
      return sendResponse(req, res, 200, 1, "Merchant deleted successfully", {});
    } else {
      return sendResponse(req, res, 200, 3, "No Merchant Data Found", {});
    }
  } catch (error) {
    console.log("Error in deleteMerchant:", error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", { message: error.message });
  }
};

// Edit Merchant by Admin 
const editMerchant = async (req, res) => {
    try {

        const { merchant_id, merchant_name, logo_image, cover_image, latitude, longitude, address, email, country_code, mobile_number, about_description, category_id} = req.body;

        const merchantData = await common.fetchMerchants(merchant_id);
   
        if (!merchantData) {  
            return sendResponse(req, res, 200, 3, "No Merchant Data Found", {});
        }
        if(req.loginUser.role === "admin" && merchantData.admin_id !== req.loginUser.admin_id){
          return sendResponse(req, res, 401, 0, "Unauthorized Access For This Merchant", {})
        }

        const [updateMerchant] = await conn.query(
            "UPDATE tbl_merchants SET merchant_name=?, logo_image=?, cover_image=?, latitude=?, longitude=?, address=?, email=?, country_code=?, mobile_number=?, about_description=?, category_id=? WHERE id=?",
            [ merchant_name || merchantData.merchant_name, logo_image || merchantData.logo_image, cover_image || merchantData.cover_image, latitude || merchantData.latitude, longitude || merchantData.longitude, address || merchantData.address, email || merchantData.email, country_code || merchantData.country_code, mobile_number || merchantData.mobile_number, about_description || merchantData.about_description, category_id || merchantData.category_id, merchant_id]
        );
        if (updateMerchant && updateMerchant.affectedRows > 0) {
          const updatedMerchantData = await common.fetchMerchants(merchant_id);
            return sendResponse(req, res, 200, 1, "Merchant updated successfully", updatedMerchantData);
        } else {
            return sendResponse(req, res, 200, 3, "No changes made to merchant data", {});
        }

    } catch (error) {
        console.log("Error in editMerchant:", error);
        return sendResponse(req, res, 500, 0, "Internal Server Error", { message: error.message });
    }
};

// Insert Media for Merchant by Admin
const insertMedia = async (req, res) => {
  try {
    const { merchant_id, media_url } = req.body;

    const [result] = await conn.query(
      "INSERT INTO tbl_merchant_media (merchant_id, media_url) VALUES (?, ?)",
      [merchant_id, media_url]
    );
    
    if (result && result.affectedRows > 0) {
      return sendResponse(req, res, 200, 1, "Media added successfully", {});
    } else {
      return sendResponse(req, res, 200, 3, "Failed to add media", {});
    }

  } catch (error) {
    console.log("Error in insertMedia:", error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", { message: error.message });
  }
};

// Delete Media for Merchant by Admin
const deleteMedia = async (req, res) => {
  try {
    const media_id = req.body.media_id;
    const [result] = await conn.query(
      "DELETE FROM tbl_merchant_media WHERE id=?",
      [media_id]
    );
    if (result && result.affectedRows > 0) {
      return sendResponse(req, res, 200, 1, "Media deleted successfully", {});
    } else {
      return sendResponse(req, res, 200, 3, "No Media Data Found", {});
    }
  } catch (error) {
    console.log("Error in deleteMedia:", error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", { message: error.message });
  }
};

// Update Timing for Merchant by Admin
const updateTiming = async (req, res) => {
  try {
    const merchant_id = req.body.merchant_id;
    const timings = req.body.timings; 
    const updatedMerchantData = await common.fetchMerchants(merchant_id);
    if (!updatedMerchantData) {
      return sendResponse(req, res, 200, 3, "No Merchant Data Found", {});
    }
    await conn.query(
      "DELETE FROM tbl_merchant_timing WHERE merchant_id=?",
      [merchant_id]
    );
    if (timings && Array.isArray(timings) && timings.length > 0) {  
      const timingValues = timings.map(timing => [
        merchant_id, 
        timing.day,
        timing.start_time,
        timing.end_time,
        timing.is_opened ?? 1 
      ]);
      await conn.query(
        "INSERT INTO tbl_merchant_timing (merchant_id, day, start_time, end_time, is_opened) VALUES ?",
        [timingValues]
      );
    }
    return sendResponse(req, res, 200, 1, "Merchant timings updated successfully", updatedMerchantData);
  } catch (error) {
    console.log("Error in updateTiming:", error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", { message: error.message });
  }
};

// Update Amenity for Merchant by Admin
const updateMerchantAmenity = async (req, res) => {
  try {
    const { merchant_id, amenities } = req.body;

    if(req.loginUser.role === "admin" && (await common.fetchMerchants(merchant_id)).admin_id !== req.loginUser.admin_id){
      return sendResponse(req, res, 401, 0, "Unauthorized Access For This Merchant", {})
    }

    const updatedMerchantData = await common.fetchMerchants(merchant_id);

    if (!updatedMerchantData) {
      return sendResponse(req, res, 200, 3, "No Merchant Data Found", {});
    }

    await conn.query(
      "DELETE FROM tbl_merchant_amenities WHERE merchant_id=?",
      [merchant_id]
    );

    if (amenities && Array.isArray(amenities) && amenities.length > 0) {
      const amenityValues = amenities.map(amenityId => [merchant_id, amenityId]);
      await conn.query(
        "INSERT INTO tbl_merchant_amenities (merchant_id, amenity_id) VALUES ?",
        [amenityValues]
      );

      return sendResponse(req, res, 200, 1, "Merchant amenities updated successfully", updatedMerchantData);
    }
  } catch (error) {
    console.log("Error in updateMerchantAmenity:", error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", { message: error.message });
  }
};


// Fetch Merchant Rating and Reviews 
const fetchMerchantRatingReviews = async (req, res) => {
    try {
        const merchant_id = req.body.merchant_id;

        if(req.loginUser.role === "admin" && (await common.fetchMerchants(merchant_id)).admin_id !== req.loginUser.admin_id){
            return sendResponse(req, res, 401, 0, "Unauthorized Access For This Merchant", {})
        }

        const [is_merchantExist] = await conn.query("SELECT id from tbl_merchants where id=?", [merchant_id])
        if (!is_merchantExist[0]) {
            return sendResponse(req, res, 200, 3, "No Merchant Data Found", {})
        } 
        const [ratingReviewsData] = await conn.query(
            `SELECT 
                r.id, r.rating, r.comment, r.created_at,
                JSON_OBJECT(
                    'id', u.id,
                    'first_name', u.first_name,
                    'last_name', u.last_name,
                    'profile_image', u.profile_image
                ) as user
            FROM tbl_merchant_rating r
            JOIN tbl_user u ON u.id = r.user_id
            WHERE r.merchant_id = ?`,
            [merchant_id]
        )
        if (ratingReviewsData[0]) {
            return sendResponse(req, res, 200, 1, "Merchant Rating and Reviews Fetched Successfully", { ratingReviews: ratingReviewsData })
        }
        return sendResponse(req, res, 200, 3, "No Rating and Review Data Found for this Merchant", {})
    }
    catch (err) {
        console.log(err)
        return sendResponse(req, res, 500, 0, "Error During Fetching Merchant Rating and Reviews", { err })
     }  
}

// Super Admin create admin
const createAdmin = async (req, res) => {

  try{
  const user = {
    username: req.body.username,
    email: req.body.email,
    role: 'admin',
    password: md5(req.body.password),
  };

  const role = common.checkRoleWiseToken(req,'superadmin')
  if(!role){
    return sendResponse(req, res, 401, 0, 'Unauthorized', {})
  }


    const result = await conn.query("select * from tbl_admin where (email=? or username=?) and is_active=1 and is_delete=0", [
      user.email,
      user.username
    ])

    if(result[0].length > 0) {
      
      if(user.username === result[0][0].username){
        return sendResponse(req, res, 200, 0, 'Username is already existed', {})
      }else if(user.email === result[0][0].email){ 
        return sendResponse(req, res, 200, 0, 'Email is already existed', {})
      }
    }else{
      const fields = {
        username: user.username,
        email: user.email,
        role: 'admin',
        password: user.password
      }
        const [signup] = await conn.query("Insert into tbl_admin set ?", fields)

                if(signup.affectedRows >0){
                    return sendResponse(req, res, 200, 1, 'Admin created sucessfully!', {})

                }
                  else{
                    return sendResponse(req, res, 500, 0, 'Unable to insert data', {})
                  }

        // return sendResponse(req, res, 200, '1', 'Sign up, Successfully', {})
    }
}
catch(error){
  console.log(error)
        return sendResponse(req, res, 500, 2, 'Internal Server Error', error)
}
}

// Fetch All Admin 
const fetchAllAdmin = async (req, res) => {
  try{
    let page = null
    let limit = null
    if(!req.body){
      page = 1
      limit = 10
    }
    else{
      page = req.body.page 
      limit = req.body.limit 
    }
    const role = common.checkRoleWiseToken(req,'superadmin')
    if(!role){
      return sendResponse(req, res, 401, 0, 'Unauthorized', {})
    }
    const [admins] = await conn.query("select id, username, email from tbl_admin where is_active=1 and is_delete=0 limit ?, ?", [(page-1)*limit, limit])

    if(admins.length === 0){
      return sendResponse(req, res, 200, 0, 'No admin found', {})
    }else{
      return sendResponse(req, res, 200, 1, 'Admins fetched successfully', admins)
    }
  }
  catch(error){
    console.log(error)
    return sendResponse(req, res, 500, 2, 'Internal Server Error', error)
  }
}

// Edit Admin by Super Admin
const editAdmin = async (req, res) => {
  try{
    const {admin_id, username, email, password} = req.body
    const role = common.checkRoleWiseToken(req,'superadmin')
    if(!role){
      return sendResponse(req, res, 401, 0, 'Unauthorized', {})
    }
    const [admin] = await conn.query("select * from tbl_admin where id=? and is_active=1 and is_delete=0", [admin_id])
    if(admin.length === 0){
      return sendResponse(req, res, 200, 0, 'Admin not found', {})
    }

    const [updateFields] = await conn.query('Update tbl_admin set username=?, email=?, password=? where id=?', [
      username ? username : admin[0].username,
      email ? email : admin[0].email,
      password ? md5(password) : admin[0].password,
      admin_id
    ])
    if(updateFields.affectedRows > 0){
      return sendResponse(req, res, 200, 1, 'Admin updated successfully', {})
    } else{
      return sendResponse(req, res, 500, 0, 'Unable to update admin', {})
    }
  }
  catch(error){
    console.log(error)
    return sendResponse(req, res, 500, 2, 'Internal Server Error', error)
  }
}

// Delete Admin by Super Admin
const deleteAdmin = async (req, res) => {
  try{
    const {admin_id} = req.body
    const role = common.checkRoleWiseToken(req,'superadmin')
    if(!role){
      return sendResponse(req, res, 401, 0, 'Unauthorized', {})
    }

    const [is_delete] = await conn.query('Update tbl_admin set is_delete=1 where id=?', [admin_id])
    if(is_delete.affectedRows > 0){
      return sendResponse(req, res, 200, 1, 'Admin deleted successfully', {})
    } else{
      return sendResponse(req, res, 500, 0, 'Unable to delete admin', {})
    }
  }
  catch(error){
    console.log(error)
    return sendResponse(req, res, 500, 2, 'Internal Server Error', error)
  }
}

// Create Voucher
const createVoucher = async (req, res) => {
    try {

      const { merchant_id, voucher_name, voucher_description, voucher_code, expiry_date, image_path, discount_type, discount_amount } = req.body

      if(req.loginUser.role === "admin"){
        const [checkAdmin] = await conn.query("SELECT id from tbl_merchants where id=?", [merchant_id])

        if(checkAdmin[0].admin_id !== req.loginUser.admin_id){
          return sendResponse(req, res, 200, 0, "You are not the owner of this merchant", {})
        }
      }
 
        const [isVoucherCodeExist] = await conn.query("SELECT id from tbl_voucher where voucher_code=? and merchant_id=?", [voucher_code, merchant_id])
        if (isVoucherCodeExist && isVoucherCodeExist[0]) {
            return sendResponse(req, res, 200, 0, "Voucher Code Already Exist for this Merchant", {})
        }
 
        const [result] = await conn.query("INSERT INTO tbl_voucher(merchant_id, voucher_name, voucher_description, voucher_code, expiry_date, image, discount_type, discount_amount) values (?,?,?,?,?,?,?,?)", [merchant_id, voucher_name, voucher_description, voucher_code, expiry_date, image_path, discount_type, discount_amount])
        if (result && result.affectedRows > 0) {
            const voucherId = result.insertId
            const [getNewVoucherData] = await conn.query("SELECT id, merchant_id, voucher_name, voucher_description, voucher_code, expiry_date, image, discount_type, discount_amount from tbl_voucher where id=?", [voucherId])
            if (!getNewVoucherData[0]) {
                return sendResponse(req, res, 500, 0, "Error Fetching Newly Added Voucher Data", {})
            }
 
            return sendResponse(req, res, 200, 1, "Voucher Created Successfully", { voucherData: getNewVoucherData })
        }
 
        return sendResponse(req, res, 200, 0, "Error During Creating Voucher", {})
    }
    catch (err) {
        console.log(err)
        return sendResponse(req, res, 500, 0, "Error During Creating Voucher", { err })
    }
}

// Fetch Voucher List
const fetchVoucherList = async (req, res) => {
    try {
        let admin_id = null
        if(req.loginUser.role === "admin"){
          admin_id = req.loginUser.admin_id
        } else{
          if(!req.body || !req.body.admin_id){
            return sendResponse(req, res, 401, 0, "Admin Id is mandatory", {})
          }
          admin_id = req.body.admin_id
        }
        let page = 1
        let   size = 10
        if(req.body){
            if(req.body.page){
                page = parseInt(req.body.page) || 1
            }
            if(req.body.size){
                size = parseInt(req.body.size) || 10
            }
        }
        const offset = (page - 1) * size
 
        const [result] = await conn.query(`
            SELECT v.id, v.merchant_id, merchant.merchant_name, v.voucher_name, v.voucher_description, v.voucher_code, v.expiry_date, v.image, v.discount_type, v.discount_amount
            FROM tbl_voucher as v
            JOIN tbl_merchants as merchant ON merchant.id=v.merchant_id and merchant.is_active=1 and merchant.is_delete=0
            WHERE merchant.admin_id=? and v.is_active=1 and v.is_delete=0
            limit ?,?
        `, [admin_id, offset, size])
 
        if (result && result.length > 0) {
            return sendResponse(req, res, 200, 1, "Voucher List Fetched Successfully", { vouchers: result })
        }
 
        return sendResponse(req, res, 200, 0, "No Voucher Data Found", {})
    }
    catch (err) {
        console.log(err)
        return sendResponse(req, res, 500, 0, "Error During Fetching Voucher List", { err })
    }
}

// Update Voucher
const updateVoucher = async (req, res) => {
    try {
        const voucherId = req.body.voucher_id
        if (!voucherId) {
            return sendResponse(req, res, 400, 0, "Voucher Id is Required", {})
        }
 
        const [isVoucherExist] = await conn.query(
            `
                SELECT *
                FROM tbl_voucher as v
                JOIN tbl_merchants as merchant ON merchant.id=v.merchant_id and merchant.is_active=1 and merchant.is_delete=0
                WHERE v.id=? and v.is_active=1 and v.is_delete=0
            `, [voucherId]
        )
        if (!isVoucherExist || (Array.isArray(isVoucherExist) && (!isVoucherExist[0] || Object.keys(isVoucherExist[0]).length === 0))) {
            return sendResponse(req, res, 200, 3, "No Voucher Data Found", {})
        }
        if(req.loginUser.role === "admin"){
        if (isVoucherExist[0].admin_id !== req.loginUser.admin_id) {
            return sendResponse(req, res, 401, 0, "Unauthorized Access For This Voucher", {})
        }
      }
        const updateObj = {}
        if (req.body.merchant_id) {
            const [isMerchantExist] = await conn.query("SELECT id from tbl_merchants where id=? and admin_id=?", [req.body.merchant_id, req.loginUser.admin_id])
            if (!isMerchantExist || (Array.isArray(isMerchantExist) && (!isMerchantExist[0] || Object.keys(isMerchantExist[0]).length === 0))) {
                return sendResponse(req, res, 200, 3, "No Merchant Data Found for this Admin", {})
            }
            updateObj.merchant_id = req.body.merchant_id
        }
        if (req.body.voucher_name) {
            updateObj.voucher_name = req.body.voucher_name
        }
        if (req.body.voucher_description) {
            updateObj.voucher_description = req.body.voucher_description
        }
        if (req.body.voucher_code) {
            const [isVoucherCodeExist] = await conn.query("SELECT id from tbl_voucher where voucher_code=? and merchant_id=? and id!=?", [req.body.voucher_code, isVoucherExist[0].merchant_id, voucherId])
            if (isVoucherCodeExist && isVoucherCodeExist[0]) {
                return sendResponse(req, res, 200, 0, "Voucher Code Already Exist for this Merchant", {})
            }
            updateObj.voucher_code = req.body.voucher_code
        }
        if (req.body.expiry_date) {
            updateObj.expiry_date = req.body.expiry_date
        }
        if (req.body.image_path) {
            updateObj.image = req.body.image_path
        }
 
        if (req.body.discount_type) {
            updateObj.discount_type = req.body.discount_type
        }
        if (req.body.discount_amount) {
            updateObj.discount_amount = req.body.discount_amount
        }
 
        if (Object.keys(updateObj).length === 0) {
            return sendResponse(req, res, 400, 0, "At Least One Field is Required for Update", {})
        }
 
        const [result] = await conn.query("UPDATE tbl_voucher SET ? where id=?", [updateObj, voucherId])
        if (result.changedRows > 0) {
            const [getUpdatedVoucherData] = await conn.query("SELECT id, merchant_id, voucher_name, voucher_description, voucher_code, expiry_date, image, discount_type, discount_amount from tbl_voucher where id=?", [voucherId])
            if (!getUpdatedVoucherData[0]) {
                return sendResponse(req, res, 500, 0, "Error Fetching Updated Voucher Data", {})
            }
            return sendResponse(req, res, 200, 1, "Voucher Updated Successfully", { voucherData: getUpdatedVoucherData })
        }
        return sendResponse(req, res, 200, 0, "Error During Updating Voucher", {})
 
    }
    catch (err) {
        console.log(err)
        return sendResponse(req, res, 500, 0, "Error During Updating Voucher", { err })
    }
}

// Delete Voucher
const deleteVoucher = async (req, res) => {
    try {
      const voucherId = req.params.voucher_id

        if (!voucherId) {
            return sendResponse(req, res, 400, 0, "Voucher Id is Required", {})
        }
 
        const [isVoucherExist] = await conn.query(
            `
                SELECT *
                FROM tbl_voucher as v
                JOIN tbl_merchants as merchant ON merchant.id=v.merchant_id and merchant.is_active=1 and merchant.is_delete=0
                WHERE v.id=? and v.is_active=1 and v.is_delete=0
            `, [voucherId]
        )
        
        if (!isVoucherExist || (Array.isArray(isVoucherExist) && (!isVoucherExist[0] || Object.keys(isVoucherExist[0]).length === 0))) {
            return sendResponse(req, res, 200, 3, "No Voucher Data Found", {})
        }
        if(req.loginUser.role === "admin"){
          const [adminCheck] = await conn.query("SELECT id from tbl_merchants where id=? and admin_id=?", [isVoucherExist[0].merchant_id, req.loginUser.admin_id])

          if(!adminCheck[0]){
            return sendResponse(req, res, 401, 0, "Unauthorized Access For This Voucher", {})
          }
        }

        const [result] = await conn.query("UPDATE tbl_voucher SET is_active=0, is_delete=1 where id=?", [voucherId])
        if (result && result.affectedRows > 0 && result.changedRows > 0) {
            return sendResponse(req, res, 200, 1, "Voucher Deleted Successfully", {})
        }
 
        return sendResponse(req, res, 200, 0, "Error During Deleting Voucher", {})
    }
    catch (err) {
        console.log(err)
        return sendResponse(req, res, 500, 0, "Error During Deleting Voucher", { err })
    }
}

// Create Amenity by Super Admin
const createAmenity = async (req, res) => {
  try {

    const { name, image_path } = req.body;

    const [isNameExist] = await conn.query(
      "SELECT name from tbl_amenities where name=?",
      [name],
    );
    if (isNameExist && isNameExist[0]) {
      return sendResponse(req, res, 200, 0, "Name Already Exist", {});
    }

    const [result] = await conn.query(
      "INSERT INTO tbl_amenities(name,image) values (?,?)",
      [name, image_path],
    );
    if (result && result.affectedRows > 0) {
      const amenityId = result.insertId;

      const [amenityData] = await conn.query(
        "SELECT * from tbl_amenities where id=?",
        [amenityId],
      );

      return sendResponse(req, res, 200, 0, "Amenity Created Successfully", {
        amenityData,
      });
    }
  } catch (err) {
    console.log(err);
    return sendResponse(req, res, 500, 0, "Error During Creating Amenity", {
      err,
    });
  }
};

// Fetch Amenity List by Super Admin
const fetchAmenityList = async (req, res) => {
  try {
    const checkSuperAdmin = await common.checkRoleWiseToken(req, "superadmin");

    if (!checkSuperAdmin) {
      return sendResponse(req, res, 401, 0, "Unauthorized Access", {});
    }

    const { search = null, page = 1, size = 10 } = req.query;
    const offset = (page - 1) * size;
    const trimmedField = typeof search === "string" ? search.trim() : "";
    const likeField = `%${trimmedField}%`;

    const [result] = await conn.query(
      `SELECT *
                    FROM tbl_amenities as amenity
                    WHERE amenity.is_active=1 and is_delete=0
                    and (? = '' or amenity.name like ?)
                    limit ?,?
                `,
      [trimmedField, likeField, offset, size],
    );

    if (result && result.length > 0) {
      return sendResponse(
        req,
        res,
        200,
        1,
        "Amenity List Fetched Successfully",
        { amenityListData: result },
      );
    }
    return sendResponse(req, res, 200, 3, "No Data Found For Amenity List", {});
  } catch (err) {
    console.log(err);
    return sendResponse(
      req,
      res,
      500,
      0,
      "Error During Fetching Amenity Data",
      {},
    );
  }
};

// Update Amenity by Super Admin
const updateAmenity = async (req, res) => {
  try {

    if (!req.body.amenity_id) {
      return sendResponse(req, res, 400, 0, "Amenity Id is Required", {});
    }

    const amenityId = req.body.amenity_id;
    let amenity = await conn.query("SELECT * from tbl_amenities where id=?", [
      amenityId,
    ]);
    if (!amenity) {
      return sendResponse(req, res, 200, 3, "No Amenity Data Found", {});
    }

    let amenity_update_obj = {};

    // console.log(req.body)
    if (req.body.name) {
      amenity_update_obj.name = req.body.name;
    }

    if (req.body.image_path) {
      amenity_update_obj.image = req.body.image_path;
    }

    if (amenity_update_obj && Object.keys(amenity_update_obj).length === 0) {
      return sendResponse(req, res, 400, "2", "No Fields To Update", {});
    }

    const [result] = await conn.query("UPDATE tbl_amenities SET ? where id=?", [
      amenity_update_obj,
      amenityId,
    ]);
    if (result && result.affectedRows > 0) {
      return sendResponse(req, res, 200, 1, "Amenity Updated Successfully", {});
    }

    return sendResponse(
      req,
      res,
      200,
      0,
      "Could't Be Able To Update Amenity",
      {},
    );
  } catch (err) {
    console.log(err);
    return sendResponse(
      req,
      res,
      500,
      0,
      "Error During Updating Amenity Data",
      {},
    );
  }
};

const deleteAmenity = async (req, res) => {
  try {
    const checkSuperAdmin = await common.checkRoleWiseToken(req, "superadmin");
    if (!checkSuperAdmin) {
      return sendResponse(req, res, 401, 0, "Unauthorized Access", {});
    }
    if (!req.params.amenity_id) {
      return sendResponse(req, res, 400, 0, "Amenity Id is Required", {});
    }

    const amenityId = req.params.amenity_id;
    let [amenity] = await conn.query("SELECT * from tbl_amenities where id=?", [
      amenityId,
    ]);
    if (!amenity) {
      return sendResponse(req, res, 200, 3, "No Amenity Data Found", {});
    }

    const [result] = await conn.query(
      "UPDATE tbl_amenities SET is_active=0,is_delete=1 where id=?",
      [amenityId],
    );
    // console.log(result)
    if (result && result.affectedRows > 0 && result.changedRows > 0) {
      return sendResponse(req, res, 200, 1, "Amenity Deleted Successfully", {});
    }
    return sendResponse(
      req,
      res,
      200,
      0,
      "Could't Be Able To Delete Amenity",
      {},
    );
  } catch (err) {
    console.log(err);
    return sendResponse(req, res, 500, 0, "Error During Deleting Amenity", {});
  }
};

// Create Category by Super Admin
const createCategory = async (req, res) => {
    try {
 
        const checkSuperAdmin = await common.checkRoleWiseToken(req, "superadmin")
 
        if (!checkSuperAdmin) {
            return sendResponse(req, res, 401, 0, "Unauthorized Access", {})
        }
 
        const { name, image_path } = req.body
 
        const [isNameExist] = await conn.query("SELECT name from tbl_categories where name=?", [name])
        if (isNameExist && isNameExist[0]) {
            return sendResponse(req, res, 200, 0, "Name Already Exist", {})
        }
 
        const [result] = await conn.query("INSERT INTO tbl_categories(name,image) values (?,?)", [name, image_path])
        if (result && result.affectedRows > 0) {
          const categoryId = result.insertId

          const [categoryData] = await conn.query("SELECT * from tbl_categories where id=?", [categoryId])

            return sendResponse(req, res, 200, 0, "Category Created Successfully", { categoryData })
        }
 
    } catch (err) {
        console.log(err)
        return sendResponse(req, res, 500, 0, "Error During Creating Category", { err })
    }
}
 
// Fetch Category List by Super Admin
const fetchCategoryList = async (req, res) => {
    try {
 
        const checkSuperAdmin = await common.checkRoleWiseToken(req, "superadmin")
 
        if (!checkSuperAdmin) {
            return sendResponse(req, res, 401, 0, "Unauthorized Access", {})
        }
 
        const { search = null, page = 1, size = 10 } = req.query
        const offset = (page - 1) * size
        const trimmedField = typeof search === "string" ? search.trim() : ""
        const likeField = `%${trimmedField}%`
 
        const [result] = await conn.query(`SELECT *,
                    (SELECT count(*) from tbl_merchants as merchant WHERE merchant.category_id=category.id and merchant.is_active=1 and merchant.is_delete) as total_merchants
                    FROM tbl_categories as category
                    WHERE category.is_active=1 and is_delete=0
                    and (? = '' or category.name like ?)
                    limit ?,?
                `, [trimmedField, likeField, offset, size])
 
        if (result && result.length > 0) {
            return sendResponse(req, res, 200, 1, "Category List Fetched Successfully", { categoryListData: result })
        }
        return sendResponse(req, res, 200, 3, "No Data Found For Category List", {})
    }
    catch (err) {
        console.log(err)
        return sendResponse(req, res, 500, 0, "Error During Fetching Category Data", {})
    }
}

// Update Category by Super Admin/Admin
const updateCategory = async (req, res) => {
    try {
        const checkSuperAdmin = await common.checkRoleWiseToken(req, "superadmin")
 
        if (!checkSuperAdmin) {
            return sendResponse(req, res, 401, 0, "Unauthorized Access", {})
        }
 
        if (!req.body.category_id) {
            return sendResponse(req, res, 400, 0, "Category Id is Required", {})
        }
 
        const categoryId = req.body.category_id
        let category = await conn.query("SELECT * from tbl_categories where id=?", [categoryId])
        if (!category) {
            return sendResponse(req, res, 200, 3, "No Category Data Found", {})
        }
 
        let category_update_obj = {}
 
        // console.log(req.body)
        if (req.body.name) {
            category_update_obj.name = req.body.name
        }
 
        if (req.body.image_path) {
            category_update_obj.image = req.body.image_path
        }
 
        if (category_update_obj && Object.keys(category_update_obj).length === 0) {
            return sendResponse(req, res, 400, "2", "No Fields To Update", {})
        }
 
        const [result] = await conn.query("UPDATE tbl_categories SET ? where id=?", [category_update_obj, categoryId])
        if (result && result.affectedRows > 0) {
            return sendResponse(req, res, 200, 1, "Category Updated Successfully", {})
        }
 
        return sendResponse(req, res, 200, 0, "Could't Be Able To Update Category", {})
    } catch (err) {
        console.log(err)
        return sendResponse(req, res, 500, 0, "Error During Updating Category Data", {})
    }
}

// Delete Category by Super Admin/Admin
const deleteCategory = async (req, res) => {
    try {
 
        const checkSuperAdmin = await common.checkRoleWiseToken(req, "superadmin")
        if (!checkSuperAdmin) {
            return sendResponse(req, res, 401, 0, "Unauthorized Access", {})
        }
        if (!req.params.category_id) {
            return sendResponse(req, res, 400, 0, "Category Id is Required", {})
        }
 
        const categoryId = req.params.category_id
        let [category] = await conn.query("SELECT * from tbl_categories where id=?", [categoryId])
        if (!category ) {
            return sendResponse(req, res, 200, 3, "No Category Data Found", {})
        }
 
 
        const [result] = await conn.query("UPDATE tbl_categories SET is_active=0,is_delete=1 where id=?", [categoryId])
        // console.log(result)
        if (result && result.affectedRows > 0 && result.changedRows > 0) {
            return sendResponse(req, res, 200, 1, "Category Deleted Successfully", {})
        }
        return sendResponse(req, res, 200, 0, "Could't Be Able To Delete Category", {})
    }
    catch (err) {
        console.log(err)
        return sendResponse(req, res, 500, 0, "Error During Deleting Category", {})
    }
}

// Create Interest by Super Admin
const createInterest = async (req, res) => {
  try {
    const checkSuperAdmin = await common.checkRoleWiseToken(req, "superadmin");

    if (!checkSuperAdmin) {
      return sendResponse(req, res, 401, 0, "Unauthorized Access", {});
    }

    const { name} = req.body;

    const [isNameExist] = await conn.query(
      "SELECT name from tbl_interest where name=?",
      [name],
    );
    if (isNameExist && isNameExist[0]) {
      return sendResponse(req, res, 200, 0, "Name Already Exist", {});
    }

    const [result] = await conn.query(
      "INSERT INTO tbl_interest(name) values (?)",
      [name],
    );
    if (result && result.affectedRows > 0) {
      const interestId = result.insertId;

      const [interestData] = await conn.query(
        "SELECT * from tbl_interest where id=?",
        [interestId],
      );

      return sendResponse(req, res, 200, 0, "Interest Created Successfully", {
        interestData,
      });
    }
  } catch (err) {
    console.log(err);
    return sendResponse(req, res, 500, 0, "Error During Creating Interest", {
      err,
    });
  }
};

// Fetch Interest List by Super Admin
const fetchInterestList = async (req, res) => {
  try {
    const checkSuperAdmin = await common.checkRoleWiseToken(req, "superadmin");

    if (!checkSuperAdmin) {
      return sendResponse(req, res, 401, 0, "Unauthorized Access", {});
    }

    const { search = null, page = 1, size = 10 } = req.query;
    const offset = (page - 1) * size;
    const trimmedField = typeof search === "string" ? search.trim() : "";
    const likeField = `%${trimmedField}%`;

    const [result] = await conn.query(
      `SELECT *
                    FROM tbl_interest as interest
                    WHERE interest.is_active=1 and is_delete=0
                    and (? = '' or interest.name like ?)
                    limit ?,?
                `,
      [trimmedField, likeField, offset, size],
    );

    if (result && result.length > 0) {
      return sendResponse(
        req,
        res,
        200,
        1,
        "Interest List Fetched Successfully",
        { interestListData: result },
      );
    }
    return sendResponse(
      req,
      res,
      200,
      3,
      "No Data Found For Interest List",
      {},
    );
  } catch (err) {
    console.log(err);
    return sendResponse(
      req,
      res,
      500,
      0,
      "Error During Fetching Interest Data",
      {},
    );
  }
};

// Update Interest by Super Admin
const updateInterest = async (req, res) => {
  try {
    const checkSuperAdmin = await common.checkRoleWiseToken(req, "superadmin");

    if (!checkSuperAdmin) {
      return sendResponse(req, res, 401, 0, "Unauthorized Access", {});
    }

    if (!req.body.interest_id) {
      return sendResponse(req, res, 400, 0, "Interest Id is Required", {});
    }

    const interestId = req.body.interest_id;
    let interest = await conn.query("SELECT * from tbl_interest where id=?", [
      interestId,
    ]);
    if (!interest) {
      return sendResponse(req, res, 200, 3, "No Interest Data Found", {});
    }

    let interest_update_obj = {};

    // console.log(req.body)
    if (req.body.name) {
      interest_update_obj.name = req.body.name;
    }

    if (interest_update_obj && Object.keys(interest_update_obj).length === 0) {
      return sendResponse(req, res, 400, "2", "No Fields To Update", {});
    }

    const [result] = await conn.query("UPDATE tbl_interest SET ? where id=?", [
      interest_update_obj,
      interestId,
    ]);
    if (result && result.affectedRows > 0) {
      return sendResponse(
        req,
        res,
        200,
        1,
        "Interest Updated Successfully",
        {},
      );
    }

    return sendResponse(
      req,
      res,
      200,
      0,
      "Could't Be Able To Update Interest",
      {},
    );
  } catch (err) {
    console.log(err);
    return sendResponse(
      req,
      res,
      500,
      0,
      "Error During Updating Interest Data",
      {},
    );
  }
};

// Delete Interest by Super Admin
const deleteInterest = async (req, res) => {
  try {
    const checkSuperAdmin = await common.checkRoleWiseToken(req, "superadmin");
    if (!checkSuperAdmin) {
      return sendResponse(req, res, 401, 0, "Unauthorized Access", {});
    }
    if (!req.params.interest_id) {
      return sendResponse(req, res, 400, 0, "Interest Id is Required", {});
    }

    const interestId = req.params.interest_id;
    let [interest] = await conn.query("SELECT * from tbl_interest where id=?", [
      interestId,
    ]);
    if (!interest) {
      return sendResponse(req, res, 200, 3, "No Interest Data Found", {});
    }

    const [result] = await conn.query(
      "UPDATE tbl_interest SET is_active=0,is_delete=1 where id=?",
      [interestId],
    );
    // console.log(result)
    if (result && result.affectedRows > 0 && result.changedRows > 0) {
      return sendResponse(
        req,
        res,
        200,
        1,
        "Interest Deleted Successfully",
        {},
      );
    }
    return sendResponse(
      req,
      res,
      200,
      0,
      "Could't Be Able To Delete Interest",
      {},
    );
  } catch (err) {
    console.log(err);
    return sendResponse(req, res, 500, 0, "Error During Deleting Interest", {});
  }
};

module.exports = { createMerchant, fetchMerchantList, deleteMerchant, editMerchant, insertMedia, deleteMedia, updateAmenity, updateTiming, fetchMerchantRatingReviews, createAdmin, fetchAllAdmin, editAdmin, deleteAdmin, createVoucher, fetchVoucherList, updateVoucher, deleteVoucher, createAmenity, fetchAmenityList, updateMerchantAmenity, deleteAmenity, createCategory, fetchCategoryList, updateCategory, deleteCategory, createInterest, fetchInterestList, updateInterest, deleteInterest };  