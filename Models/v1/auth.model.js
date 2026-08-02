const common = require("../../Utilities/common.js");
const { sendResponse } = require("../../Utilities/middleware.js");
const conn = require("../../Config/db.js");
const md5 = require("md5");

// Super Admin, Admin Signin 
const adminSignin = async (req, res) => {
  try {
    console.log('Chal ne')
    const {field, password, role, device_token, device_type, device_name, device_model, os_version, uuid, ip} = req.body

    let query = `select * from tbl_admin where username=? or email=? and is_active=1 and is_delete=0 and role=?`

    const [admin] = await conn.query(query, [field, field, role])

    const mdpassword = md5(password) 
    if(admin[0]){
      if(admin[0].password !== mdpassword){
        return sendResponse(req, res, 200, 0, "Password Incorrect!", {})
      }else{

        const token = await common.generateToken(admin[0].id, role, device_token, device_type, device_name, device_model, os_version, uuid, ip)
       
        return sendResponse(req, res, 200, 1, {key: "welcomeUser", component: {
          person: admin[0].admin_id
        }}, {admin: admin, token: token})
      }
    }else{
      return sendResponse(req, res, 200, 3, "Admin/Super Admin not found", {})
    }
    // console.log(admin)

  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 500, 0, "Internal Server Error", error);
  }
};

// Super Admin, Admin, User Logout
const logout = async (req, res)=>{
  const token = req.headers['token']
try {

      const query = await conn.query('update tbl_admin_device set token=null, is_active=0 where token=?', [token])
      if(query[0].affectedRows > 0){
             return sendResponse(req, res, 200, 1, 'Logged out', {})
            }else{
        return sendResponse(req, res, 200, 0, 'User not found', {})
      }
      
    } catch (error) {
      console.log(error)
      return sendResponse(req, res, 500, 0, "Internal Server Error", error)
} 
}

// User Sign In
const userSignin = async (req, res)=>{
  try {
    
    const field = req.body.field
    const password = md5(req.body.password)
    const device_token = req.body.device_token
    const device_type = req.body.device_type
    const device_name = req.body.device_name
    const device_model = req.body.device_model
    const os_version = req.body.os_version
    const uuid = req.body.uuid
    const ip = req.body.ip
    const login_type = req.body.login_type
    const social_id = req.body.social_id

    if(login_type !== 's' && !social_id){
      return sendResponse(req, res, 200, 3, "Social id is compulsory", {})
    }

    const result = await common.getUser(field)
    console.log(result)
          
            if(result){
            
            if(result.is_active = 0){

              await conn.query('update tbl_user set is_active=1 where id=?', result.id)
            }
            if(result.password !== password){
              return sendResponse(req, res, 200, 2, 'Invalid Password!', {})
            }
            if(result.steps === 1){
              return sendResponse(req, res, 200, 4, 'Please, validate your account', {data: result})
            }else if(result.steps === 2){
              return sendResponse(req, res, 200, 5, 'Please, Set up your profile.', {data: result})
            }else if(result.steps === 3){
              return sendResponse(req, res, 200, 6, 'Please, Set your profile image.', {data: result})
            } else{
          const token = await common.generateToken(result.id,"user", device_token,device_type,device_name,device_model,os_version,uuid,ip)
              return sendResponse(req, res, 200, 1, 'Log In, Successfully!', {data: result, token:token})
            }
              }
else{
  return sendResponse(req, res, 200, 3, "Invalid User!", {})
}
  
  } catch (error) {
    console.log(error)
              return sendResponse(req, res, 500, 0, 'Internal Server Error', error)
  
}
}

