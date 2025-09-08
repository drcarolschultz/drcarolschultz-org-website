
'use client'

import { CheckCircle, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default function ServicesOverview() {
  const services = [
    {
      title: 'Foundation',
      price: '$2,500',
      description: 'Essential foundation for youth development programs',
      features: [
        'Human Flourishing Model assessment',
        'Basic program evaluation',
        '90-day implementation roadmap',
        'Email support',
        'Resource toolkit'
      ],
      highlight: false
    },
    {
      title: 'Transformation',
      price: '$7,500',
      description: 'Comprehensive program transformation and development',
      features: [
        'Everything in Foundation',
        'Custom program design',
        'Staff training sessions (2 sessions)',
        'Quarterly check-ins',
        'Partnership development guidance'
      ],
      highlight: true
    },
    {
      title: 'Mastery',
      price: '$15,000',
      description: 'Complete organizational transformation and scaling',
      features: [
        'Everything in Transformation',
        'Organizational audit and strategy',
        'Leadership development program',
        'Monthly coaching calls (6 months)',
        'Impact measurement system',
        'Licensing opportunities'
      ],
      highlight: false
    }
  ]

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Consulting Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect consulting package to transform your youth development programs 
            with evidence-based strategies and proven methodologies.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className={`relative transition-all duration-300 hover:shadow-lg ${
                service.highlight 
                  ? 'border-primary shadow-medium scale-105' 
                  : 'border-gray-200 shadow-soft hover:border-primary/50'
              }`}
            >
              {service.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                  {service.title}
                </CardTitle>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-primary">{service.price}</span>
                </div>
                <CardDescription className="text-gray-600">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-6">
                <Button 
                  asChild
                  className={`w-full ${
                    service.highlight 
                      ? 'bg-primary hover:bg-primary/90' 
                      : 'bg-gray-900 hover:bg-gray-800'
                  }`}
                >
                  <Link href="#contact">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center">
          <p className="text-gray-600 mb-6">
            All packages include access to exclusive resources and ongoing support from Dr. Carol Schultz's team.
          </p>
          <Button asChild variant="outline" size="lg">
            <Link href="#contact">
              Schedule a Consultation Call
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
