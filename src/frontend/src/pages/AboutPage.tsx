import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Users, Target, Heart, Lightbulb, TrendingUp } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Client-Focused',
      description: 'Your success is our success. We prioritize understanding your unique needs and delivering solutions that matter.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation-Driven',
      description: 'We embrace new ideas and cutting-edge methodologies to solve complex business challenges.',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We operate with transparency, honesty, and ethical standards in every engagement.',
    },
    {
      icon: Users,
      title: 'Collaborative',
      description: 'We work alongside your team as partners, fostering knowledge transfer and sustainable change.',
    },
    {
      icon: TrendingUp,
      title: 'Results-Oriented',
      description: 'We focus on delivering measurable outcomes that drive real business value.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards of quality in everything we do.',
    },
  ];

  const team = [
    {
      name: 'Sarah Mitchell',
      role: 'Managing Partner',
      description: 'Former Fortune 500 executive with 20+ years in strategy consulting.',
    },
    {
      name: 'David Chen',
      role: 'Partner, Digital Transformation',
      description: 'Technology leader specializing in enterprise digital initiatives.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Partner, Analytics',
      description: 'Data science expert with expertise in predictive modeling and AI.',
    },
    {
      name: 'Michael Thompson',
      role: 'Partner, Operations',
      description: 'Operations excellence specialist with lean six sigma certification.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-white to-amber-50 dark:from-amber-950/20 dark:via-background dark:to-amber-950/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              About Beecons Consulting
            </h1>
            <p className="text-xl text-muted-foreground">
              We are a team of passionate consultants dedicated to helping organizations navigate complexity and achieve transformational success.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg mb-4">
                Founded in 2010, Beecons Consulting emerged from a simple belief: that businesses deserve consulting partners who truly understand their challenges and are committed to their long-term success.
              </p>
              <p className="text-lg mb-4">
                Over the past 15 years, we've grown from a small team of three consultants to a thriving firm of over 50 professionals. Throughout this journey, we've maintained our core commitment to delivering exceptional value and building lasting relationships with our clients.
              </p>
              <p className="text-lg">
                Today, we serve clients across multiple industries, from startups to Fortune 500 companies, helping them navigate digital transformation, optimize operations, and achieve sustainable growth. Our success is measured not just by the projects we complete, but by the lasting impact we create for the organizations we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="border-2">
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 mb-4">
                    <value.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Leadership Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Meet the experienced professionals leading Beecons Consulting
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-sm font-semibold text-amber-600">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-amber-600 to-amber-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Impact</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center max-w-5xl mx-auto">
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-amber-100">Projects Completed</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">98%</div>
              <div className="text-amber-100">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">15+</div>
              <div className="text-amber-100">Years Experience</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-amber-100">Expert Consultants</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
