# 🏫 School Management System — Implementation Plan

> **Tech Stack:** React + TypeScript + Tailwind CSS | Node.js + Express | PostgreSQL | JWT + bcrypt | Socket.io

---

## Architecture Overview

```mermaid
graph TB
    subgraph Frontend["Frontend (React + TypeScript + Tailwind)"]
        A[Auth Pages] --> B[Role Router]
        B --> C[Admin Dashboard]
        B --> D[Teacher Portal]
        B --> E[Student Portal]
        B --> F[Parent Portal]
    end

    subgraph Backend["Backend (Node.js + Express)"]
        G[REST API] --> H[Auth Middleware]
        H --> I[Route Controllers]
        I --> J[Service Layer]
        J --> K[Data Access Layer]
        L[Socket.io Server] --> M[Real-time Events]
    end

    subgraph Database["PostgreSQL"]
        N[(Users & Roles)]
        O[(Students & Academics)]
        P[(Courses & Timetable)]
        Q[(Finances)]
        R[(Communications)]
    end

    Frontend -->|HTTPS| Backend
    Frontend -->|WSS| L
    K --> Database
```

---

## Phase 1: Foundation & Authentication ⚡
**Priority: CRITICAL | Timeline: Week 1-2**

### Deliverables
| # | Feature | Details |
|---|---------|---------|
| 1 | Project scaffolding | Vite + React + TS frontend, Express + TS backend, PostgreSQL schema |
| 2 | User registration & login | Email/password with JWT (24h access + 7d refresh tokens) |
| 3 | Role-based access control | Admin, Teacher, Student, Parent, Accountant roles |
| 4 | Password reset flow | Email-based verification with token expiry |
| 5 | Two-factor authentication | TOTP-based 2FA (optional per user) |
| 6 | UI shell | Sidebar navigation, header, responsive layout |

### Database Schema (Core)
```sql
-- Users & Authentication
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin','teacher','student','parent','accountant') NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT true,
    two_fa_secret VARCHAR(255),
    two_fa_enabled BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(512) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id UUID,
    details JSONB,
    ip_address INET,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### API Endpoints
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/refresh
POST   /api/auth/logout
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
POST   /api/auth/enable-2fa
POST   /api/auth/verify-2fa
GET    /api/auth/me
```

### Frontend Pages
- `/login` — Login form with 2FA support
- `/register` — Registration with role selection (admin-invite flow)
- `/forgot-password` — Password reset request
- `/dashboard` — Role-based dashboard redirect

---

## Phase 2: Student Management 👨‍🎓
**Priority: CRITICAL | Timeline: Week 3-4**

### Deliverables
| # | Feature | Details |
|---|---------|---------|
| 1 | Student enrollment | Registration form with document uploads |
| 2 | Student profiles | Bio data, guardians, medical info, photos |
| 3 | Class/department assignment | Grade levels, sections, streams |
| 4 | Attendance tracking | Daily/period-based with real-time updates |
| 5 | Bulk import | CSV/Excel upload for mass enrollment |
| 6 | Student search | Instant search across all student data |

### Database Schema
```sql
CREATE TABLE students (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    admission_number VARCHAR(50) UNIQUE NOT NULL,
    date_of_birth DATE,
    gender ENUM('male','female','other'),
    address TEXT,
    city VARCHAR(100),
    region VARCHAR(100),
    nationality VARCHAR(100) DEFAULT 'Ghanaian',
    blood_group VARCHAR(5),
    medical_conditions TEXT,
    emergency_contact_name VARCHAR(200),
    emergency_contact_phone VARCHAR(20),
    admission_date DATE DEFAULT CURRENT_DATE,
    current_class_id UUID REFERENCES classes(id),
    status ENUM('active','graduated','transferred','suspended','expelled') DEFAULT 'active',
    documents JSONB, -- uploaded file references
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE guardians (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id), -- links to parent login
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    relationship ENUM('father','mother','guardian','other'),
    occupation VARCHAR(200),
    is_primary BOOLEAN DEFAULT false
);

CREATE TABLE classes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL, -- e.g., "JHS 2A"
    grade_level INTEGER,
    section VARCHAR(10),
    academic_year VARCHAR(20),
    class_teacher_id UUID REFERENCES users(id),
    capacity INTEGER DEFAULT 40
);

CREATE TABLE attendance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID REFERENCES students(id),
    class_id UUID REFERENCES classes(id),
    date DATE NOT NULL,
    status ENUM('present','absent','late','excused') NOT NULL,
    period VARCHAR(20), -- optional: for period-based tracking
    marked_by UUID REFERENCES users(id),
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(student_id, date, period)
);
```

