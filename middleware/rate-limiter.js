const { RateLimiterMemory } = require('rate-limiter-flexible');

// 5 requests per second per token
const rateLimiter = new RateLimiterMemory({
  points: 5,
  duration: 1,
});

const rateLimiterPerAccount = async (req, res, next) => {
  // Express lowercases all header keys
  const token = req.headers['cl-x-token'];
  console.log("Extracted token:", token);

  if (!token) {
    return res.status(400).json({
      success: false,
      message: 'Missing cl-x-token header',
    });
  }

  try {
    await rateLimiter.consume(token);
    next();
  } catch (err) {
    return res.status(429).json({
      success: false,
      message: 'Too many requests - rate limit exceeded',
      retryAfter: err.msBeforeNext / 1000,
    });
  }
};

module.exports = rateLimiterPerAccount;
