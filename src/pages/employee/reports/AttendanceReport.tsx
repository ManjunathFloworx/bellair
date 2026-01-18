import React, { useState, useMemo } from 'react';
import { DashboardLayout } from '../../../components/layout/DashboardLayout';
import { ReportLayout } from '../../../components/reports/ReportLayout';
import { Card, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Badge } from '../../../components/ui';
import { Pagination } from '../../../components/ui/Pagination';
import { mockAttendanceRecords } from '../../../data/mockData';
import { format } from 'date-fns';
import { UserCheck, UserX, AlertTriangle, TrendingUp } from 'lucide-react';

const ITEMS_PER_PAGE = 15;

export const AttendanceReport: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(mockAttendanceRecords.length / ITEMS_PER_PAGE);
  const paginatedRecords = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return mockAttendanceRecords.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present': return <Badge variant="success">Present</Badge>;
      case 'absent': return <Badge variant="danger">Absent</Badge>;
      case 'late': return <Badge variant="warning">Late</Badge>;
      case 'half-day': return <Badge variant="info">Half Day</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  // Stats
  const presentCount = mockAttendanceRecords.filter(r => r.status === 'present').length;
  const absentCount = mockAttendanceRecords.filter(r => r.status === 'absent').length;
  const lateCount = mockAttendanceRecords.filter(r => r.status === 'late').length;
  const attendanceRate = mockAttendanceRecords.length > 0
    ? ((presentCount / mockAttendanceRecords.length) * 100).toFixed(1)
    : 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-green-500/5 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25">
                <UserCheck className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Present</p>
                <p className="text-3xl font-bold text-slate-900">{presentCount}</p>
                <p className="text-xs text-green-600 font-medium mt-0.5">Days logged</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-red-500/5 to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/25">
                <UserX className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Absent</p>
                <p className="text-3xl font-bold text-slate-900">{absentCount}</p>
                <p className="text-xs text-red-600 font-medium mt-0.5">Days missed</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-amber-500/5 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/25">
                <AlertTriangle className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Late</p>
                <p className="text-3xl font-bold text-slate-900">{lateCount}</p>
                <p className="text-xs text-amber-600 font-medium mt-0.5">Late arrivals</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Attendance Rate</p>
                <p className="text-3xl font-bold text-slate-900">{attendanceRate}%</p>
                <p className="text-xs text-blue-600 font-medium mt-0.5">Overall rate</p>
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
                    <TableHead>Date</TableHead>
                    <TableHead>Swipe In</TableHead>
                    <TableHead>Swipe Out</TableHead>
                    <TableHead>Working Hours</TableHead>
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
                      <TableCell className="text-slate-600">{format(new Date(record.date), 'MMM dd, yyyy')}</TableCell>
                      <TableCell>
                        {record.swipeIn ? (
                          <span className="font-medium text-green-600">
                            {format(new Date(record.swipeIn), 'hh:mm a')}
                          </span>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {record.swipeOut ? (
                          <span className="font-medium text-red-600">
                            {format(new Date(record.swipeOut), 'hh:mm a')}
                          </span>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {record.workingHours ? (
                          <span className="font-semibold text-slate-900 bg-slate-100 px-2 py-1 rounded-lg">
                            {record.workingHours} hrs
                          </span>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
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
              totalItems={mockAttendanceRecords.length}
              itemsPerPage={ITEMS_PER_PAGE}
            />
          </Card>
        </ReportLayout>
      </div>
    </DashboardLayout>
  );
};
