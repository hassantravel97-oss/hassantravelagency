import { Service, JobVacancy, Country, Testimonial, FAQ } from './types';

export const SERVICES: Service[] = [
  {
    id: 'europe-work-visa',
    title: 'Europe Work Visa',
    description: 'Complete assistance for work permits in major European schengen countries with high success rate.',
    icon: 'Briefcase',
    category: 'Work'
  },
  {
    id: 'romania-jobs',
    title: 'Romania Jobs',
    description: 'Specific recruitment programs for construction, hospitality, and warehouse sectors in Romania.',
    icon: 'HardHat',
    category: 'Work'
  },
  {
    id: 'slovakia-truck',
    title: 'Slovakia Truck Driver',
    description: 'Exclusive openings for heavy vehicle drivers in Slovakia with attractive salary packages.',
    icon: 'Truck',
    category: 'Work'
  },
  {
    id: 'courier-delivery',
    title: 'Courier Delivery Jobs',
    description: 'Rapid hiring for delivery partners across various European cities with flexible schedules.',
    icon: 'Package',
    category: 'Work'
  },
  {
    id: 'tourist-visas',
    title: 'Tourist Visas',
    description: 'Seamless tourist visa processing for over 50+ countries including USA, UK, and Schengen.',
    icon: 'Plane',
    category: 'Travel'
  },
  {
    id: 'air-ticket',
    title: 'Air Ticket Booking',
    description: 'Get the best rates on international flights with our direct airline partnerships.',
    icon: 'Tickets',
    category: 'Travel'
  },
  {
    id: 'travel-insurance',
    title: 'Travel Insurance',
    description: 'Comprehensive travel insurance plans to keep you secured throughout your journey.',
    icon: 'ShieldCheck',
    category: 'Travel'
  },
  {
    id: 'visa-docs',
    title: 'Visa Documentation',
    description: 'Expert verification and preparation of all your legal and financial documents.',
    icon: 'FileText',
    category: 'Consulting'
  }
];

export const JOBS: JobVacancy[] = [
  {
    id: 'rom-courier',
    title: 'Courier Delivery Partner',
    country: 'Romania',
    salary: '€800 - €1200 + Tips',
    benefits: ['Accommodation Provided', 'Health Insurance', 'Bike Provided'],
    eligibility: 'Pass / 10th / 12th',
    processingTime: '3-4 Months',
    urgent: true
  },
  {
    id: 'slk-truck',
    title: 'Heavy Truck Driver',
    country: 'Slovakia',
    salary: '€1800 - €2500',
    benefits: ['On-site Stay', 'Modern Fleet', 'Overtime Bonus'],
    eligibility: 'License + Experience',
    processingTime: '4-5 Months',
    urgent: true
  },
  {
    id: 'eur-wh',
    title: 'Warehouse Specialist',
    country: 'Poland/Hungary',
    salary: '€700 - €1000',
    benefits: ['Meals', 'Stay', 'Flight Assistance'],
    eligibility: 'Basic English',
    processingTime: '3 Months'
  }
];

export const COUNTRIES: Country[] = [
  {
    id: 'romania',
    name: 'Romania',
    flag: '🇷🇴',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    visaTypes: ['Work Permit', 'Study', 'D-Type'],
    avgSalary: '€900/mo',
    processingTime: '90 Days'
  },
  {
    id: 'slovakia',
    name: 'Slovakia',
    flag: '🇸🇰',
    image: 'https://images.unsplash.com/photo-1541310546994-d238c338a0f7?auto=format&fit=crop&w=800&q=80',
    visaTypes: ['Work Permit', 'Seasonal'],
    avgSalary: '€1100/mo',
    processingTime: '120 Days'
  },
  {
    id: 'poland',
    name: 'Poland',
    flag: '🇵🇱',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80',
    visaTypes: ['National Visa', 'Schengen'],
    avgSalary: '€1000/mo',
    processingTime: '60-90 Days'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    content: 'Global Elite helped me get my Romania Work Permit in just 3.5 months. The documentation process was extremely smooth.',
    visaType: 'Romania Work Visa'
  },
  {
    id: '2',
    name: 'Sneha Patel',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    content: 'Professional and trustworthy. They clear all doubts and don\'t give false hopes. Highly recommended for European jobs.',
    visaType: 'Schengen Tourist Visa'
  }
];

export const FAQS: FAQ[] = [
  {
    question: 'How long is Europe work visa processing?',
    answer: 'Processing times vary by country but generally take between 3 to 6 months depending on the document verification and embassy slots.'
  },
  {
    question: 'What documents are required for a Work Permit?',
    answer: 'Standard documents include a valid passport, PCC (Police Clearance Certificate), academic qualifications, professional CV, and passport-size photographs with specific backgrounds.'
  },
  {
    question: 'Is accommodation included in foreign jobs?',
    answer: 'Most of our European contracts (like Romania and Slovakia) include company-provided accommodation or a specific housing allowance.'
  }
];
