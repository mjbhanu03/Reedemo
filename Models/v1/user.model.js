const common = require("../../Utilities/common.js");
const { sendResponse } = require("../../Utilities/middleware.js");
const conn = require("../../Config/db.js");
const md5 = require("md5");

// User location update
const updateLocation = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id;

    const is_userExist = await common.getUser(user_id);
    if (!is_userExist) {
      return sendResponse(req, res, 404, 0, "User not found", {});
    }

    const { latitude, longitude } = req.body;

    const [result] = await conn.query(
      "UPDATE tbl_user SET latitude = ?, longitude = ? WHERE id = ?",
      [latitude, longitude, user_id]
    );

    if (result.affectedRows > 0) {
      return sendResponse(req, res, 200, 1, "Location updated successfully", {});
    } else {
      return sendResponse(req, res, 404, 0, "User not found", {});
    }
  } catch (error) {
    console.error(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

// Nearest Vouchers
const nearestVouchers = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id;

    const is_userExist = await common.getUser(user_id);
    console.log(is_userExist);
    if (!is_userExist) {
      return sendResponse(req, res, 404, 0, "User not found", {});
    }

    const [vouchers] = await conn.query(
      `Select v.id, v.voucher_name, v.voucher_description, v.discount_amount, v.discount_type, v.voucher_code, v.expiry_date, m.merchant_name as merchant_name, m.latitude, m.longitude, v.image, (
    6371 * acos(
        cos(radians(?)) * cos(radians(m.latitude)) * cos(radians(m.longitude) - radians(?))
        + sin(radians(?)) * sin(radians(m.latitude))
    )
) AS distance_km from tbl_voucher v
join tbl_merchants m on m.id=v.merchant_id
Order by distance_km asc 
limit 3
      `, [is_userExist.latitude, is_userExist.longitude, is_userExist.latitude]
    );

    if (vouchers.length === 0) {
      return sendResponse(req, res, 404, 0, "No vouchers found", {});
    }

    return sendResponse(req, res, 200, 1, "Nearest vouchers fetched successfully", vouchers);
  } catch (error) { 
    console.error(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  } 
};

// Fetch Categories
const fetchCategories = async (req, res) => {
  try {
    const [categories] = await conn.query("SELECT * FROM tbl_categories WHERE is_active = 1 and is_delete = 0");
    if (categories.length === 0) {
      return sendResponse(req, res, 404, 0, "No categories found", {});
    }
    return sendResponse(req, res, 200, 1, "Categories fetched successfully", categories);
  } catch (error) {
    console.error(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

// Fetch Trending Merchants
const fetchTrendingMerchants = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id
    let page, size = 0
    if(!req.query.page || !req.query.size){
      page = 1
      size = 10
    } else {
      page = parseInt(req.query.page)
      size = parseInt(req.query.size)
    }

    const user = await common.getUser(user_id)
    const [merchants] = await conn.query(
      `SELECT m.id, m.cover_image, m.logo_image, m.merchant_name, m.address, avg(mr.rating) rating, (
    6371 * acos(
        cos(radians(?)) * cos(radians(m.latitude)) * cos(radians(m.longitude) - radians(?))
        + sin(radians(?)) * sin(radians(m.latitude))
    )
) AS distance_km 
FROM tbl_merchants m
left join tbl_merchant_rating mr on m.id=mr.merchant_id
where m.is_active=1 and m.is_delete=0
GROUP By mr.merchant_id
order by distance_km asc, rating desc
limit ?, ?
`, [user.latitude, user.longitude, user.latitude, (page - 1) * size, size])

      if(merchants[0]){
        return sendResponse(req, res, 200, 1, "Trending merchants fetched successfully", merchants);
      }
      return sendResponse(req, res, 404, 0, "No trending merchants found", {});
    } catch(error){
      console.log( error);
      return sendResponse(req, res, 500, 0, "Internal Server Error", error);
    }
};

// Fetch NearBy Merchants with Category filter
const fetchNearbyMerchants = async (req, res) => {
  try {
        let page, size = 0
    if(!req.query.page || !req.query.size){
      page = 1
      size = 10
    } else {
      page = parseInt(req.query.page)
      size = parseInt(req.query.size)
    }
    const user_id = req.loginUser.user_id
    const user = await common.getUser(user_id)
    
    if (!user) {
      return sendResponse(req, res, 404, 0, "User not found", {});
    }
    const [merchants] = await conn.query(
            `SELECT m.id, m.cover_image, m.logo_image, m.merchant_name, m.address, avg(mr.rating) rating, (
    6371 * acos(
        cos(radians(?)) * cos(radians(m.latitude)) * cos(radians(m.longitude) - radians(?))
        + sin(radians(?)) * sin(radians(m.latitude))
    )
) AS distance_km,
    (select count(*) from tbl_merchant_favourite where tbl_merchant_favourite.merchant_id=m.id and tbl_merchant_favourite.user_id=?) as is_favourite

FROM tbl_merchants m
left join tbl_merchant_rating mr on m.id=mr.merchant_id
where m.is_active=1 and m.is_delete=0
GROUP By mr.merchant_id
order by distance_km asc
limit ?, ?`, [user.id, user.latitude, user.longitude, user.latitude, (page - 1) * size, size])

      if(merchants[0]){
        return sendResponse(req, res, 200, 1, "Nearby merchants fetched successfully", merchants);
      }
      return sendResponse(req, res, 404, 0, "No nearby merchants found", {});
    }
    catch(error){
      console.log( error);
      return sendResponse(req, res, 500, 0, "Internal Server Error", error);
    }
};

// Favourite and Unfavourite Merchant
const favouriteMerchant = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id
    const merchant_id = req.body.merchant_id
    const is_userExist = await common.getUser(user_id);
    if (!is_userExist) {
      return sendResponse(req, res, 404, 0, "User not found", {});
    }
    const [is_merchantExist] = await conn.query("SELECT * FROM tbl_merchants WHERE id = ? and is_active=1 and is_delete=0", [merchant_id]);

    if (!is_merchantExist[0]) {
      return sendResponse(req, res, 404, 0, "Merchant not found", {});
    } 
    const [is_favourite] = await conn.query("SELECT * FROM tbl_merchant_favourite WHERE user_id = ? and merchant_id = ?", [user_id, merchant_id]);

    if (is_favourite[0]) {
      await conn.query("DELETE FROM tbl_merchant_favourite WHERE user_id = ? and merchant_id = ?", [user_id, merchant_id]);
      return sendResponse(req, res, 200, 1, "Merchant unfavourited successfully", {});
    } else {
      await conn.query("INSERT INTO tbl_merchant_favourite (user_id, merchant_id) VALUES (?, ?)", [user_id, merchant_id]);
      return sendResponse(req, res, 200, 1, "Merchant favourited successfully", {});
    }

  } catch (error) {
      console.error(error);
      return sendResponse(req, res, 500, 0, "Internal Server Error", error);
    } 
};

