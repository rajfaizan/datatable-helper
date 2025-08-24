// jwt AUTHENTICATION
import AccessToken from "../../models/accessToken.js";
import { HttpStatus } from "../config/errorException.js";
import passport from "passport";
import commonService from "../../utils/commonService.js";

export default (req, res, next) => {
  passport.authenticate("jwt", { session: false }, async (err, user) => {

    if (!user) {
      return res
        .status(HttpStatus.UNAUTHORIZED_EXCEPTION)
        .send({ message: "Unauthorized" });
    }

    const exist = await commonService.findOne(AccessToken, {
      token: user.jti,
      is_revoked: false,
      user_id: user.id,
    });

    if (!exist) {
      return res
        .status(HttpStatus.UNAUTHORIZED_EXCEPTION)
        .send({ message: "Unauthorized" });
    }

    req.user = user;

    return next();
  })(req, res, next);
};