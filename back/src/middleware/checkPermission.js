const { verifyAccessToken } = require("../Helper/helper");
const DB = require("../dbConfig/schema/schema");

exports.checkPermission = () => {
    return async function (req, res, next) {
        try {
            
            const tokenWithQuotes = req.headers["authorization"].split(" ")[1];
            const token = tokenWithQuotes.replace(/['"]+/g, '');

            const decode = await verifyAccessToken(token);
            if (decode == 401) return res.errorResponse(true, 'Invalid access token', 401);

            const userObject = await DB.User.findById(decode.id);
            if (!userObject) return res.errorResponse(true, 'Token Expires', 401)

            req.user = userObject;
            next();
        } catch (err) {
            return res.errorResponse(true, 'Invalid Request!', 401);
        }
    };
}