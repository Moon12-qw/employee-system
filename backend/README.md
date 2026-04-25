# 员工管理系统 - 后端开发文档

## 项目概述

员工管理系统后端使用 Node.js + Express + MySQL 构建，提供完整的 RESTful API 接口，支持用户认证、员工管理、考勤管理、绩效管理、薪酬管理、审批管理和系统设置等功能模块。

---

## 技术栈

- **运行环境**: Node.js >= 14.0.0
- **框架**: Express.js 4.x
- **数据库**: MySQL 8.0+ / MariaDB 10.5+
- **数据库驱动**: mysql2
- **认证**: JWT (jsonwebtoken)
- **密码加密**: bcryptjs
- **跨域支持**: CORS
- **环境变量**: dotenv

---

## 项目结构

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # 数据库连接池配置
│   ├── controllers/
│   │   ├── authController.js    # 用户认证控制器
│   │   ├── employeeController.js # 员工管理控制器
│   │   ├── attendanceController.js # 考勤管理控制器
│   │   ├── performanceController.js # 绩效管理控制器
│   │   ├── salaryController.js   # 薪酬管理控制器
│   │   ├── approvalController.js # 审批管理控制器
│   │   └── settingController.js  # 系统设置控制器
│   ├── middleware/
│   │   └── auth.js              # 认证和权限中间件
│   ├── routes/
│   │   ├── auth.js              # 认证路由
│   │   ├── employees.js         # 员工管理路由
│   │   ├── attendance.js        # 考勤管理路由
│   │   ├── performance.js       # 绩效管理路由
│   │   ├── salary.js            # 薪酬管理路由
│   │   ├── approvals.js         # 审批管理路由
│   │   └── settings.js          # 系统设置路由
│   └── app.js                   # 应用入口文件
├── database/
│   └── schema.sql               # 数据库表结构定义
├── .env                         # 环境变量配置
├── .env.example                 # 环境变量示例
├── package.json                 # 项目依赖配置
└── README.md                    # 项目文档
```

---

## 快速开始

### 1. 安装依赖

```bash
cd backend
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env` 并修改配置：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
# 服务器配置
PORT=3000
NODE_ENV=development

# 数据库配置
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_database_password
DB_NAME=hr_management_system

# JWT 密钥（生产环境请更换）
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRES_IN=7d

# 邮件配置 (用于密码重置)
EMAIL_HOST=smtp.example.com
EMAIL_PORT=465
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password
EMAIL_FROM=noreply@company.com

# 前端地址
FRONTEND_URL=http://localhost:5173
```

### 3. 创建数据库

使用 MySQL 客户端执行数据库脚本：

```bash
# 方法1: 命令行导入
mysql -u root -p < database/schema.sql

# 方法2: 在 MySQL 客户端执行
mysql -u root -p
source /path/to/backend/database/schema.sql
```

或者在 MySQL Workbench / Navicat 等工具中直接打开并执行 `database/schema.sql` 文件。

### 4. 启动服务

```bash
# 开发模式 (自动重启)
npm run dev

# 生产模式
npm start
```

服务启动成功后，访问 `http://localhost:3000/api/health` 验证服务是否正常运行。

---

## 数据库表结构

### 表概览

| 序号 | 表名 | 说明 | 主要功能 |
|------|------|------|----------|
| 1 | users | 用户表 | 系统用户、登录认证 |
| 2 | departments | 部门表 | 组织架构管理 |
| 3 | employees | 员工档案表 | 员工信息管理 |
| 4 | attendance_records | 考勤记录表 | 打卡记录、考勤统计 |
| 5 | leave_applications | 请假申请表 | 请假申请与审批 |
| 6 | overtime_applications | 加班申请表 | 加班申请与审批 |
| 7 | performance_reviews | 绩效考核表 | 员工绩效考核 |
| 8 | performance_metrics | 绩效指标表 | 考核指标明细 |
| 9 | salary_records | 薪资记录表 | 薪资发放记录 |
| 10 | salary_items | 薪资项目表 | 薪资明细项目 |
| 11 | approvals | 审批记录表 | 通用审批流程 |
| 12 | approval_flows | 审批流程表 | 审批步骤记录 |
| 13 | system_settings | 系统设置表 | 系统配置参数 |
| 14 | operation_logs | 操作日志表 | 操作审计日志 |
| 15 | notifications | 通知表 | 消息通知 |

