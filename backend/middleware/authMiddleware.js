import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  try {
    // check for token in headers
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.status(401).send({
        success: false,
        message: "Authorization header missing",
      });
    }

    // format: "Bearer <token>"
    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).send({
        success: false,
        message: "Access token missing",
      });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    // attach user info to request
    req.user = decoded;

    next();
  } catch (error) {
    console.error("Auth error:", error);
    return res.status(401).send({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default authMiddleware;
