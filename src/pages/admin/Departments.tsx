import React, { useState, useMemo } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button, Card, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Modal, Input, Badge, Select } from '../../components/ui';
import { Pagination } from '../../components/ui/Pagination';
import { Plus, Edit, Trash2, Building2, Users, Smartphone } from 'lucide-react';
import { mockDepartments, mockHardwareDevices } from '../../data/mockData';
import { format } from 'date-fns';

const ITEMS_PER_PAGE = 15;

export const Departments: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<typeof mockDepartments[0] | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(mockDepartments.length / ITEMS_PER_PAGE);
  const paginatedDepartments = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return mockDepartments.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage]);

  const getDeviceName = (deviceId?: string) => {
    if (!deviceId) return 'Not Assigned';
    const device = mockHardwareDevices.find(d => d.deviceId === deviceId);
    return device ? device.deviceName : deviceId;
  };

  const handleAdd = () => {
    setEditingDept(null);
    setIsModalOpen(true);
  };

  const handleEdit = (dept: typeof mockDepartments[0]) => {
    setEditingDept(dept);
    setIsModalOpen(true);
  };

  // Stats
  const totalDepartments = mockDepartments.length;
  const totalEmployees = mockDepartments.reduce((sum, d) => sum + d.employeeCount, 0);
  const activeDevices = mockDepartments.filter(d => d.hardwareDeviceId).length;

  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* 3 Stat Boxes Below Table */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Total Departments</p>
                <p className="text-2xl font-bold text-slate-900">{totalDepartments}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-linear-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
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
              <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Assigned Devices</p>
                <p className="text-2xl font-bold text-slate-900">{activeDevices}</p>
              </div>
            </div>
          </Card>
        </div>
                {/* Add Button on Left */}
        <div className="flex items-center justify-end">
          <Button onClick={handleAdd}>
            <Plus className="w-4 h-4 mr-2" />
            Add Department
          </Button>
        </div>
        {/* Table with Pagination */}
        <Card padding="none">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Department Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Hardware Device</TableHead>
                <TableHead>Employees</TableHead>
                <TableHead>Created Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedDepartments.map((dept) => (
                <TableRow key={dept.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-slate-900">{dept.name}</p>
                      <p className="text-sm text-slate-500">{dept.description}</p>
                    </div>
                  </TableCell>
                  <TableCell>{dept.location}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-slate-400" />
                      <span className="text-sm">{getDeviceName(dept.hardwareDeviceId)}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-semibold text-slate-900">{dept.employeeCount}</span>
                  </TableCell>
                  <TableCell>{format(new Date(dept.createdAt), 'MMM dd, yyyy')}</TableCell>
                  <TableCell>
                    <Badge variant="success">Active</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(dept)}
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
            totalItems={mockDepartments.length}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        </Card>


      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingDept ? 'Edit Department' : 'Add Department'}
        size="lg"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsModalOpen(false)}>
              {editingDept ? 'Update' : 'Create'}
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input
            label="Department Name"
            placeholder="Enter department name"
            defaultValue={editingDept?.name}
          />
          <Input
            label="Description"
            placeholder="Enter description"
            defaultValue={editingDept?.description}
          />
          <Input
            label="Location"
            placeholder="Enter location"
            defaultValue={editingDept?.location}
          />
          <Select
            label="Hardware Device"
            defaultValue={editingDept?.hardwareDeviceId || ''}
          >
            <option value="">Select a device</option>
            {mockHardwareDevices.map(device => (
              <option key={device.id} value={device.deviceId}>
                {device.deviceName} ({device.deviceId})
              </option>
            ))}
          </Select>
        </div>
      </Modal>
    </DashboardLayout>
  );
};
