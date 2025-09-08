
'use client'

import { Award, BookOpen, Users, Lightbulb } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import Image from 'next/image'

export default function AboutSection() {
  const achievements = [
    {
      icon: Award,
      title: '30+ Years',
      description: 'Youth work & ministry experience'
    },
    {
      icon: BookOpen,
      title: 'Doctoral Research',
      description: 'Human Flourishing & Education Continuum Models'
    },

    {
      icon: Lightbulb,
      title: 'Evidence-Based',
      description: 'Research-backed methodologies and frameworks'
    }
  ]

  const coreModels = [
    {
      title: 'Human Flourishing Model',
      elements: '8-Element Socialization Framework',
      description: 'A model for the socialization of young people in modern Australia, addressing dramatic societal changes. Using a three-legged stool analogy, it identifies 8 essential elements: Modern Pressures, The Individual, Adaptation to Change, Core Values/Principles/Practices, Culture, Life-long Learning, Community, and Moral Thinking/Moral Contradictions.',
      applications: ['Youth Socialization', 'Community Development', 'Policy Framework']
    },
    {
      title: 'Education Continuum Model',
      elements: '8-Element Educational Framework',
      description: 'An inclusive educational model providing for diverse learners, responding to social and economic transformation. It consists of 8 elements: Education Continuum Modality, Socialization, Student Outreach, Pedagogy, Quality Funding Options, Quality Staff, Information and Communication Systems, and Quality Assurance.',
      applications: ['Educational Institutions', 'Policy Development', 'Marginalized Youth Education']
    }
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Dr. Carol Schultz
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transforming youth development through evidence-based faith solutions and 
            decades of hands-on experience in the field.
          </p>
        </div>

        {/* Main About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Photo and Quick Stats */}
          <div className="text-center lg:text-left">
            <div className="relative w-80 h-80 mx-auto lg:mx-0 mb-8 rounded-full overflow-hidden shadow-medium">
              <Image
                src="/carol-schultz-photo.jpg"
                alt="Dr. Carol Schultz"
                fill
                className="object-cover"
                priority
              />
            </div>
            
            {/* Quick Achievement Stats */}
            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon
                return (
                  <div key={achievement.title} className="text-center">
                    <IconComponent className="h-8 w-8 text-primary mx-auto mb-3" />
                    <div className="text-lg font-bold text-gray-900 mb-1">
                      {achievement.title}
                    </div>
                    <div className="text-sm text-gray-600">
                      {achievement.description}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Bio Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                Leading the Way in Faith-Based Youth Development
              </h3>
              <p className="text-gray-700 leading-relaxed">
                With over three decades of experience in youth work and ministry, Dr. Carol Schultz 
                has dedicated her career to addressing youth marginalization through innovative, 
                evidence-based approaches that honor both faith and best practice.
              </p>
            </div>

            <div>
              <p className="text-gray-700 leading-relaxed">
                Her groundbreaking doctoral research has produced two revolutionary frameworks: 
                the Human Flourishing Model and the Education Continuum Model. These evidence-based 
                tools provide practical solutions for churches, schools, and 
                organizations working with vulnerable youth populations.
              </p>
            </div>

            <div>
              <p className="text-gray-700 leading-relaxed">
                Dr. Schultz's pioneering research addresses the critical gap in youth development approaches for marginalized populations in Western societies. Her work originated from 30+ years of direct practice with vulnerable youth, including homeless populations and at-risk communities in regional Australia.
              </p>
            </div>

            <div>
              <p className="text-gray-700 leading-relaxed">
                Through co-founding MADYACA Inc., Dr. Schultz worked directly with over 100 marginalized young people, developing innovative approaches that bridge the gap between crisis intervention and long-term flourishing. Her research demonstrates a potential economic impact of $2.1 billion in savings over 20 years through effective youth intervention programs.
              </p>
            </div>

            <div className="bg-primary/5 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Core Philosophy</h4>
              <p className="text-gray-700 italic">
                "Youth marginalization is not an individual failing but a systemic challenge requiring comprehensive, community-based responses. Every young person has the inherent capacity for human flourishing when provided with evidence-based interventions that address the full spectrum of their developmental needs - from immediate safety to long-term purpose and contribution."
              </p>
            </div>
          </div>
        </div>

        {/* Core Models */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Breakthrough Research Models
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {coreModels.map((model, index) => (
              <Card key={model.title} className="shadow-soft hover:shadow-medium transition-all duration-300">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{model.title}</h4>
                    <div className="text-lg text-primary font-semibold">{model.elements}</div>
                  </div>
                  
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {model.description}
                  </p>
                  
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-3">Applied in:</h5>
                    <div className="flex flex-wrap gap-2">
                      {model.applications.map((application, appIndex) => (
                        <span 
                          key={appIndex}
                          className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {application}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recognition & Credentials */}
        <div className="bg-gray-50 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Recognition & Credentials
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Academic</h4>
              <ul className="text-gray-600 space-y-1">
                <li>Doctor of Professional Studies in addressing youth marginalization in Western societies</li>
                <li>Developer of the Human Flourishing Model (8 evidence-based elements)</li>
                <li>Creator of the Education Continuum Model (8 integrated components)</li>
                <li>Research demonstrating $2.1 billion potential economic impact over 20 years</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Professional</h4>
              <ul className="text-gray-600 space-y-1">
                <li>Co-founder of MADYACA Inc. (youth development organization)</li>
                <li>30+ years direct practice with marginalized youth populations</li>
                <li>Specialist in homeless youth outreach and support</li>
                <li>Regional Australia community development expert</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Impact</h4>
              <ul className="text-gray-600 space-y-1">
                <li>Over 100 marginalized youth directly served through MADYACA Inc.</li>
                <li>Development of evidence-based models used across multiple contexts</li>
                <li>Quantified research outcomes showing measurable community transformation</li>
                <li>Integration of practice-based learning with academic research excellence</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