### API Endpoints
```
GET    /api/students              -- List (paginated, searchable)
POST   /api/students              -- Create
GET    /api/students/:id          -- Get profile
PUT    /api/students/:id          -- Update
DELETE /api/students/:id          -- Soft delete
POST   /api/students/bulk-import  -- CSV/Excel import
GET    /api/students/:id/attendance
POST   /api/attendance            -- Mark attendance
GET    /api/attendance/report     -- Attendance analytics
GET    /api/classes               -- List classes
POST   /api/classes               -- Create class
```

### Frontend Pages
- `/admin/students` — Student directory with search & filters
- `/admin/students/new` — Enrollment form
- `/admin/students/:id` — Full student profile (tabbed: bio, grades, attendance, fees)
- `/teacher/attendance` — Attendance marking interface (class selector + checklist)
- `/admin/classes` — Class management

---

## Phase 3: Academic Management 📚
**Priority: HIGH | Timeline: Week 5-7**

### Deliverables
| # | Feature | Details |
|---|---------|---------|
| 1 | Subject & curriculum | Subject creation, assignment to classes |
| 2 | Assignments & exams | Create, distribute, collect, grade |
| 3 | Gradebook | Teacher-facing grade entry with formulas |
| 4 | GPA/aggregate engine | Configurable grading scales (%, GPA, A-F) |
| 5 | Report cards | Auto-generated with PDF export |
| 6 | Result publishing | Controlled release to students/parents |
| 7 | Transcript generation | Cumulative academic record PDF |

### Database Schema
```sql
CREATE TABLE subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    code VARCHAR(20) UNIQUE,
    department VARCHAR(100),
    credit_hours DECIMAL(3,1) DEFAULT 1.0
);

CREATE TABLE class_subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    class_id UUID REFERENCES classes(id),
    subject_id UUID REFERENCES subjects(id),
    teacher_id UUID REFERENCES users(id),
    UNIQUE(class_id, subject_id)
);

CREATE TABLE grading_scales (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100), -- e.g., "SHS Grading", "JHS Grading"
    type ENUM('percentage','gpa','letter') DEFAULT 'percentage',
    ranges JSONB, -- [{min:80, max:100, grade:"A1", gpa:4.0, remark:"Excellent"}]
    is_default BOOLEAN DEFAULT false
);

CREATE TABLE assessments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    class_subject_id UUID REFERENCES class_subjects(id),
    title VARCHAR(200) NOT NULL,
    type ENUM('homework','quiz','midterm','final','project','classwork'),
    max_score DECIMAL(6,2) NOT NULL,
    weight DECIMAL(5,2) DEFAULT 100, -- percentage weight
    due_date TIMESTAMP,
    description TEXT,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE grades (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assessment_id UUID REFERENCES assessments(id),
    student_id UUID REFERENCES students(id),
    score DECIMAL(6,2),
    remarks TEXT,
    graded_by UUID REFERENCES users(id),
    graded_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(assessment_id, student_id)
);

CREATE TABLE report_cards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID REFERENCES students(id),
    academic_year VARCHAR(20),
    term ENUM('first','second','third'),
    class_id UUID REFERENCES classes(id),
    overall_gpa DECIMAL(4,2),
    class_rank INTEGER,
    total_students INTEGER,
    teacher_remarks TEXT,
    principal_remarks TEXT,
    is_published BOOLEAN DEFAULT false,
    generated_at TIMESTAMP DEFAULT NOW()
);
```

### Grading Configuration
The system supports flexible grading:
- **Percentage-based:** Raw scores mapped to letter grades
- **GPA scale:** 4.0 or 5.0 point scales
- **Continuous Assessment:** Weighted class work (30%) + exam (70%) etc.
- **Custom formulas:** School-defined calculation logic

---

## Phase 4: Financial Management 💰
**Priority: HIGH | Timeline: Week 8-9**

