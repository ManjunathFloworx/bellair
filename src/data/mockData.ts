import type {
  User,
  Department,
  Employee,
  HardwareDevice,
  RFIDTag,
  AttendanceRecord,
  AbsentRequest,
  LeaveBalance,
  OvertimeRecord,
  CompanyProfile,
} from '../types';

export const mockCompanyProfile: CompanyProfile = {
  id: '1',
  name: 'Bellair Technologies',
  email: 'contact@bellair.com',
  phone: '+1 234 567 8900',
  address: '123 Business Street',
  city: 'San Francisco',
  state: 'California',
  country: 'USA',
  zipCode: '94102',
  website: 'https://bellair.com',
  industry: 'Technology',
  employeeCount: 150,
  activePlan: true,
  planName: 'Enterprise',
  planExpiryDate: new Date('2026-12-31'),
};

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@bellair.com',
    name: 'John Admin',
    role: 'admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  },
  {
    id: '2',
    email: 'hr@bellair.com',
    name: 'Sarah HR',
    role: 'hr',
    departmentId: '1',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    id: '3',
    email: 'employee@bellair.com',
    name: 'Mike Employee',
    role: 'employee',
    departmentId: '2',
    rfidTag: 'RFID001',
    employeeId: 'EMP001',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
  },
];

export const mockDepartments: Department[] = [
  { id: '1', name: 'Human Resources', description: 'Manages employee relations and recruitment', location: 'Building A, Floor 2', managerId: '2', employeeCount: 12, hardwareDeviceId: 'DEV002', createdAt: new Date('2024-01-15'), updatedAt: new Date('2025-01-10') },
  { id: '2', name: 'Engineering', description: 'Software development and IT infrastructure', location: 'Building B, Floor 3-4', managerId: '5', employeeCount: 45, hardwareDeviceId: 'DEV001', createdAt: new Date('2024-01-15'), updatedAt: new Date('2025-01-10') },
  { id: '3', name: 'Sales & Marketing', description: 'Business development and customer acquisition', location: 'Building A, Floor 1', managerId: '8', employeeCount: 28, hardwareDeviceId: 'DEV003', createdAt: new Date('2024-02-01'), updatedAt: new Date('2025-01-10') },
  { id: '4', name: 'Finance', description: 'Financial planning and accounting', location: 'Building A, Floor 3', managerId: '12', employeeCount: 15, hardwareDeviceId: 'DEV005', createdAt: new Date('2024-01-15'), updatedAt: new Date('2025-01-10') },
  { id: '5', name: 'Operations', description: 'Day-to-day business operations', location: 'Building C, Floor 1', managerId: '15', employeeCount: 20, hardwareDeviceId: 'DEV006', createdAt: new Date('2024-03-01'), updatedAt: new Date('2025-01-10') },
  { id: '6', name: 'Customer Support', description: 'Customer service and support', location: 'Building A, Floor 4', managerId: '18', employeeCount: 35, hardwareDeviceId: 'DEV007', createdAt: new Date('2024-02-15'), updatedAt: new Date('2025-01-10') },
  { id: '7', name: 'Legal', description: 'Legal affairs and compliance', location: 'Building A, Floor 5', managerId: '21', employeeCount: 8, hardwareDeviceId: 'DEV008', createdAt: new Date('2024-01-20'), updatedAt: new Date('2025-01-10') },
  { id: '8', name: 'Research & Development', description: 'Innovation and product research', location: 'Building D, Floor 1-2', managerId: '24', employeeCount: 22, hardwareDeviceId: 'DEV009', createdAt: new Date('2024-04-01'), updatedAt: new Date('2025-01-10') },
  { id: '9', name: 'Quality Assurance', description: 'Product quality and testing', location: 'Building B, Floor 2', managerId: '27', employeeCount: 18, hardwareDeviceId: 'DEV010', createdAt: new Date('2024-03-15'), updatedAt: new Date('2025-01-10') },
  { id: '10', name: 'IT Support', description: 'Internal IT support and infrastructure', location: 'Building B, Floor 1', managerId: '30', employeeCount: 10, hardwareDeviceId: 'DEV011', createdAt: new Date('2024-01-15'), updatedAt: new Date('2025-01-10') },
  { id: '11', name: 'Procurement', description: 'Purchasing and vendor management', location: 'Building C, Floor 2', managerId: '33', employeeCount: 6, hardwareDeviceId: 'DEV012', createdAt: new Date('2024-05-01'), updatedAt: new Date('2025-01-10') },
  { id: '12', name: 'Product Management', description: 'Product strategy and roadmap', location: 'Building B, Floor 5', managerId: '36', employeeCount: 12, hardwareDeviceId: 'DEV013', createdAt: new Date('2024-02-20'), updatedAt: new Date('2025-01-10') },
  { id: '13', name: 'Design', description: 'UI/UX and visual design', location: 'Building B, Floor 4', managerId: '39', employeeCount: 14, hardwareDeviceId: 'DEV014', createdAt: new Date('2024-03-10'), updatedAt: new Date('2025-01-10') },
  { id: '14', name: 'Data Analytics', description: 'Business intelligence and analytics', location: 'Building D, Floor 3', managerId: '42', employeeCount: 9, hardwareDeviceId: 'DEV015', createdAt: new Date('2024-04-15'), updatedAt: new Date('2025-01-10') },
  { id: '15', name: 'Security', description: 'Information security and compliance', location: 'Building A, Floor 6', managerId: '45', employeeCount: 7, hardwareDeviceId: 'DEV016', createdAt: new Date('2024-01-25'), updatedAt: new Date('2025-01-10') },
  { id: '16', name: 'Training', description: 'Employee training and development', location: 'Building C, Floor 3', managerId: '48', employeeCount: 5, hardwareDeviceId: 'DEV017', createdAt: new Date('2024-06-01'), updatedAt: new Date('2025-01-10') },
];

