// middlewares/validate.js
const jwt = require('jsonwebtoken');

const validate = (schema, requireToken = false) => (req, res, next) => {
  // Token verification if required
  if (requireToken) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
    } catch (err) {
      return res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }
  }

  // Schema validation if schema is provided
  if (schema) {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Data',
        details: error.details.map(d => d.message),
      });
    }
  }
  next();
};

module.exports = validate;