### 详细表结构

#### 1. users (用户表)

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | INT | PK, AUTO_INCREMENT | 用户ID |
| username | VARCHAR(50) | UNIQUE, NOT NULL | 用户名 |
| password | VARCHAR(255) | NOT NULL | 密码(BCrypt加密) |
| email | VARCHAR(100) | UNIQUE, NOT NULL | 邮箱 |
| phone | VARCHAR(20) | - | 手机号码 |
| first_name | VARCHAR(50) | - | 姓名 |
| last_name | VARCHAR(50) | - | 姓 |
| employee_no | VARCHAR(20) | UNIQUE | 工号 |
| department_id | INT | FK -> departments.id | 部门ID |
| avatar | VARCHAR(255) | - | 头像URL |
| status | ENUM | DEFAULT 'active' | 状态: active/inactive/suspended |
| role | ENUM | DEFAULT 'employee' | 角色: admin/manager/employee |
| reset_token | VARCHAR(255) | - | 密码重置令牌 |
| reset_token_expiry | DATETIME | - | 重置令牌过期时间 |
| created_at | TIMESTAMP | - | 创建时间 |
| updated_at | TIMESTAMP | - | 更新时间 |

#### 2. departments (部门表)

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | INT | PK, AUTO_INCREMENT | 部门ID |
| name | VARCHAR(100) | NOT NULL | 部门名称 |
| code | VARCHAR(50) | UNIQUE | 部门代码 |
| parent_id | INT | FK -> departments.id | 上级部门ID |
| manager_id | INT | FK -> users.id | 部门经理ID |
| description | TEXT | - | 部门描述 |
| status | ENUM | DEFAULT 'active' | 状态: active/inactive |
| created_at | TIMESTAMP | - | 创建时间 |
| updated_at | TIMESTAMP | - | 更新时间 |

#### 3. employees (员工档案表)

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | INT | PK, AUTO_INCREMENT | 员工ID |
| user_id | INT | UNIQUE, FK -> users.id | 关联用户ID |
| employee_no | VARCHAR(20) | UNIQUE, NOT NULL | 工号 |
| first_name | VARCHAR(50) | NOT NULL | 姓名 |
| last_name | VARCHAR(50) | - | 姓 |
| gender | ENUM | - | 性别: male/female/other |
| birth_date | DATE | - | 出生日期 |
| id_card | VARCHAR(20) | - | 身份证号 |
| phone | VARCHAR(20) | - | 联系电话 |
| email | VARCHAR(100) | - | 邮箱 |
| department_id | INT | FK -> departments.id | 部门ID |
| position | VARCHAR(100) | - | 职位 |
| job_level | VARCHAR(50) | - | 职级 |
| hire_date | DATE | - | 入职日期 |
| resignation_date | DATE | - | 离职日期 |
| status | ENUM | DEFAULT 'active' | 状态: active/probation/resigned/suspended |
| address | TEXT | - | 联系地址 |
| emergency_contact | VARCHAR(50) | - | 紧急联系人 |
| emergency_phone | VARCHAR(20) | - | 紧急联系电话 |
| education | VARCHAR(50) | - | 学历 |
| major | VARCHAR(100) | - | 专业 |
| bank_account | VARCHAR(50) | - | 银行账号 |
| bank_name | VARCHAR(100) | - | 开户行 |
| created_at | TIMESTAMP | - | 创建时间 |
| updated_at | TIMESTAMP | - | 更新时间 |

#### 4. attendance_records (考勤记录表)

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | INT | PK, AUTO_INCREMENT | 记录ID |
| employee_id | INT | NOT NULL, FK | 员工ID |
| date | DATE | NOT NULL | 日期 |
| check_in_time | DATETIME | - | 签到时间 |
| check_out_time | DATETIME | - | 签退时间 |
| work_hours | DECIMAL(5,2) | - | 工作时长(小时) |
| status | ENUM | DEFAULT 'normal' | normal/late/early_leave/absent/leave/holiday |
| remark | TEXT | - | 备注 |
| created_at | TIMESTAMP | - | 创建时间 |
| updated_at | TIMESTAMP | - | 更新时间 |

