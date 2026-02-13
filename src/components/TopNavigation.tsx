import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Menu, 
  Bell, 
  ChevronDown, 
  LogOut,
  LayoutDashboard,
  FileText,
  ClipboardList,
  BarChart3,
  PlusCircle,
  Users,
  GraduationCap,
  Settings,
  User
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';
import { cn } from '@/lib/utils';
import { ProfileSettingsDialog } from './ProfileSettingsDialog';

export function TopNavigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const studentLinks = [
    { to: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/student/tests', icon: FileText, label: 'My Tests' },
    { to: '/student/reports', icon: BarChart3, label: 'Report Card' },
  ];

  const teacherLinks = [
    { to: '/teacher/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/teacher/tests', icon: FileText, label: 'Manage Tests' },
    { to: '/teacher/create-test', icon: PlusCircle, label: 'Create Test' },
    { to: '/teacher/submissions', icon: ClipboardList, label: 'Submissions' },
    { to: '/teacher/students', icon: Users, label: 'Students' },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/teachers', icon: Users, label: 'Teachers' },
    { to: '/admin/students', icon: GraduationCap, label: 'Students' },
    { to: '/admin/tests', icon: FileText, label: 'All Tests' },
    { to: '/admin/settings', icon: Settings, label: 'Institute Settings' },
  ];

  const links = user?.role === 'institute_admin' 
    ? adminLinks 
    : user?.role === 'teacher' 
      ? teacherLinks 
      : studentLinks;

  const isActive = (path: string) => location.pathname.startsWith(path);

  const NavLinks = ({ isMobile = false, onLinkClick }: { isMobile?: boolean; onLinkClick?: () => void }) => (
    <>
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <Button
            key={link.to}
            variant="ghost"
            className={cn(
              isMobile 
                ? 'w-full justify-start gap-3 h-12' 
                : 'gap-2 px-3',
              isActive(link.to) && 'bg-primary/10 text-primary'
            )}
            onClick={() => {
              navigate(link.to);
              onLinkClick?.();
            }}
          >
            <Icon className="h-4 w-4" />
            <span>{link.label}</span>
          </Button>
        );
      })}
    </>
  );

  return (
    <>
      <header className="sticky top-0 z-30 bg-card border-b border-border">
        <div className="flex items-center justify-between px-4 py-3 lg:px-6">
          {/* Logo and Desktop Nav */}
          <div className="flex items-center gap-6">
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => navigate(user?.role === 'institute_admin' ? '/admin/dashboard' : user?.role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard')}
            >
              <div className="p-2 rounded-lg gradient-primary">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-semibold text-foreground text-sm">Skilletric</h1>
                <p className="text-xs text-muted-foreground">Evaluation Portal</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <NavLinks />
            </nav>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notifications dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72 bg-popover">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex flex-col items-start gap-1 cursor-pointer">
                  <span className="font-medium text-sm">New test assigned</span>
                  <span className="text-xs text-muted-foreground">Mathematics - Chapter 5</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex flex-col items-start gap-1 cursor-pointer">
                  <span className="font-medium text-sm">Deadline approaching</span>
                  <span className="text-xs text-muted-foreground">Physics test due in 2 days</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex flex-col items-start gap-1 cursor-pointer">
                  <span className="font-medium text-sm">Results published</span>
                  <span className="text-xs text-muted-foreground">Chemistry - Organic Chemistry</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="text-center justify-center text-primary cursor-pointer"
                  onClick={() => navigate(user?.role === 'teacher' ? '/teacher/notifications' : user?.role === 'institute_admin' ? '/admin/notifications' : '/student/notifications')}
                >
                  View all notifications
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 px-2 sm:px-3">
                  <Avatar className="h-8 w-8">
                    {user?.avatar ? (
                      <AvatarImage src={user.avatar} alt={user.name} />
                    ) : (
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {user?.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <span className="hidden sm:block text-sm font-medium max-w-24 truncate">
                    {user?.name || 'User'}
                  </span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground hidden sm:block" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-popover">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span>{user?.name}</span>
                    <span className="text-xs text-muted-foreground font-normal capitalize">
                      {user?.role?.replace('_', ' ')}
                    </span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="cursor-pointer"
                  onClick={() => setProfileDialogOpen(true)}
                >
                  <User className="h-4 w-4 mr-2" />
                  Edit Profile
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer"
                  onClick={() => navigate(
                    user?.role === 'teacher' 
                      ? '/teacher/notifications' 
                      : user?.role === 'institute_admin' 
                        ? '/admin/notifications' 
                        : '/student/notifications'
                  )}
                >
                  <Bell className="h-4 w-4 mr-2" />
                  Notification Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="cursor-pointer text-destructive focus:text-destructive"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <div className="p-2 rounded-lg gradient-primary">
                      <GraduationCap className="h-5 w-5 text-primary-foreground" />
                    </div>
                    Skilletric
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-1">
                  <NavLinks isMobile onLinkClick={() => setMobileMenuOpen(false)} />
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <ProfileSettingsDialog 
        open={profileDialogOpen} 
        onOpenChange={setProfileDialogOpen} 
      />
    </>
  );
}
