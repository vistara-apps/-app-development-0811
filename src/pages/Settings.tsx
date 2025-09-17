import React, { useState } from 'react'
import { User, Bell, CreditCard, Shield, Globe, Smartphone } from 'lucide-react'
import DashboardCard from '../components/ui/DashboardCard'

export default function Settings() {
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      telegram: false,
      push: true,
      alerts: true
    },
    subscription: {
      plan: 'Pro',
      status: 'Active',
      nextBilling: '2024-02-15'
    },
    preferences: {
      theme: 'light',
      timezone: 'UTC',
      currency: 'USD',
      language: 'English'
    }
  })

  const handleNotificationChange = (key: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value
      }
    }))
  }

  const handlePreferenceChange = (key: string, value: string) => {
    setSettings(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: value
      }
    }))
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-neutral-900">Settings</h1>
        <p className="mt-1 text-gray-500">Manage your account preferences and subscription</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Account Information */}
          <DashboardCard className="p-6">
            <div className="flex items-center mb-4">
              <User className="w-5 h-5 text-primary mr-2" />
              <h3 className="text-lg font-semibold text-neutral-900">Account Information</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  defaultValue="user@example.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Display Name
                </label>
                <input
                  type="text"
                  defaultValue="FlowLens User"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Wallet Address (Optional)
                </label>
                <input
                  type="text"
                  placeholder="0x742d35cc6c6e..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                />
              </div>
              <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-fast">
                Save Changes
              </button>
            </div>
          </DashboardCard>

          {/* Notification Settings */}
          <DashboardCard className="p-6">
            <div className="flex items-center mb-4">
              <Bell className="w-5 h-5 text-primary mr-2" />
              <h3 className="text-lg font-semibold text-neutral-900">Notification Preferences</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-neutral-900">Email Notifications</div>
                  <div className="text-sm text-gray-500">Receive alerts via email</div>
                </div>
                <button
                  onClick={() => handleNotificationChange('email', !settings.notifications.email)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                    settings.notifications.email ? 'bg-primary' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.notifications.email ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-neutral-900">Telegram Notifications</div>
                  <div className="text-sm text-gray-500">Receive alerts via Telegram bot</div>
                </div>
                <button
                  onClick={() => handleNotificationChange('telegram', !settings.notifications.telegram)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                    settings.notifications.telegram ? 'bg-primary' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.notifications.telegram ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-neutral-900">Push Notifications</div>
                  <div className="text-sm text-gray-500">Browser push notifications</div>
                </div>
                <button
                  onClick={() => handleNotificationChange('push', !settings.notifications.push)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                    settings.notifications.push ? 'bg-primary' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.notifications.push ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-neutral-900">Alert Notifications</div>
                  <div className="text-sm text-gray-500">Receive configured alert notifications</div>
                </div>
                <button
                  onClick={() => handleNotificationChange('alerts', !settings.notifications.alerts)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                    settings.notifications.alerts ? 'bg-primary' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.notifications.alerts ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </DashboardCard>

          {/* Preferences */}
          <DashboardCard className="p-6">
            <div className="flex items-center mb-4">
              <Globe className="w-5 h-5 text-primary mr-2" />
              <h3 className="text-lg font-semibold text-neutral-900">Preferences</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Theme
                </label>
                <select
                  value={settings.preferences.theme}
                  onChange={(e) => handlePreferenceChange('theme', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Timezone
                </label>
                <select
                  value={settings.preferences.timezone}
                  onChange={(e) => handlePreferenceChange('timezone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                >
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">Eastern Time</option>
                  <option value="America/Los_Angeles">Pacific Time</option>
                  <option value="Europe/London">London</option>
                  <option value="Asia/Tokyo">Tokyo</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Currency
                </label>
                <select
                  value={settings.preferences.currency}
                  onChange={(e) => handlePreferenceChange('currency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="JPY">JPY</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Language
                </label>
                <select
                  value={settings.preferences.language}
                  onChange={(e) => handlePreferenceChange('language', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                >
                  <option value="English">English</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="German">German</option>
                  <option value="Japanese">Japanese</option>
                </select>
              </div>
            </div>
          </DashboardCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Subscription Info */}
          <DashboardCard className="p-6">
            <div className="flex items-center mb-4">
              <CreditCard className="w-5 h-5 text-primary mr-2" />
              <h3 className="text-lg font-semibold text-neutral-900">Subscription</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Current Plan</span>
                <span className="text-sm font-medium text-neutral-900">{settings.subscription.plan}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Status</span>
                <span className="text-sm font-medium text-success">{settings.subscription.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Next Billing</span>
                <span className="text-sm font-medium text-neutral-900">{settings.subscription.nextBilling}</span>
              </div>
              <div className="pt-3 border-t border-neutral-100">
                <button className="w-full px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-fast">
                  Manage Subscription
                </button>
              </div>
            </div>
          </DashboardCard>

          {/* Security */}
          <DashboardCard className="p-6">
            <div className="flex items-center mb-4">
              <Shield className="w-5 h-5 text-primary mr-2" />
              <h3 className="text-lg font-semibold text-neutral-900">Security</h3>
            </div>
            <div className="space-y-3">
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-fast text-left">
                Change Password
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-fast text-left">
                Enable 2FA
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-fast text-left">
                API Keys
              </button>
            </div>
          </DashboardCard>

          {/* Mobile App */}
          <DashboardCard className="p-6">
            <div className="flex items-center mb-4">
              <Smartphone className="w-5 h-5 text-primary mr-2" />
              <h3 className="text-lg font-semibold text-neutral-900">Mobile App</h3>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              Get the FlowLens mobile app for on-the-go monitoring
            </p>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-fast">
                Download for iOS
              </button>
              <button className="w-full px-4 py-2 bg-success text-white rounded-lg hover:bg-success/90 transition-fast">
                Download for Android
              </button>
            </div>
          </DashboardCard>
        </div>
      </div>
    </div>
  )
}