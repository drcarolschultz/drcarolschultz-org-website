
import { Heart, Mail, Phone, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      title: 'Services',
      links: [
        { name: 'Consulting Services', href: '#services' },
        { name: 'Online Courses', href: '#courses' },
        { name: 'Licensing Programs', href: '#licensing' },
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Books & Publications', href: '#books' },
        { name: 'Free Resources', href: '#resources' },
        { name: 'Webinars', href: '#resources' },
      ]
    },
    {
      title: 'About',
      links: [
        { name: 'Dr. Carol Schultz', href: '#about' },
        { name: 'Research Models', href: '#about' },
        { name: 'Contact', href: '#contact' },
      ]
    }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Heart className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Dr. Carol Schultz</span>
            </Link>
            <p className="text-gray-400 mb-6">
              Empowering Christian Church leaders and faithful citizens through evidence-based 
              youth development solutions and the proven Human Flourishing Model.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center">
                <Mail className="h-4 w-4 text-primary mr-2" />
                <span className="text-gray-400">hello@drcarolschultz.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 text-primary mr-2" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 text-primary mr-2" />
                <span className="text-gray-400">Remote Consultations</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-primary transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
            <p className="text-gray-400 mb-4 text-sm">
              Get weekly insights on youth development, research updates, and practical resources.
            </p>
            <div className="flex gap-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-white placeholder-gray-500"
              />
              <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Dr. Carol Schultz. All rights reserved.
            </div>
            <div className="text-gray-400 text-sm">
              Transforming communities through evidence-based faith solutions.
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
