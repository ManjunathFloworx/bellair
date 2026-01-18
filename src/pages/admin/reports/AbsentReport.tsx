import React, { useState, useMemo } from 'react';
import { DashboardLayout } from '../../../components/layout/DashboardLayout';
import { ReportLayout } from '../../../components/reports/ReportLayout';
import { Card, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Badge } from '../../../components/ui';
import { Pagination } from '../../../components/ui/Pagination';
import { mockAbsentRequests } from '../../../data/mockData';
import { format } from 'date-fns';
import { Clock, CheckCircle, XCircle, CalendarX } from 'lucide-react';

const ITEMS_PER_PAGE = 15;

export const AbsentReport: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(mockAbsentRequests.length / ITEMS_PER_PAGE);
  const paginatedRecords = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return mockAbsentRequests.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved': return <Badge variant="success">Approved</Badge>;
      case 'rejected': return <Badge variant="danger">Rejected</Badge>;
      case 'pending': return <Badge variant="warning">Pending</Badge>;
      default: return <Badge>{status}</Badge>;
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

  // Stats
  const totalRequests = mockAbsentRequests.length;
  const pendingCount = mockAbsentRequests.filter(r => r.status === 'pending').length;
  const approvedCount = mockAbsentRequests.filter(r => r.status === 'approved').length;
  const rejectedCount = mockAbsentRequests.filter(r => r.status === 'rejected').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-slate-500/5 to-slate-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-slate-600 to-slate-700 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-500/25">
                <CalendarX className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Total Requests</p>
                <p className="text-3xl font-bold text-slate-900">{totalRequests}</p>
                <p className="text-xs text-slate-600 font-medium mt-0.5">All time</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-amber-500/5 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/25">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Pending</p>
                <p className="text-3xl font-bold text-slate-900">{pendingCount}</p>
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
                <p className="text-3xl font-bold text-slate-900">{approvedCount}</p>
                <p className="text-xs text-green-600 font-medium mt-0.5">Granted leaves</p>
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
                <p className="text-3xl font-bold text-slate-900">{rejectedCount}</p>
                <p className="text-xs text-red-600 font-medium mt-0.5">Denied requests</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Report Filter and Table */}
        <ReportLayout>
          <Card padding="none" className="overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Leave Type</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>End Date</TableHead>
                    <TableHead>Total Days</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedRecords.map((record) => (
                    <TableRow key={record.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-linear-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center text-xs font-bold text-slate-600">
                            {record.employeeName.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-medium text-slate-900">{record.employeeName}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-slate-600">{record.department}</TableCell>
                      <TableCell>{getLeaveTypeBadge(record.leaveType)}</TableCell>
                      <TableCell className="text-slate-600">{format(new Date(record.startDate), 'MMM dd, yyyy')}</TableCell>
                      <TableCell className="text-slate-600">{format(new Date(record.endDate), 'MMM dd, yyyy')}</TableCell>
                      <TableCell>
                        <span className="font-semibold text-slate-900">{record.totalDays} days</span>
                      </TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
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
        </ReportLayout>
      </div>
    </DashboardLayout>
  );
};
