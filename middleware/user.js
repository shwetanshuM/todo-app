const jwt = require("jsonwebtoken");

const { JWT_PASSWORD } = require("../config");

function authMiddleware(req, res, next) {
  const token = req.headers.token;

  if (!token) {
    return res.status(403).json({
      message: "you arent logged in"
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_PASSWORD);

    if (!decoded) {
      return res.status(403).json({
        message: "invalid token"
      });
    }

    req.userId = decoded.id;
    next();

  } catch (err) {
    console.log(err);
    return res.status(403).json({
      message: "invalid or expired token"
    });
  }
}

module.exports = {
  authMiddleware
};
