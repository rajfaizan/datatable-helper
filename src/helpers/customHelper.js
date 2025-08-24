import { Op, Sequelize } from "sequelize";
import {
  generateRandomString,
  tokenGenerator,
  storeAccessToken,
} from "./authHelper.js";
import commonService from "../../utils/commonService.js";
import RefreshToken from "../../models/refreshToken.js";

/**
 * Success response
 * @param {*} res
 * @param {*} message
 * @param {*} data
 * @returns
 */
export const success = async (
  res,
  message = null,
  data = null,
  meta = null
) => {
  return res.status(200).json({
    success: true,
    ...(message !== null && { message }),
    ...(data !== null && { data }),
    ...(meta !== null && { meta }),
  });
};

/**
 * Error response
 * @param {*} res
 * @param {*} message
 * @returns
 */
export const error = async (res, message) => {
  return res.status(422).json({
    success: false,
    message,
  });
};

/**
 * Build search where clause
 * @param {string} search - Search term
 * @param {string} field - Field to search in (default: 'name')
 * @returns {object} Where clause object or empty object if search is null/empty
 */
export const buildSearchWhereClause = (search, field = "name") => {
  if (search && search.trim() !== "") {
    return {
      [field]: {
        [Op.like]: `%${search.trim()}%`,
      },
    };
  }
  return {};
};

/**
 * Generate access and refresh tokens and return formatted response
 *
 * @param {Object} user - User object
 * @param {number} expiresInSeconds - Token expiration time in seconds (default: 3600)
 * @returns {Object} Formatted token response
 */
export const generateAccessAndRefreshTokens = async (user) => {
  try {
    const expiresInSeconds = 3600;

    const randomString = await generateRandomString();

    const accessToken = await tokenGenerator({
      id: user.id,
      jti: randomString,
    });

    await storeAccessToken(user, randomString);

    const refreshToken = await generateRandomString();

    await commonService.createOne(RefreshToken, {
      token: refreshToken,
      accessToken: randomString,
    });

    const authenticate = {
      tokenType: "Bearer",
      accessToken: accessToken,
      refreshToken: refreshToken,
      expiresIn: expiresInSeconds,
    };

    return authenticate;
  } catch (error) {
    console.error("Error generating token response:", error);
    throw new Error("Failed to generate tokens");
  }
};

/**
 * Generate relative path for uploaded file
 *
 * @param {Object} file - Multer file object from req.file
 * @param {string} folderPath - Folder path relative to media directory (e.g., 'restaurants', 'menu-items', 'users')
 * @returns {string} Relative path for the file (e.g., 'media/restaurants/filename.jpg')
 */
export const generateFilePath = (file, folderPath) => {
  return `media/${folderPath}/${file.filename}`;
};
