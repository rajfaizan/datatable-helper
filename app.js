import express from "express";
import "dotenv/config";
import path from "path";
import modelsAllRelations from "./models/index.js";
import fs from "fs";
import router from "./routes/index.js";
import errorHandler from "./src/middleware/errorHandler.js";
import swagger from "./src/config/swagger.js";
// import seed from "./src/seeders/index.js";
import "./src/config/jwtStrategy.js";
import passport from "passport";
import dotenv from "dotenv";
dotenv.config();

// // ES module equivalent of __dirname
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

const PORT = process.env.PORT || 7074;

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/media", express.static(path.join(__dirname, "media")));
app.use(express.static(`${__dirname}/public`));

app.use(passport.initialize());
// app.use(passport.session());

app.use("/api/documentation", swagger);
app.use("/", router);

app.use(errorHandler);

const isSecure = process.env.isSSLEnable === "true";
const port = isSecure ? process.env.PORT : process.env.PORT;

modelsAllRelations.sequelize
  .sync({ alter: true })
  .then(() => {
    if (isSecure) {
      var options = {
        key: fs.readFileSync(`${process.env.SSL_CERT_BASE_PATH}/privkey.pem`),
        cert: fs.readFileSync(`${process.env.SSL_CERT_BASE_PATH}/cert.pem`),
        ca: [
          fs.readFileSync(`${process.env.SSL_CERT_BASE_PATH}/cert.pem`),
          fs.readFileSync(`${process.env.SSL_CERT_BASE_PATH}/fullchain.pem`),
        ],
      };
      var https = require("https").Server(options, app);

      https.listen(port, (err) => {
        if (err) return console.log("Server not connected...😕");
        console.log(`Your application is running on HTTPS ${PORT}`);
        // seed();
      });
    } else {
      app.listen(PORT, (err) => {
        // console.log("error", err);
        if (err) return console.log("Server not connected...😕");
        console.log(
          `Server is running on port http://${process.env.HOST}:${PORT}`
        );
        // Run seeder
        // seed();
      });
    }
  })
  .catch((err) => console.log(err));
