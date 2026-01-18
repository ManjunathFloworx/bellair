import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button, Card, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Modal, Input, Select, Badge } from '../../components/ui';
import { Plus, Eye, Clock, CheckCircle, XCircle } from 'lucide-react';
import { mockAbsentRequests } from '../../data/mockData';
import { format } from 'date-fns';
import { useAuth } from '../../contexts/AuthContext';

export const AbsentRequestsEmployee: React.FC = () => {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);

  const myRequests = mockAbsentRequests.filter(r => r.employeeId === (user?.id || '1'));

  const handleCreateRequest = () => {
    setIsModalOpen(true);
  };

  const handleViewRequest = (request: any) => {
    setSelectedRequest(request);
    setIsViewModalOpen(true);
  };

  const handleSubmit = () => {
    alert('Leave request submitted!');
    setIsModalOpen(false);
  };

  const leaveTypeOptions = [
    { value: '', label: 'Select Leave Type' },
    { value: 'sick', label: 'Sick Leave' },
    { value: 'casual', label: 'Casual Leave' },
    { value: 'paid', label: 'Paid Leave' },
    { value: 'unpaid', label: 'Unpaid Leave' }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'approved':
        return <Badge variant="success">Approved</Badge>;
      case 'rejected':
        return <Badge variant="danger">Rejected</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getLeaveTypeBadge = (type: string) => {
    switch (type) {
      case 'sick': return <Badge variant="danger">Sick</Badge>;
      case 'casual': return <Badge variant="info">Casual</Badge>;
      case 'paid': return <Badge variant="success">Paid</Badge>;
      case 'unpaid': return <Badge variant="default">Unpaid</Badge>;
      default: return <Badge>{type}</Badge>;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header with Action Button */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-600 mt-1">Manage and track your leave applications</p>
          </div>
          <Button onClick={handleCreateRequest} className="shadow-lg shadow-blue-500/25">
            <Plus className="w-4 h-4 mr-2" />
            New Request
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-amber-500/5 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/25">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Pending</p>
                <p className="text-3xl font-bold text-slate-900">
                  {myRequests.filter(r => r.status === 'pending').length}
                </p>
                <p className="text-xs text-amber-600 font-medium mt-0.5">Awaiting review</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-green-500/5 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25">
                <CheckCircle className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Approved</p>
                <p className="text-3xl font-bold text-slate-900">
                  {myRequests.filter(r => r.status === 'approved').length}
                </p>
                <p className="text-xs text-green-600 font-medium mt-0.5">Leaves granted</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-red-500/5 to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/25">
                <XCircle className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Rejected</p>
                <p className="text-3xl font-bold text-slate-900">
                  {myRequests.filter(r => r.status === 'rejected').length}
                </p>
                <p className="text-xs text-red-600 font-medium mt-0.5">Declined</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Requests Table */}
        <Card padding="none" className="overflow-hidden">
          <div className="p-6 border-b border-slate-200 bg-slate-50/50">
            <h3 className="text-lg font-bold text-slate-900">All Requests</h3>
            <p className="text-sm text-slate-600 mt-1">View and manage your leave request history</p>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Leave Type</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead>Days</TableHead>
                  <TableHead>Applied Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {myRequests.map((request) => (
                  <TableRow key={request.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell>{getLeaveTypeBadge(request.leaveType)}</TableCell>
                    <TableCell className="text-slate-900 font-medium">
                      {format(new Date(request.startDate), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell className="text-slate-900 font-medium">
                      {format(new Date(request.endDate), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold text-slate-900 bg-slate-100 px-2 py-1 rounded-lg">
                        {request.totalDays} days
                      </span>
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {format(new Date(request.appliedDate), 'MMM dd, yyyy')}
                    </TableCell>
                    <TableCell>{getStatusBadge(request.status)}</TableCell>
                    <TableCell>
                      <button
                        onClick={() => handleViewRequest(request)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>

      {/* Create Request Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Leave Request"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="shadow-lg shadow-blue-500/25">
              Submit Request
            </Button>
          </div>
        }
      >
        <div className="space-y-5">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> Your request will be sent to HR for approval. Please ensure all details are accurate.
            </p>
          </div>

          <Select label="Leave Type" options={leaveTypeOptions} />

          <div className="grid grid-cols-2 gap-4">
            <Input label="Start Date" type="date" />
            <Input label="End Date" type="date" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Reason <span className="text-red-500">*</span>
            </label>
            <textarea
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              rows={4}
              placeholder="Provide a detailed reason for your leave request..."
            />
          </div>
        </div>
      </Modal>

      {/* View Request Details Modal */}
      {selectedRequest && (
        <Modal
          isOpen={isViewModalOpen}
          onClose={() => setIsViewModalOpen(false)}
          title="Leave Request Details"
          footer={
            <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
              Close
            </Button>
          }
        >
          <div className="space-y-5">
            {/* Status Banner */}
            <div className={`rounded-xl p-4 ${
              selectedRequest.status === 'approved' ? 'bg-green-50 border border-green-200' :
              selectedRequest.status === 'rejected' ? 'bg-red-50 border border-red-200' :
              'bg-amber-50 border border-amber-200'
            }`}>
              <div className="flex items-center gap-3">
                {selectedRequest.status === 'approved' ? (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                ) : selectedRequest.status === 'rejected' ? (
                  <XCircle className="w-6 h-6 text-red-600" />
                ) : (
                  <Clock className="w-6 h-6 text-amber-600" />
                )}
                <div>
                  <p className="font-semibold text-sm">
                    {selectedRequest.status === 'approved' ? 'Request Approved' :
                     selectedRequest.status === 'rejected' ? 'Request Rejected' :
                     'Pending Approval'}
                  </p>
                  <p className="text-xs text-slate-600">
                    {selectedRequest.status === 'pending' ? 'Your request is awaiting HR review' :
                     `Reviewed by ${selectedRequest.reviewedBy}`}
                  </p>
                </div>
              </div>
            </div>

            {/* Request Details */}
            <div className="bg-slate-50 rounded-xl p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Leave Type</p>
                  {getLeaveTypeBadge(selectedRequest.leaveType)}
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Days</p>
                  <p className="font-bold text-slate-900 text-lg">{selectedRequest.totalDays} days</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Start Date</p>
                  <p className="font-semibold text-slate-900">
                    {format(new Date(selectedRequest.startDate), 'MMM dd, yyyy')}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">End Date</p>
                  <p className="font-semibold text-slate-900">
                    {format(new Date(selectedRequest.endDate), 'MMM dd, yyyy')}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200">
                <p className="text-sm text-slate-600 mb-2">Reason</p>
                <p className="text-slate-900 bg-white rounded-lg p-3 border border-slate-200">
                  {selectedRequest.reason}
                </p>
              </div>
            </div>

            {/* Review Details */}
            {selectedRequest.status !== 'pending' && (
              <div className="bg-slate-50 rounded-xl p-5 space-y-3 border-l-4 border-l-blue-500">
                <h4 className="font-semibold text-slate-900">Review Details</h4>
                <div>
                  <p className="text-sm text-slate-600 mb-1">Reviewed By</p>
                  <p className="font-semibold text-slate-900">{selectedRequest.reviewedBy}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-2">Review Comment</p>
                  <p className="text-slate-900 bg-white rounded-lg p-3 border border-slate-200">
                    {selectedRequest.reviewComment}
                  </p>
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
};
