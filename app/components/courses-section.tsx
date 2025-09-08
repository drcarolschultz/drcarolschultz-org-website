
'use client'

import { PlayCircle, Award, Users, Clock, CheckCircle, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

export default function CoursesSection() {
  const courses = [
    {
      title: 'Foundations of Youth Flourishing',
      description: 'Master the 9-element model and implement a 90-day pilot in your church/school',
      price: '$297',
      originalPrice: null,
      duration: '3-5 hours',
      modules: 6,
      level: 'Entry-Level',
      audience: 'Youth leaders, volunteers, chaplains',
      features: [
        '6 comprehensive modules',
        'Pilot plan template',
        'Volunteer onboarding checklist',
        'Assessment toolkit',
        'Email support'
      ],
      highlight: false
    },
    {
      title: 'Advanced Youth Ministry Leadership',
      description: 'Build and lead a sustainable, high-impact youth ministry with integrated partnerships',
      price: '$497',
      originalPrice: null,
      duration: '6-8 hours',
      modules: 8,
      level: 'Intermediate',
      audience: 'Pastors, directors, senior youth workers',
      features: [
        'Strategic vision development',
        'Team design & culture',
        'Trauma-informed practice',
        'Partnership strategies',
        'Fundraising & grants guidance'
      ],
      highlight: true
    },
    {
      title: 'Trauma-Informed Youth Practice Certification',
      description: 'Earn a practice certification to demonstrate competence in trauma-informed, faith-integrated youth work',
      price: '$597',
      originalPrice: null,
      duration: '12-16 hours',
      modules: 10,
      level: 'Professional',
      audience: 'Practitioners seeking recognized credential',
      features: [
        'Professional certification',
        'Digital badge & certificate',
        'Capstone project',
        'Case study submissions',
        'CE credit mapping (Year 2)'
      ],
      highlight: false
    },
    {
      title: 'Complete Youth Worker\'s Toolkit',
      description: 'Plug-and-play templates, scripts, and facilitation guides for safe, effective sessions',
      price: '$397',
      originalPrice: null,
      duration: '5 hours',
      modules: 5,
      level: 'Practical',
      audience: 'Frontline youth workers, volunteers',
      features: [
        '24 session outlines',
        '20 printable tools',
        'Parent engagement scripts',
        'Safety & incident templates',
        'Quarterly live Q&A'
      ],
      highlight: false
    }
  ]

  const bundles = [
    {
      name: 'Starter Bundle',
      description: 'Foundations + Toolkit',
      courses: ['Foundations of Youth Flourishing', 'Complete Youth Worker\'s Toolkit'],
      originalPrice: '$694',
      price: '$597',
      savings: '$97',
      popular: false
    },
    {
      name: 'Leadership Bundle',
      description: 'Foundations + Advanced + Toolkit',
      courses: ['Foundations of Youth Flourishing', 'Advanced Youth Ministry Leadership', 'Complete Youth Worker\'s Toolkit'],
      originalPrice: '$1,191',
      price: '$997',
      savings: '$194',
      popular: true
    },
    {
      name: 'Professional Bundle',
      description: 'All courses included',
      courses: ['All four courses'],
      originalPrice: '$1,788',
      price: '$1,497',
      savings: '$291',
      popular: false
    }
  ]

  return (
    <section id="courses" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Online Courses & Certification
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive training programs designed to equip youth workers and leaders with 
            evidence-based strategies and practical skills for transformational youth development.
          </p>
        </div>

        {/* Individual Courses */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {courses.map((course, index) => (
            <Card 
              key={course.title}
              className={`relative transition-all duration-300 hover:shadow-lg ${
                course.highlight 
                  ? 'border-primary shadow-medium' 
                  : 'border-gray-200 shadow-soft hover:border-primary/50'
              }`}
            >
              {course.highlight && (
                <div className="absolute -top-3 left-4">
                  <Badge className="bg-primary">Most Popular</Badge>
                </div>
              )}

              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <PlayCircle className="h-8 w-8 text-primary" />
                  <Badge variant="outline">{course.level}</Badge>
                </div>
                
                <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                  {course.title}
                </CardTitle>
                <CardDescription className="text-gray-600 mb-4">
                  {course.description}
                </CardDescription>
                
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{course.price}</div>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="h-4 w-4 mr-1" />
                    {course.modules} modules
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Perfect for:</p>
                  <p className="text-sm text-gray-600">{course.audience}</p>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-900 mb-2">What you'll get:</p>
                  <ul className="space-y-2">
                    {course.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-gray-600 flex items-start">
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>

              <CardFooter>
                <Button 
                  asChild
                  className={`w-full ${
                    course.highlight 
                      ? 'bg-primary hover:bg-primary/90' 
                      : 'bg-gray-900 hover:bg-gray-800'
                  }`}
                >
                  <Link href="#contact">
                    Enroll Now
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Course Bundles */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Course Bundles - Save More
            </h3>
            <p className="text-gray-600">
              Get multiple courses at discounted rates and accelerate your youth development expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {bundles.map((bundle, index) => (
              <Card 
                key={bundle.name}
                className={`relative transition-all duration-300 hover:shadow-lg ${
                  bundle.popular 
                    ? 'border-primary shadow-medium scale-105' 
                    : 'border-gray-200 shadow-soft hover:border-primary/50'
                }`}
              >
                {bundle.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Best Value
                    </span>
                  </div>
                )}

                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                    {bundle.name}
                  </CardTitle>
                  <CardDescription className="text-gray-600 mb-4">
                    {bundle.description}
                  </CardDescription>
                  
                  <div className="mb-4">
                    <div className="flex items-center justify-center space-x-2">
                      <span className="text-lg text-gray-500 line-through">{bundle.originalPrice}</span>
                      <span className="text-3xl font-bold text-primary">{bundle.price}</span>
                    </div>
                    <Badge className="bg-green-500 mt-2">Save {bundle.savings}</Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-gray-900 mb-2">Includes:</p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      {bundle.courses.map((course, courseIndex) => (
                        <li key={courseIndex} className="flex items-center justify-center">
                          <Star className="h-3 w-3 text-primary mr-2" />
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>

                <CardFooter>
                  <Button 
                    asChild
                    className={`w-full ${
                      bundle.popular 
                        ? 'bg-primary hover:bg-primary/90' 
                        : 'bg-gray-900 hover:bg-gray-800'
                    }`}
                  >
                    <Link href="#contact">
                      Get Bundle
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Learning Features */}
        <div className="bg-white rounded-xl p-8 shadow-soft">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            What Makes Our Courses Different?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Evidence-Based</h4>
              <p className="text-sm text-gray-600">Based on 30+ years of research and real-world application</p>
            </div>
            <div className="text-center">
              <PlayCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Interactive Learning</h4>
              <p className="text-sm text-gray-600">Engaging assessments, practical exercises, and hands-on tools</p>
            </div>
            <div className="text-center">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Community Support</h4>
              <p className="text-sm text-gray-600">Access to exclusive community and quarterly Q&A sessions</p>
            </div>
            <div className="text-center">
              <CheckCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Lifetime Access</h4>
              <p className="text-sm text-gray-600">Once enrolled, access your courses and updates forever</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
