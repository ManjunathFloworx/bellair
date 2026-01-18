import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button, Card, CardHeader, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Badge, Select } from '../../components/ui';
import { Download, Calendar } from 'lucide-react';
import { mockAttendanceRecords } from '../../data/mockData';
import { format } from 'date-fns';

export const HRReports: React.FC = () => {
  const [reportType, setReportType] = useState('attendance');
  const [dateRange, setDateRange] = useState('month');

  const reportTypeOptions = [
    { value: 'attendance', label: 'Attendance Report' },
    { value: 'working-time', label: 'Working Time Report' },
    { value: 'absent', label: 'Absent Report' }
  ];

  const dateRangeOptions = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const handleExport = () => {
    alert('Exporting report as CSV...');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
            <p className="text-gray-600 mt-1">Generate and export employee reports</p>
          </div>
          <Button onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>

        <Card>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Select
              label="Report Type"
              options={reportTypeOptions}
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            />
            <Select
              label="Date Range"
              options={dateRangeOptions}
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            />
            <div className="flex items-end">
              <Button variant="outline" className="w-full">
                <Calendar className="w-4 h-4 mr-2" />
                Apply Filter
              </Button>
            </div>
          </div>

          <CardHeader title="Attendance Summary" />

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
              {mockAttendanceRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>{record.employeeName}</TableCell>
                  <TableCell>{record.department}</TableCell>
                  <TableCell>{format(new Date(record.date), 'MMM dd, yyyy')}</TableCell>
                  <TableCell>
                    {record.swipeIn ? format(new Date(record.swipeIn), 'hh:mm a') : '-'}
                  </TableCell>
                  <TableCell>
                    {record.swipeOut ? format(new Date(record.swipeOut), 'hh:mm a') : '-'}
                  </TableCell>
                  <TableCell>
                    {record.workingHours ? `${record.workingHours} hrs` : '-'}
                  </TableCell>
                  <TableCell>
                    <Badge variant={record.status === 'present' ? 'success' : 'danger'}>
                      {record.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </DashboardLayout>
  );
};
