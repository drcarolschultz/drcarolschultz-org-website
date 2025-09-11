
'use client'

import { Download, BookOpen, Mail, Video, Gift, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default function LeadMagnetsSection() {
  const leadMagnets = [
    {
      title: 'Youth Flourishing Quiz',
      description: 'Discover your organization\'s readiness for implementing the Human Flourishing Model',
      icon: CheckCircle,
      format: 'Interactive Assessment',
      benefit: 'Get personalized recommendations and next steps',
      cta: 'Take Quiz',
  featured: true,
  link: 'https://youthflourishingquiz.abacusai.app/'
},    
      title: '15-Page Quickstart Guide',
      description: 'Launch a 90-Day Youth Pilot',
      icon: BookOpen,
      format: 'PDF Guide',
      benefit: 'Complete roadmap with templates and checklists',
      cta: 'Download Free',
      featured: false,
    featured: false,
link: '#contact'
},    },
    {
      title: '7-Day Email Course',
      description: 'From Survival to Thriving',
      icon: Mail,
      format: 'Email Series',
      benefit: 'Daily insights and actionable strategies',
      link: '#contact'      cta: 'Start Course',
      featured: false
    }
  ]

  const upcomingWebinars = [
    {
      title: 'Designing a Faith-Integrated Youth Program That Works',
      duration: '60 minutes',
      description: 'Learn the essential elements of creating sustainable, effective youth programs that integrate faith naturally.',
      topics: [
        'The 9 core elements of human flourishing',
        'Faith integration strategies',
        'Measuring program effectiveness',
        'Common implementation pitfalls'
      ]
    },
    {
      title: 'Trauma-Informed Youth Ministry: 5 Critical Shifts',
      duration: '75 minutes',
      description: 'Transform your approach to youth work with trauma-informed practices that create safety and healing.',
      topics: [
        'Understanding trauma in youth contexts',
        'Creating physically and emotionally safe spaces',
        'Building resilience through faith',
        'Supporting families and communities'
      ]
    },
    {
      title: 'Measuring What Matters: Outcomes for Churches and Schools',
      duration: '60 minutes',
      description: 'Discover practical frameworks for measuring impact and demonstrating the value of your youth programs.',
      topics: [
        'Key indicators of youth flourishing',
        'Simple data collection methods',
        'Reporting to stakeholders',
        'Using data for continuous improvement'
      ]
    }
  ]

  return (
    <section id="resources" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Free Resources & Training
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started with our comprehensive collection of free resources, assessments, 
            and training materials designed to jumpstart your youth development journey.
          </p>
        </div>

        {/* Lead Magnets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {leadMagnets.map((magnet, index) => {
            const IconComponent = magnet.icon
            return (
              <Card 
                key={magnet.title}
                className={`relative transition-all duration-300 hover:shadow-lg ${
                  magnet.featured 
                    ? 'border-primary shadow-medium bg-gradient-to-br from-primary/5 to-purple-600/5' 
                    : 'border-gray-200 shadow-soft hover:border-primary/50 bg-white'
                }`}
              >
                {magnet.featured && (
                  <div className="absolute -top-3 left-4">
                    <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                      <Gift className="h-3 w-3 mr-1" />
                      Featured
                    </div>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <IconComponent className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                    {magnet.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 mb-4">
                    {magnet.description}
                  </CardDescription>
                  <div className="text-sm text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full">
                    {magnet.format}
                  </div>
                </CardHeader>

                <CardContent className="text-center">
                  <p className="text-sm text-gray-600 mb-6">
                    <strong>What you'll get:</strong> {magnet.benefit}
                  </p>
                  
                  <Button 
                    asChild
                    className={`w-full ${
                      magnet.featured 
                        ? 'bg-primary hover:bg-primary/90' 
                        : 'bg-gray-900 hover:bg-gray-800'
                    }`}
                  >
<Link href={magnet.link} target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" />
                      {magnet.cta}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Upcoming Webinars */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Upcoming Free Webinars
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join Dr. Carol Schultz for quarterly live training sessions. Each webinar includes 
              practical tools, Q&A time, and bonus resources for attendees.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {upcomingWebinars.map((webinar, index) => (
              <Card key={webinar.title} className="border-gray-200 shadow-soft hover:shadow-medium transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <Video className="h-8 w-8 text-primary" />
                    <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
                      {webinar.duration}
                    </span>
                  </div>
                  
                  <CardTitle className="text-lg font-bold text-gray-900 mb-2">
                    {webinar.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 mb-4">
                    {webinar.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">You'll learn:</h4>
                    <ul className="space-y-2">
                      {webinar.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="text-sm text-gray-600 flex items-start">
                          <CheckCircle className="h-4 w-4 text-primary mt-0.5 mr-2 flex-shrink-0" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button asChild variant="outline" className="w-full">
                    <Link href="#contact">
                      Register Free
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-white rounded-xl p-8 shadow-soft text-center">
          <Mail className="h-16 w-16 text-primary mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Weekly Research & Practice Insights
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join 5,000+ youth workers, pastors, and educators who receive our weekly newsletter 
            with practical tips, research insights, theology corner, and case studies.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-6">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <Button className="bg-primary hover:bg-primary/90 px-8">
              Subscribe
            </Button>
          </div>
          
          <p className="text-xs text-gray-500">
            No spam ever. Unsubscribe at any time. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  )
}
