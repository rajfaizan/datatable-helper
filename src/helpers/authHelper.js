import { ENV, STATIC_OTP_ENV } from "../config/constant.js";
import jwt from "jsonwebtoken";
import { JWT } from "../config/constant.js";
import commonService from "../../utils/commonService.js";
import moment from "moment";
import AccessToken from "../../models/accessToken.js";
import bcrypt from "bcrypt";
const Hours = 8760;

/**
 * JWT token generator
 * @param {*} data
 * @returns
 */
export const tokenGenerator = async data => {
  return await jwt.sign(data, JWT.SECRET, { expiresIn: JWT.EXPIRES_IN });
};

/**
 * Get data from jwt token
 * @param {*} token
 * @returns
 */
export const getDataFromToken = async token => {
  return jwt.verify(token, JWT.SECRET);
};

/**
 * Store access token to database
 *
 * @param Object user
 * @param String cryptoString
 * @return Response
 */
export const storeAccessToken = async (user, cryptoString) => {
  const expiredAt = moment(new Date()).utc().add(Hours, "hours").format("YYYY-MM-DD hh:mm:ss");

  const insertData = {
    token: cryptoString,
    user_id: user.id,
    expires_at: expiredAt,
  };

  const accessToken = await commonService.createOne(AccessToken, insertData);

  return accessToken;
};

/**
 * Get Hash Password
 * @param {*} password
 * @returns
 */
export const getHashPassword = async password => {
  return await bcrypt.hash(password, 10);
};

/**
 * Check user password
 * @param {*} plainPassword
 * @param {*} hashedPassword
 * @returns
 */
export const checkUserPassword = async (plainPassword, hashedPassword) => {
  return await bcrypt.compare(plainPassword, hashedPassword);
};

/**
 * Generate a 4 digit OTP
 * @returns {number}
 */
export const generateOTP = async () => {
  // Generate a 4 digit OTP
  const otp = STATIC_OTP_ENV.includes(ENV) ? "1111" : Math.floor(1000 + Math.random() * 9000);
  return otp;
};

/**
 * Generate a random string
 * @returns {string}
 */
export const generateRandomString = async (givenLength = 75) => {
  const characters = givenLength > 10 ? "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789" : "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const length = givenLength;
  let randomString = "";

  for (let i = 0; i < length; i++) {
    const randomStrGen = Math.floor(Math.random() * characters.length);
    randomString += characters[randomStrGen];
  }
  return randomString;
};
