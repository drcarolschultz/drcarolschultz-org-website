

'use client'

import { Heart, Users, Target, Award, Compass, ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'

export default function WorkInActionSection() {
  const workExamples = [
    {
      image: '/youth-work-1.jpg',
      title: 'Therapeutic Support',
      description: 'Comfort-based interventions providing emotional safety and healing through therapeutic relationships.',
      icon: Heart,
      approach: 'Individual Care'
    },
    {
      image: '/youth-work-2.jpg', 
      title: 'Rural Community Outreach',
      description: 'Mentorship programs in regional Australia, building trust and connection in local communities.',
      icon: Compass,
      approach: 'Community Based'
    },
    {
      image: '/youth-work-3.jpg',
      title: 'Adventure Therapy',
      description: 'Challenge-based growth programs using outdoor activities to build resilience and confidence.',
      icon: Target,
      approach: 'Challenge Based'
    },
    {
      image: '/youth-work-4.jpg',
      title: 'Sports-Based Engagement',
      description: 'Using sports and recreation to create positive peer connections and team-building skills.',
      icon: Users,
      approach: 'Group Activities'
    },
    {
      image: '/youth-work-5.jpg',
      title: 'Achievement Recognition',
      description: 'Celebrating milestones and achievements to build self-worth and motivation for continued growth.',
      icon: Award,
      approach: 'Strength Focused'
    },
    {
      image: '/youth-work-6.jpg',
      title: 'Skills Development',
      description: 'Hands-on learning experiences that build practical skills and personal confidence.',
      icon: Target,
      approach: 'Skills Building'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Work in Action
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            30+ Years of Real Impact with Marginalized Youth
          </p>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto">
            Through MADYACA Inc. and decades of hands-on practice, Dr. Schultz has worked directly 
            with over 100 marginalized young people using diverse, evidence-based approaches that 
            form the foundation of the Human Flourishing Model.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {workExamples.map((example, index) => {
            const IconComponent = example.icon
            return (
              <Card key={example.title} className="shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden">
                <div className="relative h-64 w-full">
                  <Image
                    src={example.image}
                    alt={example.title}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary/90 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {example.approach}
                    </span>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {example.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {example.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="bg-white rounded-xl p-8 shadow-soft text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Evidence-Based Practice Meets Real-World Impact
          </h3>
          <p className="text-gray-600 mb-6 max-w-3xl mx-auto">
            These diverse intervention approaches demonstrate the practical application of the 
            8-element Human Flourishing Model, showing how comprehensive youth development 
            addresses the full spectrum of needs - from immediate safety to long-term purpose and contribution.
          </p>
          <Button 
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white px-8 py-3"
          >
            <Link href="#services">
              Learn About Our Consulting Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

