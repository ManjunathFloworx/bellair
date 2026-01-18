import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button, Card, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Modal, Input, Select, Badge } from '../../components/ui';
import { Plus, Edit, Trash2, CreditCard } from 'lucide-react';
import { mockRFIDTags, mockEmployees } from '../../data/mockData';
import { format } from 'date-fns';

export const RFIDTags: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTag, setEditingTag] = useState<any>(null);

  const handleAdd = () => {
    setEditingTag(null);
    setIsModalOpen(true);
  };

  const handleEdit = (tag: any) => {
    setEditingTag(tag);
    setIsModalOpen(true);
  };

  const employeeOptions = [
    { value: '', label: 'Unassigned' },
    ...mockEmployees.map(e => ({ value: e.id, label: `${e.name} (${e.employeeId})` }))
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'assigned':
        return <Badge variant="success">Assigned</Badge>;
      case 'available':
        return <Badge variant="info">Available</Badge>;
      case 'lost':
        return <Badge variant="danger">Lost</Badge>;
      case 'damaged':
        return <Badge variant="warning">Damaged</Badge>;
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
            Add RFID Tag
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Total Tags</p>
              <p className="mt-2 text-3xl font-semibold text-gray-900">{mockRFIDTags.length}</p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Assigned</p>
              <p className="mt-2 text-3xl font-semibold text-green-600">
                {mockRFIDTags.filter(t => t.status === 'assigned').length}
              </p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Available</p>
              <p className="mt-2 text-3xl font-semibold text-blue-600">
                {mockRFIDTags.filter(t => t.status === 'available').length}
              </p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Lost/Damaged</p>
              <p className="mt-2 text-3xl font-semibold text-red-600">
                {mockRFIDTags.filter(t => t.status === 'lost' || t.status === 'damaged').length}
              </p>
            </div>
          </Card>
        </div>

        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tag</TableHead>
                <TableHead>Tag Number</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned Date</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockRFIDTags.map((tag) => (
                <TableRow key={tag.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-cyan-600" />
                      </div>
                      <p className="font-medium text-gray-900">{tag.tagId}</p>
                    </div>
                  </TableCell>
                  <TableCell>{tag.tagNumber}</TableCell>
                  <TableCell>{tag.employeeName || 'Unassigned'}</TableCell>
                  <TableCell>{getStatusBadge(tag.status)}</TableCell>
                  <TableCell>
                    {tag.assignedDate ? format(new Date(tag.assignedDate), 'MMM dd, yyyy') : '-'}
                  </TableCell>
                  <TableCell>
                    {tag.expiryDate ? format(new Date(tag.expiryDate), 'MMM dd, yyyy') : '-'}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(tag)}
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
        title={editingTag ? 'Edit RFID Tag' : 'Add RFID Tag'}
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsModalOpen(false)}>
              {editingTag ? 'Update' : 'Create'}
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input
            label="Tag ID"
            placeholder="Enter tag ID"
            defaultValue={editingTag?.tagId}
          />
          <Input
            label="Tag Number"
            placeholder="Enter tag number"
            defaultValue={editingTag?.tagNumber}
          />
          <Select
            label="Assign to Employee"
            options={employeeOptions}
            defaultValue={editingTag?.employeeId}
          />
          <Input
            label="Expiry Date"
            type="date"
            defaultValue={editingTag?.expiryDate ? format(new Date(editingTag.expiryDate), 'yyyy-MM-dd') : ''}
          />
        </div>
      </Modal>
    </DashboardLayout>
  );
};
