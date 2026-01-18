import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';

// Auth Pages
import { Login } from './pages/auth/Login';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { Departments } from './pages/admin/Departments';
import { Employees } from './pages/admin/Employees';
import { Devices } from './pages/admin/Devices';
import { RFIDTags } from './pages/admin/RFIDTags';
import { CompanyProfile } from './pages/admin/CompanyProfile';

// Admin Report Pages
import { AttendanceReport as AdminAttendanceReport } from './pages/admin/reports/AttendanceReport';
import { AbsentReport as AdminAbsentReport } from './pages/admin/reports/AbsentReport';
import { OvertimeReport as AdminOvertimeReport } from './pages/admin/reports/OvertimeReport';
import { LeaveReport as AdminLeaveReport } from './pages/admin/reports/LeaveReport';

// HR Pages
import { HRDashboard } from './pages/hr/HRDashboard';
import { AbsentRequests } from './pages/hr/AbsentRequests';
import { EmployeeWorkingTimes } from './pages/hr/EmployeeWorkingTimes';

// HR Report Pages
import { AttendanceReport as HRAttendanceReport } from './pages/hr/reports/AttendanceReport';
import { AbsentReport as HRAbsentReport } from './pages/hr/reports/AbsentReport';
import { OvertimeReport as HROvertimeReport } from './pages/hr/reports/OvertimeReport';
import { LeaveReport as HRLeaveReport } from './pages/hr/reports/LeaveReport';

// Employee Pages
import { EmployeeDashboard } from './pages/employee/EmployeeDashboard';
import { WorkingTimes } from './pages/employee/WorkingTimes';
import { AbsentRequestsEmployee } from './pages/employee/AbsentRequestsEmployee';

// Employee Report Pages
import { AttendanceReport as EmpAttendanceReport } from './pages/employee/reports/AttendanceReport';
import { AbsentReport as EmpAbsentReport } from './pages/employee/reports/AbsentReport';
import { OvertimeReport as EmpOvertimeReport } from './pages/employee/reports/OvertimeReport';
import { LeaveReport as EmpLeaveReport } from './pages/employee/reports/LeaveReport';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/departments"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Departments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/employees"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Employees />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/devices"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Devices />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/rfid-tags"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <RFIDTags />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/company-profile"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <CompanyProfile />
              </ProtectedRoute>
            }
          />
          {/* Admin Report Routes */}
          <Route
            path="/admin/reports/attendance"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminAttendanceReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports/absent"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminAbsentReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports/overtime"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminOvertimeReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports/leave"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminLeaveReport />
              </ProtectedRoute>
            }
          />

          {/* HR Routes */}
          <Route
            path="/hr"
            element={
              <ProtectedRoute allowedRoles={['hr']}>
                <HRDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hr/leave-requests"
            element={
              <ProtectedRoute allowedRoles={['hr']}>
                <AbsentRequests />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hr/working-times"
            element={
              <ProtectedRoute allowedRoles={['hr']}>
                <EmployeeWorkingTimes />
              </ProtectedRoute>
            }
          />
          {/* HR Report Routes */}
          <Route
            path="/hr/reports/attendance"
            element={
              <ProtectedRoute allowedRoles={['hr']}>
                <HRAttendanceReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hr/reports/absent"
            element={
              <ProtectedRoute allowedRoles={['hr']}>
                <HRAbsentReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hr/reports/leave"
            element={
              <ProtectedRoute allowedRoles={['hr']}>
                <HRLeaveReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hr/reports/overtime"
            element={
              <ProtectedRoute allowedRoles={['hr']}>
                <HROvertimeReport />
              </ProtectedRoute>
            }
          />

          {/* Employee Routes */}
          <Route
            path="/employee"
            element={
              <ProtectedRoute allowedRoles={['employee']}>
                <EmployeeDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/working-times"
            element={
              <ProtectedRoute allowedRoles={['employee']}>
                <WorkingTimes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/leave-requests"
            element={
              <ProtectedRoute allowedRoles={['employee']}>
                <AbsentRequestsEmployee />
              </ProtectedRoute>
            }
          />
          {/* Employee Report Routes */}
          <Route
            path="/employee/reports/attendance"
            element={
              <ProtectedRoute allowedRoles={['employee']}>
                <EmpAttendanceReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/reports/absent"
            element={
              <ProtectedRoute allowedRoles={['employee']}>
                <EmpAbsentReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/reports/leave"
            element={
              <ProtectedRoute allowedRoles={['employee']}>
                <EmpLeaveReport />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/reports/overtime"
            element={
              <ProtectedRoute allowedRoles={['employee']}>
                <EmpOvertimeReport />
              </ProtectedRoute>
            }
          />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
