const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const crypto = require('crypto');

exports.register = async (req, res) => {
  const { username, password, email, phone, first_name, last_name, employee_no, department_id } = req.body;

  try {
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ? OR username = ?', [email, username]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: '用户名或邮箱已存在' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      'INSERT INTO users (username, password, email, phone, first_name, last_name, employee_no, department_id, role) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [username, hashedPassword, email, phone, first_name, last_name, employee_no, department_id, 'employee']
    );

    const token = jwt.sign(
      { id: result.insertId, username, email, role: 'employee' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(201).json({
      success: true,
      message: '注册成功',
      data: {
        user: { id: result.insertId, username, email, first_name, last_name, role: 'employee' },
        token
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '注册失败', error: error.message });
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const [users] = await pool.query('SELECT u.*, d.name as department_name FROM users u LEFT JOIN departments d ON u.department_id = d.id WHERE u.username = ? OR u.email = ?', [username, username]);
    
    if (users.length === 0) {
      return res.status(401).json({ success: false, message: '用户名或密码错误' });
    }

    const user = users[0];

    if (user.status !== 'active') {
      return res.status(403).json({ success: false, message: '账户已被禁用' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ success: false, message: '用户名或密码错误' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    await pool.query('UPDATE users SET updated_at = NOW() WHERE id = ?', [user.id]);

    res.json({
      success: true,
      message: '登录成功',
      data: {
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          first_name: user.first_name,
          last_name: user.last_name,
          department_name: user.department_name || null,
          role: user.role,
          avatar: user.avatar
        },
        token
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '登录失败', error: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const [users] = await pool.query(
      'SELECT u.id, u.username, u.email, u.phone, u.first_name, u.last_name, u.employee_no, u.department_id, u.avatar, u.role, u.status, u.created_at, d.name as department_name FROM users u LEFT JOIN departments d ON u.department_id = d.id WHERE u.id = ?',
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({ success: false, message: '用户不存在' });
    }

    res.json({ success: true, data: users[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取用户信息失败', error: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  const { phone, first_name, last_name, avatar } = req.body;

  try {
    await pool.query(
      'UPDATE users SET phone = ?, first_name = ?, last_name = ?, avatar = ? WHERE id = ?',
      [phone, first_name, last_name, avatar, req.user.id]
    );

    res.json({ success: true, message: '更新成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新失败', error: error.message });
  }
};

exports.changePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  try {
    const [users] = await pool.query('SELECT password FROM users WHERE id = ?', [req.user.id]);
    const user = users[0];

    const isValid = await bcrypt.compare(oldPassword, user.password);
    if (!isValid) {
      return res.status(400).json({ success: false, message: '原密码错误' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await pool.query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, req.user.id]);

    res.json({ success: true, message: '密码修改成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '修改密码失败', error: error.message });
  }
};

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const [users] = await pool.query('SELECT id, email FROM users WHERE email = ?', [email]);
    
    if (users.length === 0) {
      return res.json({ success: true, message: '如果邮箱已注册，重置链接已发送' });
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetExpiry = new Date(Date.now() + 3600000);

    await pool.query(
      'UPDATE users SET reset_token = ?, reset_token_expiry = ? WHERE id = ?',
      [resetToken, resetExpiry, users[0].id]
    );

    const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

    res.json({
      success: true,
      message: '密码重置链接已发送到您的邮箱',
      data: { resetLink }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '发送失败', error: error.message });
  }
};

exports.resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;

  try {
    const [users] = await pool.query(
      'SELECT id FROM users WHERE reset_token = ? AND reset_token_expiry > NOW()',
      [token]
    );

    if (users.length === 0) {
      return res.status(400).json({ success: false, message: '重置链接无效或已过期' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await pool.query(
      'UPDATE users SET password = ?, reset_token = NULL, reset_token_expiry = NULL WHERE id = ?',
      [hashedPassword, users[0].id]
    );

    res.json({ success: true, message: '密码重置成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '重置失败', error: error.message });
  }
};

exports.switchRole = async (req, res) => {
  const { role } = req.body;
  const validRoles = ['admin', 'manager', 'employee'];

  try {
    if (!validRoles.includes(role)) {
      return res.status(400).json({ success: false, message: '无效的角色类型' });
    }

    await pool.query('UPDATE users SET role = ? WHERE id = ?', [role, req.user.id]);

    const token = jwt.sign(
      { id: req.user.id, username: req.user.username, email: req.user.email, role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      success: true,
      message: '角色切换成功',
      data: { role, token }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '切换角色失败', error: error.message });
  }
};
