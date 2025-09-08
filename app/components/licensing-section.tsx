
'use client'

import { Building2, GraduationCap, Heart, CheckCircle, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

export default function LicensingSection() {
  const licensingPackages = [
    {
      name: 'Church Pack',
      icon: Heart,
      price: '$2,500',
      duration: 'per year',
      capacity: 'Up to 150 participants',
      description: 'Complete curriculum package for churches and religious organizations',
      features: [
        'Course A church edition',
        '12 sermon outlines',
        '24 youth session plans',
        'Flourishing Index (20 seats)',
        'Leader training videos',
        'Communication toolkit',
        'Safeguarding resources'
      ],
      benefits: [
        '15% renewal discount',
        'Quarterly implementation support',
        'Access to updates & new content'
      ],
      ideal: 'Churches, ministries, religious youth organizations',
      highlight: false
    },
    {
      name: 'School Pack',
      icon: GraduationCap,
      price: '$4,500',
      duration: 'per year',
      capacity: 'One campus',
      description: 'Comprehensive educational resources for schools and educational institutions',
      features: [
        'Education Continuum modules',
        '12 wellbeing lesson plans',
        'Staff professional development mini-course',
        'MEL dashboard templates',
        'Student assessment tools',
        'Safeguarding toolkit',
        'Parent engagement resources'
      ],
      benefits: [
        'Staff training session included',
        'Data analysis support',
        'Curriculum integration guidance'
      ],
      ideal: 'Christian schools, educational institutions, campus ministries',
      highlight: true
    },
    {
      name: 'NGO Pack',
      icon: Building2,
      price: '$7,500',
      duration: 'per year',
      capacity: 'Regional scope',
      description: 'Full-scale implementation package for large organizations and NGOs',
      features: [
        'Full curriculum library',
        '50-seat assessment index',
        'Advanced data templates',
        'Grant language bank',
        'Partnership MOUs',
        'Impact measurement system',
        'Custom branding options'
      ],
      benefits: [
        'Annual strategy session (90 min)',
        'Priority support channel',
        'Custom reporting dashboards'
      ],
      ideal: 'NGOs, government agencies, large youth organizations',
      highlight: false
    }
  ]

  const additionalServices = [
    {
      title: 'Annual Virtual Strategy Session',
      description: 'Exclusive 90-minute strategic planning session with Dr. Carol Schultz',
      price: '$950',
      limitation: 'Limited to 12 clients per year'
    }
  ]

  return (
    <section id="licensing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Licensing & Curriculum Packages
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Scale your impact with comprehensive curriculum licensing packages. 
            Get everything you need to implement proven youth development programs in your organization.
          </p>
        </div>

        {/* Licensing Packages */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {licensingPackages.map((pack, index) => {
            const IconComponent = pack.icon
            return (
              <Card 
                key={pack.name}
                className={`relative transition-all duration-300 hover:shadow-lg ${
                  pack.highlight 
                    ? 'border-primary shadow-medium scale-105' 
                    : 'border-gray-200 shadow-soft hover:border-primary/50'
                }`}
              >
                {pack.highlight && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Comprehensive
                    </span>
                  </div>
                )}

                <CardHeader className="text-center pb-6">
                  <IconComponent className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                    {pack.name}
                  </CardTitle>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-primary">{pack.price}</span>
                    <span className="text-gray-600 ml-1">/{pack.duration}</span>
                  </div>
                  <Badge variant="outline" className="mb-4">
                    {pack.capacity}
                  </Badge>
                  <CardDescription className="text-gray-600">
                    {pack.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* What's Included */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                    <ul className="space-y-2">
                      {pack.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-sm text-gray-700 flex items-start">
                          <CheckCircle className="h-4 w-4 text-primary mt-0.5 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Additional Benefits:</h4>
                    <ul className="space-y-2">
                      {pack.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="text-sm text-primary font-medium flex items-start">
                          <ArrowRight className="h-4 w-4 mt-0.5 mr-2 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Ideal For */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Ideal for:</h4>
                    <p className="text-sm text-gray-600">{pack.ideal}</p>
                  </div>
                </CardContent>

                <CardFooter className="pt-6">
                  <Button 
                    asChild
                    className={`w-full ${
                      pack.highlight 
                        ? 'bg-primary hover:bg-primary/90' 
                        : 'bg-gray-900 hover:bg-gray-800'
                    }`}
                  >
                    <Link href="#contact">
                      Request License
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>

        {/* Additional Services */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Optional Add-On Services
          </h3>
          <div className="max-w-3xl mx-auto">
            {additionalServices.map((service, index) => (
              <Card key={service.title} className="border-primary/20 shadow-soft">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-900">{service.title}</h4>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{service.price}</div>
                      <Badge variant="secondary" className="mt-1">{service.limitation}</Badge>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Button asChild variant="outline">
                    <Link href="#contact">Book Session</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Licensing Terms & Benefits */}
        <div className="bg-gradient-to-r from-primary/5 to-purple-600/5 rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Licensing Terms
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  12-month licensing terms
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Non-exclusive usage rights
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Territory-limited implementation
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Semi-annual usage reporting
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Why Choose Licensing?
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Proven, research-backed content
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Immediate implementation capability
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Ongoing support and updates
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                  Cost-effective scaling solution
                </li>
              </ul>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="#contact">
                Discuss Your Licensing Needs
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
