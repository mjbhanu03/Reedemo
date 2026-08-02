const jwt = require("jsonwebtoken");
const conn = require("../Config/db");
const { sendResponse } = require("./middleware");
const common = {
  jwt_sign: (data, expiresIn = "365days") => {
    const token = jwt.sign(data, process.env.JWT_WEB_TOKEN, { expiresIn });

    return token;
  },

  getUser: async (field) => {
    const [[user]] = await conn.query(
      "select * from tbl_user where tbl_user.is_active=1 and tbl_user.is_lock=0 and tbl_user.is_delete=0 and tbl_user.id=? or tbl_user.email=? or tbl_user.mobile_number=?",
      [field, field, field],
    );

    return user;
  },

  getAdminUser: async (field) => {
    const [[user]] = await conn.query(
      "select * from tbl_admin where tbl_admin.is_active=1 and tbl_admin.is_lock=0 and tbl_admin.is_delete=0 and tbl_admin.id=? or tbl_admin.email=? or tbl_admin.username=?",
      [field, field, field],
    );

    return user;
  },

  // Fetch Interests
  fetchInterests: async () => {
    const [interests] = await conn.query(
      "select * from tbl_interest where is_active=1 and is_delete=0",
    );

    return interests;
  },

  fetchMerchants: async (id, user_id) => {
    const [[merchants]] = await conn.query(
      `SELECT
    tbl_merchants.id,
    tbl_merchants.admin_id,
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
where tbl_merchants.is_active=1 and tbl_merchants.is_delete=0 and tbl_merchants.id=?`,
      [id],
    );
    if (merchants) {
      return merchants;
    }

    return null;
  },

  // Generate Token
  generateToken: async (
    user_id,
    role = "user",
    device_token,
    device_type,
    device_name,
    device_model,
    os_version,
    uuid,
    ip,
  ) => {
    let user = {};
    if (role === "user") {
      user = await common.getUser(user_id);

    } else {
      user = await common.getAdminUser(user_id);
    }

    const userObj =
      role === "user"
        ? {
            user_id: user_id,
            role: "user",
            email: user.email,
          }
        : {
            admin_id: user_id,
            role: user.role,
            username: user.username,
            email: user.email,
          };

    const token = common.jwt_sign(userObj);

    let query = `insert into ${role === "user" ? "tbl_user_device" : "tbl_admin_device"} (${role === "user" ? "user_id" : "admin_id"}, device_token, device_type, device_name, device_model, os_version, uuid, ip, token) values (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    await conn.query(query, [
      user_id,
      device_token,
      device_type,
      device_name,
      device_model,
      os_version,
      uuid,
      ip,
      token,
    ]);

    return token;
  },

  // Check Role Wise Token
  checkRoleWiseToken: (req, role) => {
    const token = req.headers["token"];
    if (!token) {
      return null;
    }

    const bearerToken = token.replace("Bearer ", "").trim();
    // console.log(bearerToken)
    const decoded = jwt.verify(bearerToken, process.env.JWT_WEB_TOKEN);

    console.log(decoded);

    if (decoded && decoded.role != role) {
      return null;
    }
    return role;
  },
};

module.exports = common;
