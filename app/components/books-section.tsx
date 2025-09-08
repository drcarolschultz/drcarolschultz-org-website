
'use client'

import { BookOpen, Star, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import Link from 'next/link'

export default function BooksSection() {
  const books = [
    {
      title: 'The Human Flourishing Framework',
      subtitle: 'A 9-Element Model for Transforming Marginalized Youth in Christian Communities',
      description: 'Evidence-based blueprint bridging theology and practice for churches, ministries, and youth agencies. Combines 30+ years of field practice with peer-reviewed doctoral research.',
      paperbackPrice: '$24.99',
      ebookPrice: '$14.99',
      audience: 'Pastors, youth ministers, program directors, Christian educators',
      features: [
        '65-80k words of expert insights',
        'Implementation tools & checklists',
        'Real-world case studies',
        'Scripture-informed practices'
      ],
      status: 'Available Now',
      featured: true
    },
    {
      title: 'Beyond Survival',
      subtitle: 'Designing Thriving Youth Programs for Churches, Schools, and Community Partners',
      description: 'Comprehensive guide for program managers, school chaplains, and community youth workers to move beyond crisis response to thriving design.',
      paperbackPrice: '$19.99',
      ebookPrice: '$12.99',
      audience: 'Program managers, school chaplains, community youth workers',
      features: [
        'Trauma-informed ministry approaches',
        'Partnership development strategies',
        'Funding models & sustainability',
        'Monitoring & evaluation frameworks'
      ],
      status: 'Pre-Order',
      featured: false
    },
    {
      title: 'The Education Continuum',
      subtitle: 'An 8-Element System for Youth Development Across Church, School, and Community',
      description: 'A comprehensive system for Christian school leaders, faith-based education directors, and policy stakeholders to create integrated learning pathways.',
      paperbackPrice: '$27.99',
      ebookPrice: '$16.99',
      audience: 'Christian school leaders, faith-based education directors',
      features: [
        'Alternative pathways for at-risk learners',
        'Data-driven pastoral care',
        'Service-learning integration',
        'Regional scaling strategies'
      ],
      status: 'Coming Soon',
      featured: false
    }
  ]

  return (
    <section id="books" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Research-Backed Books
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive guides that transform 30+ years of experience and doctoral research 
            into practical, actionable strategies for youth development professionals.
          </p>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {books.map((book, index) => (
            <Card 
              key={book.title}
              className={`relative transition-all duration-300 hover:shadow-lg ${
                book.featured 
                  ? 'border-primary shadow-medium' 
                  : 'border-gray-200 shadow-soft hover:border-primary/50'
              }`}
            >
              {book.featured && (
                <div className="absolute -top-3 left-4">
                  <Badge className="bg-primary">Flagship Book</Badge>
                </div>
              )}

              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                  <Badge variant={book.status === 'Available Now' ? 'default' : 'secondary'}>
                    {book.status}
                  </Badge>
                </div>
                
                <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                  {book.title}
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 mb-4">
                  {book.subtitle}
                </CardDescription>
                
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  {book.description}
                </p>
                
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-primary">{book.paperbackPrice}</div>
                    <div className="text-xs text-gray-600">Paperback</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-primary">{book.ebookPrice}</div>
                    <div className="text-xs text-gray-600">eBook</div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-900 mb-2">Perfect for:</p>
                  <p className="text-sm text-gray-600">{book.audience}</p>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-900 mb-2">What's included:</p>
                  <ul className="space-y-1">
                    {book.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-gray-600 flex items-start">
                        <Star className="h-3 w-3 text-primary mt-1 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>

              <CardFooter className="flex flex-col space-y-2">
                <Button 
                  asChild
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={book.status !== 'Available Now'}
                >
                  <Link href={book.status === 'Available Now' ? '#contact' : '#'}>
                    {book.status === 'Available Now' ? 'Order Now' : book.status}
                  </Link>
                </Button>
                {book.featured && (
                  <Button asChild variant="outline" className="w-full text-xs">
                    <Link href="#resources">
                      <Download className="h-3 w-3 mr-2" />
                      Free Chapter Sample
                    </Link>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Bundle Offer */}
        <div className="bg-gradient-to-r from-primary/10 to-purple-600/10 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Complete Book Series Bundle
          </h3>
          <p className="text-gray-600 mb-6">
            Get all three books at a special bundled price. Perfect for comprehensive youth development training.
          </p>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <span className="text-2xl text-gray-500 line-through">$72.97</span>
            <span className="text-3xl font-bold text-primary">$59.99</span>
            <Badge className="bg-green-500">Save $12.98</Badge>
          </div>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link href="#contact">
              Pre-Order Bundle
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
