# ⚡ ShiftWizard - Svelte 5 Employee Scheduling System

A modern, full-stack employee scheduling application built with **SvelteKit**, **Svelte 5**, **Drizzle ORM**, and **PostgreSQL**. This is a complete recreation of the Roster86/ShiftWizard project using cutting-edge Svelte technology.

## 🚀 Features

### Core Functionality
- **📊 Dashboard** - Real-time metrics, recent schedules, and upcoming shifts overview
- **👥 Employee Management** - Complete CRUD operations with role-based access
- **📅 Smart Scheduling** - Create and manage work schedules with calendar view
- **📋 Shift Templates** - Reusable shift patterns for faster scheduling
- **⏰ Shift Management** - Assign employees, track hours, and calculate costs

### Technical Highlights
- ✨ **Svelte 5 Runes** - Uses `$state`, `$derived`, and `$effect` for reactive state management
- 🎨 **Premium UI** - Glass-morphism design with smooth transitions and animations
- 🗄️ **PostgreSQL** - Enterprise-grade database with Drizzle ORM
- 🔒 **Authentication** - Session-based auth with secure cookie handling
- 📱 **Responsive** - Mobile-first design that works on all devices
- 🎯 **Type-Safe** - Full TypeScript support throughout

## 🏗️ Architecture

```
sveltebelt/
├── src/
│   ├── routes/
│   │   ├── api/                    # REST API endpoints
│   │   │   ├── employees/          # Employee CRUD
│   │   │   ├── schedules/          # Schedule management
│   │   │   ├── shifts/             # Shift operations
│   │   │   └── shift-templates/    # Template CRUD
│   │   ├── dashboard/              # Dashboard page
│   │   ├── employees/              # Employee management UI
│   │   ├── scheduling/             # Scheduling interface
│   │   └── templates/              # Template management
│   ├── lib/
│   │   ├── components/             # Reusable UI components
│   │   │   └── Navigation.svelte
│   │   └── server/
│   │       ├── auth.ts             # Authentication utilities
│   │       └── db/
│   │           ├── index.ts        # Database connection
│   │           └── schema.ts       # Drizzle schema definitions
│   └── app.html
├── drizzle.config.ts               # Drizzle configuration
├── package.json
└── README.md
```

## 📊 Database Schema

The application uses a comprehensive multi-tenant schema:

- **Organizations** - Multi-tenant root with settings
- **Users/Employees** - Employee profiles with roles, skills, availability
- **Locations** - Multi-location support
- **Schedules** - Period-based schedules with status tracking
- **Shifts** - Individual shift assignments with time tracking
- **Shift Templates** - Reusable shift patterns
- **Time Off Requests** - Employee time-off management
- **Shift Swap Requests** - Employee shift trading

### Key Enums
- `user_role`: super_admin, owner, admin, manager, employee
- `schedule_status`: draft, published, in_progress, completed, cancelled
- `shift_status`: draft, published, in_progress, completed, cancelled

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+
- PostgreSQL database
- npm or pnpm

### 1. Clone and Install

```bash
cd sveltebelt
npm install
```

### 2. Configure Environment

Update `.env` with your database credentials:

```env
DATABASE_URL="postgres://user:password@host:port/database"
```

### 3. Initialize Database

