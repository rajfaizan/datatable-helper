import { Sequelize } from "sequelize";
import config from "./dbConfig.js";

const sequelize = new Sequelize(config);

sequelize.authenticate()
    .then(() => {
        console.log("Database connected successfully...!");
    })
    .catch((err) => {
        console.log("Database not connected:", err.message);
    });

export default sequelize;
