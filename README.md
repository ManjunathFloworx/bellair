# BELLAIR Attendance Management System - Phase 1 MVP

A modern, professional attendance management system built with React, TypeScript, and Tailwind CSS.

## Features

### Company Admin
- **Dashboard**: Overview of organization metrics, attendance, and department stats
- **Department Management**: Create and manage departments with locations
- **Employee Management**: Add, edit, and assign employees to departments with role management
- **Hardware Devices**: Manage RFID readers, biometric scanners, and card readers
- **RFID Tag Management**: Assign and track RFID tags to employees
- **Reports & Export**: View and export attendance reports
- **Company Profile**: Manage company information and subscription

### HR Manager
- **Dashboard**: Employee attendance overview and pending requests
- **Absent Request Management**: Review, approve, or reject employee leave requests
- **Employee Working Times**: Monitor employee attendance and working hours
- **Reports**: Generate and export attendance and leave reports

### Employee
- **Dashboard**: Personal attendance overview and leave balance
- **Working Times**: View daily, weekly, and monthly attendance records
- **Leave Requests**: Create and manage leave applications
- **Leave Balance**: Track available sick, casual, and paid leaves
- **Overtime**: View overtime hours and compensation details

## Tech Stack

- **React 19.2.0**: Modern UI library
- **TypeScript**: Type-safe development
- **Tailwind CSS 4.1**: Utility-first styling
- **React Router DOM**: Client-side routing
- **Lucide React**: Beautiful icons
- **date-fns**: Date formatting and manipulation
- **Vite**: Fast build tool and dev server

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd bellair_mvp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## Demo Accounts

The application includes mock authentication for prototype purposes. Use any of these accounts:

### Admin Account
- **Email**: admin@bellair.com
- **Password**: any password
- **Access**: Full system administration

### HR Manager Account
- **Email**: hr@bellair.com
- **Password**: any password
- **Access**: Employee management and leave approvals

### Employee Account
- **Email**: employee@bellair.com
- **Password**: any password
- **Access**: Personal attendance and leave management

## Project Structure

```
bellair_mvp/
├── src/
│   ├── components/
│   │   ├── layout/          # Layout components (Sidebar, Header, DashboardLayout)
│   │   ├── ui/              # Reusable UI components
│   │   └── ProtectedRoute.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx  # Authentication context
│   ├── data/
│   │   └── mockData.ts      # Mock data for prototype
│   ├── pages/
│   │   ├── admin/           # Admin pages
│   │   ├── hr/              # HR Manager pages
│   │   ├── employee/        # Employee pages
│   │   └── auth/            # Login page
│   ├── types/
│   │   └── index.ts         # TypeScript type definitions
│   ├── App.tsx              # Main app with routing
│   ├── main.tsx             # App entry point
│   └── index.css            # Global styles
├── package.json
└── README.md
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Overview

### Authentication & Authorization
- Role-based access control (Admin, HR, Employee)
- Protected routes with automatic redirects
- Persistent login sessions

### UI Components
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Professional Styling**: Clean, modern interface with Tailwind CSS
- **Interactive Elements**: Modals, tables, forms, and cards
- **Data Visualization**: Stats cards and progress indicators

### Data Management
- Mock data for all entities (employees, departments, attendance, etc.)
- CRUD operations UI (Create, Read, Update, Delete)
- Export functionality for reports
- Date filtering and range selection

## Next Steps (Future Phases)

- Backend API integration
- Real database connection
- Real-time RFID/biometric device integration
- Advanced reporting and analytics
- Email notifications
- Mobile app version
- Multi-tenant architecture
- Payment gateway integration

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - Bellair Technologies

## Support

For support and questions, contact: support@bellair.com
