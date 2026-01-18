import React from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Button, Card, Input } from '../../components/ui';
import {
  Save,
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
  Users,
  Calendar,
  Crown,
  Shield,
  TrendingUp,
  Briefcase,
  CheckCircle,
  Upload,
  Edit3
} from 'lucide-react';
import { mockCompanyProfile, mockDepartments, mockEmployees } from '../../data/mockData';
import { format } from 'date-fns';

export const CompanyProfile: React.FC = () => {
  const handleSave = () => {
    alert('Company profile updated!');
  };

  const activeDepartments = mockDepartments.length;
  const activeEmployees = mockEmployees.filter(e => e.status === 'active').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Company Header Banner */}
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 opacity-95"></div>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -ml-48 -mb-48"></div>
          </div>
          <div className="relative py-8 px-6">
            <div className="flex items-center gap-6">
              {/* Company Logo */}
              <div className="relative group">
                <div className="w-28 h-28 bg-white rounded-2xl shadow-xl flex items-center justify-center">
                  {mockCompanyProfile.logo ? (
                    <img
                      src={mockCompanyProfile.logo}
                      alt={mockCompanyProfile.name}
                      className="w-24 h-24 object-contain rounded-xl"
                    />
                  ) : (
                    <Building2 className="w-14 h-14 text-indigo-600" />
                  )}
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-lg shadow-lg flex items-center justify-center text-slate-600 hover:text-indigo-600 transition-colors opacity-0 group-hover:opacity-100">
                  <Upload className="w-4 h-4" />
                </button>
              </div>

              {/* Company Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-white">{mockCompanyProfile.name}</h1>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium text-white">
                    {mockCompanyProfile.industry}
                  </span>
                </div>
                <div className="flex items-center gap-6 text-white/80">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {mockCompanyProfile.city}, {mockCompanyProfile.country}
                  </span>
                  <span className="flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    {mockCompanyProfile.website}
                  </span>
                  <span className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {mockCompanyProfile.employeeCount} Employees
                  </span>
                </div>
              </div>

              {/* Save Button */}
              <Button
                onClick={handleSave}
                className="bg-white text-indigo-600 hover:bg-white/90 shadow-lg"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </Card>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Total Employees</p>
                <p className="text-3xl font-bold text-slate-900">{mockCompanyProfile.employeeCount}</p>
                <p className="text-xs text-blue-600 font-medium mt-0.5">{activeEmployees} active</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-emerald-500/5 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/25">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Departments</p>
                <p className="text-3xl font-bold text-slate-900">{activeDepartments}</p>
                <p className="text-xs text-emerald-600 font-medium mt-0.5">All active</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-amber-500/5 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/25">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Attendance Rate</p>
                <p className="text-3xl font-bold text-slate-900">94.5%</p>
                <p className="text-xs text-amber-600 font-medium mt-0.5">This month</p>
              </div>
            </div>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-br from-purple-500/5 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 bg-linear-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/25">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Active Devices</p>
                <p className="text-3xl font-bold text-slate-900">17</p>
                <p className="text-xs text-purple-600 font-medium mt-0.5">All connected</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Company Information Form */}
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Company Information</h3>
                  <p className="text-sm text-slate-500">Update your company details</p>
                </div>
              </div>
              <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                <Edit3 className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label="Company Name"
                defaultValue={mockCompanyProfile.name}
              />
              <Input
                label="Industry"
                defaultValue={mockCompanyProfile.industry}
              />
              <div className="relative">
                <Input
                  label="Email"
                  type="email"
                  defaultValue={mockCompanyProfile.email}
                />
                <Mail className="absolute right-4 top-10 w-4 h-4 text-slate-400" />
              </div>
              <div className="relative">
                <Input
                  label="Phone"
                  defaultValue={mockCompanyProfile.phone}
                />
                <Phone className="absolute right-4 top-10 w-4 h-4 text-slate-400" />
              </div>
              <div className="relative md:col-span-2">
                <Input
                  label="Website"
                  defaultValue={mockCompanyProfile.website}
                />
                <Globe className="absolute right-4 top-10 w-4 h-4 text-slate-400" />
              </div>
              <div className="relative md:col-span-2">
                <Input
                  label="Address"
                  defaultValue={mockCompanyProfile.address}
                />
                <MapPin className="absolute right-4 top-10 w-4 h-4 text-slate-400" />
              </div>
              <Input
                label="City"
                defaultValue={mockCompanyProfile.city}
              />
              <Input
                label="State"
                defaultValue={mockCompanyProfile.state}
              />
              <Input
                label="Country"
                defaultValue={mockCompanyProfile.country}
              />
              <Input
                label="Zip Code"
                defaultValue={mockCompanyProfile.zipCode}
              />
            </div>
          </Card>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Subscription Plan Card */}
            <Card className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-amber-400/20 to-orange-400/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-linear-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/25">
                    <Crown className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Subscription Plan</h3>
                    <p className="text-sm text-slate-500">Your current plan details</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-linear-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200/50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-slate-600">Current Plan</span>
                      <span className="px-2 py-0.5 bg-amber-500 text-white text-xs font-semibold rounded-full">PRO</span>
                    </div>
                    <p className="text-xl font-bold text-slate-900">{mockCompanyProfile.planName}</p>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <span className="text-sm text-slate-600">Status</span>
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
                      <CheckCircle className="w-4 h-4" />
                      {mockCompanyProfile.activePlan ? 'Active' : 'Inactive'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <span className="text-sm text-slate-600">Expires On</span>
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {mockCompanyProfile.planExpiryDate
                        ? format(new Date(mockCompanyProfile.planExpiryDate), 'MMM dd, yyyy')
                        : 'N/A'}
                    </span>
                  </div>

                  <Button variant="outline" className="w-full mt-2 border-amber-300 text-amber-700 hover:bg-amber-50">
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade Plan
                  </Button>
                </div>
              </div>
            </Card>

            {/* Quick Stats Card */}
            <Card>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-linear-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/25">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Quick Stats</h3>
                  <p className="text-sm text-slate-500">Company overview</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Users className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-sm text-slate-600">Total Employees</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{mockCompanyProfile.employeeCount}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-sm text-slate-600">Active Users</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{activeEmployees}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Briefcase className="w-4 h-4 text-purple-600" />
                    </div>
                    <span className="text-sm text-slate-600">Departments</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{activeDepartments}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                      <Shield className="w-4 h-4 text-amber-600" />
                    </div>
                    <span className="text-sm text-slate-600">Hardware Devices</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">17</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
