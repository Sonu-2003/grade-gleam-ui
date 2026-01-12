import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  Building2, 
  Users, 
  GraduationCap, 
  CreditCard, 
  Settings, 
  Mail,
  Phone,
  Globe,
  MapPin,
  Save,
  UserPlus,
  Trash2,
  Crown
} from 'lucide-react';
import { mockInstitute, mockUsers } from '@/data/mockData';
import { toast } from 'sonner';

export default function InstituteSettings() {
  const [institute, setInstitute] = useState(mockInstitute);
  const [isSaving, setIsSaving] = useState(false);

  const teachers = mockUsers.filter(u => u.role === 'teacher');
  const students = mockUsers.filter(u => u.role === 'student');

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    toast.success('Settings saved successfully!');
  };

  const studentUsagePercent = (institute.currentStudents / institute.maxStudents) * 100;
  const teacherUsagePercent = (institute.currentTeachers / institute.maxTeachers) * 100;

  return (
    <div className="page-container animate-fade-in">
      <div className="section-header">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Institute Settings</h1>
          <p className="text-muted-foreground">Manage your institute profile, users, and subscription</p>
        </div>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full max-w-2xl">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            <span className="hidden sm:inline">Profile</span>
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">Users</span>
          </TabsTrigger>
          <TabsTrigger value="subscription" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            <span className="hidden sm:inline">Subscription</span>
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">Settings</span>
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Institute Information</CardTitle>
              <CardDescription>Update your institute's profile details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Institute Name</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="name"
                      value={institute.name}
                      onChange={(e) => setInstitute({ ...institute, name: e.target.value })}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={institute.email}
                      onChange={(e) => setInstitute({ ...institute, email: e.target.value })}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      value={institute.phone || ''}
                      onChange={(e) => setInstitute({ ...institute, phone: e.target.value })}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="website"
                      value={institute.website || ''}
                      onChange={(e) => setInstitute({ ...institute, website: e.target.value })}
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="address"
                    value={institute.address || ''}
                    onChange={(e) => setInstitute({ ...institute, address: e.target.value })}
                    className="pl-10"
                  />
                </div>
              </div>

              <Button onClick={handleSave} disabled={isSaving} className="gradient-primary">
                <Save className="h-4 w-4 mr-2" />
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          {/* Usage Summary */}
          <div className="grid sm:grid-cols-2 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <GraduationCap className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Students</p>
                      <p className="text-sm text-muted-foreground">
                        {institute.currentStudents} / {institute.maxStudents}
                      </p>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-primary">{Math.round(studentUsagePercent)}%</span>
                </div>
                <Progress value={studentUsagePercent} className="h-2" />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <Users className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Teachers</p>
                      <p className="text-sm text-muted-foreground">
                        {institute.currentTeachers} / {institute.maxTeachers}
                      </p>
                    </div>
                  </div>
                  <span className="text-2xl font-bold text-accent">{Math.round(teacherUsagePercent)}%</span>
                </div>
                <Progress value={teacherUsagePercent} className="h-2" />
              </CardContent>
            </Card>
          </div>

          {/* Teachers List */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Teachers</CardTitle>
                <CardDescription>Manage teacher accounts</CardDescription>
              </div>
              <Button size="sm" className="gradient-primary">
                <UserPlus className="h-4 w-4 mr-2" />
                Invite Teacher
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teachers.map((teacher) => (
                  <div key={teacher.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {teacher.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{teacher.name}</p>
                        <p className="text-sm text-muted-foreground">{teacher.email}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Students List */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Students</CardTitle>
                <CardDescription>Manage student accounts</CardDescription>
              </div>
              <Button size="sm" className="gradient-primary">
                <UserPlus className="h-4 w-4 mr-2" />
                Add Students
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {students.map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                        <span className="text-sm font-medium text-accent">
                          {student.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{student.name}</p>
                        <p className="text-sm text-muted-foreground">{student.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">{student.batch}</Badge>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Subscription Tab */}
        <TabsContent value="subscription" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>Your subscription details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 p-6 bg-primary/5 rounded-xl border-2 border-primary/20 mb-6">
                <div className="p-3 rounded-full bg-primary/10">
                  <Crown className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-foreground capitalize">{institute.plan}</h3>
                    <Badge className="bg-success text-success-foreground capitalize">
                      {institute.subscriptionStatus}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">
                    {institute.plan === 'professional' ? '$149/month' : 
                     institute.plan === 'starter' ? '$49/month' : 'Custom pricing'}
                  </p>
                </div>
                <Button variant="outline">Change Plan</Button>
              </div>

              <Separator className="my-6" />

              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Plan Limits</h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Students</p>
                    <p className="text-lg font-semibold text-foreground">
                      {institute.currentStudents} / {institute.maxStudents}
                    </p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Teachers</p>
                    <p className="text-lg font-semibold text-foreground">
                      {institute.currentTeachers} / {institute.maxTeachers}
                    </p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Tests</p>
                    <p className="text-lg font-semibold text-foreground">Unlimited</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Storage</p>
                    <p className="text-lg font-semibold text-foreground">50 GB</p>
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-foreground">Need more capacity?</h4>
                  <p className="text-sm text-muted-foreground">Upgrade your plan or contact sales for custom solutions</p>
                </div>
                <Button className="gradient-primary">Upgrade Plan</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Billing History</CardTitle>
              <CardDescription>Your recent invoices</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: 'Jan 1, 2025', amount: '$149.00', status: 'Paid' },
                  { date: 'Dec 1, 2024', amount: '$149.00', status: 'Paid' },
                  { date: 'Nov 1, 2024', amount: '$149.00', status: 'Paid' },
                ].map((invoice, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium text-foreground">{invoice.date}</p>
                      <p className="text-sm text-muted-foreground">Professional Plan</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">{invoice.amount}</p>
                      <Badge variant="secondary" className="bg-success/10 text-success">
                        {invoice.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Configure how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Email notifications for new submissions', enabled: true },
                { label: 'Daily summary of pending evaluations', enabled: true },
                { label: 'Deadline reminders', enabled: false },
                { label: 'Weekly analytics report', enabled: true },
              ].map((setting, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <p className="text-foreground">{setting.label}</p>
                  <Button variant="outline" size="sm">
                    {setting.enabled ? 'Enabled' : 'Disabled'}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-destructive">Danger Zone</CardTitle>
              <CardDescription>Irreversible actions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-destructive/20 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Export all data</p>
                  <p className="text-sm text-muted-foreground">Download all your institute's data</p>
                </div>
                <Button variant="outline">Export</Button>
              </div>
              <div className="flex items-center justify-between p-4 border border-destructive/20 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Delete institute</p>
                  <p className="text-sm text-muted-foreground">Permanently delete your institute and all data</p>
                </div>
                <Button variant="destructive">Delete</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
