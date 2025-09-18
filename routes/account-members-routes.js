const express = require('express');
const router = express.Router();
const { accountMemberController } = require('../controller');
const validate = require('../middleware/validation-middleware');
const { memberSchema } = require('../validation/member-validation');

// ACCOUNT MEMBERS
router.post('/members', validate(memberSchema, true), accountMemberController.addMember);
router.get('/members', validate(null, true), accountMemberController.getMembers);
router.delete('/members/:id', validate(null, true), accountMemberController.removeMember);

module.exports = router;
