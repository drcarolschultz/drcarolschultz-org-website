
'use client'

import { useState, useEffect } from 'react'
import { ChevronRight, BookOpen, Users, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 overflow-hidden pt-16">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          {/* Main headline */}
          <div className="mb-8">
            <p className="text-primary font-semibold text-lg mb-4 animate-fade-in">
              Evidence-Based Faith Solutions
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
              Building <span className="text-primary">Thriving</span>
              <br />
              Communities Through
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Faith-Based Youth Development
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-8">
              Empowering Christian Church leaders and faithful citizens to address youth 
              marginalization through breakthrough research and the proven Human Flourishing Model.
            </p>
          </div>

          {/* Key stats */}
          <div className="flex flex-col md:flex-row justify-center items-center space-y-6 md:space-y-0 md:space-x-12 mb-12">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2 count-up">30+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2 count-up">9</div>
              <div className="text-gray-600">Core Elements</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2 count-up">7</div>
              <div className="text-gray-600">Research Findings</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold shadow-medium hover:shadow-lg transition-all duration-300"
            >
              <Link href="#services">
                Start Your Transformation
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              asChild
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-300"
            >
              <Link href="#resources">
                Explore Resources
                <BookOpen className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300">
              <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Research-Backed Books</h3>
              <p className="text-gray-600">Three comprehensive guides based on 30+ years of experience and doctoral research.</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Online Courses</h3>
              <p className="text-gray-600">Comprehensive training programs with certifications for youth workers and leaders.</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Licensing Programs</h3>
              <p className="text-gray-600">Scalable curriculum packages for churches, schools, and organizations.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
