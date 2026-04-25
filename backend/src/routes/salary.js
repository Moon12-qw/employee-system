const express = require('express');
const router = express.Router();
const salaryController = require('../controllers/salaryController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

router.use(authMiddleware);

router.get('/', salaryController.getSalaryRecords);
router.get('/statistics', salaryController.getStatistics);
router.get('/:id', salaryController.getSalaryRecord);
router.post('/', roleMiddleware('admin'), salaryController.createSalaryRecord);
router.put('/:id', roleMiddleware('admin'), salaryController.updateSalaryRecord);
router.delete('/:id', roleMiddleware('admin'), salaryController.deleteSalaryRecord);

module.exports = router;