### Deliverables
| # | Feature | Details |
|---|---------|---------|
| 1 | Fee structures | Configurable per class/term |
| 2 | Payment tracking | Record payments, partial payments |
| 3 | Receipt generation | PDF receipts with school branding |
| 4 | Outstanding balances | Dashboard for defaulters |
| 5 | Scholarship handling | Discounts/waivers per student |
| 6 | Expense tracking | School expenditure management |
| 7 | Mobile money integration | MTN MoMo, Telecel Cash APIs |

### Database Schema
```sql
CREATE TABLE fee_structures (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    academic_year VARCHAR(20),
    term ENUM('first','second','third'),
    class_id UUID REFERENCES classes(id),
    items JSONB, -- [{name:"Tuition", amount:500}, {name:"Feeding", amount:200}]
    total_amount DECIMAL(10,2),
    due_date DATE
);

CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID REFERENCES students(id),
    fee_structure_id UUID REFERENCES fee_structures(id),
    amount DECIMAL(10,2) NOT NULL,
    payment_method ENUM('cash','momo','bank_transfer','cheque'),
    transaction_ref VARCHAR(100),
    momo_provider ENUM('mtn','telecel','airteltigo'),
    momo_number VARCHAR(20),
    receipt_number VARCHAR(50) UNIQUE,
    paid_by VARCHAR(200),
    notes TEXT,
    status ENUM('pending','completed','failed','refunded') DEFAULT 'completed',
    paid_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE scholarships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID REFERENCES students(id),
    name VARCHAR(200),
    type ENUM('percentage','fixed'),
    value DECIMAL(10,2), -- percentage or fixed amount
    academic_year VARCHAR(20),
    term ENUM('first','second','third','all'),
    approved_by UUID REFERENCES users(id)
);

CREATE TABLE expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category VARCHAR(100),
    description TEXT,
    amount DECIMAL(10,2),
    payment_method ENUM('cash','momo','bank_transfer','cheque'),
    receipt_url TEXT,
    approved_by UUID REFERENCES users(id),
    expense_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP DEFAULT NOW()
);
```

---

## Phase 5: Communication & Scheduling 📅
**Priority: MEDIUM | Timeline: Week 10-11**

### Deliverables
| # | Feature | Details |
|---|---------|---------|
| 1 | Timetable management | Auto-conflict detection for teachers/rooms |
| 2 | School announcements | Broadcast to roles/classes |
| 3 | Parent notifications | SMS, email, push for attendance/grades/fees |
| 4 | Teacher-parent messaging | In-app messaging channel |
| 5 | Exam timetable | Separate exam scheduling |
| 6 | Real-time notifications | Socket.io push for live updates |

### Database Schema
```sql
CREATE TABLE timetable_slots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    class_id UUID REFERENCES classes(id),
    subject_id UUID REFERENCES subjects(id),
    teacher_id UUID REFERENCES users(id),
    room VARCHAR(50),
    day_of_week ENUM('monday','tuesday','wednesday','thursday','friday'),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    academic_year VARCHAR(20),
    -- Constraint: no teacher double-booking
    UNIQUE(teacher_id, day_of_week, start_time, academic_year)
);

CREATE TABLE announcements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(300) NOT NULL,
    content TEXT NOT NULL,
    author_id UUID REFERENCES users(id),
    target_roles TEXT[], -- e.g., ['student','parent']
    target_classes UUID[], -- specific classes, null = all
    is_pinned BOOLEAN DEFAULT false,
    expires_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID REFERENCES users(id),
    receiver_id UUID REFERENCES users(id),
    subject VARCHAR(300),
    content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    type ENUM('attendance','grade','fee','announcement','message','deadline'),
    title VARCHAR(300),
    content TEXT,
    link VARCHAR(500),
    is_read BOOLEAN DEFAULT false,
    channels TEXT[], -- ['push','sms','email','whatsapp']
    created_at TIMESTAMP DEFAULT NOW()
);
```

---

## Phase 6: Analytics & Reporting 📊
**Priority: MEDIUM | Timeline: Week 12**

### Deliverables
| # | Feature | Details |
|---|---------|---------|
| 1 | Admin dashboard | KPI cards, enrollment trends, financial summary |
| 2 | Attendance analytics | Trends, chronic absentees, class comparisons |
| 3 | Academic reports | Top performers, subject analysis, pass rates |
| 4 | Financial reports | Revenue, expenses, defaulters, projections |
| 5 | Teacher performance | Class averages, attendance marking consistency |
| 6 | Data export | Excel/PDF export for all reports |

---

## Directory Structure (Final)

