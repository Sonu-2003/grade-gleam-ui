import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { GraduationCap, Check, ChevronRight, ArrowLeft, HelpCircle } from 'lucide-react';
import { pricingPlans } from '@/data/mockData';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How does the 14-day free trial work?',
    answer: 'You get full access to all Professional plan features for 14 days. No credit card required. At the end of the trial, you can choose to upgrade or continue with a limited free version.',
  },
  {
    question: 'Can I switch plans later?',
    answer: 'Yes! You can upgrade or downgrade your plan at any time. When upgrading, you\'ll get immediate access to new features. When downgrading, the change takes effect at the end of your billing cycle.',
  },
  {
    question: 'What happens if I exceed my student limit?',
    answer: 'We\'ll notify you when you\'re approaching your limit. You can upgrade to a higher plan or contact sales for a custom solution. We won\'t automatically charge you extra.',
  },
  {
    question: 'Do you offer discounts for annual billing?',
    answer: 'Yes, annual plans receive a 20% discount compared to monthly billing. Contact our sales team for more details.',
  },
  {
    question: 'Is there a setup fee?',
    answer: 'No, there are no setup fees for any plan. You can start using Skilletric immediately after signing up.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, bank transfers, and can arrange invoicing for enterprise customers.',
  },
];

const comparisonFeatures = [
  { feature: 'Students', starter: 'Up to 100', professional: 'Up to 500', enterprise: 'Unlimited' },
  { feature: 'Teachers', starter: 'Up to 10', professional: 'Up to 25', enterprise: 'Unlimited' },
  { feature: 'Tests', starter: 'Unlimited', professional: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'PDF Submissions', starter: '✓', professional: '✓', enterprise: '✓' },
  { feature: 'Basic Analytics', starter: '✓', professional: '✓', enterprise: '✓' },
  { feature: 'Advanced Analytics', starter: '—', professional: '✓', enterprise: '✓' },
  { feature: 'Batch Management', starter: '—', professional: '✓', enterprise: '✓' },
  { feature: 'Custom Branding', starter: '—', professional: '✓', enterprise: '✓' },
  { feature: 'Priority Support', starter: '—', professional: '✓', enterprise: '✓' },
  { feature: 'Dedicated Manager', starter: '—', professional: '—', enterprise: '✓' },
  { feature: 'Custom Integrations', starter: '—', professional: '—', enterprise: '✓' },
  { feature: 'White-label Solution', starter: '—', professional: '—', enterprise: '✓' },
  { feature: 'SLA Guarantee', starter: '—', professional: '—', enterprise: '✓' },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-background/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-2 rounded-lg gradient-primary">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl text-foreground">Skilletric</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
              <Link to="/request-demo">
                <Button className="gradient-primary">Request Demo</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted-foreground">
            Choose the plan that fits your institute. No hidden fees, no surprises.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <Card 
                key={plan.id} 
                className={`relative border-border ${plan.highlighted ? 'ring-2 ring-primary shadow-lg md:scale-105' : ''}`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                <CardHeader className="pb-2">
                  <h3 className="text-2xl font-bold text-foreground">{plan.name}</h3>
                  <p className="text-muted-foreground">{plan.description}</p>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                    {plan.priceNote && <span className="text-muted-foreground text-lg">{plan.priceNote}</span>}
                  </div>
                  <Link to="/request-demo">
                    <Button 
                      className={`w-full mb-6 ${plan.highlighted ? 'gradient-primary' : ''}`}
                      variant={plan.highlighted ? 'default' : 'outline'}
                      size="lg"
                    >
                      {plan.cta}
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            Compare Plans
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-semibold text-foreground">Features</th>
                  <th className="text-center py-4 px-4 font-semibold text-foreground">Starter</th>
                  <th className="text-center py-4 px-4 font-semibold text-foreground bg-primary/5">Professional</th>
                  <th className="text-center py-4 px-4 font-semibold text-foreground">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, index) => (
                  <tr key={index} className="border-b border-border">
                    <td className="py-4 px-4 text-foreground font-medium">{row.feature}</td>
                    <td className="py-4 px-4 text-center text-muted-foreground">{row.starter}</td>
                    <td className="py-4 px-4 text-center text-muted-foreground bg-primary/5">{row.professional}</td>
                    <td className="py-4 px-4 text-center text-muted-foreground">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <HelpCircle className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Everything you need to know about our pricing
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg px-6"
              >
                <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Still have questions?
          </h2>
          <p className="text-primary-foreground/80 mb-8">
            Our team is here to help you find the perfect plan for your institute.
          </p>
          <Link to="/request-demo">
            <Button size="lg" variant="secondary">
              Talk to Sales
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-sidebar text-sidebar-foreground">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-sidebar-foreground/60">
          <p>© {new Date().getFullYear()} Skilletric. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
