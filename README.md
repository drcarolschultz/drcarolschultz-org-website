
# Dr. Carol Schultz - Faith-Based Youth Development Website

Professional website for Dr. Carol Schultz, showcasing her expertise in faith-based youth development, evidence-based research, and consulting services.

## 🌟 About Dr. Carol Schultz

Dr. Carol Schultz holds a Doctor of Professional Studies in addressing youth marginalization in Western societies. With 30+ years of hands-on experience, she is the co-founder of MADYACA Inc. and developer of the breakthrough Human Flourishing Model and Education Continuum Model.

## 🎯 Website Features

### Sections
- **Hero Section**: Introduction and key statistics
- **About Section**: Professional background and research models
- **Our Work in Action**: Visual showcase of 30+ years of youth work (6 image gallery)
- **Services Overview**: Three-tier consulting packages ($2,500 - $15,000)
- **Books Section**: Three evidence-based publications
- **Online Courses**: Four certification and training programs ($297 - $597)
- **Licensing Section**: Curriculum packages for organizations
- **Lead Magnets**: Free resources and tools
- **Contact Section**: Professional inquiry form

### Key Models Showcased
1. **Human Flourishing Model**: 8-Element Socialization Framework
   - Modern Pressures, The Individual, Adaptation to Change, Core Values/Principles/Practices, Culture, Life-long Learning, Community, Moral Thinking/Moral Contradictions

2. **Education Continuum Model**: 8-Element Educational Framework
   - Education Continuum Modality, Socialization, Student Outreach, Pedagogy, Quality Funding Options, Quality Staff, Information and Communication Systems, Quality Assurance

## 🛠 Technical Stack

- **Framework**: Next.js 14.2.28
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + Custom Components
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image Component
- **Package Manager**: Yarn

## 📁 Project Structure

```
app/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── header.tsx        # Site navigation
│   ├── hero.tsx          # Hero section
│   ├── about-section.tsx # About Dr. Carol
│   ├── work-in-action-section.tsx # Youth work images
│   ├── services-overview.tsx      # Consulting services
│   ├── books-section.tsx          # Book publications
│   ├── courses-section.tsx        # Online courses
│   ├── licensing-section.tsx      # Licensing packages
│   ├── lead-magnets-section.tsx   # Free resources
│   ├── contact-section.tsx        # Contact form
│   └── footer.tsx                 # Site footer
├── public/               # Static assets
│   ├── carol-schultz-photo.jpg   # Professional headshot
│   ├── youth-work-1.jpg          # Therapeutic support image
│   ├── youth-work-2.jpg          # Rural outreach image
│   ├── youth-work-3.jpg          # Adventure therapy image
│   ├── youth-work-4.jpg          # Sports engagement image
│   ├── youth-work-5.jpg          # Achievement recognition image
│   └── youth-work-6.jpg          # Skills development image
└── lib/                  # Utility functions
```

## 🚀 Development

### Prerequisites
- Node.js (v18 or higher)
- Yarn package manager

### Getting Started
1. Clone the repository
```bash
git clone https://github.com/[username]/drcarolschultz-website.git
cd drcarolschultz-website/app
```

2. Install dependencies
```bash
yarn install
```

3. Run development server
```bash
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production
```bash
yarn build
```

## 📝 Content Management

### Updating Images
- Professional photos: Place in `/public/` directory
- Update image paths in components as needed
- Ensure proper alt text for accessibility

### Updating Content
- **Services**: Modify `components/services-overview.tsx`
- **Books**: Update `components/books-section.tsx`
- **Courses**: Edit `components/courses-section.tsx`
- **About Info**: Update `components/about-section.tsx`
- **Work Examples**: Modify `components/work-in-action-section.tsx`

### Contact Information
Update contact details in `components/contact-section.tsx`

## 🎨 Styling

The website uses Tailwind CSS with a custom color scheme:
- **Primary Color**: Blue (#3B82F6)
- **Background**: Gradient blues and purples
- **Typography**: Clean, professional fonts
- **Components**: Card-based layouts with soft shadows

## 📱 Responsive Design

Fully responsive design optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)  
- Mobile (320px - 767px)

## 🔒 Professional Standards

- TypeScript for type safety
- ESLint for code quality
- Accessibility features (alt text, semantic HTML)
- SEO optimized meta tags
- Performance optimized images

## 📈 Key Metrics

- **Research Impact**: $2.1 billion potential economic impact over 20 years
- **Direct Experience**: 100+ marginalized youth served through MADYACA Inc.
- **Professional Experience**: 30+ years in youth development
- **Academic Achievement**: Doctor of Professional Studies

## 🤝 Contributing

This is a professional website for Dr. Carol Schultz. For updates or modifications, please contact through the website's contact form.

## 📄 License

© 2024 Dr. Carol Schultz. All rights reserved.

---

**Website URL**: https://drcarolschultz.com
**Built with**: Next.js, TypeScript, Tailwind CSS
**Last Updated**: December 2024
