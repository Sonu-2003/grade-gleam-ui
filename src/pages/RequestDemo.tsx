import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GraduationCap, ArrowLeft, Check, Phone, Mail, Clock } from 'lucide-react';
import { toast } from 'sonner';

export default function RequestDemo() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    instituteName: '',
    contactName: '',
    email: '',
    phone: '',
    studentCount: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.instituteName.trim()) {
      newErrors.instituteName = 'Institute name is required';
    }
    if (!formData.contactName.trim()) {
      newErrors.contactName = 'Contact name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.studentCount) {
      newErrors.studentCount = 'Please select student count';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Demo request submitted successfully!');
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center shadow-card">
          <CardContent className="pt-12 pb-8">
            <div className="mx-auto w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mb-6">
              <Check className="h-8 w-8 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">Thank You!</h2>
            <p className="text-muted-foreground mb-6">
              We've received your demo request. Our team will contact you within 24 hours to schedule a personalized demo.
            </p>
            <div className="space-y-4 text-left bg-muted/50 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <span>Response time: Within 24 hours</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>Demo duration: 30 minutes</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span>Check your inbox for confirmation</span>
              </div>
            </div>
            <Link to="/">
              <Button className="gradient-primary">Back to Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Navigation */}
      <nav className="bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-2 rounded-lg gradient-primary">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl text-foreground">Skilletric</span>
            </Link>
            <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side - Info */}
          <div className="lg:sticky lg:top-24">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Request a Demo
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              See how Skilletric can transform your institute's examination process. 
              Our team will give you a personalized walkthrough.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">30-Minute Personalized Demo</h3>
                  <p className="text-muted-foreground">Get a complete walkthrough tailored to your institute's needs</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Check className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">No Commitment Required</h3>
                  <p className="text-muted-foreground">Explore the platform risk-free before making any decisions</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Quick Response</h3>
                  <p className="text-muted-foreground">Our team will reach out within 24 hours</p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-muted/50 rounded-xl">
              <p className="text-sm text-muted-foreground mb-3">Trusted by institutes like:</p>
              <div className="flex flex-wrap gap-4">
                <span className="text-sm font-medium text-foreground bg-background px-3 py-1 rounded-full">Delhi International School</span>
                <span className="text-sm font-medium text-foreground bg-background px-3 py-1 rounded-full">Cambridge Prep Academy</span>
                <span className="text-sm font-medium text-foreground bg-background px-3 py-1 rounded-full">Singapore Learning Hub</span>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Tell us about your institute</CardTitle>
              <CardDescription>Fill out the form and we'll get back to you shortly</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="instituteName">Institute Name *</Label>
                  <Input
                    id="instituteName"
                    placeholder="e.g., Springfield Academy"
                    value={formData.instituteName}
                    onChange={(e) => setFormData({ ...formData, instituteName: e.target.value })}
                    className={errors.instituteName ? 'border-destructive' : ''}
                  />
                  {errors.instituteName && (
                    <p className="text-sm text-destructive">{errors.instituteName}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactName">Your Name *</Label>
                  <Input
                    id="contactName"
                    placeholder="e.g., John Smith"
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    className={errors.contactName ? 'border-destructive' : ''}
                  />
                  {errors.contactName && (
                    <p className="text-sm text-destructive">{errors.contactName}</p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Work Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@institute.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={errors.email ? 'border-destructive' : ''}
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="studentCount">Number of Students *</Label>
                  <Select 
                    value={formData.studentCount} 
                    onValueChange={(value) => setFormData({ ...formData, studentCount: value })}
                  >
                    <SelectTrigger className={errors.studentCount ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-50">1 - 50 students</SelectItem>
                      <SelectItem value="51-100">51 - 100 students</SelectItem>
                      <SelectItem value="101-250">101 - 250 students</SelectItem>
                      <SelectItem value="251-500">251 - 500 students</SelectItem>
                      <SelectItem value="501-1000">501 - 1,000 students</SelectItem>
                      <SelectItem value="1000+">1,000+ students</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.studentCount && (
                    <p className="text-sm text-destructive">{errors.studentCount}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Additional Information</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your current process, specific requirements, or questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full gradient-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Request Demo'}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By submitting, you agree to our Privacy Policy and Terms of Service.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