// User Sign up
const userSignup = async (req, res) => {
  try {
    const {
      email,
      password = null,
      country_code = null,
      mobile_number = null,
      first_name = null,
      last_name = null,
      login_type,
      profile_image = null,
      social_id = null,
    } = req.body;

    // Check is login type valid
    if (
      login_type !== "s" && !social_id
      // login_type !== "g" &&
      // login_type !== "a" &&
      // login_type !== "f"
    ) {
      return sendResponse(req, res,
        400,
        0,
        "Please, provide valid social id",
        {},
      );
    }
    // Check again

    // if login type is s then this all are validations
    if (login_type === "s") {
      if (!password) {
        return sendResponse(req, res, 400, 0, "Please, provide password", {});
      }

      if (!country_code || !mobile_number) {
        return sendResponse(
          req,
          res,
          400,
          0,
          "Please, provide phone number",
          {},
        );
      }
    } else if (login_type !== "s") {
      if (!profile_image) {
        return sendResponse(
          req,
          res,
          400,
          0,
          "Please, provide profile image",
          {},
        );
      }

      if (!first_name) {
        return sendResponse(req, res, 400, 0, "Please, provide first name", {});
      }

      if (!last_name) {
        return sendResponse(req, res, 400, 0, "Please, provide last name", {});
      }

    }

    // Check is email  already exist
    const [user] = await conn.query(
      `select * from tbl_user where email=? or (mobile_number=? and country_code=?)`,
      [email, mobile_number, country_code],
    );
    // console.log(user)

    if (user.length > 0) {
      if (
        user[0].email === email &&
        user[0].country_code === country_code &&
        user[0].mobile_number === mobile_number
      ) {
        return sendResponse(
          req,
          res,
          400,
          0,
          "Email and phone number both exists!",
          {},
        );
      } else if (user[0].email === email) {
        return sendResponse(req, res, 400, 0, "Email, is already exist!", {});
      } else if (
        user[0].country_code === country_code &&
        user[0].mobile_number === mobile_number
      ) {
        return sendResponse(
          req,
          res,
          400,
          0,
          "Phone number is already exist!",
          {},
        );
      }
    }

    const userData = {
      email: email,
      password: password === null ? null : md5(password),
      country_code: country_code,
      mobile_number: mobile_number,
      first_name: first_name,
      last_name: last_name,
      login_type: login_type,
      profile_image: profile_image,
      social_id: social_id,
      step_no: login_type !== "s" ? 2 : 1,
    };

    const [insertUser] = await conn.query(
      `Insert into tbl_user set ?`,
      userData,
    );

    if (insertUser.affectedRows > 0) {
      if (login_type === "s") {
        console.log(insertUser.insertId);
        await generateOtp(req, res, insertUser.insertId, "signup");
        return sendResponse(req, res, 200, 2, "OTP Sent, Successfully", {});
      } else {
        return sendResponse(req, res, 200, 3, "Profile setup pending", {});
      }
    } else {
      return sendResponse(req, res, 200, 0, "User not inserted", {});
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 500, 0, "Internal server error", {});
  }
};

// OTP
const generateOtp = async (req, res, field = null, purpose = null) => {
  try {
    if (req.body && req.body.field && req.body.otp_purpose) {
      field = req.body.field;
      purpose = req.body.otp_purpose;
    }
    const currentTime = new Date();
    const user = await common.getUser(field);

    if (!user) {
      return sendResponse(req, res, 200, 0, "User not found", {});
    }
    const value = Math.floor(1000 + Math.random() * 9000);

    const [rows] = await conn.query(
      "select * from tbl_otp where user_id=? and otp_purpose=?",
      [user.id, purpose],
    );

    const checkOTP = rows[0];
    console.log("user", user.id, "purpose", purpose);
    console.log("s", checkOTP);

    if (checkOTP) {
      const timeDifference =
        (currentTime - new Date(checkOTP.updated_at)) / 1000;
      if (timeDifference > 30) {
        const [query] = await conn.query(
          "update tbl_otp set otp=? where user_id=? and otp_purpose=?",
          [value, user.id, purpose],
        );
        console.log();
        if (query.affectedRows > 0) {
          return sendResponse(req, res, 200, 1, "OTP, Resend Successfully", {});
        } else {
          return sendResponse(req, res, 200, 0, "User not found!", {});
        }
      } else {
        return sendResponse(
          req,
          res,
          200,
          0,
          "Please, hold for 30 seconds to regenerate OTP!",
          {},
        );
      }
    } else {
      console.log(user.id);
      const [query] = await conn.query(
        "Insert into tbl_otp (user_id, otp, mobile_number, country_code, otp_purpose) values (?, ?, ?, ?, ?)",
        [user.id, value, user.mobile_number, user.country_code, purpose],
      );
      console.log(query);
      if (query.affectedRows > 0) {
        return sendResponse(req, res, 200, 1, "OTP, Sent Successfully", {});
      } else {
        return sendResponse(req, res, 200, 0, "User, not found!", {});
      }
    }
  } catch (error) {
    if (error) {
      console.log(error);
      return sendResponse(req, res, 500, 0, "Internal Server Error", error);
    }
  }
};

// Validate OTP
const validateOtp = async (req, res) => {
  try {
    const otp = req.body.otp;
    const field = req.body.field;
    const country_code = req.body.country_code;
    const otp_purpose = req.body.otp_purpose;

    const [query] = await conn.query(
      "select * from tbl_otp where mobile_number=? and country_code=? and otp_purpose=?",
      [field, country_code, otp_purpose],
    );

    if (query[0]) {
      console.log(query[0].otp);
      if (query[0].otp !== otp) {
        return sendResponse(req, res, 200, 0, "Invalid OTP", {});
      }

      const updatedAt = new Date(query[0].updated_at);
      const now = new Date();

      const diffMs = now - updatedAt;
      const diffMinutes = diffMs / (1000 * 60);
      console.log(diffMinutes);
      console.log(otp, field, country_code);
      if (diffMinutes <= 10) {
        await conn.query(
          "delete from tbl_otp where otp=? and mobile_number=? and country_code=?",
          [otp, field, country_code],
        );
        if (otp_purpose === "signup") {
          await conn.query(
            `update tbl_user set is_verified=1, step_no=2 where id=?`,
            [query[0].user_id],
          );
        }

        return sendResponse(
          req,
          res,
          200,
          1,
          "OTP Validate, Successfully!",
          {},
        );
      } else {
        return sendResponse(req, res, 200, 0, "OTP is Expired.", {});
      }
    } else {
      return sendResponse(req, res, 404, 0, "OTP Not Found", {});
    }
  } catch (error) {
    console.log(error);
    return sendResponse(req, res, 404, 0, error, {});
  }
};

