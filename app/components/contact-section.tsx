
'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    serviceType: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      details: 'hello@drcarolschultz.com',
      description: 'We typically respond within 24 hours'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: '+1 (555) 123-4567',
      description: 'Available Mon-Fri, 9AM-5PM EST'
    },
    {
      icon: MapPin,
      title: 'Location',
      details: 'Remote Consultations',
      description: 'Serving clients globally via video calls'
    }
  ]

  const serviceTypes = [
    { value: 'foundation', label: 'Foundation Consulting ($2,500)' },
    { value: 'transformation', label: 'Transformation Consulting ($7,500)' },
    { value: 'mastery', label: 'Mastery Consulting ($15,000)' },
    { value: 'courses', label: 'Online Courses & Certification' },
    { value: 'books', label: 'Books & Publications' },
    { value: 'licensing', label: 'Licensing & Curriculum Packages' },
    { value: 'speaking', label: 'Speaking & Workshops' },
    { value: 'other', label: 'Other / General Inquiry' }
  ]

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get Started Today
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to transform your youth development programs? Let's discuss how Dr. Carol Schultz's 
            evidence-based approaches can help you create lasting impact in your community.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900">
                Let's Connect
              </CardTitle>
              <CardDescription className="text-gray-600">
                Fill out the form below and we'll get back to you within 24 hours.
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <Label htmlFor="name" className="text-sm font-semibold text-gray-700">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="mt-1"
                      placeholder="Your full name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email || ''}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="mt-1"
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Organization */}
                  <div>
                    <Label htmlFor="organization" className="text-sm font-semibold text-gray-700">
                      Organization
                    </Label>
                    <Input
                      id="organization"
                      type="text"
                      value={formData.organization || ''}
                      onChange={(e) => handleInputChange('organization', e.target.value)}
                      className="mt-1"
                      placeholder="Your church, school, or organization"
                    />
                  </div>

                  {/* Service Type */}
                  <div>
                    <Label htmlFor="serviceType" className="text-sm font-semibold text-gray-700">
                      What are you interested in? *
                    </Label>
                    <Select 
                      value={formData.serviceType || ''} 
                      onValueChange={(value) => handleInputChange('serviceType', value)}
                      required
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select a service or option" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceTypes.map((service) => (
                          <SelectItem key={service.value} value={service.value}>
                            {service.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Message */}
                  <div>
                    <Label htmlFor="message" className="text-sm font-semibold text-gray-700">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      rows={4}
                      value={formData.message || ''}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="mt-1"
                      placeholder="Tell us about your organization's needs and goals..."
                    />
                  </div>

                  {/* Submit Button */}
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    We respect your privacy and will never share your information. 
                    You'll only hear from us regarding your inquiry.
                  </p>
                </form>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Thank You!
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Your message has been received. We'll get back to you within 24 hours.
                  </p>
                  <Button 
                    onClick={() => {
                      setIsSubmitted(false)
                      setFormData({
                        name: '',
                        email: '',
                        organization: '',
                        serviceType: '',
                        message: ''
                      })
                    }}
                    variant="outline"
                  >
                    Send Another Message
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon
                return (
                  <Card key={info.title} className="shadow-soft hover:shadow-medium transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <IconComponent className="h-6 w-6 text-primary mt-1" />
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{info.title}</h3>
                          <p className="text-primary font-medium mb-1">{info.details}</p>
                          <p className="text-sm text-gray-600">{info.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* FAQ Section */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">How quickly can we get started?</h4>
                  <p className="text-sm text-gray-600">
                    Most consulting engagements can begin within 2-3 weeks of initial consultation. 
                    Online courses and resources are available immediately.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Do you work with international organizations?</h4>
                  <p className="text-sm text-gray-600">
                    Yes! We serve clients globally through virtual consultations and digital resources. 
                    Our frameworks are adaptable to different cultural contexts.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">What kind of results can we expect?</h4>
                  <p className="text-sm text-gray-600">
                    Organizations typically see improved youth engagement, better program outcomes, 
                    and increased staff confidence within 90 days of implementation.
                  </p>
                </div>
              </CardContent>
            </Card>


          </div>
        </div>
      </div>
    </section>
  )
}
