const express = require('express');
const router = express.Router();
const termekController = require('./termekController');

router.get('/', termekController.getTermekek);

router.post('/', termekController.createTermek);

module.exports = router;