```bash
# Generate migration
npm run db:generate

# Push schema to database
npm run db:push

# (Optional) Open Drizzle Studio to view/edit data
npm run db:studio
```

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173/dashboard` to see the app!

## 📖 Usage Guide

### Creating a Schedule

1. Navigate to **Scheduling** page
2. Click **"+ New Schedule"**
3. Enter schedule name, start date, and end date
4. Click **"Create Schedule"**

### Adding Shifts

1. Select an active schedule
2. Click **"+ Add Shift"** on a specific date
3. Choose:
   - Employee (or leave unassigned)
   - Shift template (or enter custom times)
   - Break duration
4. Click **"Add Shift"**

### Managing Employees

1. Go to **Employees** page
2. Click **"+ Add Employee"**
3. Fill in employee details:
   - Full Name, Email, Username
   - Role (Employee, Manager, Admin)
   - Department, Position
   - Hourly Rate, Max Hours/Week
4. Click **"Add Employee"**

### Creating Shift Templates

1. Visit **Templates** page
2. Click **"+ New Template"**
3. Configure:
   - Template name and description
   - Start/End times
   - Break duration
   - Staff requirements (min/max)
   - Color theme
4. Click **"Create Template"**

## 🎯 API Endpoints

### Employees
- `GET /api/employees?organizationId=xxx` - List employees
- `POST /api/employees` - Create employee
- `GET /api/employees/[id]` - Get employee details
- `PATCH /api/employees/[id]` - Update employee
- `DELETE /api/employees/[id]` - Deactivate employee

### Schedules
- `GET /api/schedules?organizationId=xxx` - List schedules
- `POST /api/schedules` - Create schedule
- `GET /api/schedules/[id]` - Get schedule with shifts
- `PATCH /api/schedules/[id]` - Update schedule
- `DELETE /api/schedules/[id]` - Delete schedule

### Shifts
- `GET /api/shifts?organizationId=xxx&scheduleId=xxx` - List shifts
- `POST /api/shifts` - Create shift

### Shift Templates
- `GET /api/shift-templates?organizationId=xxx` - List templates
- `POST /api/shift-templates` - Create template

## 🔥 Svelte 5 Features Used

### Runes
```svelte
// Reactive state
let employees = $state<any[]>([]);

// Derived/computed values
const filteredEmployees = $derived(() => {
  return employees.filter(e => e.isActive);
});

// Effects (side effects)
$effect(() => {
  console.log('Employees changed:', employees.length);
});
```

### Benefits over React
- No dependency arrays
- Automatic reactivity tracking
- Simpler syntax
- Better performance
- Smaller bundle sizes

## 🎨 Design System

### Color Palette
- **Primary**: Blue to Purple gradients
- **Status Colors**:
  - Draft: Blue
  - Published: Green
  - In Progress: Yellow
  - Completed: Emerald
  - Cancelled: Red

### UI Patterns
- Glass-morphism cards with backdrop blur
- Smooth transitions using Svelte's built-in `fade`, `fly`, `slide`
- Gradient backgrounds for visual hierarchy
- Rounded corners and shadow depth

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Deploy to Vercel/Netlify

The app is configured with `@sveltejs/adapter-auto` which automatically detects the deployment platform.

```bash
# Push to GitHub
git push origin main

# Deploy via Vercel/Netlify dashboard
```

### Environment Variables

Make sure to set `DATABASE_URL` in your deployment platform's environment variables.

## 📝 Development Notes

### Multi-Tenancy
The schema supports multi-tenant architecture via `organizationId`. Currently, demo mode uses `org-demo-123`. In production, this would come from authenticated user sessions.

### Authentication
Basic session auth is implemented in `src/lib/server/auth.ts`. For production, enhance with:
- Password hashing (Argon2)
- Email verification
- Password reset flows
- 2FA support

### Future Enhancements
- [ ] Drag-and-drop shift assignment
- [ ] Real-time updates via WebSockets
- [ ] AI-powered scheduling suggestions
- [ ] Export schedules to PDF/Excel
- [ ] Mobile app (Svelte Native)
- [ ] Push notifications
- [ ] Time-off request workflows
- [ ] Shift swap approvals
- [ ] Payroll integration

## 🤝 Contributing

This is a demo/learning project. Feel free to:
- Fork and modify
- Submit issues
- Propose features
- Share improvements

## 📄 License

MIT License - feel free to use this project however you'd like!

## 🙏 Credits

Inspired by the original Roster86/ShiftWizard React application, rebuilt from the ground up with modern Svelte 5 architecture.

---

Built with ❤️ using SvelteKit, Svelte 5, Drizzle ORM, PostgreSQL, and TailwindCSS.