// Searching merchants by name or category
const searchMerchants = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id
    const search_query = req.body.search_query

    let category = []
    let merchant = []
      if(search_query){
    const [merchants] = await conn.query(
      `SELECT m.id, m.cover_image, m.logo_image, m.merchant_name, m.address
FROM tbl_merchants m where m.merchant_name LIKE ? and is_active=1 and is_delete=0`, [`%${search_query}%`]);
const [categoryData]= await conn.query(`SELECT * FROM tbl_categories where name LIKE ? and is_active=1 and is_delete=0`, [`%${search_query}%`])
console.log(categoryData);
    if(merchants[0]){
      merchant = merchants;
    }
    if(categoryData[0]){
      category = categoryData;
    }
    if(category.length > 0 || merchant.length > 0){
      return sendResponse(req, res, 200, 1, "Search results fetched successfully", {merchant, category});
    }
    return sendResponse(req, res, 404, 0, "No merchants or category found", {});
      } else {
        return sendResponse(req, res, 404, 0, "Search query is required", {});
      }
  } catch (error) {
    console.error(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

// Filtering merchants by category, sort, amenities and distance
const filterMerchants = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id;
    const user = await common.getUser(user_id);

    let {
      category = [],
      minDistance,
      maxDistance,
      sort_by = "Any",
      amenities = []
    } = req.body || {};

    let query = `SELECT m.id, m.cover_image, m.logo_image, m.merchant_name, m.address, mc.id as category_id, mc.name as category_name, avg(mr.rating) rating, (
      6371 * acos(
          cos(radians(?)) * cos(radians(m.latitude)) * cos(radians(m.longitude) - radians(?))
          + sin(radians(?)) * sin(radians(m.latitude))
      )
    ) AS distance_km 
    FROM tbl_merchants m
    left join tbl_merchant_rating mr on m.id=mr.merchant_id
    join tbl_categories mc on m.category_id=mc.id`;

    let queryParams = [user.latitude, user.longitude, user.latitude];

    if (amenities && amenities.length > 0) {
      query += ` join tbl_merchant_amenities ma on m.id=ma.merchant_id `;
    }

    if (
      (category && category.length > 0 && category !== "Any") ||
      (amenities && amenities.length > 0)
    ) {
      query += ` where `;

      let conditions = [];

      if (category && category.length > 0 && category !== "Any") {
        conditions.push(`m.category_id IN (${category.join(",")})`);
      }

      if (amenities && amenities.length > 0) {
        conditions.push(`ma.amenity_id IN (${amenities.join(",")})`);
      }

      conditions.push(`m.is_active=1`);
      conditions.push(`m.is_delete=0`);

      query += conditions.join(" AND ");
    }

    query += ` GROUP BY m.id `;

    if (minDistance !== undefined || maxDistance !== undefined) {
      if (minDistance === undefined && maxDistance !== undefined) {
        query += ` HAVING distance_km <= ${maxDistance} `;
      } else if (minDistance !== undefined && maxDistance === undefined) {
        query += ` HAVING distance_km >= ${minDistance} `;
      } else {
        query += ` HAVING distance_km BETWEEN ${minDistance} AND ${maxDistance} `;
      }
    }

    if (sort_by && sort_by !== "Any") {
      if (sort_by === "Top Rated") {
        query += ` ORDER BY rating DESC `;
      } else if (sort_by === "Near By") {
        query += ` ORDER BY distance_km ASC `;
      }
    }
    const [merchants] = await conn.query(query, queryParams);

    if (merchants[0]) {
      return sendResponse(req, res, 200, 1, "Filtered merchants fetched successfully", merchants);
    }
    return sendResponse(req, res, 404, 0, "No merchants found matching the filter criteria", {});
  } catch (error) {
    console.error(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

// fetch single merchant details by id
const fetchMerchantDetails = async (req, res) => {
    const user_id = req.loginUser.user_id;
    const { id } = req.body;
    const merchants = await common.fetchMerchants(id);
    if (merchants) {
      const [is_favourite] = await conn.query("SELECT * FROM tbl_merchant_favourite WHERE user_id = ? and merchant_id = ?", [user_id, id]);
      merchants.is_favourite = is_favourite[0] ? 1 : 0
      return sendResponse(req, res, 200, 1, "Merchant details fetched successfully", merchants);
    }
    return sendResponse(req, res, 404, 0, "Merchant not found", {});
}

// fetch vouchers of a merchant
const fetchVouchers = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id;
    const { id } = req.body;
    const [vouchers] = await conn.query("SELECT *, (SELECT COUNT(*) FROM tbl_voucher_redeemed WHERE voucher_id = tbl_voucher.id and user_id = ?) as is_redeemed, (select count(*) from tbl_voucher_favourite where voucher_id = tbl_voucher.id and user_id = ?) as is_favourite FROM tbl_voucher WHERE merchant_id = ? and is_active=1 and is_delete=0", [user_id, user_id, id]);

    if (vouchers.length === 0) {
      return sendResponse(req, res, 404, 0, "No vouchers found for this merchant", {});
    }

    return sendResponse(req, res, 200, 1, "Vouchers fetched successfully", vouchers);
  } catch (error) {
    console.error(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

// Fetch Rating and Reviews of a merchant
const fetchRatingReviews = async (req, res) => {
  try {
    const { id } = req.body;
    const [reviews] = await conn.query("SELECT mr.id, mr.rating, mr.comment, u.first_name as user_name FROM tbl_merchant_rating mr join tbl_user u on mr.user_id=u.id WHERE mr.merchant_id = ?", [id]);

    if (reviews.length === 0) {
      return sendResponse(req, res, 404, 0, "No reviews found for this merchant", {});
    }
    return sendResponse(req, res, 200, 1, "Reviews fetched successfully", reviews);
  } catch (error) {
    console.error(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

// fetch particular voucher
const fetchSingleVoucher = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id;
    const { id } = req.body;
    const [vouchers] = await conn.query("SELECT *, (SELECT COUNT(*) FROM tbl_voucher_redeemed WHERE voucher_id = tbl_voucher.id and user_id = ?) as is_redeemed, (select count(*) from tbl_voucher_favourite where voucher_id = tbl_voucher.id and user_id = ?) as is_favourite FROM tbl_voucher WHERE id = ? and is_active=1 and is_delete=0", [user_id, user_id, id]);

    console.log(vouchers);
    if (vouchers.length === 0) {
      return sendResponse(req, res, 404, 0, "No vouchers found for this merchant", {});
    }

    return sendResponse(req, res, 200, 1, "Vouchers fetched successfully", vouchers);
  } catch (error) {
    console.error(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

// Insert Review and Rating 
const insertRatingReview = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id;
    const { merchant_id, rating, comment } = req.body;

    const is_userExist = await common.getUser(user_id);
    if (!is_userExist) {
      return sendResponse(req, res, 404, 0, "User not found", {});
    }
    const [is_merchantExist] = await conn.query("SELECT * FROM tbl_merchants WHERE id = ? and is_active=1 and is_delete=0", [merchant_id]);
    console.log(is_merchantExist)
    if (!is_merchantExist[0]) {
      return sendResponse(req, res, 404, 0, "Merchant not found", {});
    }

    const [existingReview] = await conn.query("SELECT * FROM tbl_merchant_rating WHERE user_id = ? and merchant_id = ?", [user_id, merchant_id]);

    if (existingReview[0]) {  
      await conn.query("UPDATE tbl_merchant_rating SET rating = ?, comment = ? WHERE user_id = ? and merchant_id = ?", [rating, comment, user_id, merchant_id]);
      return sendResponse(req, res, 200, 1, "Review updated successfully", {});
    } else {
      await conn.query("INSERT INTO tbl_merchant_rating (user_id, merchant_id, rating, comment) VALUES (?, ?, ?, ?)", [user_id, merchant_id, rating, comment]);
      return sendResponse(req, res, 200, 1, "Review added successfully", {});
    }
  } catch (error) {
    console.error(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

// Favourite and Unfavourite Voucher
const favouriteVoucher = async (req, res) => {
  try {
    const user_id = req.loginUser.user_id
    const voucher_id = req.body.voucher_id
    const is_userExist = await common.getUser(user_id);
    if (!is_userExist) {
      return sendResponse(req, res, 404, 0, "User not found", {});
    }
    const [is_voucherExist] = await conn.query("SELECT * FROM tbl_voucher WHERE id = ? and is_active=1 and is_delete=0", [voucher_id]);

    if (!is_voucherExist[0]) {
      return sendResponse(req, res, 404, 0, "Voucher not found", {});
    } 
    const [is_favourite] = await conn.query("SELECT * FROM tbl_voucher_favourite WHERE user_id = ? and voucher_id = ?", [user_id, voucher_id]);

    if (is_favourite[0]) {
      await conn.query("DELETE FROM tbl_voucher_favourite WHERE user_id = ? and voucher_id = ?", [user_id, voucher_id]);
      return sendResponse(req, res, 200, 1, "Voucher unfavourited successfully", {});
    } else {
      await conn.query("INSERT INTO tbl_voucher_favourite (user_id, voucher_id) VALUES (?, ?)", [user_id, voucher_id]);
      return sendResponse(req, res, 200, 1, "Voucher favourited successfully", {});
    }

  } catch (error) {
      console.error(error);
      return sendResponse(req, res, 500, 0, "Internal Server Error", error);
    } 
};

// Fetch Favourite of a voucher and merchant
const fetchFavourites = async (req, res) => {
    try {
 
        const id  = req.loginUser.user_id;
       
        const user = await common.getUser(id)
        if (!user || (Array.isArray(user) && (!user[0] || Object.keys(user[0]).length === 0))) {
            return sendResponse(req, res, 400, 0, "Error At Fetching Login User Data")
        }

       
        const { tab = "merchants", page = 1, size = 10 } = req.body
        const offset = (page - 1) * size
        if (tab == "merchants") {
            const [favouriteMerchants] = await conn.query(`
                SELECT m.id,m.merchant_name,m.logo_image,m.cover_image,m.address,
                (6371 * acos(cos(radians(?)) * cos(radians(m.latitude)) * cos(radians(m.longitude) - radians(?)) + sin(radians(?)) * sin(radians(m.latitude)))) AS distance,
                (SELECT AVG(r.rating) FROM tbl_merchant_rating as r WHERE r.merchant_id=m.id and r.is_active=1 and r.is_delete=0) as avg_rating
                FROM tbl_merchant_favourite as f
                JOIN tbl_merchants as m ON m.id=f.merchant_id and m.is_active=1 and m.is_delete=0
                WHERE f.user_id=? and f.is_active=1 and f.is_delete=0
                ORDER BY f.created_at DESC
                LIMIT ?,?`, [user.latitude, user.longitude, user.latitude, user.id, offset, parseInt(size)])
               
            if (favouriteMerchants && favouriteMerchants.length > 0) {
                return sendResponse(req, res, 200, 1, "Favourite Merchants Fetched Successfully", { merchantData: favouriteMerchants })
            }
 
            return sendResponse(req, res, 200, 3, "No Favourite Merchants Found", {})
        }
        if (tab == "vouchers") {
           
            const [favouriteVouchers] = await conn.query(`
                SELECT v.*, m.merchant_name, m.logo_image,
                IF(r.id IS NULL, 0, 1) as is_redeemed
                FROM tbl_voucher_favourite as f
                JOIN tbl_voucher as v ON v.id=f.voucher_id and v.is_active=1 and v.is_delete=0
                JOIN tbl_merchants as m ON m.id=v.merchant_id and m.is_active=1 and m.is_delete=0
                LEFT JOIN tbl_voucher_redeemed as r ON r.voucher_id=v.id and r.user_id=?
                WHERE f.user_id=? and f.is_active=1 and f.is_delete=0
                ORDER BY f.created_at DESC
                LIMIT ?,?`, [id, id, offset, parseInt(size)])
            if (favouriteVouchers && favouriteVouchers.length > 0) {
                return sendResponse(req, res, 200, 1, "Favourite Vouchers Fetched Successfully", { voucherData: favouriteVouchers })
            }
            return sendResponse(req, res, 200, 3, "No Favourite Vouchers Found", {})
        }
 
        return sendResponse(req, res, 400, 0, "Invalid Tab Value", {})
 
    } catch (err) {
        console.log(err);
        return sendResponse(req, res, 500, 0, "Error At Fetching Favourite Data", { err })
    }
}


  

module.exports = {
  updateLocation,
  nearestVouchers,
  fetchCategories,
  fetchTrendingMerchants,
  fetchNearbyMerchants,
  favouriteMerchant,
  searchMerchants,
  filterMerchants,
  fetchMerchantDetails,
  fetchVouchers,
  fetchRatingReviews,
  fetchSingleVoucher,
  favouriteVoucher,
  fetchFavourites,
  insertRatingReview
};