export const mockEmployees: Employee[] = [
  { id: '1', employeeId: 'EMP001', name: 'Mike Thompson', email: 'mike.thompson@bellair.com', role: 'employee', departmentId: '2', department: 'Engineering', rfidTag: 'RFID001', phoneNumber: '+1 234 567 8901', position: 'Senior Software Engineer', joinDate: new Date('2023-03-15'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike', status: 'active' },
  { id: '2', employeeId: 'EMP002', name: 'Emily Chen', email: 'emily.chen@bellair.com', role: 'employee', departmentId: '2', department: 'Engineering', rfidTag: 'RFID002', phoneNumber: '+1 234 567 8902', position: 'Frontend Developer', joinDate: new Date('2023-06-01'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily', status: 'active' },
  { id: '3', employeeId: 'EMP003', name: 'Robert Johnson', email: 'robert.j@bellair.com', role: 'employee', departmentId: '3', department: 'Sales & Marketing', rfidTag: 'RFID003', phoneNumber: '+1 234 567 8903', position: 'Sales Manager', joinDate: new Date('2022-11-20'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert', status: 'active' },
  { id: '4', employeeId: 'EMP004', name: 'Sarah Williams', email: 'sarah.w@bellair.com', role: 'hr', departmentId: '1', department: 'Human Resources', rfidTag: 'RFID004', phoneNumber: '+1 234 567 8904', position: 'HR Manager', joinDate: new Date('2022-01-10'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', status: 'active' },
  { id: '5', employeeId: 'EMP005', name: 'David Lee', email: 'david.lee@bellair.com', role: 'employee', departmentId: '4', department: 'Finance', rfidTag: 'RFID005', phoneNumber: '+1 234 567 8905', position: 'Financial Analyst', joinDate: new Date('2023-09-01'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David', status: 'active' },
  { id: '6', employeeId: 'EMP006', name: 'Jennifer Brown', email: 'jennifer.b@bellair.com', role: 'employee', departmentId: '6', department: 'Customer Support', rfidTag: 'RFID006', phoneNumber: '+1 234 567 8906', position: 'Support Lead', joinDate: new Date('2023-02-15'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer', status: 'active' },
  { id: '7', employeeId: 'EMP007', name: 'James Wilson', email: 'james.w@bellair.com', role: 'employee', departmentId: '2', department: 'Engineering', rfidTag: 'RFID007', phoneNumber: '+1 234 567 8907', position: 'Backend Developer', joinDate: new Date('2023-04-20'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James', status: 'active' },
  { id: '8', employeeId: 'EMP008', name: 'Lisa Anderson', email: 'lisa.a@bellair.com', role: 'employee', departmentId: '3', department: 'Sales & Marketing', rfidTag: 'RFID008', phoneNumber: '+1 234 567 8908', position: 'Marketing Specialist', joinDate: new Date('2023-07-10'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa', status: 'active' },
  { id: '9', employeeId: 'EMP009', name: 'Michael Davis', email: 'michael.d@bellair.com', role: 'employee', departmentId: '5', department: 'Operations', rfidTag: 'RFID009', phoneNumber: '+1 234 567 8909', position: 'Operations Manager', joinDate: new Date('2022-08-01'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael', status: 'active' },
  { id: '10', employeeId: 'EMP010', name: 'Amanda Martinez', email: 'amanda.m@bellair.com', role: 'employee', departmentId: '13', department: 'Design', rfidTag: 'RFID010', phoneNumber: '+1 234 567 8910', position: 'UI/UX Designer', joinDate: new Date('2023-05-15'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amanda', status: 'active' },
  { id: '11', employeeId: 'EMP011', name: 'Christopher Taylor', email: 'chris.t@bellair.com', role: 'employee', departmentId: '9', department: 'Quality Assurance', rfidTag: 'RFID011', phoneNumber: '+1 234 567 8911', position: 'QA Engineer', joinDate: new Date('2023-08-20'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chris', status: 'active' },
  { id: '12', employeeId: 'EMP012', name: 'Jessica Garcia', email: 'jessica.g@bellair.com', role: 'employee', departmentId: '7', department: 'Legal', rfidTag: 'RFID012', phoneNumber: '+1 234 567 8912', position: 'Legal Counsel', joinDate: new Date('2022-12-01'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica', status: 'active' },
  { id: '13', employeeId: 'EMP013', name: 'Daniel Rodriguez', email: 'daniel.r@bellair.com', role: 'employee', departmentId: '8', department: 'Research & Development', rfidTag: 'RFID013', phoneNumber: '+1 234 567 8913', position: 'Research Scientist', joinDate: new Date('2023-01-10'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel', status: 'active' },
  { id: '14', employeeId: 'EMP014', name: 'Nicole White', email: 'nicole.w@bellair.com', role: 'employee', departmentId: '10', department: 'IT Support', rfidTag: 'RFID014', phoneNumber: '+1 234 567 8914', position: 'IT Specialist', joinDate: new Date('2023-03-25'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nicole', status: 'active' },
  { id: '15', employeeId: 'EMP015', name: 'Kevin Harris', email: 'kevin.h@bellair.com', role: 'employee', departmentId: '12', department: 'Product Management', rfidTag: 'RFID015', phoneNumber: '+1 234 567 8915', position: 'Product Manager', joinDate: new Date('2022-09-15'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin', status: 'active' },
  { id: '16', employeeId: 'EMP016', name: 'Rachel Clark', email: 'rachel.c@bellair.com', role: 'employee', departmentId: '14', department: 'Data Analytics', rfidTag: 'RFID016', phoneNumber: '+1 234 567 8916', position: 'Data Analyst', joinDate: new Date('2023-06-20'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel', status: 'active' },
  { id: '17', employeeId: 'EMP017', name: 'Steven Lewis', email: 'steven.l@bellair.com', role: 'employee', departmentId: '15', department: 'Security', rfidTag: 'RFID017', phoneNumber: '+1 234 567 8917', position: 'Security Analyst', joinDate: new Date('2023-04-01'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Steven', status: 'active' },
  { id: '18', employeeId: 'EMP018', name: 'Michelle Robinson', email: 'michelle.r@bellair.com', role: 'employee', departmentId: '16', department: 'Training', rfidTag: 'RFID018', phoneNumber: '+1 234 567 8918', position: 'Training Coordinator', joinDate: new Date('2023-07-15'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michelle', status: 'active' },
  { id: '19', employeeId: 'EMP019', name: 'Andrew Walker', email: 'andrew.w@bellair.com', role: 'employee', departmentId: '2', department: 'Engineering', rfidTag: 'RFID019', phoneNumber: '+1 234 567 8919', position: 'DevOps Engineer', joinDate: new Date('2023-02-01'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Andrew', status: 'active' },
  { id: '20', employeeId: 'EMP020', name: 'Samantha Hall', email: 'samantha.h@bellair.com', role: 'employee', departmentId: '11', department: 'Procurement', rfidTag: 'RFID020', phoneNumber: '+1 234 567 8920', position: 'Procurement Specialist', joinDate: new Date('2023-09-10'), avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Samantha', status: 'inactive' },
];

export const mockHardwareDevices: HardwareDevice[] = [
  { id: '1', deviceId: 'DEV001', deviceName: 'Engineering Entrance Scanner', deviceType: 'rfid-reader', departmentId: '2', department: 'Engineering', location: 'Building B, Main Entrance', status: 'active', lastSync: new Date('2026-01-13T08:30:00'), assignedDate: new Date('2024-01-15') },
  { id: '2', deviceId: 'DEV002', deviceName: 'HR Department Scanner', deviceType: 'card-reader', departmentId: '1', department: 'Human Resources', location: 'Building A, Floor 2 Entrance', status: 'active', lastSync: new Date('2026-01-13T08:25:00'), assignedDate: new Date('2024-01-15') },
  { id: '3', deviceId: 'DEV003', deviceName: 'Sales Floor Biometric', deviceType: 'biometric', departmentId: '3', department: 'Sales & Marketing', location: 'Building A, Floor 1 Entrance', status: 'active', lastSync: new Date('2026-01-13T08:20:00'), assignedDate: new Date('2024-02-01') },
  { id: '4', deviceId: 'DEV004', deviceName: 'Backup Scanner', deviceType: 'rfid-reader', location: 'Warehouse', status: 'inactive', lastSync: new Date('2026-01-10T15:00:00') },
  { id: '5', deviceId: 'DEV005', deviceName: 'Finance Entry Scanner', deviceType: 'card-reader', departmentId: '4', department: 'Finance', location: 'Building A, Floor 3', status: 'active', lastSync: new Date('2026-01-13T08:15:00'), assignedDate: new Date('2024-01-20') },
  { id: '6', deviceId: 'DEV006', deviceName: 'Operations Scanner', deviceType: 'rfid-reader', departmentId: '5', department: 'Operations', location: 'Building C, Floor 1', status: 'active', lastSync: new Date('2026-01-13T08:10:00'), assignedDate: new Date('2024-03-01') },
  { id: '7', deviceId: 'DEV007', deviceName: 'Support Center Biometric', deviceType: 'biometric', departmentId: '6', department: 'Customer Support', location: 'Building A, Floor 4', status: 'active', lastSync: new Date('2026-01-13T08:05:00'), assignedDate: new Date('2024-02-15') },
  { id: '8', deviceId: 'DEV008', deviceName: 'Legal Office Scanner', deviceType: 'card-reader', departmentId: '7', department: 'Legal', location: 'Building A, Floor 5', status: 'active', lastSync: new Date('2026-01-13T08:00:00'), assignedDate: new Date('2024-01-20') },
  { id: '9', deviceId: 'DEV009', deviceName: 'R&D Lab Scanner', deviceType: 'biometric', departmentId: '8', department: 'Research & Development', location: 'Building D, Floor 1', status: 'active', lastSync: new Date('2026-01-13T07:55:00'), assignedDate: new Date('2024-04-01') },
  { id: '10', deviceId: 'DEV010', deviceName: 'QA Lab Scanner', deviceType: 'rfid-reader', departmentId: '9', department: 'Quality Assurance', location: 'Building B, Floor 2', status: 'active', lastSync: new Date('2026-01-13T07:50:00'), assignedDate: new Date('2024-03-15') },
  { id: '11', deviceId: 'DEV011', deviceName: 'IT Support Scanner', deviceType: 'card-reader', departmentId: '10', department: 'IT Support', location: 'Building B, Floor 1', status: 'active', lastSync: new Date('2026-01-13T07:45:00'), assignedDate: new Date('2024-01-15') },
  { id: '12', deviceId: 'DEV012', deviceName: 'Procurement Scanner', deviceType: 'rfid-reader', departmentId: '11', department: 'Procurement', location: 'Building C, Floor 2', status: 'maintenance', lastSync: new Date('2026-01-12T18:00:00'), assignedDate: new Date('2024-05-01') },
  { id: '13', deviceId: 'DEV013', deviceName: 'Product Team Scanner', deviceType: 'card-reader', departmentId: '12', department: 'Product Management', location: 'Building B, Floor 5', status: 'active', lastSync: new Date('2026-01-13T07:40:00'), assignedDate: new Date('2024-02-20') },
  { id: '14', deviceId: 'DEV014', deviceName: 'Design Studio Scanner', deviceType: 'biometric', departmentId: '13', department: 'Design', location: 'Building B, Floor 4', status: 'active', lastSync: new Date('2026-01-13T07:35:00'), assignedDate: new Date('2024-03-10') },
  { id: '15', deviceId: 'DEV015', deviceName: 'Analytics Lab Scanner', deviceType: 'card-reader', departmentId: '14', department: 'Data Analytics', location: 'Building D, Floor 3', status: 'active', lastSync: new Date('2026-01-13T07:30:00'), assignedDate: new Date('2024-04-15') },
  { id: '16', deviceId: 'DEV016', deviceName: 'Security Office Scanner', deviceType: 'biometric', departmentId: '15', department: 'Security', location: 'Building A, Floor 6', status: 'active', lastSync: new Date('2026-01-13T07:25:00'), assignedDate: new Date('2024-01-25') },
  { id: '17', deviceId: 'DEV017', deviceName: 'Training Center Scanner', deviceType: 'rfid-reader', departmentId: '16', department: 'Training', location: 'Building C, Floor 3', status: 'active', lastSync: new Date('2026-01-13T07:20:00'), assignedDate: new Date('2024-06-01') },
];

export const mockRFIDTags: RFIDTag[] = [
  { id: '1', tagId: 'TAG001', tagNumber: 'RFID001', employeeId: '1', employeeName: 'Mike Thompson', status: 'assigned', assignedDate: new Date('2023-03-15'), expiryDate: new Date('2026-03-15') },
  { id: '2', tagId: 'TAG002', tagNumber: 'RFID002', employeeId: '2', employeeName: 'Emily Chen', status: 'assigned', assignedDate: new Date('2023-06-01'), expiryDate: new Date('2026-06-01') },
  { id: '3', tagId: 'TAG003', tagNumber: 'RFID003', employeeId: '3', employeeName: 'Robert Johnson', status: 'assigned', assignedDate: new Date('2022-11-20'), expiryDate: new Date('2025-11-20') },
  { id: '4', tagId: 'TAG004', tagNumber: 'RFID004', employeeId: '4', employeeName: 'Sarah Williams', status: 'assigned', assignedDate: new Date('2022-01-10'), expiryDate: new Date('2025-01-10') },
  { id: '5', tagId: 'TAG005', tagNumber: 'RFID005', employeeId: '5', employeeName: 'David Lee', status: 'assigned', assignedDate: new Date('2023-09-01'), expiryDate: new Date('2026-09-01') },
  { id: '6', tagId: 'TAG006', tagNumber: 'RFID006', employeeId: '6', employeeName: 'Jennifer Brown', status: 'assigned', assignedDate: new Date('2023-02-15'), expiryDate: new Date('2026-02-15') },
  { id: '7', tagId: 'TAG007', tagNumber: 'RFID007', employeeId: '7', employeeName: 'James Wilson', status: 'assigned', assignedDate: new Date('2023-04-20'), expiryDate: new Date('2026-04-20') },
  { id: '8', tagId: 'TAG008', tagNumber: 'RFID008', employeeId: '8', employeeName: 'Lisa Anderson', status: 'assigned', assignedDate: new Date('2023-07-10'), expiryDate: new Date('2026-07-10') },
  { id: '9', tagId: 'TAG009', tagNumber: 'RFID009', employeeId: '9', employeeName: 'Michael Davis', status: 'assigned', assignedDate: new Date('2022-08-01'), expiryDate: new Date('2025-08-01') },
  { id: '10', tagId: 'TAG010', tagNumber: 'RFID010', employeeId: '10', employeeName: 'Amanda Martinez', status: 'assigned', assignedDate: new Date('2023-05-15'), expiryDate: new Date('2026-05-15') },
  { id: '11', tagId: 'TAG011', tagNumber: 'RFID011', status: 'available' },
  { id: '12', tagId: 'TAG012', tagNumber: 'RFID012', status: 'available' },
  { id: '13', tagId: 'TAG013', tagNumber: 'RFID013', status: 'lost' },
  { id: '14', tagId: 'TAG014', tagNumber: 'RFID014', status: 'damaged' },
  { id: '15', tagId: 'TAG015', tagNumber: 'RFID015', status: 'available' },
];

export const mockAttendanceRecords: AttendanceRecord[] = [
  { id: '1', employeeId: '1', employeeName: 'Mike Thompson', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T09:00:00'), swipeOut: new Date('2026-01-18T18:30:00'), workingHours: 9.5, status: 'present', department: 'Engineering' },
  { id: '2', employeeId: '2', employeeName: 'Emily Chen', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T08:45:00'), swipeOut: new Date('2026-01-18T17:45:00'), workingHours: 9, status: 'present', department: 'Engineering' },
  { id: '3', employeeId: '3', employeeName: 'Robert Johnson', date: new Date('2026-01-18'), status: 'absent', department: 'Sales & Marketing' },
  { id: '4', employeeId: '4', employeeName: 'Sarah Williams', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T08:30:00'), swipeOut: new Date('2026-01-18T17:30:00'), workingHours: 9, status: 'present', department: 'Human Resources' },
  { id: '5', employeeId: '5', employeeName: 'David Lee', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T09:15:00'), swipeOut: new Date('2026-01-18T18:00:00'), workingHours: 8.75, status: 'present', department: 'Finance' },
  { id: '6', employeeId: '6', employeeName: 'Jennifer Brown', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T08:50:00'), status: 'present', department: 'Customer Support' },
  { id: '7', employeeId: '7', employeeName: 'James Wilson', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T10:30:00'), status: 'late', department: 'Engineering' },
  { id: '8', employeeId: '8', employeeName: 'Lisa Anderson', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T09:00:00'), swipeOut: new Date('2026-01-18T13:00:00'), workingHours: 4, status: 'half-day', department: 'Sales & Marketing' },
  { id: '9', employeeId: '9', employeeName: 'Michael Davis', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T08:00:00'), swipeOut: new Date('2026-01-18T17:00:00'), workingHours: 9, status: 'present', department: 'Operations' },
  { id: '10', employeeId: '10', employeeName: 'Amanda Martinez', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T09:30:00'), status: 'present', department: 'Design' },
  { id: '11', employeeId: '11', employeeName: 'Christopher Taylor', date: new Date('2026-01-18'), status: 'absent', department: 'Quality Assurance' },
  { id: '12', employeeId: '12', employeeName: 'Jessica Garcia', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T09:00:00'), swipeOut: new Date('2026-01-18T18:00:00'), workingHours: 9, status: 'present', department: 'Legal' },
  { id: '13', employeeId: '13', employeeName: 'Daniel Rodriguez', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T08:45:00'), swipeOut: new Date('2026-01-18T17:45:00'), workingHours: 9, status: 'present', department: 'Research & Development' },
  { id: '14', employeeId: '14', employeeName: 'Nicole White', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T08:30:00'), swipeOut: new Date('2026-01-18T17:30:00'), workingHours: 9, status: 'present', department: 'IT Support' },
  { id: '15', employeeId: '15', employeeName: 'Kevin Harris', date: new Date('2026-01-18'), swipeIn: new Date('2026-01-18T09:00:00'), swipeOut: new Date('2026-01-18T18:00:00'), workingHours: 9, status: 'present', department: 'Product Management' },
];

export const mockAbsentRequests: AbsentRequest[] = [
  { id: '1', employeeId: '1', employeeName: 'Mike Thompson', department: 'Engineering', leaveType: 'sick', startDate: new Date('2026-01-20'), endDate: new Date('2026-01-21'), totalDays: 2, reason: 'Medical appointment and recovery', status: 'pending', appliedDate: new Date('2026-01-18') },
  { id: '2', employeeId: '2', employeeName: 'Emily Chen', department: 'Engineering', leaveType: 'paid', startDate: new Date('2026-01-25'), endDate: new Date('2026-01-27'), totalDays: 3, reason: 'Family vacation', status: 'approved', appliedDate: new Date('2026-01-10'), reviewedBy: 'Sarah Williams', reviewedDate: new Date('2026-01-11'), reviewComment: 'Approved. Enjoy your vacation!' },
  { id: '3', employeeId: '3', employeeName: 'Robert Johnson', department: 'Sales & Marketing', leaveType: 'casual', startDate: new Date('2026-01-15'), endDate: new Date('2026-01-15'), totalDays: 1, reason: 'Personal work', status: 'rejected', appliedDate: new Date('2026-01-12'), reviewedBy: 'Sarah Williams', reviewedDate: new Date('2026-01-13'), reviewComment: 'Cannot approve due to team meeting scheduled.' },
  { id: '4', employeeId: '6', employeeName: 'Jennifer Brown', department: 'Customer Support', leaveType: 'paid', startDate: new Date('2026-02-01'), endDate: new Date('2026-02-03'), totalDays: 3, reason: 'Attending wedding', status: 'pending', appliedDate: new Date('2026-01-17') },
  { id: '5', employeeId: '9', employeeName: 'Michael Davis', department: 'Operations', leaveType: 'sick', startDate: new Date('2026-01-22'), endDate: new Date('2026-01-22'), totalDays: 1, reason: 'Not feeling well', status: 'approved', appliedDate: new Date('2026-01-18'), reviewedBy: 'Sarah Williams', reviewedDate: new Date('2026-01-18'), reviewComment: 'Get well soon!' },
  { id: '6', employeeId: '10', employeeName: 'Amanda Martinez', department: 'Design', leaveType: 'unpaid', startDate: new Date('2026-02-10'), endDate: new Date('2026-02-14'), totalDays: 5, reason: 'Personal emergency travel', status: 'pending', appliedDate: new Date('2026-01-18') },
];

export const mockLeaveBalance: Record<string, LeaveBalance> = {
  '1': { employeeId: '1', sickLeaves: { total: 12, used: 3, remaining: 9 }, casualLeaves: { total: 10, used: 2, remaining: 8 }, paidLeaves: { total: 15, used: 5, remaining: 10 } },
  '2': { employeeId: '2', sickLeaves: { total: 12, used: 1, remaining: 11 }, casualLeaves: { total: 10, used: 0, remaining: 10 }, paidLeaves: { total: 15, used: 3, remaining: 12 } },
  '3': { employeeId: '3', sickLeaves: { total: 12, used: 2, remaining: 10 }, casualLeaves: { total: 10, used: 5, remaining: 5 }, paidLeaves: { total: 15, used: 8, remaining: 7 } },
};

export const mockOvertimeRecords: OvertimeRecord[] = [
  { id: '1', employeeId: '1', employeeName: 'Mike Thompson', date: new Date('2026-01-10'), regularHours: 9, overtimeHours: 3, totalHours: 12, status: 'approved' },
  { id: '2', employeeId: '1', employeeName: 'Mike Thompson', date: new Date('2026-01-11'), regularHours: 9, overtimeHours: 2, totalHours: 11, status: 'approved' },
  { id: '3', employeeId: '2', employeeName: 'Emily Chen', date: new Date('2026-01-12'), regularHours: 9, overtimeHours: 4, totalHours: 13, status: 'pending' },
  { id: '4', employeeId: '7', employeeName: 'James Wilson', date: new Date('2026-01-15'), regularHours: 9, overtimeHours: 2.5, totalHours: 11.5, status: 'approved' },
  { id: '5', employeeId: '9', employeeName: 'Michael Davis', date: new Date('2026-01-16'), regularHours: 9, overtimeHours: 1.5, totalHours: 10.5, status: 'pending' },
];
