import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Bell, Users, FileText, AlertTriangle, Mail, Smartphone } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function AdminNotificationSettings() {
  const [settings, setSettings] = useState({
    newTeacherSignup: true,
    newStudentSignup: true,
    testCreated: true,
    bulkSubmissions: true,
    systemAlerts: true,
    usageLimits: true,
    emailNotifications: true,
    pushNotifications: false,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    toast({
      title: 'Settings saved',
      description: 'Your notification preferences have been updated.',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Notification Settings</h1>
        <p className="text-muted-foreground">
          Manage how you receive alerts about institute activities
        </p>
      </div>

      {/* User Activity Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            User Activity
          </CardTitle>
          <CardDescription>
            Notifications about teachers and students
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>New Teacher Signups</Label>
              <p className="text-sm text-muted-foreground">
                Get notified when a new teacher joins
              </p>
            </div>
            <Switch
              checked={settings.newTeacherSignup}
              onCheckedChange={() => handleToggle('newTeacherSignup')}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>New Student Signups</Label>
              <p className="text-sm text-muted-foreground">
                Get notified when a new student joins
              </p>
            </div>
            <Switch
              checked={settings.newStudentSignup}
              onCheckedChange={() => handleToggle('newStudentSignup')}
            />
          </div>
        </CardContent>
      </Card>

      {/* Test Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Test Activity
          </CardTitle>
          <CardDescription>
            Notifications about tests and submissions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Test Created</Label>
              <p className="text-sm text-muted-foreground">
                Get notified when teachers create new tests
              </p>
            </div>
            <Switch
              checked={settings.testCreated}
              onCheckedChange={() => handleToggle('testCreated')}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Bulk Submission Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Get daily summary of pending submissions
              </p>
            </div>
            <Switch
              checked={settings.bulkSubmissions}
              onCheckedChange={() => handleToggle('bulkSubmissions')}
            />
          </div>
        </CardContent>
      </Card>

      {/* System Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            System Alerts
          </CardTitle>
          <CardDescription>
            Important system and usage notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>System Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Get notified about system updates and maintenance
              </p>
            </div>
            <Switch
              checked={settings.systemAlerts}
              onCheckedChange={() => handleToggle('systemAlerts')}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Usage Limit Warnings</Label>
              <p className="text-sm text-muted-foreground">
                Get alerts when approaching student/teacher limits
              </p>
            </div>
            <Switch
              checked={settings.usageLimits}
              onCheckedChange={() => handleToggle('usageLimits')}
            />
          </div>
        </CardContent>
      </Card>

      {/* Delivery Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Delivery Preferences
          </CardTitle>
          <CardDescription>
            Choose how you want to receive notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div className="space-y-0.5">
                <Label>Email Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive notifications via email
                </p>
              </div>
            </div>
            <Switch
              checked={settings.emailNotifications}
              onCheckedChange={() => handleToggle('emailNotifications')}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-muted-foreground" />
              <div className="space-y-0.5">
                <Label>Push Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive push notifications on your device
                </p>
              </div>
            </div>
            <Switch
              checked={settings.pushNotifications}
              onCheckedChange={() => handleToggle('pushNotifications')}
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave}>Save Preferences</Button>
      </div>
    </div>
  );
}
