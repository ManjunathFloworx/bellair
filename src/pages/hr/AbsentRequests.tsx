import React, { useState, useMemo } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button, Card, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Modal, Badge } from '../../components/ui';
import { Check, X, Eye, Clock, FileText } from 'lucide-react';
import { Pagination } from '../../components/ui/Pagination';
import { mockAbsentRequests } from '../../data/mockData';
import { format } from 'date-fns';

const ITEMS_PER_PAGE = 15;

export const AbsentRequests: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(mockAbsentRequests.length / ITEMS_PER_PAGE);
  const paginatedRequests = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return mockAbsentRequests.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage]);

  const handleView = (request: any) => {
    setSelectedRequest(request);
    setIsModalOpen(true);
  };

  const handleApprove = (requestId: string) => {
    alert(`Request ${requestId} approved!`);
    setIsModalOpen(false);
  };

  const handleReject = (requestId: string) => {
    alert(`Request ${requestId} rejected!`);
    setIsModalOpen(false);
  };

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
    const colors: Record<string, 'info' | 'warning' | 'success' | 'default'> = {
      sick: 'warning',
      casual: 'info',
      paid: 'success',
      unpaid: 'default',
    };
    return <Badge variant={colors[type] || 'default'}>{type}</Badge>;
  };

  const pendingCount = mockAbsentRequests.filter(r => r.status === 'pending').length;
  const approvedCount = mockAbsentRequests.filter(r => r.status === 'approved').length;
  const rejectedCount = mockAbsentRequests.filter(r => r.status === 'rejected').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-amber-500/5 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/25">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Pending Requests</p>
                <p className="text-3xl font-bold text-slate-900">{pendingCount}</p>
                <p className="text-xs text-amber-600 font-medium mt-0.5">Awaiting approval</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-green-500/5 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25">
                <Check className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Approved</p>
                <p className="text-3xl font-bold text-slate-900">{approvedCount}</p>
                <p className="text-xs text-green-600 font-medium mt-0.5">Leaves granted</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-red-500/5 to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/25">
                <X className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Rejected</p>
                <p className="text-3xl font-bold text-slate-900">{rejectedCount}</p>
                <p className="text-xs text-red-600 font-medium mt-0.5">Leaves declined</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Table Card */}
        <Card padding="none" className="overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Leave Requests</h3>
                <p className="text-sm text-slate-500">Review and manage employee leave requests</p>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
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
                {paginatedRequests.map((request) => (
                  <TableRow key={request.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-linear-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center text-xs font-bold text-slate-600">
                          {request.employeeName.split(' ').map((n: string) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{request.employeeName}</p>
                          <p className="text-sm text-slate-500">{request.department}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{getLeaveTypeBadge(request.leaveType)}</TableCell>
                    <TableCell className="text-slate-600">{format(new Date(request.startDate), 'MMM dd, yyyy')}</TableCell>
                    <TableCell className="text-slate-600">{format(new Date(request.endDate), 'MMM dd, yyyy')}</TableCell>
                    <TableCell>
                      <span className="font-semibold text-slate-900">{request.totalDays} days</span>
                    </TableCell>
                    <TableCell className="text-slate-600">{format(new Date(request.appliedDate), 'MMM dd, yyyy')}</TableCell>
                    <TableCell>{getStatusBadge(request.status)}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleView(request)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {request.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleApprove(request.id)}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                              title="Approve"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleReject(request.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Reject"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={mockAbsentRequests.length}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        </Card>
      </div>

      {selectedRequest && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Leave Request Details"
          footer={
            selectedRequest.status === 'pending' ? (
              <div className="flex gap-3 justify-end">
                <Button variant="danger" onClick={() => handleReject(selectedRequest.id)}>
                  <X className="w-4 h-4 mr-2" />
                  Reject
                </Button>
                <Button onClick={() => handleApprove(selectedRequest.id)}>
                  <Check className="w-4 h-4 mr-2" />
                  Approve
                </Button>
              </div>
            ) : (
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Close
              </Button>
            )
          }
        >
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-600 mb-1">Employee</p>
              <p className="font-bold text-slate-900 text-lg">{selectedRequest.employeeName}</p>
              <p className="text-sm text-slate-500">{selectedRequest.department}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-sm text-slate-600 mb-1">Leave Type</p>
                <p className="font-medium text-slate-900 capitalize">{selectedRequest.leaveType}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-sm text-slate-600 mb-1">Total Days</p>
                <p className="font-medium text-slate-900">{selectedRequest.totalDays} days</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-sm text-slate-600 mb-1">Start Date</p>
                <p className="font-medium text-slate-900">
                  {format(new Date(selectedRequest.startDate), 'MMM dd, yyyy')}
                </p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-sm text-slate-600 mb-1">End Date</p>
                <p className="font-medium text-slate-900">
                  {format(new Date(selectedRequest.endDate), 'MMM dd, yyyy')}
                </p>
              </div>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-600 mb-1">Reason</p>
              <p className="font-medium text-slate-900">{selectedRequest.reason}</p>
            </div>
            {selectedRequest.status !== 'pending' && (
              <>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-sm text-slate-600 mb-1">Reviewed By</p>
                  <p className="font-medium text-slate-900">{selectedRequest.reviewedBy}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-sm text-slate-600 mb-1">Review Comment</p>
                  <p className="font-medium text-slate-900">{selectedRequest.reviewComment}</p>
                </div>
              </>
            )}
          </div>
        </Modal>
      )}
    </DashboardLayout>
  );
};
