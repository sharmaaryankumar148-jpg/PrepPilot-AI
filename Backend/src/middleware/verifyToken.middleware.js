const jwt = require("jsonwebtoken");
const revokedTokenModel = require("../models/revokedToken.model");

// gate for any route that needs a logged-in user - reads the JWT from the cookie,
// makes sure it wasn't blacklisted on logout, then verifies it
async function verifyToken(req, res, next) {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "token was not provided"
        });
    }

    const isRevoked = await revokedTokenModel.findOne({ token });

    if (isRevoked) {
        return res.status(401).json({
            message: "Invalid Token "
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        console.error(err);
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

module.exports = { verifyToken };
