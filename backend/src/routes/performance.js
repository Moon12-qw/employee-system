const express = require('express');
const router = express.Router();
const performanceController = require('../controllers/performanceController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

router.use(authMiddleware);

router.get('/', performanceController.getReviews);
router.get('/statistics', performanceController.getStatistics);
router.get('/:id', performanceController.getReview);
router.post('/', roleMiddleware('admin', 'manager'), performanceController.createReview);
router.put('/:id', roleMiddleware('admin', 'manager'), performanceController.updateReview);
router.delete('/:id', roleMiddleware('admin'), performanceController.deleteReview);

module.exports = router;
