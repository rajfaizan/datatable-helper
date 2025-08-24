import dbConnection from "../src/config/dbConnection.js";

import User from "./User.js";
import RefreshToken from "./RefreshToken.js";
import AccessToken from "./AccessToken.js";

const db = {};

db.sequelize = dbConnection;

export default db;