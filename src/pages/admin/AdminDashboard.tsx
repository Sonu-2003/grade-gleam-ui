import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  GraduationCap, 
  FileText, 
  TrendingUp, 
  Activity,
  Calendar,
  CheckCircle,
  Clock,
  ChevronRight
} from 'lucide-react';
import { mockUsers, mockTests, mockSubmissions, mockInstitute } from '@/data/mockData';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();
  
  const teachers = mockUsers.filter(u => u.role === 'teacher');
  const students = mockUsers.filter(u => u.role === 'student');
  const totalTests = mockTests.length;
  const pendingSubmissions = mockSubmissions.filter(s => s.status === 'submitted').length;
  const evaluatedSubmissions = mockSubmissions.filter(s => s.status === 'evaluated').length;

  const stats = [
    {
      title: 'Total Teachers',
      value: teachers.length,
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      link: '/admin/teachers',
    },
    {
      title: 'Total Students',
      value: students.length,
      icon: GraduationCap,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      link: '/admin/students',
    },
    {
      title: 'Total Tests',
      value: totalTests,
      icon: FileText,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      link: '/admin/tests',
    },
    {
      title: 'Pending Review',
      value: pendingSubmissions,
      icon: Clock,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
      link: '/admin/tests',
    },
  ];

  const recentTeachers = teachers.slice(0, 5);
  const recentStudents = students.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to {mockInstitute.name} administration panel
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card 
            key={stat.title} 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => navigate(stat.link)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Institute Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Institute Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Plan</p>
              <p className="text-lg font-semibold capitalize">{mockInstitute.plan}</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Status</p>
              <p className="text-lg font-semibold capitalize text-green-600">{mockInstitute.subscriptionStatus}</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Student Limit</p>
              <p className="text-lg font-semibold">{mockInstitute.currentStudents} / {mockInstitute.maxStudents}</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Teacher Limit</p>
              <p className="text-lg font-semibold">{mockInstitute.currentTeachers} / {mockInstitute.maxTeachers}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Teachers */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Recent Teachers
            </CardTitle>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('/admin/teachers')}
            >
              View All <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTeachers.map((teacher) => (
                <div 
                  key={teacher.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">
                        {teacher.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">{teacher.name}</p>
                      <p className="text-xs text-muted-foreground">{teacher.email}</p>
                    </div>
                  </div>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Students */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5" />
              Recent Students
            </CardTitle>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('/admin/students')}
            >
              View All <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentStudents.map((student) => (
                <div 
                  key={student.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center">
                      <span className="text-sm font-medium">
                        {student.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">{student.name}</p>
                      <p className="text-xs text-muted-foreground">{student.batch}</p>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                    {student.batch}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => navigate('/admin/teachers')}>
              <Users className="h-4 w-4 mr-2" />
              Manage Teachers
            </Button>
            <Button onClick={() => navigate('/admin/students')}>
              <GraduationCap className="h-4 w-4 mr-2" />
              Manage Students
            </Button>
            <Button variant="outline" onClick={() => navigate('/admin/tests')}>
              <FileText className="h-4 w-4 mr-2" />
              View All Tests
            </Button>
            <Button variant="outline" onClick={() => navigate('/admin/settings')}>
              <Activity className="h-4 w-4 mr-2" />
              Institute Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
