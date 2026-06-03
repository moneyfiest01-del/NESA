const express = require('express');
const router = express.Router();
const {
  getPositions,
  getPositionById,
  createPosition,
  updatePosition,
  deletePosition,
} = require('../controllers/positionController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);
router.get('/', getPositions);
router.get('/:id', getPositionById);
router.post('/', createPosition);
router.put('/:id', updatePosition);
router.delete('/:id', deletePosition);

module.exports = router;
