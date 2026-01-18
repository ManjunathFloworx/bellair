export type UserRole = 'admin' | 'hr' | 'employee';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  departmentId?: string;
  rfidTag?: string;
  avatar?: string;
  employeeId?: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  location: string;
  managerId?: string;
  employeeCount: number;
  hardwareDeviceId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  role: UserRole;
  departmentId: string;
  department: string;
  rfidTag?: string;
  phoneNumber: string;
  position: string;
  joinDate: Date;
  avatar?: string;
  status: 'active' | 'inactive';
}

export interface HardwareDevice {
  id: string;
  deviceId: string;
  deviceName: string;
  deviceType: 'rfid-reader' | 'biometric' | 'card-reader';
  departmentId?: string;
  department?: string;
  location: string;
  status: 'active' | 'inactive' | 'maintenance';
  lastSync?: Date;
  assignedDate?: Date;
}

export interface RFIDTag {
  id: string;
  tagId: string;
  tagNumber: string;
  employeeId?: string;
  employeeName?: string;
  status: 'assigned' | 'available' | 'lost' | 'damaged';
  assignedDate?: Date;
  expiryDate?: Date;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: Date;
  swipeIn?: Date;
  swipeOut?: Date;
  workingHours?: number;
  status: 'present' | 'absent' | 'half-day' | 'late';
  department: string;
}

export interface AbsentRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  leaveType: 'sick' | 'casual' | 'paid' | 'unpaid';
  startDate: Date;
  endDate: Date;
  totalDays: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedDate: Date;
  reviewedBy?: string;
  reviewedDate?: Date;
  reviewComment?: string;
}

export interface LeaveBalance {
  employeeId: string;
  sickLeaves: {
    total: number;
    used: number;
    remaining: number;
  };
  casualLeaves: {
    total: number;
    used: number;
    remaining: number;
  };
  paidLeaves: {
    total: number;
    used: number;
    remaining: number;
  };
}

export interface OvertimeRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: Date;
  regularHours: number;
  overtimeHours: number;
  totalHours: number;
  status: 'pending' | 'approved';
}

export interface CompanyProfile {
  id: string;
  name: string;
  logo?: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  website?: string;
  industry: string;
  employeeCount: number;
  activePlan: boolean;
  planName?: string;
  planExpiryDate?: Date;
}

export interface DashboardStats {
  totalEmployees: number;
  totalDepartments: number;
  presentToday: number;
  absentToday: number;
  pendingRequests?: number;
  activeDevices?: number;
  assignedRFIDs?: number;
}