```
school-management-system/
├── client/                          # React + TypeScript + Tailwind
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                  # Button, Input, Card, Modal, Table, Badge
│   │   │   ├── layout/             # Sidebar, Header, MainContent, RoleGuard
│   │   │   ├── forms/              # FormField, SearchBar, FileUpload
│   │   │   └── charts/            # BarChart, LineChart, PieChart, KPICard
│   │   ├── pages/
│   │   │   ├── auth/               # Login, Register, ForgotPassword
│   │   │   ├── admin/              # Dashboard, Users, Settings
│   │   │   ├── students/           # Directory, Profile, Enrollment
│   │   │   ├── academics/          # Subjects, Gradebook, ReportCards
│   │   │   ├── teachers/           # Directory, Schedule, GradeEntry
│   │   │   ├── finance/            # Fees, Payments, Receipts, Expenses
│   │   │   ├── communication/      # Announcements, Messages
│   │   │   ├── timetable/          # Schedule, ExamTimetable
│   │   │   └── parent/             # ChildDashboard, Fees, Messages
│   │   ├── hooks/                   # useAuth, useStudents, useAttendance, etc.
│   │   ├── services/               # API client, socket client
│   │   ├── store/                   # Zustand state management
│   │   ├── types/                   # TypeScript interfaces
│   │   ├── utils/                   # Helpers, formatters, validators
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── package.json
├── server/                          # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── config/                  # Database, JWT, email, SMS configs
│   │   ├── middleware/              # auth, rbac, validation, error handler
│   │   ├── routes/                  # Route definitions
│   │   ├── controllers/            # Request handlers
│   │   ├── services/               # Business logic
│   │   ├── models/                  # Database queries/ORM
│   │   ├── utils/                   # PDF generator, CSV parser, etc.
│   │   ├── sockets/                # Socket.io event handlers
│   │   ├── jobs/                    # Background jobs (emails, backups)
│   │   └── app.ts
│   ├── prisma/                      # Prisma ORM schema
│   │   └── schema.prisma
│   ├── tsconfig.json
│   └── package.json
├── docker-compose.yml               # PostgreSQL + Redis + App
├── .env.example
└── README.md
```

---

## Build Priority Order

> [!IMPORTANT]
> We will build **simple, reliable, and fast first** — avoiding feature bloat.

```mermaid
gantt
    title Build Priority
    dateFormat  YYYY-MM-DD
    section Phase 1
    Auth & RBAC           :p1, 2026-05-15, 14d
    section Phase 2
    Student Profiles      :p2, after p1, 7d
    Attendance            :p3, after p2, 7d
    section Phase 3
    Exams & Grading       :p4, after p3, 10d
    Report Cards          :p5, after p4, 4d
    section Phase 4
    Fees & Receipts       :p6, after p5, 10d
    section Phase 5
    Parent Portal         :p7, after p6, 7d
    Timetable             :p8, after p7, 7d
    section Phase 6
    Analytics             :p9, after p8, 7d
```

---

## Key Design Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| ORM | Prisma | Type-safe queries, auto migrations, great DX with TypeScript |
| State Management | Zustand | Lightweight, simple API, no boilerplate |
| Forms | React Hook Form + Zod | Performant forms with schema validation |
| Charts | Recharts | React-native charts, simple API |
| PDF Generation | @react-pdf/renderer (client) + PDFKit (server) | Report cards & receipts |
| File Upload | Multer + Cloudinary/S3 | Scalable file storage |
| Email | Nodemailer + SendGrid | Reliable email delivery |
| SMS | Hubtel / Arkesel API | Ghana-focused SMS providers |
| CSS Framework | Tailwind CSS v4 | Utility-first, rapid UI development |
| Realtime | Socket.io | Bi-directional, event-driven communication |

---

## Questions Before We Start

> [!NOTE]
> Please review and confirm:

1. **Should we start with Phase 1 (Auth + UI Shell)?** This gives us the foundation for everything else.
2. **Tailwind CSS version preference?** v3 (stable) or v4 (latest)?
3. **Database hosting?** Local PostgreSQL via Docker, or do you have a cloud instance?
4. **Ghana-specific customizations?** Should we default to GES (Ghana Education Service) grading scales?
5. **Deployment target?** Vercel + Railway? AWS? Self-hosted?
6. **Do you want Google OAuth** in Phase 1, or defer to later?
