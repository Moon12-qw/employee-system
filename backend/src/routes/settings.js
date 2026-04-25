const express = require('express');
const router = express.Router();
const settingController = require('../controllers/settingController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

router.use(authMiddleware);

router.get('/system', settingController.getSettings);
router.put('/system', roleMiddleware('admin'), settingController.updateSettings);

router.use(authMiddleware);

router.get('/departments', settingController.getDepartments);
router.post('/departments', roleMiddleware('admin'), settingController.createDepartment);
router.put('/departments/:id', roleMiddleware('admin'), settingController.updateDepartment);
router.delete('/departments/:id', roleMiddleware('admin'), settingController.deleteDepartment);

module.exports = router;
