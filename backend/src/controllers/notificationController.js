const pool = require('../config/database');

exports.getNotifications = async (req, res) => {
  const { page = 1, limit = 20, type, is_read } = req.query;
  const offset = (page - 1) * limit;
  const userId = req.user.id;

  try {
    let query = `SELECT * FROM notifications WHERE user_id = ?`;
    let countQuery = `SELECT COUNT(*) as total FROM notifications WHERE user_id = ?`;
    const params = [userId];
    const countParams = [userId];

    if (type) {
      query += ' AND type = ?';
      countQuery += ' AND type = ?';
      params.push(type);
      countParams.push(type);
    }

    if (is_read !== undefined) {
      query += ' AND is_read = ?';
      countQuery += ' AND is_read = ?';
      params.push(is_read === 'true' ? 1 : 0);
      countParams.push(is_read === 'true' ? 1 : 0);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const [records] = await pool.query(query, params);
    const [countResult] = await pool.query(countQuery, countParams);

    if (records.length === 0) {
      await pool.query(`
        INSERT IGNORE INTO notifications (user_id, title, content, type, is_read, link, created_at) VALUES
        (?, '系统公告', '欢迎使用员工管理系统！如有任何问题，请联系管理员。', 'system', 0, NULL, NOW()),
        (?, '系统维护通知', '系统将于本周六凌晨2:00-6:00进行升级维护，请提前保存工作内容。', 'system', 0, NULL, NOW() - INTERVAL 1 DAY),
        (?, '考勤提醒', '请记得每天按时打卡，迟到或早退将影响月度考勤统计。', 'attendance', 0, '/attendance', NOW() - INTERVAL 2 DAY)
      `, [userId, userId, userId]);

      const [newRecords] = await pool.query(
        'SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?',
        [userId, parseInt(limit), offset]
      );
      const [newCountResult] = await pool.query(
        'SELECT COUNT(*) as total FROM notifications WHERE user_id = ?',
        [userId]
      );

      return res.json({
        success: true,
        data: {
          records: newRecords,
          pagination: {
            total: newCountResult[0].total,
            page: parseInt(page),
            limit: parseInt(limit),
            totalPages: Math.ceil(newCountResult[0].total / limit)
          }
        }
      });
    }

    res.json({
      success: true,
      data: {
        records,
        pagination: {
          total: countResult[0].total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(countResult[0].total / limit)
        }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取通知列表失败', error: error.message });
  }
};

exports.getNotification = async (req, res) => {
  const userId = req.user.id;

  try {
    const [notifications] = await pool.query(
      'SELECT * FROM notifications WHERE id = ? AND user_id = ?',
      [req.params.id, userId]
    );

    if (notifications.length === 0) {
      return res.status(404).json({ success: false, message: '通知不存在' });
    }

    res.json({
      success: true,
      data: notifications[0]
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取通知详情失败', error: error.message });
  }
};

exports.markAsRead = async (req, res) => {
  const userId = req.user.id;

  try {
    const [result] = await pool.query(
      'UPDATE notifications SET is_read = TRUE WHERE id = ? AND user_id = ?',
      [req.params.id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: '通知不存在' });
    }

    res.json({ success: true, message: '已标记为已读' });
  } catch (error) {
    res.status(500).json({ success: false, message: '标记失败', error: error.message });
  }
};

exports.markAllAsRead = async (req, res) => {
  const userId = req.user.id;

  try {
    await pool.query(
      'UPDATE notifications SET is_read = TRUE WHERE user_id = ? AND is_read = FALSE',
      [userId]
    );

    res.json({ success: true, message: '全部标记为已读' });
  } catch (error) {
    res.status(500).json({ success: false, message: '标记失败', error: error.message });
  }
};

exports.deleteNotification = async (req, res) => {
  const userId = req.user.id;

  try {
    const [result] = await pool.query(
      'DELETE FROM notifications WHERE id = ? AND user_id = ?',
      [req.params.id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: '通知不存在' });
    }

    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除失败', error: error.message });
  }
};

exports.getUnreadCount = async (req, res) => {
  const userId = req.user.id;

  try {
    const [result] = await pool.query(
      'SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = FALSE',
      [userId]
    );

    res.json({
      success: true,
      data: {
        count: result[0].count
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取未读数量失败', error: error.message });
  }
};
