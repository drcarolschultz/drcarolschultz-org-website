import React from 'react';
import { Mail } from 'some-icon-library'; // Adjust import as needed

const leadMagnets = [
  {
    title: '7-Day Email Course',
    description: 'From Survival to Thriving',
    icon: Mail,
    format: 'Email Series',
    benefit: 'Daily insights and actionable strategies',
    link: '#contact',
    cta: 'Start Course',
    featured: false,
  },
  {
    title: 'Trauma-Informed Youth Ministry: 5 Critical Shifts',
    duration: '75 minutes',
    description: 'Transform your approach to youth work with trauma-informed practices that create safety and healing.',
    topics: [
      'Understanding trauma in youth contexts',
      'Creating physically and emotionally safe spaces',
      'Building resilience through faith',
    ],
  },
  {
    title: 'Measuring What Matters: Outcomes for Churches and Schools',
    duration: '60 minutes',
    description: 'Discover practical frameworks for measuring impact and demonstrating the value of your youth programs.',
    topics: [
      'Key indicators of youth flourishing',
      'Simple data collection methods',
      'Reporting to stakeholders',
      'Using data for continuous improvement',
    ],
  },
];

const LeadMagnetsSection = () => {
  return (
    <div>
      {/* Your other content here */}

      {/* Lead Magnets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {leadMagnets.map((magnet, index) => {
          const IconComponent = magnet.icon;
          return (
            <div key={index} className="lead-magnet-card">
              {IconComponent && <IconComponent />}
              <h3>{magnet.title}</h3>
              {magnet.duration && <p>Duration: {magnet.duration}</p>}
              <p>{magnet.description}</p>
              {magnet.topics && (
                <ul>
                  {magnet.topics.map((topic, i) => (
                    <li key={i}>{topic}</li>
                  ))}
                </ul>
              )}
              {magnet.cta && (
                <a href={magnet.link || '#'} className="cta-button">
                  {magnet.cta}
                </a>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LeadMagnetsSection;
