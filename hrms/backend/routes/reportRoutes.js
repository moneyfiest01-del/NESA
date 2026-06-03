const express = require('express');
const router = express.Router();
const { getOnLeaveReport } = require('../controllers/reportController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);
router.get('/onleave', getOnLeaveReport);

module.exports = router;
