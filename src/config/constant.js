/**
 * configConstant.js
 * @description :: constants used in configuration
 */

import dotenv from "dotenv";
dotenv.config();

export const JWT = {
  SECRET: process.env.JWT_SECRET || "node-starter",
  EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1y",
};

export function baseUrl(path = null) {
    let url = `http://${process.env.HOST}:${process.env.PORT}`;
    if (process.env.IS_SECURE === "true") {
        url = `https://${process.env.HOST}:${process.env.PORT}`;
    }
    if (process.env.IS_PROXY_ENABLED == "true") {
        url = `${process.env.PROXY_URL}`;
    }
    return url + (path ? `/${path}` : "");
}

export const APP_NAME = process.env.APP_NAME || "node-starter";
export const ENV = process.env.NODE_ENV || "development";
export const STATIC_OTP_ENV = ["development", "test"];
export const OTP_EXPIRY_TIME = process.env.OTP_EXPIRY_TIME || 2 * 60 * 1000; // 2 minutes

