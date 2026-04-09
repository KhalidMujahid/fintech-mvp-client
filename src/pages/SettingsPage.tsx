import React, { useState } from 'react';
import { User, Shield, Bell, Building2, LogOut } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { useAuth } from '../context/AuthContext';

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const { user, logout } = useAuth();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Settings saved successfully');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500">Manage your account preferences and security.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-64 flex-shrink-0">
          <Card noPadding className="overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center gap-3">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-primary-700 font-semibold text-lg">{user?.fullName?.charAt(0) || 'U'}</span>
              </div>
              <div>
                <p className="font-semibold text-slate-900">{user?.fullName || 'User'}</p>
                <p className="text-xs text-slate-500">Tier 1 Verified</p>
              </div>
            </div>
            <div className="p-2 space-y-1">
              {[
                { id: 'profile', icon: User, label: 'Personal Info' },
                { id: 'security', icon: Shield, label: 'Security & PIN' },
                { id: 'banks', icon: Building2, label: 'Linked Banks' },
                { id: 'notifications', icon: Bell, label: 'Notifications' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
              <div className="my-2 border-t border-slate-100"></div>
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-danger hover:bg-red-50 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Log Out
              </button>
            </div>
          </Card>
        </div>

        <div className="flex-1">
          <Card>
            {activeTab === 'profile' && (
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-6">Personal Information</h3>
                <form onSubmit={handleSave} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Input label="Full Name" defaultValue={user?.fullName} />
                    <Input label="Email Address" type="email" defaultValue={user?.email} disabled />
                    <Input label="Phone Number" defaultValue={user?.phone} />
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <Button type="submit">Save Changes</Button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-6">Change Password</h3>
                <form onSubmit={handleSave} className="space-y-5 max-w-md">
                  <Input label="Current Password" type="password" />
                  <Input label="New Password" type="password" />
                  <Input label="Confirm New Password" type="password" />
                  <div className="pt-4">
                    <Button type="submit">Update Password</Button>
                  </div>
                </form>

                <div className="mt-10 pt-8 border-t border-slate-100">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Transaction PIN</h3>
                  <p className="text-sm text-slate-500 mb-4">Your 4-digit PIN is required to authorize all transactions.</p>
                  <Button variant="outline">Change PIN</Button>
                </div>
              </div>
            )}

            {activeTab === 'banks' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-slate-900">Linked Bank Accounts</h3>
                  <Button size="sm">Add Account</Button>
                </div>
                <div className="space-y-4">
                  <div className="p-4 border border-slate-200 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">Guaranty Trust Bank</p>
                        <p className="text-sm text-slate-500">012***7890</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-danger hover:bg-red-50">Remove</Button>
                  </div>
                  <div className="p-4 border border-slate-200 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">Zenith Bank</p>
                        <p className="text-sm text-slate-500">201***4567</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-danger hover:bg-red-50">Remove</Button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-6">Notification Preferences</h3>
                <div className="space-y-6">
                  {[
                    { title: 'Email Receipts', desc: 'Receive transaction receipts via email' },
                    { title: 'Push Notifications', desc: 'Get instant alerts for account activity' },
                    { title: 'Marketing Updates', desc: 'Receive news about new features and promos' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-slate-900">{item.title}</p>
                        <p className="text-sm text-slate-500">{item.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked={i !== 2} />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}