**唯一索引**: (employee_id, date)

#### 5. performance_reviews (绩效考核表)

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | INT | PK, AUTO_INCREMENT | 考核ID |
| employee_id | INT | NOT NULL, FK | 员工ID |
| reviewer_id | INT | NOT NULL, FK | 考评人ID |
| period | VARCHAR(20) | NOT NULL | 考核周期(如: 2024-Q1) |
| start_date | DATE | NOT NULL | 考核开始日期 |
| end_date | DATE | NOT NULL | 考核结束日期 |
| total_score | DECIMAL(5,2) | - | 总分 |
| rating | ENUM | - | 等级: A/B/C/D/E |
| self_evaluation | TEXT | - | 自我评价 |
| manager_evaluation | TEXT | - | 主管评价 |
| strengths | TEXT | - | 优点 |
| weaknesses | TEXT | - | 不足 |
| improvement_plan | TEXT | - | 改进计划 |
| status | ENUM | DEFAULT 'draft' | draft/in_progress/completed/archived |
| created_at | TIMESTAMP | - | 创建时间 |
| updated_at | TIMESTAMP | - | 更新时间 |

#### 6. salary_records (薪资记录表)

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | INT | PK, AUTO_INCREMENT | 记录ID |
| employee_id | INT | NOT NULL, FK | 员工ID |
| period | VARCHAR(20) | NOT NULL | 薪资周期(如: 2024-01) |
| base_salary | DECIMAL(10,2) | NOT NULL | 基本工资 |
| performance_bonus | DECIMAL(10,2) | DEFAULT 0 | 绩效奖金 |
| overtime_pay | DECIMAL(10,2) | DEFAULT 0 | 加班费 |
| allowance | DECIMAL(10,2) | DEFAULT 0 | 补贴 |
| deduction | DECIMAL(10,2) | DEFAULT 0 | 扣款 |
| social_security | DECIMAL(10,2) | DEFAULT 0 | 社保 |
| housing_fund | DECIMAL(10,2) | DEFAULT 0 | 公积金 |
| tax | DECIMAL(10,2) | DEFAULT 0 | 个税 |
| total_salary | DECIMAL(10,2) | NOT NULL | 应发工资 |
| net_salary | DECIMAL(10,2) | NOT NULL | 实发工资 |
| status | ENUM | DEFAULT 'draft' | draft/pending/paid/archived |
| payment_date | DATE | - | 发放日期 |
| remark | TEXT | - | 备注 |
| created_at | TIMESTAMP | - | 创建时间 |
| updated_at | TIMESTAMP | - | 更新时间 |

**唯一索引**: (employee_id, period)

#### 7. approvals (审批记录表)

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | INT | PK, AUTO_INCREMENT | 审批ID |
| title | VARCHAR(200) | NOT NULL | 审批标题 |
| applicant_id | INT | NOT NULL, FK | 申请人ID |
| approval_type | ENUM | NOT NULL | leave/overtime/reimbursement/transfer/resignation/other |
| content | TEXT | NOT NULL | 审批内容 |
| attachment | VARCHAR(255) | - | 附件URL |
| status | ENUM | DEFAULT 'pending' | pending/approved/rejected/cancelled |
| current_approver_id | INT | FK | 当前审批人ID |
| created_at | TIMESTAMP | - | 创建时间 |
| updated_at | TIMESTAMP | - | 更新时间 |

#### 8. approval_flows (审批流程表)

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | INT | PK, AUTO_INCREMENT | 流程ID |
| approval_id | INT | NOT NULL, FK | 审批记录ID |
| approver_id | INT | NOT NULL, FK | 审批人ID |
| step_order | INT | NOT NULL | 步骤顺序 |
| status | ENUM | DEFAULT 'pending' | pending/approved/rejected/skipped |
| comment | TEXT | - | 审批意见 |
| approved_at | DATETIME | - | 审批时间 |
| created_at | TIMESTAMP | - | 创建时间 |

