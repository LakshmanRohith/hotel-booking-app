const express = require('express');
// Add login to the import
const { register, login } = require('../controllers/auth');

const router = express.Router();

router.post('/register', register);
// Add the new login route
router.post('/login', login);

module.exports = router;