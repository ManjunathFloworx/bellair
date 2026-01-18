import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button, Card, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Modal, Input, Select, Badge } from '../../components/ui';
import { Plus, Edit, Trash2, Smartphone } from 'lucide-react';
import { mockHardwareDevices, mockDepartments } from '../../data/mockData';
import { format } from 'date-fns';

export const Devices: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDevice, setEditingDevice] = useState<any>(null);

  const handleAdd = () => {
    setEditingDevice(null);
    setIsModalOpen(true);
  };

  const handleEdit = (device: any) => {
    setEditingDevice(device);
    setIsModalOpen(true);
  };

  const departmentOptions = [
    { value: '', label: 'Unassigned' },
    ...mockDepartments.map(d => ({ value: d.id, label: d.name }))
  ];

  const deviceTypeOptions = [
    { value: 'rfid-reader', label: 'RFID Reader' },
    { value: 'biometric', label: 'Biometric Scanner' },
    { value: 'card-reader', label: 'Card Reader' }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Active</Badge>;
      case 'inactive':
        return <Badge variant="default">Inactive</Badge>;
      case 'maintenance':
        return <Badge variant="warning">Maintenance</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-end">
          <Button onClick={handleAdd}>
            <Plus className="w-4 h-4 mr-2" />
            Add Device
          </Button>
        </div>

        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device</TableHead>
                <TableHead>Device ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Sync</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockHardwareDevices.map((device) => (
                <TableRow key={device.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                        <Smartphone className="w-5 h-5 text-indigo-600" />
                      </div>
                      <p className="font-medium text-gray-900">{device.deviceName}</p>
                    </div>
                  </TableCell>
                  <TableCell>{device.deviceId}</TableCell>
                  <TableCell className="capitalize">{device.deviceType.replace('-', ' ')}</TableCell>
                  <TableCell>{device.department || 'Unassigned'}</TableCell>
                  <TableCell>{device.location}</TableCell>
                  <TableCell>{getStatusBadge(device.status)}</TableCell>
                  <TableCell>
                    {device.lastSync ? format(new Date(device.lastSync), 'MMM dd, hh:mm a') : 'Never'}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(device)}
                        className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingDevice ? 'Edit Device' : 'Add Device'}
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsModalOpen(false)}>
              {editingDevice ? 'Update' : 'Create'}
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input
            label="Device Name"
            placeholder="Enter device name"
            defaultValue={editingDevice?.deviceName}
          />
          <Input
            label="Device ID"
            placeholder="Enter device ID"
            defaultValue={editingDevice?.deviceId}
          />
          <Select
            label="Device Type"
            options={deviceTypeOptions}
            defaultValue={editingDevice?.deviceType}
          />
          <Select
            label="Assign to Department"
            options={departmentOptions}
            defaultValue={editingDevice?.departmentId}
          />
          <Input
            label="Location"
            placeholder="Enter location"
            defaultValue={editingDevice?.location}
          />
        </div>
      </Modal>
    </DashboardLayout>
  );
};
