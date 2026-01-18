import React, { useState, useMemo } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Badge, Select, Button } from '../../components/ui';
import { Calendar, Clock, TrendingUp, Users, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { Pagination } from '../../components/ui/Pagination';
import { mockAttendanceRecords } from '../../data/mockData';
import { format } from 'date-fns';

const ITEMS_PER_PAGE = 15;

export const EmployeeWorkingTimes: React.FC = () => {
  const [viewType, setViewType] = useState('daily');
  const [currentPage, setCurrentPage] = useState(1);

  const viewTypeOptions = [
    { value: 'daily', label: 'Daily View' },
    { value: 'weekly', label: 'Weekly View' },
    { value: 'monthly', label: 'Monthly View' }
  ];

  const totalPages = Math.ceil(mockAttendanceRecords.length / ITEMS_PER_PAGE);
  const paginatedRecords = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return mockAttendanceRecords.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage]);

  // Stats
  const totalRecords = mockAttendanceRecords.length;
  const presentCount = mockAttendanceRecords.filter(r => r.status === 'present').length;
  const avgWorkingHours = mockAttendanceRecords
    .filter(r => r.workingHours)
    .reduce((sum, r) => sum + (r.workingHours || 0), 0) /
    mockAttendanceRecords.filter(r => r.workingHours).length;
  const lateCount = mockAttendanceRecords.filter(r => r.status === 'late').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Total Records</p>
                <p className="text-3xl font-bold text-slate-900">{totalRecords}</p>
                <p className="text-xs text-blue-600 font-medium mt-0.5">All time logs</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-green-500/5 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25">
                <ArrowUpCircle className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Present Days</p>
                <p className="text-3xl font-bold text-slate-900">{presentCount}</p>
                <p className="text-xs text-green-600 font-medium mt-0.5">Attendance logged</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-purple-500/5 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/25">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Avg. Working Hours</p>
                <p className="text-3xl font-bold text-slate-900">{avgWorkingHours.toFixed(1)}</p>
                <p className="text-xs text-purple-600 font-medium mt-0.5">Hours per day</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-amber-500/5 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/25">
                <ArrowDownCircle className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Late Arrivals</p>
                <p className="text-3xl font-bold text-slate-900">{lateCount}</p>
                <p className="text-xs text-amber-600 font-medium mt-0.5">Delayed check-ins</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Table Card */}
        <Card padding="none" className="overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Working Times</h3>
                  <p className="text-sm text-slate-500">Track employee attendance and working hours</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Select
                  label="View Type"
                  options={viewTypeOptions}
                  value={viewType}
                  onChange={(e) => setViewType(e.target.value)}
                />
                <Button variant="outline">
                  <Calendar className="w-4 h-4 mr-2" />
                  Select Date Range
                </Button>
              </div>
            </div>
          </div>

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
                    <TableCell>
                      <Badge variant={record.status === 'present' ? 'success' : record.status === 'late' ? 'warning' : 'danger'}>
                        {record.status}
                      </Badge>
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
            totalItems={mockAttendanceRecords.length}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        </Card>
      </div>
    </DashboardLayout>
  );
};