// Set Profile
const setProfile = async (req, res) => {
  try {
    const firstName = req.body.first_name;
    const lastName = req.body.last_name;
    const address = req.body.address;
    const dob = req.body.dob;
    const gender = req.body.gender;
    const profile_image = req.body.profile_image;
    const user_id = req.body.id;

    const query = await conn.query(
      "update tbl_user set first_name=?, last_name=?, address=?, dob=?, gender=?, profile_image=?, step_no=3 where id=?",
      [firstName, lastName, address, dob, gender, profile_image, user_id],
    );

    if (query[0].affectedRows > 0) {
      const user = common.getUser(user_id);
      return sendResponse(req, res, 200, 6, "Please, save your interests.", user);
    } else {
      return sendResponse(req, res, 200, 3, "User not found", {});
    }
  } catch (error) {
    return sendResponse(req, res, 404, 0, error, {});
  }
};

// Fetch Interests
const fetchInterests = async(req, res)=>{
  try {
      const interests = await common.fetchInterests()
      if(interests.length > 0){
        return sendResponse(req, res, 200, 1, "Interests found", interests)
      } else{
        return sendResponse(req, res, 200, 1, "Interests not found", interests)
      }
      console.log(interests)
  } catch (error) {
    console.log(error)
    return sendResponse(req, res, 500, 0, "Internal server error", {})
  }
}

// User step 4: Set Interests
const setInterests = async(req, res)=>{
  try {
   const {user_id,interests,device_token,device_type,device_name,device_model,os_version,uuid,ip} = req.body;
    await conn.query(`delete from tbl_user_interest where user_id=?`, [user_id])
    const values=interests.map((interestId)=>[user_id, interestId]);
    const [query] =await conn.query('insert into tbl_user_interest (user_id, interest_id) values ?', [values])

    if(query.affectedRows >0){

      await common.generateToken(user_id, 'user', device_token, device_type, device_name, device_model, os_version, uuid, ip)

      await conn.query('update tbl_user set step_no=4 where id=?', [user_id])

      return sendResponse(req, res, 200, 1, "Interests inserted!")
    }
  } catch (error) {
    console.log(error)
    return sendResponse(req, res, 500, 0, "Internal server error", {})
  }
}

// Update User 
const updateUserProfile = async (req, res) => {
    try {
        // console.log(req.loginUser)
        let user = await common.getUser(req.loginUser.user_id)
        if (!user || (Array.isArray(user) && (!user[0] || Object.keys(user[0]).length === 0))) {
            return sendResponse(req, res, 400, 0, "Error At Fetching Login User Data")
        }
        const user_id = Array.isArray(user) ? user[0].id : user.id
 
        let user_update_obj = {}
 
        // console.log(req.body)
        if (req.body.first_name) {
            user_update_obj.first_name = req.body.first_name
        }
 
        if (req.body.last_name) {
            user_update_obj.last_name = req.body.last_name
        }
 
        if (req.body.email) {
            user_update_obj.email = req.body.email
        }
 
        if (req.body.country_code && req.body.phone) {
            user_update_obj.country_code = req.body.country_code
            user_update_obj.phone = req.body.phone
        }
 
        if (req.body.dob) {
            user_update_obj.dob = req.body.dob
        }
 
        if (req.body.profile_pic) {
            user_update_obj.profile_image = req.body.profile_pic
        }
 
        if (req.body.address) {
            user_update_obj.address = req.body.address
        }
 
        // console.log(user_update_obj)
        if (user_update_obj && Object.keys(user_update_obj).length === 0) {
            return sendResponse(req, res, 400, 2, "No Fields To Update", {})
        }
 
        const updateResult = await conn.query("UPDATE tbl_user SET ? where id=?", [user_update_obj, user_id])
        const userData = await common.getUser(user_id, "user")
        if (updateResult && updateResult[0].affectedRows > 0) {
            return sendResponse(req, res, 200, 0, "User Profile Updated Successfully", { "userData": userData })
        } else {
            return sendResponse(req, res, 500, 0, "Error During Updating User Profile", {})
        }
 
 
    } catch (err) {
        console.log(err)
        return sendResponse(req, res, 500, 0, "Error During Updating User Profile", {})
    }
}



module.exports = { adminSignin, fetchInterests, userSignin, logout, setProfile, setInterests, updateUserProfile, validateOtp, userSignup, generateOtp };
