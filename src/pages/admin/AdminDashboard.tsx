import React from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui';
import { Users, Building2, UserCheck, UserX, Smartphone, CreditCard, TrendingUp, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { mockEmployees, mockDepartments, mockAttendanceRecords, mockHardwareDevices, mockRFIDTags, mockAbsentRequests } from '../../data/mockData';
import { format } from 'date-fns';

export const AdminDashboard: React.FC = () => {
  const today = new Date().toDateString();
  const todayRecords = mockAttendanceRecords.filter(
    (record) => new Date(record.date).toDateString() === today
  );
  const presentToday = todayRecords.filter((r) => r.status === 'present').length;
  const absentToday = todayRecords.filter((r) => r.status === 'absent').length;
  const lateToday = todayRecords.filter((r) => r.status === 'late').length;
  const activeDevices = mockHardwareDevices.filter((d) => d.status === 'active').length;
  const assignedTags = mockRFIDTags.filter((t) => t.status === 'assigned').length;
  const pendingRequests = mockAbsentRequests.filter((r) => r.status === 'pending').length;

  const stats = [
    {
      title: 'Total Employees',
      value: mockEmployees.length,
      icon: Users,
      gradient: 'from-blue-500 to-indigo-600',
      trend: { value: 12, isPositive: true }
    },
    {
      title: 'Departments',
      value: mockDepartments.length,
      icon: Building2,
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      title: 'Present Today',
      value: presentToday,
      icon: UserCheck,
      gradient: 'from-green-500 to-emerald-600',
      trend: { value: 5, isPositive: true }
    },
    {
      title: 'Absent Today',
      value: absentToday,
      icon: UserX,
      gradient: 'from-red-500 to-rose-600',
      trend: { value: 2, isPositive: false }
    },
    {
      title: 'Active Devices',
      value: activeDevices,
      icon: Smartphone,
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      title: 'RFID Tags',
      value: assignedTags,
      icon: CreditCard,
      gradient: 'from-amber-500 to-orange-600',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': return 'bg-green-100 text-green-700';
      case 'absent': return 'bg-red-100 text-red-700';
      case 'late': return 'bg-amber-100 text-amber-700';
      case 'half-day': return 'bg-blue-100 text-blue-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTJ2LTJoMnYyem0wLTRoLTJ2LTJoMnYyem0wLTRoLTJ2LTJoMnYyem0wLTRoLTJ2LTJoMnYyem0wLTRoLTJ2LTJoMnYyem0tNCAwaC0ydi0yaDJ2MnptLTQgMGgtMnYtMmgydjJ6bS00IDBoLTJ2LTJoMnYyem0tNCAwaC0ydi0yaDJ2MnptLTQgMGgtMnYtMmgydjJ6bS00IDBoLTJ2LTJoMnYyem0tNCAwdi0yaDJ2MmgtMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-1">Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}!</h1>
                <p className="text-blue-100">Here's what's happening with your team today.</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">{format(new Date(), 'dd')}</p>
                <p className="text-blue-100">{format(new Date(), 'MMMM yyyy')}</p>
              </div>
            </div>
            <div className="flex gap-6 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{presentToday}</p>
                  <p className="text-xs text-blue-100">Present</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <UserX className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{absentToday}</p>
                  <p className="text-xs text-blue-100">Absent</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{lateToday}</p>
                  <p className="text-xs text-blue-100">Late</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{pendingRequests}</p>
                  <p className="text-xs text-blue-100">Pending Requests</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <Card key={index}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 bg-linear-to-br ${stat.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                    <stat.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium">{stat.title}</p>
                    <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                  </div>
                </div>
                {stat.trend && (
                  <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    stat.trend.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {stat.trend.isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.trend.value}%
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
              <span className="text-sm text-blue-600 font-medium cursor-pointer hover:text-blue-700">View All</span>
            </div>
            <div className="space-y-4">
              {mockAttendanceRecords.slice(0, 6).map((record) => (
                <div key={record.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-semibold text-sm">
                      {record.employeeName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{record.employeeName}</p>
                      <p className="text-xs text-slate-500">{record.department}</p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-3">
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {record.swipeIn ? format(new Date(record.swipeIn), 'hh:mm a') : '--:--'}
                      </p>
                      <p className="text-xs text-slate-500">
                        {record.swipeOut ? format(new Date(record.swipeOut), 'hh:mm a') : 'Not out'}
                      </p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${getStatusColor(record.status)}`}>
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Department Overview */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">Department Overview</h3>
              <span className="text-sm text-blue-600 font-medium cursor-pointer hover:text-blue-700">View All</span>
            </div>
            <div className="space-y-4">
              {mockDepartments.slice(0, 6).map((dept, index) => {
                const colors = [
                  'from-blue-500 to-indigo-600',
                  'from-purple-500 to-pink-600',
                  'from-green-500 to-emerald-600',
                  'from-amber-500 to-orange-600',
                  'from-cyan-500 to-blue-600',
                  'from-red-500 to-rose-600',
                ];
                const percentage = Math.min(Math.round((dept.employeeCount / mockEmployees.length) * 100), 100);

                return (
                  <div key={dept.id} className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 bg-linear-to-br ${colors[index % colors.length]} rounded-xl flex items-center justify-center`}>
                          <Building2 className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 text-sm">{dept.name}</p>
                          <p className="text-xs text-slate-500">{dept.location}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-slate-900">{dept.employeeCount}</p>
                        <p className="text-xs text-slate-500">employees</p>
                      </div>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`bg-linear-to-r ${colors[index % colors.length]} h-1.5 rounded-full transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Pending Leave Requests */}
        {pendingRequests > 0 && (
          <Card>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-linear-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Pending Leave Requests</h3>
                  <p className="text-sm text-slate-500">{pendingRequests} requests awaiting approval</p>
                </div>
              </div>
              <span className="text-sm text-blue-600 font-medium cursor-pointer hover:text-blue-700">View All</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-slate-500 border-b border-slate-200">
                    <th className="pb-3 font-medium">Employee</th>
                    <th className="pb-3 font-medium">Department</th>
                    <th className="pb-3 font-medium">Type</th>
                    <th className="pb-3 font-medium">Duration</th>
                    <th className="pb-3 font-medium">Applied On</th>
                    <th className="pb-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockAbsentRequests.filter(r => r.status === 'pending').slice(0, 3).map((request) => (
                    <tr key={request.id} className="border-b border-slate-100 last:border-0">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-linear-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-semibold text-xs">
                            {request.employeeName.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-medium text-slate-900">{request.employeeName}</span>
                        </div>
                      </td>
                      <td className="py-4 text-slate-600">{request.department}</td>
                      <td className="py-4">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                          request.leaveType === 'sick' ? 'bg-red-100 text-red-700' :
                          request.leaveType === 'casual' ? 'bg-blue-100 text-blue-700' :
                          request.leaveType === 'paid' ? 'bg-green-100 text-green-700' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {request.leaveType.charAt(0).toUpperCase() + request.leaveType.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 text-slate-600">{request.totalDays} day{request.totalDays > 1 ? 's' : ''}</td>
                      <td className="py-4 text-slate-600">{format(new Date(request.appliedDate), 'MMM dd, yyyy')}</td>
                      <td className="py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-xs font-semibold hover:bg-green-200 transition-colors">
                            Approve
                          </button>
                          <button className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-xs font-semibold hover:bg-red-200 transition-colors">
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};
