import React, { useState, useMemo } from 'react';
import { DashboardLayout } from '../../../components/layout/DashboardLayout';
import { ReportLayout } from '../../../components/reports/ReportLayout';
import { Card, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Badge } from '../../../components/ui';
import { Pagination } from '../../../components/ui/Pagination';
import { mockAbsentRequests, mockLeaveBalance } from '../../../data/mockData';
import { format } from 'date-fns';
import { Calendar, Briefcase, Heart, PieChart } from 'lucide-react';

const ITEMS_PER_PAGE = 15;

export const LeaveReport: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);

  // Filter only approved leaves for leave report
  const leaveRecords = mockAbsentRequests.filter(r => r.status === 'approved');
  const totalPages = Math.ceil(leaveRecords.length / ITEMS_PER_PAGE);
  const paginatedRecords = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return leaveRecords.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage, leaveRecords]);

  const getLeaveTypeBadge = (type: string) => {
    switch (type) {
      case 'sick': return <Badge variant="danger">Sick</Badge>;
      case 'casual': return <Badge variant="info">Casual</Badge>;
      case 'paid': return <Badge variant="success">Paid</Badge>;
      case 'unpaid': return <Badge variant="default">Unpaid</Badge>;
      default: return <Badge>{type}</Badge>;
    }
  };

  // Stats - aggregate leave balance
  const leaveStats = Object.values(mockLeaveBalance).reduce((acc, balance) => ({
    totalSick: acc.totalSick + balance.sickLeaves.used,
    totalCasual: acc.totalCasual + balance.casualLeaves.used,
    totalPaid: acc.totalPaid + balance.paidLeaves.used,
  }), { totalSick: 0, totalCasual: 0, totalPaid: 0 });

  const totalLeavesUsed = leaveStats.totalSick + leaveStats.totalCasual + leaveStats.totalPaid;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-red-500/5 to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/25">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Sick Leaves</p>
                <p className="text-3xl font-bold text-slate-900">{leaveStats.totalSick}</p>
                <p className="text-xs text-red-600 font-medium mt-0.5">Days used</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                <Calendar className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Casual Leaves</p>
                <p className="text-3xl font-bold text-slate-900">{leaveStats.totalCasual}</p>
                <p className="text-xs text-blue-600 font-medium mt-0.5">Days used</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-green-500/5 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Paid Leaves</p>
                <p className="text-3xl font-bold text-slate-900">{leaveStats.totalPaid}</p>
                <p className="text-xs text-green-600 font-medium mt-0.5">Days used</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-purple-500/5 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/25">
                <PieChart className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Total Leaves</p>
                <p className="text-3xl font-bold text-slate-900">{totalLeavesUsed}</p>
                <p className="text-xs text-purple-600 font-medium mt-0.5">All types combined</p>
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
                    <TableHead>Reason</TableHead>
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
                      <TableCell>
                        <span className="text-slate-600 max-w-[180px] truncate block" title={record.reason}>
                          {record.reason}
                        </span>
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
              totalItems={leaveRecords.length}
              itemsPerPage={ITEMS_PER_PAGE}
            />
          </Card>
        </ReportLayout>
      </div>
    </DashboardLayout>
  );
};