#### 9. system_settings (系统设置表)

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | INT | PK, AUTO_INCREMENT | 设置ID |
| setting_key | VARCHAR(100) | UNIQUE, NOT NULL | 设置键 |
| setting_value | TEXT | - | 设置值 |
| setting_type | ENUM | DEFAULT 'string' | string/number/boolean/json |
| description | VARCHAR(255) | - | 描述 |
| created_at | TIMESTAMP | - | 创建时间 |
| updated_at | TIMESTAMP | - | 更新时间 |

---

## API 接口文档

### 认证说明

所有需要认证的接口都需要在请求头中携带 JWT Token：

```
Authorization: Bearer <token>
```

### 角色权限

| 角色 | 说明 | 权限范围 |
|------|------|----------|
| admin | 管理员 | 所有操作 |
| manager | 经理 | 部门管理、审批、查看下属信息 |
| employee | 员工 | 个人信息、个人考勤、个人薪资查看 |

---

### 1. 用户认证模块 `/api/auth`

#### 1.1 用户注册

- **URL**: `POST /api/auth/register`
- **说明**: 公开接口，无需认证

**请求体**:
```json
{
  "username": "zhangsan",
  "password": "123456",
  "email": "zhangsan@company.com",
  "phone": "13800138000",
  "first_name": "三",
  "last_name": "张",
  "employee_no": "EMP001",
  "department_id": 1
}
```

