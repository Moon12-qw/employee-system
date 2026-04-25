const express = require('express');
const router = express.Router();
const approvalController = require('../controllers/approvalController');
const { authMiddleware } = require('../middleware/auth');

router.use(authMiddleware);

router.get('/', approvalController.getApprovals);
router.get('/my-pending', approvalController.getMyPendingApprovals);
router.get('/:id', approvalController.getApproval);
router.post('/', approvalController.createApproval);
router.post('/:id/approve', approvalController.approve);
router.post('/:id/cancel', approvalController.cancelApproval);

module.exports = router;
