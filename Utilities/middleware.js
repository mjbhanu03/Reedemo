const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const conn = require("../Config/db");

const cryptoLib = require("cryptlib");
const { response } = require("express");

const {default: localizify} = require('localizify')
const {t} = require('localizify')
const en = require('../languages/en')
const hin = require('../languages/hin')

const shaKey = cryptoLib.getHashSha256(process.env.KEY, 32)

dotenv.config();

const checkApiKey = (req, res, next) => {
  if (req.headers["api-key"] == process.env.API_KEY) {
    next();
  } else {
    return sendResponse(req, res, 401, -1, "Invalid API Key", {});
  }
};

const checkRole = (...roles) =>{
  return(req, res, next)=>{

     const role = req.loginUser?.role || 'user' 
      console.log(role, roles, roles.includes(role))
    if(roles.includes(role)){
      next()
    }else{
      return sendResponse(req, res, 401, 0, "Unauthorized person", {})
    }
  }
}

const checkToken = async function (req, res, next) {
  try {
    req.loginUser = false;
    const token = req.headers["token"];
    if (!token) {
      return res.status(401).json({ message: "Token missing" });
    }

    const decoded = jwt.verify(token, process.env.JWT_WEB_TOKEN);
    const query =
      decoded.role === "user"
        ? `SELECT tbl_user.is_active as is_active, tbl_user.is_delete as is_delete, tbl_user.is_lock as is_lock FROM tbl_user_device join tbl_user on tbl_user.id=tbl_user_device.user_id WHERE token = ?`
        : `SELECT tbl_admin.is_active as is_active, tbl_admin.is_delete as is_delete, tbl_admin.is_lock as is_lock FROM tbl_admin_device join tbl_admin on tbl_admin.id=tbl_admin_device.admin_id where tbl_admin_device.token=?`;

    const [device] = await conn.query(query, [token]);
    console.log(decoded);
    if (device.length === 0) {
      // return res.status(401).json({ message: "Invalid or logged out token" });
      return sendResponse(req, res, 401, -1, "Invalid or logged out token", {});
    } else {
      if (device[0].is_active === 1 && device[0].is_delete === 0) {
        req.loginUser = decoded;
        next();
      } else if (
        device[0].is_delete === 1 ||
        device[0].is_active === 0 ||
        device[0].is_lock === 1
      ) {
        return sendResponse(req, res, 401, -1, "Unauthorized user", {});
      }
    }
  } catch (error) {
    console.log(error);
    sendResponse(req, res, 401, -1, "Invalid or logged out token", {});
  }
};

const validateJoi = (schema, allowEmpty = false) => {
  return (req, res, next) => {
    console.log('hu validate mathi aavu', req.body);
    if (!allowEmpty && !req.body) {
      console.log('a')
      return sendResponse(req, res, 422, 2, "Body Missing", {});
    }
    const { error } = schema.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      const errors = {};

      error.details.forEach((err) => {
        errors[err.path[0]] = err.message.replace(/"/g, "");
      });

      return sendResponse(req, res, 422, 2, errors, {});
    }

    next();
  };
};

const sendResponse =async (
  req,
  res,
  statuscode,
  responsecode,
  {key = 'failed', component = {}},
  responsedata,
) => {
  const message = getMessage(req?.headers['accept-language'], key, component)
  console.log(message)
  let data = { code: responsecode, message: message, data: responsedata };
  // console.log(data)
  data = encryption(data)
  res.status(statuscode).send(data);
};

const encryption = (responseData)=>{
  try {
    if(responseData && Object.keys(responseData).length > 0){
      return cryptoLib.encrypt(JSON.stringify(responseData), shaKey, process.env.IV)
    }
  } catch (error) {
    console.log(error)
    return responseData
    }
}

const decryption = (req, res, next)=>{
  try {
    // console.log(req.body)
    if(req.body && req.body.length > 0){
      req.body = JSON.parse(cryptoLib.decrypt(req.body, shaKey, process.env.IV))
      next()
    }
    else{
      next()
    }
  } catch (error) {
    console.log(error)
    return sendResponse(req, res, 200, 0, "Bad Decryption", {})
  }
}

const getMessage = (requestLanguage="en", key, value)=>{
  try {
    localizify
    .add('en', en)
    .add('hin', hin)
    .setLocale(requestLanguage)
    
    let message = t(key, value)
    console.log('as',message)

      return message
  } catch (error) {
    console.log(error)
    return "Something went wrong"
  }
}

module.exports = {
  checkApiKey,
  checkToken,
  sendResponse,
  validateJoi,
  checkRole,
  encryption,
  decryption
};
