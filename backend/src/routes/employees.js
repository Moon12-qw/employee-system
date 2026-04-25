const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

router.use(authMiddleware);

router.get('/', employeeController.getEmployees);
router.get('/statistics', employeeController.getStatistics);
router.get('/:id', employeeController.getEmployee);
router.post('/', roleMiddleware('admin', 'manager'), employeeController.createEmployee);
router.put('/:id', roleMiddleware('admin', 'manager'), employeeController.updateEmployee);
router.delete('/:id', roleMiddleware('admin'), employeeController.deleteEmployee);

module.exports = router;
