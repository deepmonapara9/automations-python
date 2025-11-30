import { NavigationBar } from '@/components/layout/NavigationBar'
import { Footer } from '@/components/layout/Footer'
import { SectionContainer } from '@/components/layout/SectionContainer'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Badge } from '@/components/ui/Badge'
import { Separator } from '@/components/ui/Separator'
import { motion } from 'framer-motion'
import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Database,
  CreditCard,
  Key,
  Trash2,
  Save,
  Download,
  Upload
} from 'lucide-react'
import { StaggerContainer, StaggerItem } from '@/components/layout/MotionWrapper'

// Mock settings data
const settingsData = {
  profile: {
    name: 'John Doe',
    email: 'john.doe@example.com',
    company: 'AutoSyncer Inc.',
    role: 'Developer',
    timezone: 'America/New_York'
  },
  notifications: {
    emailAlerts: true,
    pushNotifications: true,
    weeklyReports: false,
    criticalAlerts: true,
    maintenanceMode: false
  },
  security: {
    twoFactorEnabled: true,
    apiAccess: true,
    sessionTimeout: '24 hours',
    lastPasswordChange: '30 days ago'
  },
  preferences: {
    theme: 'dark',
    language: 'English',
    dateFormat: 'MM/DD/YYYY',
    timezone: 'UTC-5'
  }
}

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />

      <main>
        {/* Header */}
        <SectionContainer className="py-12">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">
                  Settings
                </h1>
                <p className="text-lg text-text-muted">
                  Manage your account preferences and configurations
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
                <Button className="bg-accent hover:bg-accent-hover">
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          </motion.div>
        </SectionContainer>

        {/* Settings Sections */}
        <SectionContainer className="pb-20">
          <StaggerContainer className="max-w-4xl mx-auto space-y-8">
            {/* Profile Settings */}
            <StaggerItem>
              <motion.div
                className="bg-surface border border-border rounded-xl p-6"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <User className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-semibold text-foreground">
                    Profile Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name" className="text-foreground">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      defaultValue={settingsData.profile.name}
                      className="bg-surface-alt border-border"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-foreground">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      defaultValue={settingsData.profile.email}
                      className="bg-surface-alt border-border"
                    />
                  </div>

                  <div>
                    <Label htmlFor="company" className="text-foreground">
                      Company
                    </Label>
                    <Input
                      id="company"
                      defaultValue={settingsData.profile.company}
                      className="bg-surface-alt border-border"
                    />
                  </div>

                  <div>
                    <Label htmlFor="role" className="text-foreground">
                      Role
                    </Label>
                    <Input
                      id="role"
                      defaultValue={settingsData.profile.role}
                      className="bg-surface-alt border-border"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="timezone" className="text-foreground">
                      Timezone
                    </Label>
                    <Input
                      id="timezone"
                      defaultValue={settingsData.profile.timezone}
                      className="bg-surface-alt border-border"
                    />
                  </div>
                </div>
              </motion.div>
            </StaggerItem>

            {/* Notification Settings */}
            <StaggerItem>
              <motion.div
                className="bg-surface border border-border rounded-xl p-6"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <Bell className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-semibold text-foreground">
                    Notification Preferences
                  </h2>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      key: 'emailAlerts',
                      label: 'Email Alerts',
                      description: 'Receive email notifications for important updates',
                      enabled: settingsData.notifications.emailAlerts
                    },
                    {
                      key: 'pushNotifications',
                      label: 'Push Notifications',
                      description: 'Get push notifications in your browser',
                      enabled: settingsData.notifications.pushNotifications
                    },
                    {
                      key: 'weeklyReports',
                      label: 'Weekly Reports',
                      description: 'Receive weekly summary of your automation activity',
                      enabled: settingsData.notifications.weeklyReports
                    },
                    {
                      key: 'criticalAlerts',
                      label: 'Critical Alerts',
                      description: 'Immediate notifications for critical system issues',
                      enabled: settingsData.notifications.criticalAlerts
                    }
                  ].map((setting) => (
                    <div key={setting.key} className="flex items-center justify-between py-3">
                      <div className="flex-1">
                        <div className="text-foreground font-medium">
                          {setting.label}
                        </div>
                        <div className="text-sm text-text-muted">
                          {setting.description}
                        </div>
                      </div>
                      <motion.button
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          setting.enabled ? 'bg-accent' : 'bg-surface-alt border border-border'
                        }`}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {}} // Toggle logic would go here
                      >
                        <motion.span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            setting.enabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                          layout
                        />
                      </motion.button>
                    </div>
                  ))}
                </div>
              </motion.div>
            </StaggerItem>

            {/* Security Settings */}
            <StaggerItem>
              <motion.div
                className="bg-surface border border-border rounded-xl p-6"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-semibold text-foreground">
                    Security Settings
                  </h2>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-foreground font-medium">
                        Two-Factor Authentication
                      </div>
                      <div className="text-sm text-text-muted">
                        Add an extra layer of security to your account
                      </div>
                    </div>
                    <Badge variant={settingsData.security.twoFactorEnabled ? 'success' : 'error'} dot>
                      {settingsData.security.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                    </Badge>
                  </div>

                  <Separator className="border-border" />

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-foreground font-medium">
                        API Access
                      </div>
                      <div className="text-sm text-text-muted">
                        Manage API tokens and permissions
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Key className="h-4 w-4 mr-2" />
                      Manage
                    </Button>
                  </div>

                  <Separator className="border-border" />

                  <div>
                    <div className="text-foreground font-medium mb-2">
                      Session Timeout
                    </div>
                    <Input
                      defaultValue={settingsData.security.sessionTimeout}
                      className="bg-surface-alt border-border max-w-xs"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-foreground font-medium">
                        Last Password Change
                      </div>
                      <div className="text-sm text-text-muted">
                        {settingsData.security.lastPasswordChange}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Change Password
                    </Button>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>

            {/* Danger Zone */}
            <StaggerItem>
              <motion.div
                className="bg-surface border border-error/20 rounded-xl p-6"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <Trash2 className="h-5 w-5 text-error" />
                  <h2 className="text-xl font-semibold text-error">
                    Danger Zone
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3">
                    <div>
                      <div className="text-foreground font-medium">
                        Delete Account
                      </div>
                      <div className="text-sm text-text-muted">
                        Permanently delete your account and all associated data
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="border-error text-error hover:bg-error hover:text-white">
                      Delete Account
                    </Button>
                  </div>

                  <div className="flex items-center justify-between py-3">
                    <div>
                      <div className="text-foreground font-medium">
                        Export Data
                      </div>
                      <div className="text-sm text-text-muted">
                        Download all your data in JSON format
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          </StaggerContainer>
        </SectionContainer>
      </main>

      <Footer />
    </div>
  )
}