import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  GraduationCap, 
  FileText, 
  Upload, 
  CheckCircle, 
  BarChart3, 
  Users, 
  Shield,
  ArrowRight,
  Star,
  Check,
  ChevronRight
} from 'lucide-react';
import { landingStats, testimonials, pricingPlans } from '@/data/mockData';

const featureIcons: Record<string, React.ReactNode> = {
  FileText: <FileText className="h-6 w-6" />,
  Upload: <Upload className="h-6 w-6" />,
  CheckCircle: <CheckCircle className="h-6 w-6" />,
  BarChart3: <BarChart3 className="h-6 w-6" />,
  Users: <Users className="h-6 w-6" />,
  Shield: <Shield className="h-6 w-6" />,
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg gradient-primary">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl text-foreground">Skilletric</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
              <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
              <Link to="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link to="/request-demo">
                <Button className="gradient-primary">Request Demo</Button>
              </Link>
            </div>
            <div className="md:hidden">
              <Link to="/login">
                <Button size="sm" className="gradient-primary">Sign In</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Star className="h-4 w-4 fill-current" />
              Trusted by 500+ Educational Institutes
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Eliminate Physical Test Coordinators.{' '}
              <span className="text-primary">Go Digital.</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              The complete test & evaluation platform for modern educational institutes. 
              Create tests, collect submissions, evaluate online, and generate reports — all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/request-demo">
                <Button size="lg" className="gradient-primary text-lg px-8">
                  Request a Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            {landingStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Stop Managing Paper. Start Managing Education.
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-full bg-destructive/10 text-destructive mt-1">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">No more physical answer sheet collection</h3>
                    <p className="text-muted-foreground">Students submit PDFs online. No courier, no lost papers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-full bg-destructive/10 text-destructive mt-1">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">No manual tracking spreadsheets</h3>
                    <p className="text-muted-foreground">Automatic submission tracking and deadline management.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-full bg-destructive/10 text-destructive mt-1">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">No test coordinator salaries</h3>
                    <p className="text-muted-foreground">Automate what used to require dedicated staff.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-2xl shadow-card p-8 border border-border">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">70%</div>
                <p className="text-lg text-foreground font-medium mb-4">Reduction in Administrative Overhead</p>
                <p className="text-muted-foreground">
                  Average savings reported by institutes after switching to Skilletric
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Manage Tests
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A complete solution designed specifically for educational institutes conducting regular assessments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: 'FileText',
                title: 'Digital Test Creation',
                description: 'Create tests for any board - IGCSE, IB, A-Levels, CBSE, and more. Assign to batches or individual students.',
              },
              {
                icon: 'Upload',
                title: 'PDF Submissions',
                description: 'Students upload answer sheets as PDFs. No more collecting physical papers or managing couriers.',
              },
              {
                icon: 'CheckCircle',
                title: 'Easy Evaluation',
                description: 'Teachers evaluate submissions online. Add marks, detailed remarks, and instant feedback.',
              },
              {
                icon: 'BarChart3',
                title: 'Comprehensive Reports',
                description: 'Auto-generated report cards. Track student performance across tests and subjects.',
              },
              {
                icon: 'Users',
                title: 'Batch Management',
                description: 'Organize students into batches by grade, section, or custom groups. Assign tests to entire batches.',
              },
              {
                icon: 'Shield',
                title: 'Secure & Reliable',
                description: 'Enterprise-grade security. Your data is encrypted and backed up. 99.9% uptime guarantee.',
              },
            ].map((feature, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-4">
                    {featureIcons[feature.icon]}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your institute. All plans include unlimited tests.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <Card 
                key={plan.id} 
                className={`relative border-border ${plan.highlighted ? 'ring-2 ring-primary shadow-lg scale-105' : ''}`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    {plan.priceNote && <span className="text-muted-foreground">{plan.priceNote}</span>}
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/request-demo">
                    <Button 
                      className={`w-full ${plan.highlighted ? 'gradient-primary' : ''}`}
                      variant={plan.highlighted ? 'default' : 'outline'}
                    >
                      {plan.cta}
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Trusted by Leading Institutes
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See what educational leaders say about Skilletric
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="text-foreground mb-6">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.institute}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Transform Your Examination Process?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8">
            Join 500+ institutes that have eliminated physical test coordination hassles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/request-demo">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Request a Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-sidebar text-sidebar-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg gradient-primary">
                  <GraduationCap className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-lg">Skilletric</span>
              </div>
              <p className="text-sidebar-foreground/60 text-sm">
                The complete test & evaluation platform for modern educational institutes.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/60">
                <li><a href="#features" className="hover:text-sidebar-foreground">Features</a></li>
                <li><a href="#pricing" className="hover:text-sidebar-foreground">Pricing</a></li>
                <li><Link to="/request-demo" className="hover:text-sidebar-foreground">Request Demo</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/60">
                <li><a href="#" className="hover:text-sidebar-foreground">About Us</a></li>
                <li><a href="#" className="hover:text-sidebar-foreground">Contact</a></li>
                <li><a href="#" className="hover:text-sidebar-foreground">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/60">
                <li><a href="#" className="hover:text-sidebar-foreground">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-sidebar-foreground">Terms of Service</a></li>
                <li><a href="#" className="hover:text-sidebar-foreground">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-sidebar-border pt-8 text-center text-sm text-sidebar-foreground/60">
            <p>© {new Date().getFullYear()} Skilletric. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
