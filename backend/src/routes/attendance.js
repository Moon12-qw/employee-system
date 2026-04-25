const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

router.use(authMiddleware);

router.get('/', attendanceController.getAttendanceRecords);
router.get('/statistics', attendanceController.getStatistics);
router.post('/check-in', attendanceController.checkIn);
router.post('/check-out', attendanceController.checkOut);
router.put('/:id', roleMiddleware('admin', 'manager'), attendanceController.updateRecord);

module.exports = router;
