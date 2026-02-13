import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { GraduationCap, User, BookOpen, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }

    if (!password.trim()) {
      setError('Please enter your password');
      return;
    }

    setIsLoading(true);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const success = login(email, password, role);
    
    if (success) {
      const redirectPath = role === 'institute_admin' 
        ? '/admin/dashboard' 
        : role === 'teacher' 
          ? '/teacher/dashboard' 
          : '/student/dashboard';
      navigate(redirectPath);
    } else {
      setError('Invalid credentials. Please try again.');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl gradient-primary mb-4">
            <GraduationCap className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Skilletric Portal</h1>
          <p className="text-muted-foreground mt-1">Test & Evaluation System</p>
        </div>

        <Card className="shadow-card border-border/50">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl">Welcome back</CardTitle>
            <CardDescription>Sign in to access your dashboard</CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Role Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">I am a</Label>
                <RadioGroup 
                  value={role} 
                  onValueChange={(value) => setRole(value as UserRole)}
                  className="grid grid-cols-3 gap-3"
                >
                  <Label
                    htmlFor="role-student"
                    className={cn(
                      'flex flex-col items-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-all',
                      role === 'student' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    )}
                  >
                    <RadioGroupItem value="student" id="role-student" className="sr-only" />
                    <div className={cn(
                      'p-2 rounded-full',
                      role === 'student' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                    )}>
                      <User className="h-4 w-4" />
                    </div>
                    <span className="font-medium text-sm">Student</span>
                  </Label>

                  <Label
                    htmlFor="role-teacher"
                    className={cn(
                      'flex flex-col items-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-all',
                      role === 'teacher' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    )}
                  >
                    <RadioGroupItem value="teacher" id="role-teacher" className="sr-only" />
                    <div className={cn(
                      'p-2 rounded-full',
                      role === 'teacher' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                    )}>
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <span className="font-medium text-sm">Teacher</span>
                  </Label>

                  <Label
                    htmlFor="role-admin"
                    className={cn(
                      'flex flex-col items-center gap-2 p-4 rounded-lg border-2 cursor-pointer transition-all',
                      role === 'institute_admin' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    )}
                  >
                    <RadioGroupItem value="institute_admin" id="role-admin" className="sr-only" />
                    <div className={cn(
                      'p-2 rounded-full',
                      role === 'institute_admin' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                    )}>
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <span className="font-medium text-sm">Admin</span>
                  </Label>
                </RadioGroup>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@institute.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-focus"
                  autoComplete="email"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-focus"
                  autoComplete="current-password"
                />
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-lg">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              {/* Submit */}
              <Button 
                type="submit" 
                className="w-full gradient-primary hover:opacity-90 transition-opacity"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>

              {/* Demo hint */}
              <p className="text-xs text-center text-muted-foreground">
                Demo mode: Enter any email and password to continue
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
