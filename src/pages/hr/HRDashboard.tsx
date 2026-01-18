import React from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Card } from '../../components/ui';
import {
  Users,
  UserCheck,
  UserX,
  Clock,
  Calendar,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle
} from 'lucide-react';
import { mockEmployees, mockAttendanceRecords, mockAbsentRequests } from '../../data/mockData';
import { format } from 'date-fns';

export const HRDashboard: React.FC = () => {
  const today = new Date().toDateString();
  const todayRecords = mockAttendanceRecords.filter(
    (record) => new Date(record.date).toDateString() === today
  );
  const presentToday = todayRecords.filter((r) => r.status === 'present').length;
  const lateToday = todayRecords.filter((r) => r.status === 'late').length;
  const absentToday = mockEmployees.length - presentToday;
  const pendingRequests = mockAbsentRequests.filter((r) => r.status === 'pending').length;
  const attendanceRate = mockEmployees.length > 0
    ? ((presentToday / mockEmployees.length) * 100).toFixed(1)
    : 0;

  const stats = [
    {
      title: 'Total Employees',
      value: mockEmployees.length,
      icon: Users,
      gradient: 'from-blue-500 to-indigo-600',
      bgGradient: 'from-blue-500/5 to-indigo-500/10',
      shadowColor: 'shadow-blue-500/25',
      trend: { value: 8, isPositive: true }
    },
    {
      title: 'Present Today',
      value: presentToday,
      icon: UserCheck,
      gradient: 'from-green-500 to-emerald-600',
      bgGradient: 'from-green-500/5 to-emerald-500/10',
      shadowColor: 'shadow-green-500/25',
      trend: { value: 5, isPositive: true }
    },
    {
      title: 'Absent Today',
      value: absentToday,
      icon: UserX,
      gradient: 'from-red-500 to-rose-600',
      bgGradient: 'from-red-500/5 to-rose-500/10',
      shadowColor: 'shadow-red-500/25',
      trend: { value: 2, isPositive: false }
    },
    {
      title: 'Pending Requests',
      value: pendingRequests,
      icon: AlertCircle,
      gradient: 'from-amber-500 to-orange-600',
      bgGradient: 'from-amber-500/5 to-orange-500/10',
      shadowColor: 'shadow-amber-500/25',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -ml-48 -mb-48"></div>
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-1">
                  Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}!
                </h1>
                <p className="text-emerald-100">Manage your team's attendance and leave requests.</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">{format(new Date(), 'dd')}</p>
                <p className="text-emerald-100">{format(new Date(), 'MMMM yyyy')}</p>
              </div>
            </div>
            <div className="flex gap-6 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{presentToday}</p>
                  <p className="text-xs text-emerald-100">Present</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{lateToday}</p>
                  <p className="text-xs text-emerald-100">Late</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{attendanceRate}%</p>
                  <p className="text-xs text-emerald-100">Attendance Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, index) => (
            <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
              <div className={`absolute inset-0 bg-linear-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              <div className="relative flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 bg-linear-to-br ${stat.gradient} rounded-2xl flex items-center justify-center shadow-lg ${stat.shadowColor}`}>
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
          {/* Today's Attendance */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <UserCheck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Today's Attendance</h3>
                  <p className="text-sm text-slate-500">{todayRecords.length} employees checked in</p>
                </div>
              </div>
              <span className="text-sm text-blue-600 font-medium cursor-pointer hover:text-blue-700">View All</span>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {todayRecords.slice(0, 8).map((record) => (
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
                  <div className="text-right">
                    <p className="text-sm font-medium text-slate-900">
                      {record.swipeIn ? format(new Date(record.swipeIn), 'hh:mm a') : 'Absent'}
                    </p>
                    <p className="text-xs text-slate-500">
                      {record.workingHours ? `${record.workingHours} hrs` : '-'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Pending Leave Requests */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-linear-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/25">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Pending Leave Requests</h3>
                  <p className="text-sm text-slate-500">{pendingRequests} requests awaiting approval</p>
                </div>
              </div>
              <span className="text-sm text-blue-600 font-medium cursor-pointer hover:text-blue-700">View All</span>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {mockAbsentRequests.filter(r => r.status === 'pending').slice(0, 8).map((request) => (
                <div key={request.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-linear-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center text-white font-semibold text-sm">
                      {request.employeeName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{request.employeeName}</p>
                      <p className="text-xs text-slate-500 capitalize">{request.leaveType} leave</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">{request.totalDays} days</p>
                    <span className="inline-block px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full">
                      Pending
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};