**响应**:
```json
{
  "success": true,
  "message": "注册成功",
  "data": {
    "user": { "id": 1, "username": "zhangsan", "email": "...", "role": "employee" },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 1.2 用户登录

- **URL**: `POST /api/auth/login`
- **说明**: 公开接口

**请求体**:
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**响应**:
```json
{
  "success": true,
  "message": "登录成功",
  "data": {
    "user": { "id": 1, "username": "admin", "email": "...", "role": "admin" },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 1.3 获取个人信息

- **URL**: `GET /api/auth/profile`
- **认证**: 需要

**响应**:
```json
{
  "success": true,
  "data": { "id": 1, "username": "admin", "email": "...", "role": "admin" }
}
```

#### 1.4 更新个人信息

- **URL**: `PUT /api/auth/profile`
- **认证**: 需要

**请求体**:
```json
{
  "phone": "13800138001",
  "first_name": "三",
  "last_name": "张",
  "avatar": "https://example.com/avatar.jpg"
}
```

#### 1.5 修改密码

- **URL**: `PUT /api/auth/change-password`
- **认证**: 需要

**请求体**:
```json
{
  "oldPassword": "123456",
  "newPassword": "newpassword123"
}
```

#### 1.6 忘记密码

- **URL**: `POST /api/auth/forgot-password`
- **说明**: 公开接口

**请求体**:
```json
{
  "email": "zhangsan@company.com"
}
```

#### 1.7 重置密码

- **URL**: `POST /api/auth/reset-password`
- **说明**: 公开接口

**请求体**:
```json
{
  "token": "reset_token_from_email",
  "newPassword": "newpassword123"
}
```

---

### 2. 员工管理模块 `/api/employees`

#### 2.1 获取员工列表

- **URL**: `GET /api/employees`
- **认证**: 需要
- **权限**: 所有角色

**查询参数**:
- `page`: 页码 (默认1)
- `limit`: 每页条数 (默认20)
- `search`: 搜索关键词(姓名/工号/邮箱)
- `department_id`: 部门筛选
- `status`: 状态筛选

**响应**:
```json
{
  "success": true,
  "data": {
    "employees": [...],
    "pagination": { "total": 100, "page": 1, "limit": 20, "totalPages": 5 }
  }
}
```

#### 2.2 获取员工详情

- **URL**: `GET /api/employees/:id`
- **认证**: 需要

#### 2.3 创建员工

- **URL**: `POST /api/employees`
- **认证**: 需要
- **权限**: admin, manager

**请求体**:
```json
{
  "employee_no": "EMP002",
  "first_name": "四",
  "last_name": "李",
  "gender": "male",
  "department_id": 1,
  "position": "前端工程师",
  "hire_date": "2024-01-01",
  "status": "active"
}
```

#### 2.4 更新员工

- **URL**: `PUT /api/employees/:id`
- **认证**: 需要
- **权限**: admin, manager

#### 2.5 删除员工

- **URL**: `DELETE /api/employees/:id`
- **认证**: 需要
- **权限**: admin

#### 2.6 获取员工统计

- **URL**: `GET /api/employees/statistics`
- **认证**: 需要

---

### 3. 考勤管理模块 `/api/attendance`

#### 3.1 获取考勤记录

- **URL**: `GET /api/attendance`
- **认证**: 需要

**查询参数**: `page`, `limit`, `employee_id`, `date`, `status`

#### 3.2 签到

- **URL**: `POST /api/attendance/check-in`
- **认证**: 需要

**请求体**:
```json
{
  "employee_id": 1
}
```

#### 3.3 签退

- **URL**: `POST /api/attendance/check-out`
- **认证**: 需要

**请求体**:
```json
{
  "employee_id": 1
}
```

#### 3.4 获取考勤统计

- **URL**: `GET /api/attendance/statistics`
- **认证**: 需要

**查询参数**: `employee_id`, `month` (格式: 2024-01)

---

### 4. 绩效管理模块 `/api/performance`

#### 4.1 获取考核列表

- **URL**: `GET /api/performance`
- **认证**: 需要

**查询参数**: `page`, `limit`, `employee_id`, `period`, `status`

#### 4.2 获取考核详情

- **URL**: `GET /api/performance/:id`
- **认证**: 需要

#### 4.3 创建考核

- **URL**: `POST /api/performance`
- **认证**: 需要
- **权限**: admin, manager

**请求体**:
```json
{
  "employee_id": 1,
  "reviewer_id": 2,
  "period": "2024-Q1",
  "start_date": "2024-01-01",
  "end_date": "2024-03-31",
  "metrics": [
    { "name": "工作效率", "weight": 30, "score": 85 },
    { "name": "工作质量", "weight": 40, "score": 90 }
  ]
}
```

#### 4.4 更新考核

- **URL**: `PUT /api/performance/:id`
- **认证**: 需要
- **权限**: admin, manager

#### 4.5 删除考核

- **URL**: `DELETE /api/performance/:id`
- **认证**: 需要
- **权限**: admin

#### 4.6 获取考核统计

- **URL**: `GET /api/performance/statistics`
- **认证**: 需要

---

### 5. 薪酬管理模块 `/api/salary`

#### 5.1 获取薪资记录

- **URL**: `GET /api/salary`
- **认证**: 需要

**查询参数**: `page`, `limit`, `employee_id`, `period`, `status`

#### 5.2 获取薪资详情

- **URL**: `GET /api/salary/:id`
- **认证**: 需要

#### 5.3 创建薪资记录

- **URL**: `POST /api/salary`
- **认证**: 需要
- **权限**: admin

**请求体**:
```json
{
  "employee_id": 1,
  "period": "2024-01",
  "base_salary": 8000,
  "performance_bonus": 1000,
  "social_security": 800,
  "housing_fund": 600,
  "tax": 300,
  "total_salary": 9000,
  "net_salary": 7300,
  "items": [
    { "name": "交通补贴", "type": "income", "amount": 200 },
    { "name": "迟到扣款", "type": "deduction", "amount": 50 }
  ]
}
```

#### 5.4 更新薪资记录

- **URL**: `PUT /api/salary/:id`
- **认证**: 需要
- **权限**: admin

#### 5.5 删除薪资记录

- **URL**: `DELETE /api/salary/:id`
- **认证**: 需要
- **权限**: admin

#### 5.6 获取薪资统计

- **URL**: `GET /api/salary/statistics`
- **认证**: 需要

**查询参数**: `period`

---

### 6. 审批管理模块 `/api/approvals`

#### 6.1 获取审批列表

- **URL**: `GET /api/approvals`
- **认证**: 需要

**查询参数**: `page`, `limit`, `applicant_id`, `status`, `approval_type`

#### 6.2 获取我的待审批

- **URL**: `GET /api/approvals/my-pending`
- **认证**: 需要

#### 6.3 获取审批详情

- **URL**: `GET /api/approvals/:id`
- **认证**: 需要

#### 6.4 提交审批申请

- **URL**: `POST /api/approvals`
- **认证**: 需要

**请求体**:
```json
{
  "title": "请假申请",
  "approval_type": "leave",
  "content": "因家中有事，需请假3天",
  "flows": [
    { "approver_id": 2 },
    { "approver_id": 3 }
  ]
}
```

#### 6.5 审批操作

- **URL**: `POST /api/approvals/:id/approve`
- **认证**: 需要

**请求体**:
```json
{
  "status": "approved",
  "comment": "同意"
}
```

#### 6.6 取消审批

- **URL**: `POST /api/approvals/:id/cancel`
- **认证**: 需要

---

### 7. 系统设置模块 `/api/settings`

#### 7.1 获取系统设置

- **URL**: `GET /api/settings/system`
- **认证**: 需要

#### 7.2 更新系统设置

- **URL**: `PUT /api/settings/system`
- **认证**: 需要
- **权限**: admin

**请求体**:
```json
{
  "system_name": "员工管理系统",
  "language": "zh-CN",
  "timezone": "Asia/Shanghai",
  "email_notification": true
}
```

#### 7.3 获取部门列表

- **URL**: `GET /api/settings/departments`
- **认证**: 需要

#### 7.4 创建部门

- **URL**: `POST /api/settings/departments`
- **认证**: 需要
- **权限**: admin

#### 7.5 更新部门

- **URL**: `PUT /api/settings/departments/:id`
- **认证**: 需要
- **权限**: admin

#### 7.6 删除部门

- **URL**: `DELETE /api/settings/departments/:id`
- **认证**: 需要
- **权限**: admin

---

## 前端对接示例

### Vue 3 + Axios 配置

```javascript
// src/api/axios.js
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 10000
})

// 请求拦截器 - 添加 Token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截器 - 处理错误
api.interceptors.response.use(
  response => response.data,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error.response?.data || error)
  }
)

export default api
```

### 登录请求示例

```javascript
import api from '@/api/axios'

export async function login(username, password) {
  const response = await api.post('/auth/login', { username, password })
  if (response.success) {
    localStorage.setItem('token', response.data.token)
    return response.data
  }
}

export async function getEmployees(page = 1, search = '') {
  return api.get('/employees', {
    params: { page, search }
  })
}

export async function checkIn(employeeId) {
  return api.post('/attendance/check-in', { employee_id: employeeId })
}
```

---

## 常见问题

### Q1: 数据库连接失败

检查 `.env` 文件中的数据库配置是否正确：

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hr_management_system
```

### Q2: JWT Token 过期

默认 Token 有效期为 7 天，可在 `.env` 中修改：

```env
JWT_EXPIRES_IN=7d
```

### Q3: 跨域问题

确保 `.env` 中的 `FRONTEND_URL` 与前端地址一致：

```env
FRONTEND_URL=http://localhost:5173
```

### Q4: 默认管理员账户

执行 `schema.sql` 后会创建默认管理员：

- 用户名: `admin`
- 密码: `admin123` (需使用 bcrypt 生成正确哈希后替换)

**生成密码哈希**:
```javascript
const bcrypt = require('bcryptjs')
console.log(bcrypt.hashSync('admin123', 10))
```

将生成的哈希值更新到数据库中：
```sql
UPDATE users SET password = '生成的哈希值' WHERE username = 'admin';
```

---

## 部署指南

### 生产环境部署

1. 设置生产环境变量：
```env
NODE_ENV=production
JWT_SECRET=<强随机字符串>
DB_PASSWORD=<数据库密码>
```

2. 安装依赖并启动：
```bash
npm install --production
npm start
```

3. 使用 PM2 进程管理：
```bash
npm install -g pm2
pm2 start src/app.js --name hr-system
pm2 save
pm2 startup
```

4. 配置 Nginx 反向代理：
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 许可证

MIT License
