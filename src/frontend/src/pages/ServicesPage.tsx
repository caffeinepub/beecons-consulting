import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import {
  Target,
  TrendingUp,
  BarChart3,
  Users,
  Briefcase,
  Rocket,
  Shield,
  Globe,
  Cpu,
  LineChart,
  Settings,
  CheckCircle2,
} from 'lucide-react';

export default function ServicesPage() {
  const navigate = useNavigate();

  const services = [
    {
      icon: Target,
      title: 'Strategy Consulting',
      description: 'Develop comprehensive business strategies that drive growth and competitive advantage.',
      features: [
        'Market analysis and positioning',
        'Competitive intelligence',
        'Growth strategy development',
        'Business model innovation',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Digital Transformation',
      description: 'Navigate the digital landscape and modernize your business operations for the future.',
      features: [
        'Digital roadmap creation',
        'Technology assessment',
        'Change management',
        'Digital culture development',
      ],
    },
    {
      icon: BarChart3,
      title: 'Business Analytics',
      description: 'Leverage data-driven insights to make informed decisions and optimize performance.',
      features: [
        'Data strategy and governance',
        'Advanced analytics implementation',
        'Performance dashboards',
        'Predictive modeling',
      ],
    },
    {
      icon: Users,
      title: 'Organizational Development',
      description: 'Build high-performing teams and optimize organizational structures for success.',
      features: [
        'Organizational design',
        'Leadership development',
        'Team effectiveness',
        'Culture transformation',
      ],
    },
    {
      icon: Briefcase,
      title: 'Operations Excellence',
      description: 'Streamline processes and improve operational efficiency across your organization.',
      features: [
        'Process optimization',
        'Supply chain management',
        'Quality improvement',
        'Cost reduction strategies',
      ],
    },
    {
      icon: Rocket,
      title: 'Innovation & Growth',
      description: 'Foster innovation and identify new opportunities for sustainable business growth.',
      features: [
        'Innovation workshops',
        'New market entry',
        'Product development',
        'Partnership strategies',
      ],
    },
  ];

  const industries = [
    { icon: Shield, name: 'Financial Services' },
    { icon: Globe, name: 'Technology' },
    { icon: Cpu, name: 'Manufacturing' },
    { icon: LineChart, name: 'Retail & E-commerce' },
    { icon: Settings, name: 'Healthcare' },
    { icon: Briefcase, name: 'Professional Services' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-white to-amber-50 dark:from-amber-950/20 dark:via-background dark:to-amber-950/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive consulting solutions designed to address your most critical business challenges and unlock new opportunities for growth.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="border-2 hover:border-amber-500 transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 mb-4">
                    <service.icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-amber-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Deep expertise across multiple sectors enables us to deliver tailored solutions
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-6 bg-background rounded-xl border-2 hover:border-amber-500 transition-all hover:shadow-md"
              >
                <industry.icon className="h-10 w-10 text-amber-600 mb-3" />
                <span className="text-sm font-medium text-center">{industry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-amber-600 to-amber-800 rounded-3xl p-12 text-white">
            <h2 className="text-4xl font-bold mb-6">Let's Discuss Your Needs</h2>
            <p className="text-xl mb-8 text-amber-50 max-w-2xl mx-auto">
              Every business is unique. Schedule a consultation to explore how our services can be tailored to your specific challenges and goals.
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6 h-auto"
              onClick={() => navigate({ to: '/contact' })}
            >
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
