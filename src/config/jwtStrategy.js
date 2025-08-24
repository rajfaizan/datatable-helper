import passport from "passport";
import { ExtractJwt, Strategy as JWTstratagy } from "passport-jwt";
import { JWT } from "./constant.js";
import commonService from "../../utils/commonService.js";
import User from "../../models/User.js";

const options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: JWT.SECRET,
};

passport.use(
  new JWTstratagy(options, async (jwtPayload, done) => {

    try {
      const user = await commonService.findOne(User, { id: jwtPayload.id });

      if (!user) {
        return done(null, false);
      }
      
      const userData = user.get ? user.get({ plain: true }) : user;
      
      delete userData.password;
      const userWithJti = { ...userData, jti: jwtPayload.jti };

      
      return done(null, userWithJti);
    } catch (error) {
      console.error("JWT Strategy error:", error);
      return done(error, false);
    }
  })
);