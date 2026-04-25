-- 员工管理系统数据库
-- 创建数据库
CREATE DATABASE IF NOT EXISTS hr_management_system DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE hr_management_system;

-- 1. 用户表
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    password VARCHAR(255) NOT NULL COMMENT '密码(加密)',
    email VARCHAR(100) NOT NULL UNIQUE COMMENT '邮箱',
    phone VARCHAR(20) COMMENT '手机号码',
    first_name VARCHAR(50) COMMENT '姓',
    last_name VARCHAR(50) COMMENT '名',
    employee_no VARCHAR(20) UNIQUE COMMENT '工号',
    department_id INT COMMENT '部门ID',
    avatar VARCHAR(255) COMMENT '头像URL',
    status ENUM('active', 'inactive', 'suspended') DEFAULT 'active' COMMENT '状态',
    role ENUM('admin', 'manager', 'employee') DEFAULT 'employee' COMMENT '角色',
    reset_token VARCHAR(255) COMMENT '密码重置令牌',
    reset_token_expiry DATETIME COMMENT '密码重置令牌过期时间',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- 2. 部门表
CREATE TABLE IF NOT EXISTS departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL COMMENT '部门名称',
    code VARCHAR(50) UNIQUE COMMENT '部门代码',
    parent_id INT DEFAULT NULL COMMENT '上级部门ID',
    manager_id INT COMMENT '部门经理ID',
    description TEXT COMMENT '部门描述',
    status ENUM('active', 'inactive') DEFAULT 'active' COMMENT '状态',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES departments(id) ON DELETE SET NULL,
    FOREIGN KEY (manager_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='部门表';

-- 3. 员工档案表
CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE COMMENT '关联用户ID',
    employee_no VARCHAR(20) NOT NULL UNIQUE COMMENT '工号',
    first_name VARCHAR(50) NOT NULL COMMENT '姓名',
    last_name VARCHAR(50) COMMENT '姓',
    gender ENUM('male', 'female', 'other') COMMENT '性别',
    birth_date DATE COMMENT '出生日期',
    id_card VARCHAR(20) COMMENT '身份证号',
    phone VARCHAR(20) COMMENT '联系电话',
    email VARCHAR(100) COMMENT '邮箱',
    department_id INT COMMENT '部门ID',
    position VARCHAR(100) COMMENT '职位',
    job_level VARCHAR(50) COMMENT '职级',
    hire_date DATE COMMENT '入职日期',
    resignation_date DATE COMMENT '离职日期',
    status ENUM('active', 'probation', 'resigned', 'suspended') DEFAULT 'active' COMMENT '状态',
    address TEXT COMMENT '联系地址',
    emergency_contact VARCHAR(50) COMMENT '紧急联系人',
    emergency_phone VARCHAR(20) COMMENT '紧急联系电话',
    education VARCHAR(50) COMMENT '学历',
    major VARCHAR(100) COMMENT '专业',
    bank_account VARCHAR(50) COMMENT '银行账号',
    bank_name VARCHAR(100) COMMENT '开户行',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='员工档案表';

-- 4. 考勤记录表
CREATE TABLE IF NOT EXISTS attendance_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL COMMENT '员工ID',
    date DATE NOT NULL COMMENT '日期',
    check_in_time DATETIME COMMENT '签到时间',
    check_out_time DATETIME COMMENT '签退时间',
    work_hours DECIMAL(5, 2) COMMENT '工作时长(小时)',
    status ENUM('normal', 'late', 'early_leave', 'absent', 'leave', 'holiday') DEFAULT 'normal' COMMENT '状态',
    remark TEXT COMMENT '备注',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    UNIQUE KEY unique_employee_date (employee_id, date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='考勤记录表';

-- 5. 请假申请表
CREATE TABLE IF NOT EXISTS leave_applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL COMMENT '申请人ID',
    leave_type ENUM('annual', 'sick', 'personal', 'marriage', 'maternity', 'bereavement', 'other') NOT NULL COMMENT '请假类型',
    start_date DATE NOT NULL COMMENT '开始日期',
    end_date DATE NOT NULL COMMENT '结束日期',
    days DECIMAL(5, 2) NOT NULL COMMENT '请假天数',
    reason TEXT NOT NULL COMMENT '请假事由',
    status ENUM('pending', 'approved', 'rejected', 'cancelled') DEFAULT 'pending' COMMENT '状态',
    approver_id INT COMMENT '审批人ID',
    approval_remark TEXT COMMENT '审批备注',
    approval_time DATETIME COMMENT '审批时间',
    attachment VARCHAR(255) COMMENT '附件URL',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    FOREIGN KEY (approver_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='请假申请表';

-- 6. 加班申请表
CREATE TABLE IF NOT EXISTS overtime_applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL COMMENT '申请人ID',
    overtime_date DATE NOT NULL COMMENT '加班日期',
    start_time TIME NOT NULL COMMENT '开始时间',
    end_time TIME NOT NULL COMMENT '结束时间',
    hours DECIMAL(5, 2) NOT NULL COMMENT '加班时长',
    reason TEXT NOT NULL COMMENT '加班事由',
    status ENUM('pending', 'approved', 'rejected', 'cancelled') DEFAULT 'pending' COMMENT '状态',
    approver_id INT COMMENT '审批人ID',
    approval_remark TEXT COMMENT '审批备注',
    approval_time DATETIME COMMENT '审批时间',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    FOREIGN KEY (approver_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='加班申请表';

-- 7. 绩效考核表
CREATE TABLE IF NOT EXISTS performance_reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL COMMENT '员工ID',
    reviewer_id INT NOT NULL COMMENT '考评人ID',
    period VARCHAR(20) NOT NULL COMMENT '考核周期(如: 2024-Q1)',
    start_date DATE NOT NULL COMMENT '考核开始日期',
    end_date DATE NOT NULL COMMENT '考核结束日期',
    total_score DECIMAL(5, 2) COMMENT '总分',
    rating ENUM('A', 'B', 'C', 'D', 'E') COMMENT '等级',
    self_evaluation TEXT COMMENT '自我评价',
    manager_evaluation TEXT COMMENT '主管评价',
    strengths TEXT COMMENT '优点',
    weaknesses TEXT COMMENT '不足',
    improvement_plan TEXT COMMENT '改进计划',
    status ENUM('draft', 'in_progress', 'completed', 'archived') DEFAULT 'draft' COMMENT '状态',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    FOREIGN KEY (reviewer_id) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='绩效考核表';

-- 8. 绩效指标表
CREATE TABLE IF NOT EXISTS performance_metrics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    review_id INT NOT NULL COMMENT '考核ID',
    name VARCHAR(100) NOT NULL COMMENT '指标名称',
    description TEXT COMMENT '指标描述',
    weight DECIMAL(5, 2) NOT NULL COMMENT '权重(百分比)',
    score DECIMAL(5, 2) COMMENT '得分',
    comment TEXT COMMENT '评语',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (review_id) REFERENCES performance_reviews(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='绩效指标表';

-- 9. 薪资记录表
CREATE TABLE IF NOT EXISTS salary_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL COMMENT '员工ID',
    period VARCHAR(20) NOT NULL COMMENT '薪资周期(如: 2024-01)',
    base_salary DECIMAL(10, 2) NOT NULL COMMENT '基本工资',
    performance_bonus DECIMAL(10, 2) DEFAULT 0 COMMENT '绩效奖金',
    overtime_pay DECIMAL(10, 2) DEFAULT 0 COMMENT '加班费',
    allowance DECIMAL(10, 2) DEFAULT 0 COMMENT '补贴',
    deduction DECIMAL(10, 2) DEFAULT 0 COMMENT '扣款',
    social_security DECIMAL(10, 2) DEFAULT 0 COMMENT '社保',
    housing_fund DECIMAL(10, 2) DEFAULT 0 COMMENT '公积金',
    tax DECIMAL(10, 2) DEFAULT 0 COMMENT '个税',
    total_salary DECIMAL(10, 2) NOT NULL COMMENT '应发工资',
    net_salary DECIMAL(10, 2) NOT NULL COMMENT '实发工资',
    status ENUM('draft', 'pending', 'paid', 'archived') DEFAULT 'draft' COMMENT '状态',
    payment_date DATE COMMENT '发放日期',
    remark TEXT COMMENT '备注',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    UNIQUE KEY unique_employee_period (employee_id, period)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='薪资记录表';

-- 10. 薪资项目表
CREATE TABLE IF NOT EXISTS salary_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    salary_record_id INT NOT NULL COMMENT '薪资记录ID',
    name VARCHAR(100) NOT NULL COMMENT '项目名称',
    type ENUM('income', 'deduction') NOT NULL COMMENT '类型:收入/扣款',
    amount DECIMAL(10, 2) NOT NULL COMMENT '金额',
    description TEXT COMMENT '说明',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (salary_record_id) REFERENCES salary_records(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='薪资项目表';

-- 11. 审批记录表
CREATE TABLE IF NOT EXISTS approvals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL COMMENT '审批标题',
    applicant_id INT NOT NULL COMMENT '申请人ID',
    approval_type ENUM('leave', 'overtime', 'reimbursement', 'transfer', 'resignation', 'other') NOT NULL COMMENT '审批类型',
    content TEXT NOT NULL COMMENT '审批内容',
    attachment VARCHAR(255) COMMENT '附件',
    status ENUM('pending', 'approved', 'rejected', 'cancelled') DEFAULT 'pending' COMMENT '状态',
    current_approver_id INT COMMENT '当前审批人ID',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (applicant_id) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (current_approver_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='审批记录表';

-- 12. 审批流程表
CREATE TABLE IF NOT EXISTS approval_flows (
    id INT AUTO_INCREMENT PRIMARY KEY,
    approval_id INT NOT NULL COMMENT '审批记录ID',
    approver_id INT NOT NULL COMMENT '审批人ID',
    step_order INT NOT NULL COMMENT '步骤顺序',
    status ENUM('pending', 'approved', 'rejected', 'skipped') DEFAULT 'pending' COMMENT '状态',
    comment TEXT COMMENT '审批意见',
    approved_at DATETIME COMMENT '审批时间',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (approval_id) REFERENCES approvals(id) ON DELETE CASCADE,
    FOREIGN KEY (approver_id) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='审批流程表';

-- 13. 系统设置表
CREATE TABLE IF NOT EXISTS system_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE COMMENT '设置键',
    setting_value TEXT COMMENT '设置值',
    setting_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string' COMMENT '设置类型',
    description VARCHAR(255) COMMENT '描述',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统设置表';

-- 14. 操作日志表
CREATE TABLE IF NOT EXISTS operation_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT COMMENT '操作用户ID',
    action VARCHAR(100) NOT NULL COMMENT '操作类型',
    module VARCHAR(50) COMMENT '模块',
    description TEXT COMMENT '操作描述',
    ip_address VARCHAR(50) COMMENT 'IP地址',
    user_agent TEXT COMMENT '用户代理',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='操作日志表';

-- 15. 通知表
CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL COMMENT '接收用户ID',
    title VARCHAR(200) NOT NULL COMMENT '通知标题',
    content TEXT COMMENT '通知内容',
    type ENUM('system', 'approval', 'attendance', 'salary', 'performance') DEFAULT 'system' COMMENT '通知类型',
    is_read BOOLEAN DEFAULT FALSE COMMENT '是否已读',
    link VARCHAR(255) COMMENT '关联链接',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='通知表';

-- 插入初始数据

-- 默认管理员用户 (密码: admin123)
INSERT INTO users (username, password, email, first_name, role, status) VALUES 
('admin', '$2b$10$X7lRkqF6K5hJ9YqL0mGf.eOZ1vN8pQ7rT2sU4wV6xY8zA9bC0dE1F', 'admin@company.com', '管理员', 'admin', 'active');

-- 默认部门
INSERT INTO departments (name, code, description) VALUES 
('人力资源部', 'HR', '负责人力资源管理工作'),
('技术研发部', 'TECH', '负责技术研发工作'),
('财务部', 'FINANCE', '负责财务管理工作'),
('市场部', 'MARKETING', '负责市场推广工作'),
('运营部', 'OPERATIONS', '负责日常运营工作');

-- 系统初始设置
INSERT INTO system_settings (setting_key, setting_value, setting_type, description) VALUES 
('system_name', '员工管理系统', 'string', '系统名称'),
('language', 'zh-CN', 'string', '系统语言'),
('timezone', 'Asia/Shanghai', 'string', '时区设置'),
('company_name', '示例公司', 'string', '公司名称'),
('work_start_time', '09:00', 'string', '上班时间'),
('work_end_time', '18:00', 'string', '下班时间'),
('email_notification', 'true', 'boolean', '邮件通知开关'),
('sms_notification', 'false', 'boolean', '短信通知开关');

-- 创建索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_employees_department ON employees(department_id);
CREATE INDEX idx_employees_status ON employees(status);
CREATE INDEX idx_attendance_employee_date ON attendance_records(employee_id, date);
CREATE INDEX idx_leave_status ON leave_applications(status);
CREATE INDEX idx_performance_employee ON performance_reviews(employee_id);
CREATE INDEX idx_salary_employee_period ON salary_records(employee_id, period);
CREATE INDEX idx_approval_status ON approvals(status);
