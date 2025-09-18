// routes/index.js
const express = require('express');
const {authController} = require('../controller');
const validate = require('../middleware/validation-middleware');
const { signupSchema, loginSchema } = require('../validation/auth-validation');

const router = express.Router();

/* AUTH */
router.post('/signup', validate(signupSchema), authController.signup);
router.post('/login', validate(loginSchema), authController.login);
router.post('/logout', authController.logout);

module.exports = router;
