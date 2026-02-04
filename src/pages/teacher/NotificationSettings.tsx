import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Bell, FileText, Clock, CheckCircle, Users, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';

interface NotificationPreference {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  enabled: boolean;
}

export default function TeacherNotificationSettings() {
  const { toast } = useToast();
  
  const [preferences, setPreferences] = useState<NotificationPreference[]>([
    {
      id: 'new_submissions',
      title: 'New Submissions',
      description: 'Get notified when students submit their tests',
      icon: <Upload className="h-5 w-5" />,
      enabled: true,
    },
    {
      id: 'deadlines',
      title: 'Test Deadlines',
      description: 'Receive reminders about upcoming test deadlines',
      icon: <Clock className="h-5 w-5" />,
      enabled: true,
    },
    {
      id: 'pending_evaluations',
      title: 'Pending Evaluations',
      description: 'Reminders for tests that need to be evaluated',
      icon: <CheckCircle className="h-5 w-5" />,
      enabled: true,
    },
    {
      id: 'student_activity',
      title: 'Student Activity',
      description: 'Updates about student progress and submissions',
      icon: <Users className="h-5 w-5" />,
      enabled: false,
    },
    {
      id: 'test_updates',
      title: 'Test Updates',
      description: 'Notifications when test settings are modified',
      icon: <FileText className="h-5 w-5" />,
      enabled: true,
    },
  ]);

  const togglePreference = (id: string) => {
    setPreferences(prev =>
      prev.map(pref =>
        pref.id === id ? { ...pref, enabled: !pref.enabled } : pref
      )
    );
  };

  const handleSave = () => {
    toast({
      title: 'Settings Saved',
      description: 'Your notification preferences have been updated.',
    });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Notification Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage how you receive updates about tests and student submissions.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Bell className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg">Notification Preferences</CardTitle>
              <CardDescription>Choose which notifications you want to receive</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {preferences.map((pref) => (
            <div
              key={pref.id}
              className="flex items-center justify-between gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-muted text-muted-foreground">
                  {pref.icon}
                </div>
                <div>
                  <Label htmlFor={pref.id} className="text-sm font-medium cursor-pointer">
                    {pref.title}
                  </Label>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {pref.description}
                  </p>
                </div>
              </div>
              <Switch
                id={pref.id}
                checked={pref.enabled}
                onCheckedChange={() => togglePreference(pref.id)}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="gradient-primary">
          Save Preferences
        </Button>
      </div>
    </div>
  );
}
