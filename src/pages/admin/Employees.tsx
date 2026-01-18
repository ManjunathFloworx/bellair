import React, { useState, useMemo } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button, Card, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Modal, Input, Select, Badge } from '../../components/ui';
import { Pagination } from '../../components/ui/Pagination';
import { Plus, Edit, Trash2, User, Search, Users, UserCheck, UserX } from 'lucide-react';
import { mockEmployees, mockDepartments } from '../../data/mockData';
import { format } from 'date-fns';

const ITEMS_PER_PAGE = 15;

export const Employees: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<typeof mockEmployees[0] | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter employees based on search
  const filteredEmployees = useMemo(() => {
    if (!searchQuery.trim()) return mockEmployees;
    const query = searchQuery.toLowerCase();
    return mockEmployees.filter(emp =>
      emp.name.toLowerCase().includes(query) ||
      emp.email.toLowerCase().includes(query) ||
      emp.employeeId.toLowerCase().includes(query) ||
      emp.department.toLowerCase().includes(query) ||
      emp.position.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredEmployees.length / ITEMS_PER_PAGE);
  const paginatedEmployees = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredEmployees.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage, filteredEmployees]);

  // Reset to page 1 when search changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handleAdd = () => {
    setEditingEmployee(null);
    setIsModalOpen(true);
  };

  const handleEdit = (employee: typeof mockEmployees[0]) => {
    setEditingEmployee(employee);
    setIsModalOpen(true);
  };

  const departmentOptions = [
    { value: '', label: 'Select Department' },
    ...mockDepartments.map(d => ({ value: d.id, label: d.name }))
  ];

  const roleOptions = [
    { value: '', label: 'Select Role' },
    { value: 'admin', label: 'Admin' },
    { value: 'hr', label: 'HR Manager' },
    { value: 'employee', label: 'Employee' }
  ];

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <Badge variant="danger">Admin</Badge>;
      case 'hr':
        return <Badge variant="warning">HR</Badge>;
      case 'employee':
        return <Badge variant="info">Employee</Badge>;
      default:
        return <Badge>{role}</Badge>;
    }
  };

  // Stats
  const totalEmployees = mockEmployees.length;
  const activeEmployees = mockEmployees.filter(e => e.status === 'active').length;
  const inactiveEmployees = mockEmployees.filter(e => e.status === 'inactive').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* 3 Stat Boxes Below Table */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Total Employees</p>
                <p className="text-2xl font-bold text-slate-900">{totalEmployees}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-linear-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <UserCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Active Employees</p>
                <p className="text-2xl font-bold text-slate-900">{activeEmployees}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-linear-to-br from-red-500 to-rose-600 rounded-xl flex items-center justify-center shadow-lg">
                <UserX className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Inactive Employees</p>
                <p className="text-2xl font-bold text-slate-900">{inactiveEmployees}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Top Bar: Add Button on Left, Search on Right */}
        <div className="flex items-center justify-between gap-4">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search employees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border-2 border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-200 placeholder:text-slate-400"
            />
          </div>
          <Button onClick={handleAdd}>
            <Plus className="w-4 h-4 mr-2" />
            Add Employee
          </Button>

        </div>

        {/* Table with Pagination */}
        <Card padding="none">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Employee ID</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>RFID Tag</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedEmployees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
                        {employee.avatar ? (
                          <img src={employee.avatar} alt={employee.name} className="w-10 h-10 rounded-full object-cover" />
                        ) : (
                          <User className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{employee.name}</p>
                        <p className="text-sm text-slate-500">{employee.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-sm">{employee.employeeId}</span>
                  </TableCell>
                  <TableCell>{employee.department}</TableCell>
                  <TableCell>{employee.position}</TableCell>
                  <TableCell>{getRoleBadge(employee.role)}</TableCell>
                  <TableCell>
                    <span className="font-mono text-sm">{employee.rfidTag || 'Not Assigned'}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={employee.status === 'active' ? 'success' : 'default'}>
                      {employee.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(employee)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={filteredEmployees.length}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        </Card>


      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingEmployee ? 'Edit Employee' : 'Add Employee'}
        size="lg"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsModalOpen(false)}>
              {editingEmployee ? 'Update' : 'Create'}
            </Button>
          </div>
        }
      >
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Full Name"
            placeholder="Enter full name"
            defaultValue={editingEmployee?.name}
          />
          <Input
            label="Employee ID"
            placeholder="Enter employee ID"
            defaultValue={editingEmployee?.employeeId}
          />
          <Input
            label="Email"
            type="email"
            placeholder="Enter email"
            defaultValue={editingEmployee?.email}
          />
          <Input
            label="Phone Number"
            placeholder="Enter phone number"
            defaultValue={editingEmployee?.phoneNumber}
          />
          <Select
            label="Department"
            options={departmentOptions}
            defaultValue={editingEmployee?.departmentId}
          />
          <Input
            label="Position"
            placeholder="Enter position"
            defaultValue={editingEmployee?.position}
          />
          <Select
            label="Role"
            options={roleOptions}
            defaultValue={editingEmployee?.role}
          />
          <Input
            label="Join Date"
            type="date"
            defaultValue={editingEmployee ? format(new Date(editingEmployee.joinDate), 'yyyy-MM-dd') : ''}
          />
        </div>
      </Modal>
    </DashboardLayout>
  );
};
