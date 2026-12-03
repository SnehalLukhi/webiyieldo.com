// All page copy lives here (Webiyieldo brand).
// Nothing in this file is sent anywhere.
import {
  Search, Share2, Target, DollarSign, BarChart3, Rocket, Brain, Zap, MousePointer, TrendingUp,
  Megaphone, FileText, Mail, Link2, Shield, LineChart, Users, Wallet,
  Camera, Smartphone, Globe, Gamepad2, Award, Clock, MessageCircle,
  GraduationCap, MousePointerClick, ShieldCheck, Cloud, Trophy, Facebook, Twitter, Linkedin,
} from 'lucide-react'

export const SITE = {
  name: 'Webiyieldo',
  email: 'info@webiyieldo.com',
  address: ['531A Upper Cross Street', '#04-95 Hong Lim Complex', 'Singapore-051531'],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=531A+Upper+Cross+Street+%2304-95+Hong+Lim+Complex+Singapore+051531',
  mapsEmbed:
    'https://www.google.com/maps?q=531A%20Upper%20Cross%20Street%20%2304-95%20Hong%20Lim%20Complex%2C%20Singapore%20051531&output=embed',
  hours: ['Mon-Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 4:00 PM', 'Sun: Closed'],
  tagline: 'Digital marketing and monetisation studio helping brands acquire customers, increase conversions, and grow revenue with data-driven campaigns.',
}

export const NAV = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/service' },
  { name: 'Career', href: '/career/career-openings' },
  { name: 'Contact', href: '/contact' },
]

// Services shown in the header menu
export const MENU_SERVICES = [
  { to: '/service/search-arbitrage', label: 'Search Arbitrage', icon: Search, blurb: 'Acquire undervalued clicks and route them to high-RPM demand for profit.' },
  { to: '/service/social-media-marketing', label: 'Social Media Marketing', icon: Share2, blurb: 'Platform-native ads and content that entertain, educate and convert.' },
  { to: '/service/monetisation', label: 'Monetisation Solutions', icon: DollarSign, blurb: 'Grow ARPU with ads, affiliates and subscriptions - without hurting UX.' },
  { to: '/service/digitalmarketing', label: 'Digital Marketing', icon: BarChart3, blurb: 'Full-funnel growth: Google Ads, App Installs, Lead Gen, Affiliate, E-commerce.' },
]

export const HOME = {
  badge: 'Digital Marketing & Revenue Growth Experts',
  titleA: 'Scale',
  titleAccent: 'Revenue',
  titleB: 'With Performance Marketing',
  sub: 'Search Arbitrage, Social Media, Digital Marketing and Monetisation - executed by experts, measured daily, and optimized for ROAS, CPA and LTV.',
  primary: 'Get Free Growth Audit',
  secondary: 'Explore Services',
  stats: [
    { number: '5x', label: 'Avg. ROAS on Paid' },
    { number: '+210%', label: 'Organic Traffic YoY' },
    { number: '+32%', label: 'CVR Uplift from CRO' },
    { number: '24/7', label: 'Monitoring & Support' },
  ],
  trust: [
    { icon: Shield, label: 'GDPR Compliant' },
    { icon: Award, label: 'Certified Experts' },
    { icon: Clock, label: '24/7 Support' },
  ],
  servicesHead: {
    kicker: 'What We Do',
    title: 'Complete',
    accent: 'Growth Engine',
    sub: 'From traffic acquisition to revenue optimization - we build the complete digital marketing and monetization system that scales your business.',
  },
  services: [
    {
      icon: Search, title: 'Search Arbitrage',
      description: 'Acquire undervalued clicks and route them to high-RPM demand for profit.',
      features: ['High-intent click acquisition', 'Premium demand partners', 'Compliance & scrub protection', 'Price-map routing'],
      image: 'https://images.unsplash.com/photo-1607703703674-df96af81dffa?w=400&h=300&fit=crop',
      link: '/service/search-arbitrage',
    },
    {
      icon: Share2, title: 'Social Media Marketing',
      description: 'Platform-native ads and content that entertain, educate and convert.',
      features: ['Facebook/Instagram ads', 'TikTok & Snapchat creatives', 'LinkedIn B2B lead gen', 'Influencer & UGC'],
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=300&fit=crop',
      link: '/service/social-media-marketing',
    },
    {
      icon: Target, title: 'Conversion Optimization',
      description: 'Data-driven CRO strategies that maximize your conversion rates',
      features: ['A/B Testing', 'UX Analysis', 'Funnel Optimization', 'Landing Pages'],
      image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=300&fit=crop',
      link: '/service/conversion-optimization',
    },
    {
      icon: DollarSign, title: 'Monetisation Solutions',
      description: 'Grow ARPU with ads, affiliates and subscriptions - without hurting UX.',
      features: ['Ad stack & mediation', 'Affiliate programs', 'Subscriptions & paywalls', 'Yield analytics'],
      image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&h=300&fit=crop',
      link: '/service/monetisation',
    },
    {
      icon: BarChart3, title: 'Digital Marketing',
      description: 'Full-funnel growth: Google Ads, App Installs, Lead Gen, Affiliate, E-commerce.',
      features: ['Google Ads/PMax', 'App Install campaigns', 'Lead gen funnels', 'Affiliate & E-com growth'],
      image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?w=400&h=300&fit=crop',
      link: '/service/digitalmarketing',
    },
    {
      icon: Rocket, title: 'Growth Marketing',
      description: 'End-to-end growth strategies that scale your business sustainably',
      features: ['Growth Hacking', 'Retention Strategies', 'Viral Marketing', 'Scaling Systems'],
      image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop',
      link: '/service/growth-marketing',
    },
  ],
  banner: {
    title: 'Sponsored',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1200&h=300&fit=crop',
  },
  why: {
    title: 'Why Choose',
    accent: 'Webiyieldo?',
    sub: 'We combine technical expertise with creative vision to deliver exceptional results that drive real business growth.',
    items: [
      { icon: Award, title: 'Expert Team', desc: 'Our certified digital marketing experts bring years of experience and proven strategies to every project, ensuring maximum ROI.' },
      { icon: Clock, title: 'Fast Results', desc: 'We understand the importance of speed in digital marketing. Our optimized processes deliver measurable results within 30 days.' },
      { icon: MessageCircle, title: '24/7 Support', desc: 'Our dedicated support team is always available to help you optimize campaigns, troubleshoot issues, and maximize performance.' },
    ],
  },
  process: {
    title: 'Our',
    accent: 'Proven Process',
    sub: 'A systematic approach to digital marketing success that has generated millions in revenue for our clients.',
    steps: [
      { step: '01', title: 'Audit & Analysis', description: 'Comprehensive analysis of your current digital presence, competitors, and growth opportunities.', icon: Search },
      { step: '02', title: 'Strategy Development', description: 'Custom growth strategy tailored to your business goals, target audience, and market position.', icon: Brain },
      { step: '03', title: 'Implementation', description: 'Rapid deployment of campaigns across all channels with continuous optimization and testing.', icon: Zap },
      { step: '04', title: 'Scale & Optimize', description: 'Continuous monitoring, optimization, and scaling to maximize ROI and sustainable growth.', icon: TrendingUp },
    ],
  },
  engine: {
    title: 'Complete',
    accent: 'Revenue Engine',
    sub: 'Our end-to-end system turns traffic into profit using paid media, SEO, CRO, affiliates and accurate analytics.',
    items: [
      { title: 'Paid Media', description: 'ROAS-driven campaigns on Google, Meta and LinkedIn with continuous creative testing.', icon: Target, image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=300&h=200&fit=crop' },
      { title: 'SEO Growth', description: 'Technical fixes, topical maps and content velocity to capture high-intent demand.', icon: Search, image: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=300&h=200&fit=crop' },
      { title: 'CRO & Experimentation', description: 'A/B tests, funnel analysis and UX improvements for higher conversion rates.', icon: MousePointer, image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=300&h=200&fit=crop' },
      { title: 'Affiliate Monetisation', description: 'Partner sourcing, payout optimization and tracking to add incremental revenue.', icon: DollarSign, image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=300&h=200&fit=crop' },
    ],
  },
  testimonials: [
    { name: 'Sarah Johnson', company: 'TechStart Inc.', role: 'CEO', content: 'Webiyieldo transformed our digital presence. Their team delivered an exceptional web application that exceeded our expectations.', rating: 5 },
    { name: 'Michael Chen', company: 'E-commerce Solutions', role: 'CTO', content: "Outstanding mobile app development. The team's expertise and attention to detail made all the difference.", rating: 5 },
    { name: 'Emily Rodriguez', company: 'Creative Agency', role: 'Creative Director', content: 'Professional, reliable, and innovative. Webiyieldo helped us achieve our digital transformation goals.', rating: 5 },
  ],
  cta: {
    heading: 'Ready to Scale Your Revenue?',
    sub: 'Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days.',
    primary: { to: '/contact', label: 'Get Free Audit' },
    secondary: { to: '/service', label: 'View Services' },
  },
}

export const TESTIMONIALS_HEAD = { kicker: 'Client Love', title: 'What Clients Say' }

export const ABOUT = {
  badge: 'About Our Mission',
  titleA: 'About',
  titleAccent: 'Webiyieldo',
  heroA: "We're the",
  heroEm: 'digital marketing and revenue growth experts',
  heroB: 'who turn traffic into profit. Our data-driven approach and innovative strategies help businesses scale faster than ever.',
  story: {
    kicker: 'Our Story',
    title: 'Who We Are',
    p1a: 'Webiyieldo is a',
    p1em: 'performance-driven digital marketing agency',
    p1b: "specializing in revenue growth, conversion optimization, and scalable marketing systems. Founded in 2019, we've evolved from a small startup to a trusted growth partner for businesses worldwide.",
    p2a: 'Our team of',
    p2em: 'certified digital marketing experts',
    p2b: ', data analysts, and growth strategists work together to deliver measurable results that drive business growth and maximize ROI across all digital channels.',
    stats: [
      { n: '5+', l: 'Years Experience' },
      { n: '500+', l: 'Campaigns Managed' },
      { n: '150+', l: 'Happy Clients' },
      { n: '24/7', l: 'Support' },
    ],
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
    imageFallback: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=400&fit=crop',
    imageAlt: 'Our Digital Marketing Team',
    badges: [
      { top: '500% ROAS', bottom: 'Average' },
      { top: '$50M+', bottom: 'Revenue Generated' },
    ],
  },
  values: {
    title: 'Our Core',
    accent: 'Values',
    sub: 'These values guide everything we do and shape our company culture in the digital marketing space.',
    banner: { title: 'Partner Offer', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=300&fit=crop' },
    items: [
      { icon: Target, title: 'Performance-Driven', description: 'We focus on measurable results and ROI-driven strategies that deliver real business value' },
      { icon: Brain, title: 'Data Intelligence', description: 'We leverage advanced analytics and AI to make informed decisions and optimize campaigns' },
      { icon: Zap, title: 'Innovation First', description: 'We embrace cutting-edge technologies and creative solutions to stay ahead of the curve' },
      { icon: Shield, title: 'Transparency', description: 'We maintain complete transparency in our processes, reporting, and client relationships' },
    ],
  },
  mission: {
    title: 'Our Mission',
    aText: 'To empower businesses through',
    em: 'data-driven digital marketing strategies',
    bText: 'that drive measurable growth, enhance conversion rates, and create sustainable revenue streams that scale with their success.',
  },
  vision: {
    title: 'Our Vision',
    aText: 'To be the',
    em: 'leading digital marketing and monetization partner',
    bText: ', recognized globally for our innovative approach, exceptional ROI delivery, and commitment to transforming businesses into revenue-generating powerhouses.',
  },
  team: {
    title: 'Meet Our',
    accent: 'Expert Team',
    sub: 'Our diverse team of certified digital marketing experts brings together years of experience, cutting-edge knowledge, and passion for driving measurable results.',
    members: [
      { name: 'Sarah Johnson', role: 'CEO & Founder', expertise: 'Digital Strategy & Growth', image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop', description: '15+ years in digital marketing, former Google Ads strategist' },
      { name: 'Michael Chen', role: 'CTO', expertise: 'Technical Innovation', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop', description: 'Expert in marketing automation and analytics platforms' },
      { name: 'Emily Rodriguez', role: 'Head of Growth', expertise: 'Performance Marketing', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop', description: 'Specialized in paid media and conversion optimization' },
    ],
    teams: [
      { icon: Search, title: 'Search Marketing', desc: 'SEO specialists and Google Ads experts who drive qualified traffic and maximize conversion rates.' },
      { icon: BarChart3, title: 'Analytics & CRO', desc: 'Data analysts and conversion optimization experts who turn insights into revenue growth.' },
      { icon: Rocket, title: 'Growth Strategy', desc: 'Strategic thinkers who develop scalable marketing systems and revenue optimization strategies.' },
    ],
  },
  achievements: {
    title: 'Our',
    accent: 'Achievements',
    sub: 'Real results that speak to our expertise and commitment to client success.',
    items: [
      { icon: DollarSign, title: '$50M+ Revenue Generated', description: 'For our clients through strategic digital marketing campaigns' },
      { icon: BarChart3, title: '500% Average ROAS', description: 'Across all paid media campaigns we manage' },
      { icon: TrendingUp, title: '300% Growth Rate', description: 'Average client revenue increase within first year' },
      { icon: Award, title: 'Industry Recognition', description: 'Certified Google, Meta, and LinkedIn marketing partners' },
    ],
  },
  testimonials: [
    { name: 'Alex Morgan', company: 'FinTech Co.', role: 'Founder', content: 'Webiyieldo accelerated our launch and improved conversions by 35%. Their data-driven approach transformed our marketing ROI.', rating: 5 },
    { name: 'Sarah Williams', company: 'E-commerce Solutions', role: 'CMO', content: 'The team delivered exceptional results across all channels. Our revenue increased by 300% within the first year.', rating: 5 },
    { name: 'David Chen', company: 'SaaS Startup', role: 'CEO', content: 'Outstanding expertise in digital marketing. They built a scalable growth system that continues to drive results.', rating: 5 },
  ],
  cta: {
    heading: 'Ready to Scale Your Business?',
    sub: 'Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days.',
    primary: { to: '/contact', label: 'Get Free Audit' },
    secondary: { to: '/service', label: 'View Services' },
  },
}

export const SERVICES_PAGE = {
  badge: 'Complete Digital Marketing Solutions',
  titleA: 'Our',
  titleAccent: 'Services',
  subA: 'Comprehensive',
  subEm: 'digital marketing and monetization services',
  subB: 'designed to accelerate your growth and maximize your revenue potential.',
  gridHead: {
    title: 'Complete',
    accent: 'Growth Engine',
    sub: 'From traffic acquisition to revenue optimization - we provide the complete digital marketing and monetization system that scales your business.',
  },
  banner: { title: 'Sponsored', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=300&fit=crop' },
  services: [
    {
      slug: 'search-arbitrage', icon: Search, title: 'Search Arbitrage',
      description: 'Profit-focused arbitrage strategies that buy traffic at scale and monetize through top-tier demand partners.',
      features: ['High-intent keyword acquisition', 'Auto-rotation of landers and funnels', 'Quality scoring, throttling and scrub protection', 'Real-time bid & budget automation', 'Supply-demand price mapping', 'LTV-driven optimizations'],
      price: 'Custom rev-share / fixed + performance',
      image: 'https://images.unsplash.com/photo-1553532435-93d532a45f54?w=400&h=300&fit=crop',
    },
    {
      slug: 'social-media-marketing', icon: Share2, title: 'Social Media Marketing',
      description: 'Engaging social campaigns that build communities and drive sales',
      features: ['Paid Social Campaigns', 'Content Creation & Strategy', 'Community Management', 'Influencer Partnerships', 'Social Commerce', 'Analytics & Reporting'],
      price: 'Starting from $3,000/month',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
    },
    {
      slug: 'conversion-optimization', icon: Target, title: 'Conversion Optimization',
      description: 'Data-driven CRO strategies that maximize your conversion rates',
      features: ['A/B Testing & Experiments', 'UX Analysis & Optimization', 'Landing Page Optimization', 'Funnel Analysis', 'User Behavior Tracking', 'ROI Improvement'],
      price: 'Starting from $2,000/month',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    },
    {
      slug: 'monetisation', icon: DollarSign, title: 'Revenue Monetization',
      description: 'Strategic monetization solutions to maximize your revenue streams',
      features: ['Affiliate Program Management', 'Ad Revenue Optimization', 'Subscription Model Setup', 'E-commerce Optimization', 'Revenue Analytics', 'Monetization Strategy'],
      price: 'Starting from $2,500/month',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
    },
    {
      slug: 'digitalmarketing', icon: BarChart3, title: 'Analytics & Tracking',
      description: 'Comprehensive analytics setup for data-driven decision making',
      features: ['GA4 Implementation & Setup', 'Custom Tracking & Events', 'Reporting Dashboards', 'ROI Analysis & Attribution', 'Data Visualization', 'Performance Monitoring'],
      price: 'Starting from $1,500/month',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
    },
    {
      slug: 'growth-marketing', icon: Rocket, title: 'Growth Marketing',
      description: 'End-to-end growth strategies that scale your business sustainably',
      features: ['Growth Hacking Strategies', 'Retention & Loyalty Programs', 'Viral Marketing Campaigns', 'Scaling Systems', 'Market Expansion', 'Performance Optimization'],
      price: 'Starting from $4,000/month',
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop',
    },
  ],
  process: {
    title: 'Our',
    accent: 'Proven Process',
    sub: 'A systematic approach to digital marketing success that has generated millions in revenue for our clients.',
    steps: [
      { step: '01', title: 'Audit & Analysis', description: 'Comprehensive analysis of your current digital presence and growth opportunities', icon: Search },
      { step: '02', title: 'Strategy Development', description: 'Custom growth strategy tailored to your business goals and target audience', icon: Brain },
      { step: '03', title: 'Implementation', description: 'Rapid deployment of campaigns across all channels with continuous optimization', icon: Zap },
      { step: '04', title: 'Testing & Optimization', description: 'A/B testing and data-driven optimization to maximize performance', icon: MousePointer },
      { step: '05', title: 'Scale & Growth', description: 'Scaling successful campaigns and expanding to new growth channels', icon: TrendingUp },
      { step: '06', title: 'Monitor & Report', description: 'Continuous monitoring, reporting, and strategic adjustments for sustained growth', icon: BarChart3 },
    ],
  },
  why: {
    title: 'Why Choose',
    accent: 'Webiyieldo?',
    sub: 'Clear KPIs, transparent reporting, and growth experiments that compound your success.',
    stats: [
      { icon: Award, n: '5+', l: 'Years of Experience' },
      { icon: TrendingUp, n: '500+', l: 'Campaigns Managed' },
      { icon: Users, n: '150+', l: 'Happy Clients' },
    ],
    items: [
      { icon: Clock, title: 'Fast Results', desc: 'Measurable improvements within 30 days' },
      { icon: MessageCircle, title: '24/7 Support', desc: 'Dedicated support team always available' },
      { icon: Shield, title: 'Data Security', desc: 'GDPR compliant and secure data handling' },
    ],
  },
  cta: {
    heading: 'Ready to Scale Your Revenue?',
    sub: 'Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days.',
    primary: { to: '/contact', label: 'Get Free Growth Audit' },
    secondary: { to: '/quote', label: 'Get Custom Quote' },
  },
}

export const CONTACT = {
  badge: "Let's talk",
  title: 'Contact Us',
  sub: "Ready to start your next project? We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
  formTitle: 'Send Us a Message',
  services: ['Web Development', 'Mobile App Development', 'Game Development', 'UI/UX Design', 'Custom Software', 'Cloud Solutions', 'Cybersecurity', 'Digital Transformation'],
  findUs: 'Find Us',
  quick: {
    title: 'Quick Response',
    // "call us directly" in the source was changed: there is no public phone number.
    body: 'We typically respond to all inquiries within 24 hours. For urgent matters, please email us directly.',
  },
  consult: {
    title: 'Free Consultation',
    body: 'Schedule a free 30-minute consultation to discuss your project requirements and get expert advice.',
  },
  faqTitle: 'Frequently Asked Questions',
  faqs: [
    { q: 'How long does a typical project take?', a: 'Project timelines vary depending on complexity and scope. Simple websites typically take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during the planning phase.' },
    { q: 'Do you provide ongoing support?', a: 'Yes, we offer comprehensive maintenance and support packages to keep your solution running smoothly and up-to-date with the latest technologies.' },
    { q: 'What technologies do you use?', a: 'We use modern, industry-standard technologies including React, Node.js, Python, AWS, and more. We choose the best technology stack for each specific project.' },
  ],
}

export const CAREER = {
  badge: "We're hiring",
  title: 'Join Our Growth & Monetisation Team',
  sub: 'Help brands acquire users, increase conversions, and scale revenue through paid media, SEO, CRO, and partnerships.',
  whyTitle: 'Why Work at Webiyieldo?',
  whySub: 'Own outcomes, not tickets. We reward experiments that move the needle on revenue and customer lifetime value.',
  benefits: [
    { icon: Trophy, title: 'Performance Bonuses', description: 'Revenue-share and KPI bonuses for real impact' },
    { icon: GraduationCap, title: 'Learning Budget', description: 'Courses, tools, and conferences covered' },
    { icon: ShieldCheck, title: 'Remote-first Culture', description: 'Flexible hours and async collaboration' },
    { icon: Rocket, title: 'High-growth Environment', description: 'Ship fast, measure, and scale winners' },
  ],
  openTitle: 'Open Roles',
  openSub: 'We hire builders who think in experiments, unit economics, and growth loops.',
  jobs: [
    {
      title: 'Performance Marketing Manager (Paid Media)', department: 'Growth Marketing', location: 'Remote / Hybrid', type: 'Full-time', experience: '4-6 years', icon: Megaphone,
      description: 'Own ROAS-driven campaigns across Google, Meta, and LinkedIn. You will manage budgets, build experiments, and scale winners to hit CAC/LTV targets.',
      requirements: ['Hands-on with Google Ads, Facebook Ads, and LinkedIn Ads', 'Deep understanding of attribution and pixel/server-side tracking', 'Strong command of A/B testing and creative iteration', 'Proven track record managing 6-7 figure monthly budgets'],
    },
    {
      title: 'SEO & Content Lead', department: 'Organic Growth', location: 'Remote', type: 'Full-time', experience: '4+ years', icon: BarChart3,
      description: 'Lead our SEO strategy: technical audits, topical maps, briefs, and content velocity to capture high-intent traffic and monetize via funnels.',
      requirements: ['Technical SEO (Core Web Vitals, schema, internal linking)', 'Editorial strategy and content operations', 'Experience with Ahrefs/Semrush/Search Console', 'Results improving rankings and organic conversions'],
    },
    {
      title: 'CRO/Analytics Specialist', department: 'Conversion & Monetisation', location: 'Remote', type: 'Full-time', experience: '3-5 years', icon: LineChart,
      description: 'Increase revenue per visitor using experimentation. You will design hypotheses, implement tests, and quantify uplift end-to-end.',
      requirements: ['GA4, GTM, Looker/Data Studio proficiency', 'Experiment design with Optimizely/VWO/Google Optimize alternatives', 'SQL or spreadsheet modeling skills', 'Comfort collaborating with design and engineering'],
    },
    {
      title: 'Affiliate Partnerships Manager', department: 'Monetisation', location: 'Remote', type: 'Full-time', experience: '3+ years', icon: MousePointerClick,
      description: 'Build and manage affiliate programs. Source partners, negotiate terms, and optimize EPC/CR with creative and landing page improvements.',
      requirements: ['Experience with affiliate networks and tracking platforms', 'Strong partner management and negotiation skills', 'Understanding of funnels and payout structures', 'Copy/creative feedback for higher CTR/CVR'],
    },
    {
      title: 'MarTech Engineer (Tracking/Automation)', department: 'Engineering', location: 'Remote', type: 'Full-time', experience: '3-5 years', icon: Cloud,
      description: 'Own analytics and automation: server-side tagging, ETL to warehouse, and marketing data pipelines to enable precise attribution.',
      requirements: ['GTM server-side/Segment/RudderStack experience', 'Event schemas and data modelling', 'APIs, webhooks, and automation tools (Zapier/Make)', 'Privacy compliance and data governance awareness'],
    },
  ],
  hiringTitle: 'Our Hiring Process',
  hiringSub: "Simple, transparent, and fast. Here's how we collaborate from the first chat to joining.",
  hiring: [
    { step: '1', title: 'Application', description: 'Share your resume, portfolio, and impact highlights' },
    { step: '2', title: 'Initial Review', description: "We assess experience and outcomes you've driven" },
    { step: '3', title: 'Interview', description: 'Skills chat and a short practical exercise' },
    { step: '4', title: 'Decision', description: 'Offer with clear KPIs and growth path' },
  ],
  cta: {
    heading: "Don't see your role?",
    sub: "Send your resume and portfolio. We'll reach out when there's a fit.",
  },
}

export const APPLY = {
  badge: 'Full Application',
  title: 'Apply for a Position',
  sub: 'Fill in all required fields and upload your resume.',
  note1: 'We only use your data for recruitment and do not share it externally.',
  note2: 'Tip: Attach a portfolio or case studies with quantified results for faster review.',
}

export const OFFER = {
  badge: 'Partner Offer',
  title: 'Growth & Monetisation Blueprint',
  sub: 'A step-by-step plan to acquire users, increase conversions, and maximize revenue across paid, organic, CRO, and affiliates.',
  getTitle: 'What you get',
  bullets: [
    'Audit of current acquisition and analytics (GA4/GTM)',
    'Paid media plan with creative angles and budgets',
    'SEO roadmap: technical fixes, topical map, content briefs',
    'CRO experiments prioritized by projected uplift',
    'Affiliate monetisation setup and partner sourcing',
    'Measurement framework with KPIs and reporting cadence',
  ],
  cta: 'Get Your Blueprint',
  image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=700&fit=crop',
  imageAlt: 'Growth Plan',
  plansTitle: 'Plans',
  tiers: [
    { name: 'Starter', price: '$1,499/mo', items: ['Account setup', '3 experiments/mo', 'Monthly reporting'] },
    { name: 'Growth', price: '$3,999/mo', items: ['Multi-channel ads', '6 experiments/mo', 'Weekly reporting'], featured: true },
    { name: 'Scale', price: 'Custom', items: ['7-figure budgets', 'Advanced attribution', 'Dedicated squad'] },
  ],
  faqTitle: 'FAQ',
  faqs: [
    { q: 'How fast can we see results?', a: 'Quick wins typically appear within 2-4 weeks via CRO and creative testing, while SEO compounds over 8-12 weeks.' },
    { q: 'Do you work with existing teams?', a: 'Yes. We can act as your full growth squad or embed with your marketing and engineering teams.' },
    { q: 'How do you measure success?', a: 'We align on north-star KPIs (ROAS, CAC/LTV, revenue per visitor) and build dashboards for transparent reporting.' },
  ],
}

export const QUOTE = {
  badge: 'Free Quote',
  title: 'Request a Growth Quote',
  sub: "Tell us about your digital marketing and monetisation goals. We'll send a tailored plan, timeline, and pricing.",
  includesTitle: "What's included",
  includes: ['Account & analytics audit (GA4/GTM)', 'Paid & SEO opportunity sizing', 'CRO test plan with prioritisation', 'Affiliate monetisation roadmap', 'Projected KPIs & timeline'],
  channels: ['Paid Ads (Google/Meta)', 'SEO', 'CRO/Experimentation', 'Affiliate/Partnerships', 'Analytics/Attribution'],
  budgets: [
    { value: '', label: 'Estimated Monthly Budget' },
    { value: '<$2k', label: 'Less than $2k' },
    { value: '$2k-$5k', label: '$2k - $5k' },
    { value: '$5k-$15k', label: '$5k - $15k' },
    { value: '>$15k', label: 'Above $15k' },
  ],
  footnote: 'We respond within 24 hours. No spam.',
}

const TIMELINE = [
  { value: '', label: 'Select timeline' },
  { value: 'asap', label: 'ASAP (Within 1 week)' },
  { value: '1-month', label: 'Within 1 month' },
  { value: '2-3-months', label: '2-3 months' },
  { value: '3-6-months', label: '3-6 months' },
  { value: 'flexible', label: 'Flexible timeline' },
]

export const QUOTE_PAGES = {
  searchArbitrage: {
    docTitle: 'Search Arbitrage Quote',
    badge: 'Search Arbitrage Quote',
    titleA: 'Get Your Custom',
    titleAccent: 'Search Arbitrage',
    titleB: 'Plan',
    sub: 'Unlock the full potential of your traffic with our premium partner network. Get a tailored strategy for Afd, Rsoc, Afs, Yahoo, and Bing integration.',
    stats: [
      { icon: TrendingUp, value: '300%', label: 'Average RPM Increase' },
      { icon: Users, value: '500+', label: 'Active Publishers' },
      { icon: Globe, value: '50+', label: 'Countries Served' },
      { icon: Award, value: '99.9%', label: 'Uptime Guarantee' },
    ],
    showcase: {
      title: 'Our Premium Partner Network',
      sub: "We work with the industry's leading search arbitrage partners to maximize your revenue potential",
      featuresLabel: 'Key Features:',
      benefitsLabel: 'Benefits:',
      cards: [
        { name: 'Afd (Google AdSense for Domains)', icon: Search, description: 'Transform parked domains into high-converting revenue streams', features: ['AI-driven feed integration with real-time quality scoring', 'Advanced page-level A/B testing for maximum revenue', 'Enterprise-grade throttling and fraud protection', 'Machine learning algorithms for predictive optimization', 'Global scale with localized ad experiences'], benefits: ['Up to 300% RPM increase', '99.9% uptime guarantee', 'Real-time analytics'] },
        { name: 'Rsoc', icon: Megaphone, description: 'Revolutionary search arbitrage platform for premium publishers', features: ['Next-gen multi-feed demand orchestration', 'AI-powered compliance filtering and brand safety', 'Dynamic bid shading and floor optimization', 'Predictive analytics for traffic quality scoring', 'Seamless API connectivity and custom reporting'], benefits: ['40% higher conversion rates', 'Advanced fraud protection', 'Custom integrations'] },
        { name: 'Afs (AdSense for Search)', icon: FileText, description: "Monetize internal search with Google's cutting-edge technology", features: ['Advanced custom search UX with personalized placements', 'AI-driven query-level blocking and brand safety', 'Server-side metrics and comprehensive analytics', 'Privacy-compliant tracking and cookieless attribution', 'Multi-language support with localized experiences'], benefits: ['Privacy-first approach', 'Real-time content analysis', 'Global reach'] },
        { name: 'Yahoo Search Partners', icon: Mail, description: "Leverage Yahoo's premium search ecosystem", features: ['Direct Yahoo feed integration with real-time optimization', 'Advanced marketplace routing with intelligent distribution', 'Enterprise-grade fallback rules and sub-100ms latency', 'Privacy-focused advertising platform', 'Multi-region support with localized experiences'], benefits: ['Sub-100ms latency', 'Privacy-focused platform', 'Global monetization'] },
        { name: 'Microsoft Bing Ads', icon: Globe, description: "Maximize revenue through Microsoft's sophisticated platform", features: ['Direct Microsoft feed integration with advanced bid management', 'AI-driven marketplace performance routing', 'Enterprise fallback rules with intelligent allocation', 'Privacy-first advertising solutions', 'Worldwide reach with localized targeting'], benefits: ['AI-powered optimization', 'Enterprise-grade solutions', 'Global scale'] },
      ],
    },
    form: {
      title: 'Get Your Custom Quote',
      sub: "Tell us about your traffic and goals, and we'll create a personalized arbitrage strategy",
      submit: 'Get My Custom Quote',
      footnote: "We'll respond within 24 hours with your personalized arbitrage strategy",
      event: 'quote_search_arbitrage_demo_submit',
      fields: [
        { name: 'name', label: 'Full Name', required: true, placeholder: 'Enter your full name' },
        { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email' },
        { name: 'company', label: 'Company Name', placeholder: 'Enter your company name' },
        { name: 'website', label: 'Website URL', placeholder: 'https://yourwebsite.com' },
        { name: 'monthlyTraffic', label: 'Monthly Traffic Volume', required: true, as: 'select', options: [
          { value: '', label: 'Select traffic volume' }, { value: 'under-10k', label: 'Under 10,000 visitors' }, { value: '10k-50k', label: '10,000 - 50,000 visitors' }, { value: '50k-100k', label: '50,000 - 100,000 visitors' }, { value: '100k-500k', label: '100,000 - 500,000 visitors' }, { value: '500k-1m', label: '500,000 - 1M visitors' }, { value: 'over-1m', label: 'Over 1M visitors' },
        ] },
        { name: 'currentRevenue', label: 'Current Monthly Revenue', as: 'select', options: [
          { value: '', label: 'Select revenue range' }, { value: 'under-1k', label: 'Under $1,000' }, { value: '1k-5k', label: '$1,000 - $5,000' }, { value: '5k-10k', label: '$5,000 - $10,000' }, { value: '10k-25k', label: '$10,000 - $25,000' }, { value: '25k-50k', label: '$25,000 - $50,000' }, { value: 'over-50k', label: 'Over $50,000' },
        ] },
        { name: 'goals', label: 'What are your main goals?', required: true, as: 'textarea', wide: true, placeholder: 'Tell us about your revenue goals, target markets, and any specific requirements...' },
        { name: 'timeline', label: 'Timeline for Implementation', as: 'select', wide: true, options: TIMELINE },
      ],
    },
    why: {
      title: 'Why Choose Webiyieldo?',
      sub: "We're not just another arbitrage company. We're your strategic partner in maximizing search revenue.",
      items: [
        { icon: Target, title: 'Precision Targeting', description: 'AI-powered traffic routing to maximize yield across all partners' },
        { icon: Shield, title: 'Enterprise Security', description: 'Bank-level security and compliance with all major platforms' },
        { icon: BarChart3, title: 'Real-time Analytics', description: 'Comprehensive dashboards with actionable insights and optimization recommendations' },
        { icon: Clock, title: '24/7 Support', description: 'Round-the-clock technical support and account management' },
      ],
    },
    cta: {
      title: 'Ready to Maximize Your Search Revenue?',
      sub: "Join hundreds of publishers who've increased their revenue by 300%+ with our premium arbitrage network.",
      primary: 'Get Started Now',
      secondary: 'Schedule a Call',
    },
  },

  social: {
    docTitle: 'Social Media Monetization Quote',
    badge: 'Social Media Monetization',
    titleA: 'Transform Your Social Presence Into',
    titleAccent: 'Revenue',
    titleB: '',
    sub: 'Unlock the full monetization potential of Facebook, TikTok, Snapchat, LinkedIn, and Twitter. Turn your social media presence into a profitable business with our proven strategies.',
    stats: [
      { icon: TrendingUp, value: '400%', label: 'Average Revenue Increase' },
      { icon: Users, value: '1000+', label: 'Successful Campaigns' },
      { icon: Globe, value: '50+', label: 'Countries Served' },
      { icon: Award, value: '98%', label: 'Client Satisfaction' },
    ],
    showcase: {
      title: 'Platform Monetization Strategies',
      sub: 'Each platform offers unique monetization opportunities. We help you maximize revenue across all channels.',
      featuresLabel: 'Monetization Features:',
      benefitsLabel: 'Key Benefits:',
      cards: [
        { name: 'Facebook & Instagram', icon: Facebook, description: "Meta's powerhouse platforms for maximum reach and engagement", revenue: 'Up to $50K/month potential', features: ['Meta Advantage+ campaigns with AI optimization', 'Facebook Shops + Instagram Checkout integration', 'Creator monetization through Reels Play bonus', 'Live shopping events with instant checkout', 'Branded content partnerships and sponsored posts', 'Advanced audience targeting with custom audiences', 'CAPI integration for enhanced conversion tracking', 'Facebook Gaming monetization for creators'], benefits: ['2.9B+ monthly active users', 'Advanced AI targeting', 'Integrated shopping features'] },
        { name: 'TikTok', icon: Zap, description: 'The viral video platform driving explosive growth', revenue: 'Up to $30K/month potential', features: ['TikTok Shop integration with live commerce', 'Creator Fund and TikTok Creator Rewards', 'Branded hashtag challenges with viral potential', 'Spark Ads on trending UGC content', 'TikTok for Business advertising suite', 'Influencer partnerships and collaborations', 'TikTok LIVE gifts and virtual coins', 'Product showcase videos with direct purchase'], benefits: ['1B+ monthly active users', 'Highest engagement rates', 'Gen Z & Millennial focus'] },
        { name: 'Snapchat', icon: Camera, description: 'AR-first platform for immersive brand experiences', revenue: 'Up to $25K/month potential', features: ['AR Lens sponsorships and branded filters', 'Snapchat Spotlight creator fund rewards', 'Snap Ads with full-screen experiences', 'Snapchat Discover publisher partnerships', 'Snapchat Public Profiles for business', 'Snapchat Shopping with AR try-on', 'Snapchat Games advertising integration', 'Snap Map location-based advertising'], benefits: ['363M+ daily active users', 'AR innovation leader', 'Gen Z dominant audience'] },
        { name: 'LinkedIn', icon: Linkedin, description: 'Professional network for B2B monetization', revenue: 'Up to $75K/month potential', features: ['LinkedIn Premium subscriptions and newsletters', 'LinkedIn Learning course creation and sales', 'B2B lead generation with high-value prospects', 'LinkedIn Events monetization and ticket sales', 'LinkedIn Live streaming with sponsors', 'LinkedIn Sales Navigator for enterprise', 'LinkedIn Creator Accelerator Program', 'LinkedIn Marketing Solutions for B2B growth'], benefits: ['900M+ members', 'Highest B2B conversion rates', 'Premium audience'] },
        { name: 'Twitter (X)', icon: Twitter, description: 'Real-time conversations and trend monetization', revenue: 'Up to $20K/month potential', features: ['Twitter Blue subscription revenue sharing', 'Twitter Spaces monetization with ticketed events', 'Twitter Creator Fund and Super Follows', 'Promoted Tweets and Twitter Ads campaigns', 'Twitter Shopping with product catalogs', 'Twitter API monetization for developers', 'Twitter Moments sponsorship opportunities', 'Twitter Live streaming with monetization'], benefits: ['450M+ monthly active users', 'Real-time engagement', 'News and trend focus'] },
      ],
    },
    framework: {
      title: 'Our Monetization Framework',
      sub: 'We use proven strategies to help you generate revenue from your social media presence',
      items: [
        { title: 'Creator Monetization', description: 'Turn your content into revenue streams', features: ['Creator funds and bonus programs', 'Brand partnerships and sponsorships', 'Subscription and premium content', 'Live streaming monetization'] },
        { title: 'E-commerce Integration', description: 'Drive sales directly from social platforms', features: ['Social commerce and shopping features', 'Live shopping events', 'Product catalogs and showcases', 'AR try-on experiences'] },
        { title: 'Advertising Revenue', description: 'Maximize ad performance and ROI', features: ['AI-powered campaign optimization', 'Advanced audience targeting', 'Cross-platform ad management', 'Performance analytics and insights'] },
        { title: 'Lead Generation', description: 'Convert followers into customers', features: ['B2B lead generation campaigns', 'Lead magnets and gated content', 'Email list building', 'CRM integration and automation'] },
      ],
    },
    form: {
      title: 'Get Your Social Monetization Plan',
      sub: "Tell us about your social media presence and goals, and we'll create a personalized monetization strategy",
      submit: 'Get My Monetization Plan',
      footnote: "We'll respond within 24 hours with your personalized social media monetization strategy",
      event: 'quote_social_demo_submit',
      fields: [
        { name: 'name', label: 'Full Name', required: true, placeholder: 'Enter your full name' },
        { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email' },
        { name: 'company', label: 'Company Name', placeholder: 'Enter your company name' },
        { name: 'website', label: 'Website URL', placeholder: 'https://yourwebsite.com' },
        { name: 'industry', label: 'Industry', required: true, as: 'select', options: [
          { value: '', label: 'Select your industry' }, { value: 'ecommerce', label: 'E-commerce & Retail' }, { value: 'saas', label: 'SaaS & Technology' }, { value: 'healthcare', label: 'Healthcare & Wellness' }, { value: 'finance', label: 'Finance & Fintech' }, { value: 'education', label: 'Education & Training' }, { value: 'entertainment', label: 'Entertainment & Media' }, { value: 'realestate', label: 'Real Estate' }, { value: 'food', label: 'Food & Beverage' }, { value: 'fashion', label: 'Fashion & Beauty' }, { value: 'other', label: 'Other' },
        ] },
        { name: 'monthlyBudget', label: 'Monthly Marketing Budget', as: 'select', options: [
          { value: '', label: 'Select budget range' }, { value: 'under-5k', label: 'Under $5,000' }, { value: '5k-10k', label: '$5,000 - $10,000' }, { value: '10k-25k', label: '$10,000 - $25,000' }, { value: '25k-50k', label: '$25,000 - $50,000' }, { value: '50k-100k', label: '$50,000 - $100,000' }, { value: 'over-100k', label: 'Over $100,000' },
        ] },
      ],
      chips: { name: 'currentChannels', label: 'Current Social Media Channels', options: ['Facebook', 'Instagram', 'TikTok', 'Snapchat', 'LinkedIn', 'Twitter'] },
      tail: [
        { name: 'goals', label: 'What are your main monetization goals?', required: true, as: 'textarea', wide: true, placeholder: 'Tell us about your revenue goals, target audience, and any specific monetization objectives...' },
        { name: 'timeline', label: 'Timeline for Implementation', as: 'select', wide: true, options: TIMELINE },
      ],
    },
    why: {
      title: 'Why Choose Webiyieldo for Social Media?',
      sub: "We're not just another social media agency. We're your strategic partner in maximizing social revenue.",
      items: [
        { icon: Target, title: 'Revenue-Focused', description: 'Every strategy is designed to generate measurable revenue and ROI' },
        { icon: Shield, title: 'Platform Expertise', description: "Deep knowledge of each platform's monetization features and best practices" },
        { icon: BarChart3, title: 'Data-Driven', description: 'Advanced analytics and optimization based on real performance data' },
        { icon: Clock, title: '24/7 Support', description: 'Round-the-clock support and account management for your success' },
      ],
    },
    cta: {
      title: 'Ready to Monetize Your Social Media?',
      sub: "Join hundreds of creators and businesses who've increased their social media revenue by 400%+ with our proven strategies.",
      primary: 'Get Started Now',
      secondary: 'Schedule a Call',
    },
  },

  monetisation: {
    docTitle: 'Monetization Solutions Quote',
    badge: 'Monetization Solutions',
    titleA: 'Maximize',
    titleAccent: 'Revenue',
    titleB: 'Across All Platforms',
    sub: 'Transform your App, Web, and Game properties into revenue-generating machines. Our proven strategies deliver measurable results across all monetization channels.',
    stats: [
      { icon: TrendingUp, value: '500%', label: 'Average Revenue Increase' },
      { icon: Users, value: '1000+', label: 'Apps & Websites Optimized' },
      { icon: Globe, value: '50+', label: 'Countries Served' },
      { icon: Award, value: '99.9%', label: 'Uptime Guarantee' },
    ],
    showcase: {
      title: 'Platform-Specific Monetization',
      sub: 'Each platform requires unique monetization strategies. We specialize in maximizing revenue across Apps, Web, and Games.',
      featuresLabel: 'Key Features:',
      benefitsLabel: 'Key Benefits:',
      recordLabel: 'Our Track Record:',
      cards: [
        { name: 'App Monetization', icon: Smartphone, description: 'Transform your mobile app into a revenue powerhouse', revenue: 'Up to $100K/month potential', features: ['AdMob, MAX, IronSource mediation setup and optimization', 'Rewarded video ads for key user actions and engagement', 'In-app purchase (IAP) strategy and pricing optimization', 'Subscription models with retention-focused onboarding', 'Hybrid monetization combining ads and premium features', 'Advanced analytics and cohort analysis for LTV optimization', 'A/B testing for ad placements and frequency capping', 'Fraud protection and brand safety implementation'], benefits: ['Up to 500% ARPDAU increase', 'Advanced mediation', 'Real-time optimization'], record: ['2.8M+ apps monetized', 'Average 300% revenue increase', '99.9% uptime guarantee'] },
        { name: 'Web Monetization', icon: Globe, description: 'Maximize website revenue with advanced ad technology', revenue: 'Up to $200K/month potential', features: ['Header bidding setup with Prebid.js and Google Ad Manager', 'Programmatic advertising with multiple SSPs and DSPs', 'Native advertising integration and sponsored content', 'Video advertising with outstream and instream formats', 'Affiliate marketing integration and revenue sharing', 'Subscription paywalls and premium content monetization', 'Email monetization and newsletter advertising', 'Performance optimization and Core Web Vitals protection'], benefits: ['Up to 400% RPM increase', 'Header bidding', 'Multi-format ads'], record: ['50M+ page views optimized', 'Average 250% RPM increase', 'Sub-100ms load times'] },
        { name: 'Game Monetization', icon: Gamepad2, description: 'Optimize game revenue across casual and hardcore genres', revenue: 'Up to $500K/month potential', features: ['Balanced ad and IAP monetization strategy', 'Rewarded video ads for lives, coins, and power-ups', 'Playable ads and interactive advertising formats', 'LiveOps events and limited-time offers optimization', 'Player progression and retention-focused monetization', 'Cross-platform monetization (mobile, web, console)', 'Esports and tournament monetization strategies', 'Creator economy and user-generated content monetization'], benefits: ['Up to 600% LTV increase', 'LiveOps expertise', 'Cross-platform'], record: ['100M+ players monetized', 'Average 400% LTV increase', '24/7 live operations'] },
      ],
    },
    framework: {
      title: 'Our Monetization Framework',
      sub: 'We use proven strategies to maximize revenue across all monetization channels',
      items: [
        { title: 'Ad Revenue Optimization', description: 'Maximize ad revenue across all platforms', features: ['Advanced mediation and waterfall optimization', 'Real-time bidding and floor price management', 'Brand safety and fraud protection', 'Cross-platform ad serving'] },
        { title: 'Subscription Models', description: 'Build recurring revenue streams', features: ['Freemium to premium conversion strategies', 'Retention-focused onboarding flows', 'Pricing optimization and A/B testing', 'Churn prediction and win-back campaigns'] },
        { title: 'In-App Purchases', description: 'Optimize IAP revenue and user experience', features: ['Strategic placement and timing optimization', 'Bundle creation and limited-time offers', 'Price elasticity testing and optimization', 'Purchase flow simplification'] },
        { title: 'Affiliate & Partnerships', description: 'Diversify revenue through partnerships', features: ['Affiliate program setup and management', 'Influencer and creator partnerships', 'Brand collaboration and sponsorship deals', 'Revenue sharing and commission optimization'] },
      ],
    },
    form: {
      title: 'Get Your Monetization Strategy',
      sub: "Tell us about your platform and goals, and we'll create a personalized monetization plan",
      submit: 'Get My Monetization Strategy',
      footnote: "We'll respond within 24 hours with your personalized monetization plan",
      event: 'quote_monetisation_demo_submit',
      fields: [
        { name: 'name', label: 'Full Name', required: true, placeholder: 'Enter your full name' },
        { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email' },
        { name: 'company', label: 'Company Name', placeholder: 'Enter your company name' },
        { name: 'website', label: 'Website/App URL', placeholder: 'https://yourwebsite.com or App Store link' },
        { name: 'platform', label: 'Platform Type', required: true, as: 'select', options: [
          { value: '', label: 'Select platform' }, { value: 'mobile-app', label: 'Mobile App (iOS/Android)' }, { value: 'web', label: 'Web Application' }, { value: 'game', label: 'Game (Mobile/Web/Console)' }, { value: 'multi-platform', label: 'Multi-Platform' }, { value: 'other', label: 'Other' },
        ] },
        { name: 'monthlyUsers', label: 'Monthly Active Users', as: 'select', options: [
          { value: '', label: 'Select user count' }, { value: 'under-1k', label: 'Under 1,000' }, { value: '1k-10k', label: '1,000 - 10,000' }, { value: '10k-100k', label: '10,000 - 100,000' }, { value: '100k-1m', label: '100,000 - 1M' }, { value: '1m-10m', label: '1M - 10M' }, { value: 'over-10m', label: 'Over 10M' },
        ] },
        { name: 'currentRevenue', label: 'Current Monthly Revenue', as: 'select', options: [
          { value: '', label: 'Select revenue range' }, { value: 'under-1k', label: 'Under $1,000' }, { value: '1k-5k', label: '$1,000 - $5,000' }, { value: '5k-10k', label: '$5,000 - $10,000' }, { value: '10k-25k', label: '$10,000 - $25,000' }, { value: '25k-50k', label: '$25,000 - $50,000' }, { value: '50k-100k', label: '$50,000 - $100,000' }, { value: 'over-100k', label: 'Over $100,000' },
        ] },
        { name: 'timeline', label: 'Timeline for Implementation', as: 'select', options: TIMELINE },
        { name: 'goals', label: 'What are your main monetization goals?', required: true, as: 'textarea', wide: true, placeholder: 'Tell us about your revenue goals, target metrics (ARPDAU, RPM, LTV), and any specific monetization challenges...' },
      ],
    },
    why: {
      title: 'Why Choose Webiyieldo?',
      sub: "We're not just another monetization company. We're your strategic partner in maximizing revenue across all platforms.",
      items: [
        { icon: Target, title: 'Platform Expertise', description: 'Deep knowledge of App, Web, and Game monetization best practices' },
        { icon: Shield, title: 'Revenue Protection', description: 'Advanced fraud protection and brand safety across all platforms' },
        { icon: BarChart3, title: 'Data-Driven Optimization', description: 'Real-time analytics and AI-powered optimization for maximum revenue' },
        { icon: Clock, title: '24/7 Support', description: 'Round-the-clock monitoring and optimization for your success' },
      ],
    },
    cta: {
      title: 'Ready to Maximize Your Revenue?',
      sub: "Join hundreds of developers and publishers who've increased their revenue by 500%+ with our proven monetization strategies.",
      primary: 'Get Started Now',
      secondary: 'Schedule a Call',
    },
  },
}

export const PRIVACY = {
  title: 'Privacy Policy',
  sections: [
    { title: 'Information We Collect', paras: ['At Webiyieldo, we collect information you provide directly to us (for example when you request a quote, subscribe, or contact support). This can include your name, company, email, phone, website URL, budget range and project details you share. We also collect certain data automatically such as device information, IP address, pages visited and interactions with our site.'] },
    { title: 'How We Use Your Information', paras: ['We use the information we collect to:'], list: ['Provide, maintain, and improve our services', 'Process transactions and send related information', 'Send technical notices, updates, and support messages', 'Respond to your comments and questions', 'Monitor and analyze trends and usage', 'Run digital marketing campaigns (paid media, email) with your consent', 'Measure conversions and attribute revenue to campaigns'] },
    { title: 'Information Sharing', paras: ['We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information in certain limited circumstances, such as with service providers who assist us in operating our website or conducting our business.'] },
    { title: 'Cookies, Pixels and Analytics', paras: ['We use cookies and similar technologies (including pixels and tags) to operate the site, remember preferences and understand performance. We also use analytics tools (e.g., Google Analytics 4) to measure usage, and advertising platforms (e.g., Google/Meta/LinkedIn) to run campaigns and measure conversions.'], list: ['You can control cookies via your browser settings.', 'We may use server-side tagging or third-party platforms for more accurate attribution.', 'Data is aggregated and not used to identify you personally unless you submit forms.'] },
    { title: 'Affiliate Links and Monetisation', paras: ['Some pages may contain affiliate links or promotional offers. If you click an affiliate link and make a purchase, we may receive a commission at no additional cost to you. We only recommend tools or services we believe can provide value.'] },
    { title: 'Data Security', paras: ['We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, so we cannot guarantee absolute security.'] },
    { title: 'Your Choices', paras: ['You can opt-out of marketing communications at any time and request access, correction or deletion of your data, subject to applicable law.'] },
    { title: 'Legal Basis', paras: ['We process personal data based on consent, contract performance, legitimate interests and/or legal obligations, depending on the context.'] },
    { title: 'Changes to This Policy', paras: ['We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date.'] },
    { title: 'Contact Us', paras: ['If you have any questions about this privacy policy, please contact us at:'], contact: true },
  ],
}

export const FOOTER = {
  newsletterTitle: 'Get growth tips in your inbox',
  newsletterSub: 'Monthly insights on performance marketing & monetisation. No spam.',
  servicesTitle: 'Our Services',
  services: [
    { name: 'Digital Marketing Strategy', to: '/service/digitalmarketing' },
    { name: 'SEO & Content Marketing', to: '/service/digitalmarketing' },
    { name: 'Paid Ads (Google/Facebook)', to: '/service/digitalmarketing' },
    { name: 'Conversion Rate Optimization', to: '/service/conversion-optimization' },
    { name: 'Affiliate Monetisation', to: '/service/monetisation' },
    { name: 'Analytics & Tracking', to: '/service/digitalmarketing' },
  ],
  quickTitle: 'Quick Links',
  quick: [...NAV, { name: 'Privacy Policy', href: '/privacy-policy' }],
  contactTitle: 'Contact Info',
}

// Service detail pages
export const SERVICE_DETAIL = {
  'search-arbitrage': {
    badge: 'Search Arbitrage',
    title: 'Search Arbitrage',
    tagline: 'Acquire undervalued clicks and convert them with premium demand partners.',
    heroImage: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1200&auto=format&fit=crop',
    heroAlt: 'Search arbitrage analytics',
    intro: [
      'We buy undervalued clicks from multiple sources and monetize them through premium demand partners.',
      'Our system auto-routes traffic to Afd, Rsoc, Afs, Yahoo and Bing based on yield, compliance and user intent.',
      'Everything is measured server-side with real-time throttling, scrub protection and price-mapping.',
    ],
    cta: { to: '/searcharbitragesquote', label: 'Get Started' },
    stack: {
      title: 'Arbitrage Partners',
      sub: 'Afd, Rsoc, Afs, Yahoo & Bing - the core partners we integrate with and optimize across.',
      cards: [
        { title: 'Afd (Google AdSense for Domains)', icon: Search, desc: "Transform parked domains into high-converting revenue streams with Google's premium demand ecosystem and AI-powered optimization.", bullets: ['AI-driven feed integration with real-time quality scoring and RPM optimization.', 'Advanced page-level A/B testing for maximum revenue per visitor.', 'Enterprise-grade throttling, fraud protection, and compliance monitoring.', '2025-ready: Machine learning algorithms for predictive yield optimization.', 'Global scale: Multi-region deployment with localized ad experiences.'] },
        { title: 'Rsoc', icon: Megaphone, desc: 'Revolutionary search arbitrage platform connecting premium publishers with high-intent buyers through advanced programmatic infrastructure.', bullets: ['Next-gen multi-feed demand orchestration with real-time bid optimization.', 'AI-powered compliance filtering and brand safety protection.', 'Dynamic bid shading and floor optimization for maximum yield.', '2025 innovation: Predictive analytics for traffic quality scoring.', 'Enterprise integration: Seamless API connectivity and custom reporting.'] },
        { title: 'Afs (AdSense for Search)', icon: FileText, desc: "Monetize internal search traffic with Google's cutting-edge search monetization technology and privacy-first approach.", bullets: ['Advanced custom search UX with personalized ad placements and user experience optimization.', 'AI-driven query-level blocking and brand safety with real-time content analysis.', 'Server-side metrics, callbacks, and comprehensive analytics dashboard.', '2025 features: Privacy-compliant tracking and cookieless attribution.', 'Global reach: Multi-language support with localized search experiences.'] },
        { title: 'Yahoo Search Partners', icon: Mail, desc: "Leverage Yahoo's premium search ecosystem with advanced monetization tools and global reach capabilities.", bullets: ['Direct Yahoo feed integration with real-time performance optimization.', 'Advanced marketplace routing with intelligent traffic distribution.', 'Enterprise-grade fallback rules and sub-100ms latency control.', "2025 advantage: Yahoo's privacy-focused advertising platform.", 'Global monetization: Multi-region support with localized ad experiences.'] },
        { title: 'Microsoft Bing Ads', icon: Globe, desc: "Maximize revenue through Microsoft's sophisticated search advertising platform with AI-powered optimization.", bullets: ['Direct Microsoft feed integration with advanced bid management.', 'AI-driven marketplace performance routing and yield optimization.', 'Enterprise fallback rules with intelligent traffic allocation.', "2025 innovation: Microsoft's privacy-first advertising solutions.", 'Global scale: Worldwide reach with localized targeting and optimization.'] },
      ],
    },
    showcase: {
      title: 'Arbitrage Partners',
      sub: 'We integrate with premium search demand and optimize in real time for RPM and compliance.',
      cards: [
        { title: 'Afd (AdSense for Domains)', img: 'https://images.unsplash.com/photo-1523966211575-eb4a01e7dd51?q=80&w=800&auto=format&fit=crop', bullets: ['Quality scoring', 'RPM experiments', 'Scrub protection'] },
        { title: 'Rsoc', img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop', bullets: ['Multi-feed orchestration', 'Compliance filtering', 'Bid shading'] },
        { title: 'Afs (AdSense for Search)', img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop', bullets: ['Custom search UI', 'Brand safety', 'Server-side metrics'] },
        { title: 'Yahoo + Bing', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop', bullets: ['Direct feed testing', 'Marketplace routing', 'Latency control'] },
      ],
    },
    engine: [
      { title: 'Acquire', text: 'Buy undervalued clicks from multiple sources with smart budgets and rules.', img: 'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=1000&auto=format&fit=crop', icon: DollarSign },
      { title: 'Route', text: 'Match queries to the best-paying partner in real time using our price map.', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop', icon: Link2 },
      { title: 'Monetize', text: 'Serve compliant results and high-RPM formats; measure, learn, and iterate.', img: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1000&auto=format&fit=crop', icon: TrendingUp },
    ],
  },

  'social-media-marketing': {
    badge: 'Social Media Marketing',
    title: 'Own Every Social Channel',
    tagline: 'We build platform-native campaigns and creatives that entertain, educate and convert across Facebook, TikTok, Snapchat, LinkedIn and Twitter (X).',
    playbooks: {
      title: 'Channel Playbooks',
      sub: 'High-impact creative formats, audience strategies and optimization frameworks for each platform.',
      fallbackImg: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=1200&auto=format&fit=crop',
      items: [
        { title: 'Facebook', icon: Facebook, img: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?q=80&w=1200&auto=format&fit=crop', bullets: ['Meta Advantage+ campaigns with AI-powered optimization', 'Facebook Shops + Instagram Checkout integration', 'Creator monetization through Reels Play bonus program', 'Live shopping events with instant checkout', 'Branded content partnerships and sponsored posts', 'Advanced audience targeting with custom and lookalike audiences', 'CAPI integration for enhanced conversion tracking', 'Facebook Gaming monetization for content creators'] },
        { title: 'TikTok', icon: Zap, img: 'https://images.unsplash.com/photo-1600880292089-90e24be3bba1?q=80&w=1200&auto=format&fit=crop', bullets: ['TikTok Shop integration with live commerce features', 'Creator Fund and TikTok Creator Rewards program', 'Branded hashtag challenges with viral potential', 'Spark Ads on trending UGC content', 'TikTok for Business advertising suite', 'Influencer partnerships and creator collaborations', 'TikTok LIVE gifts and virtual coins monetization', 'Product showcase videos with direct purchase links'] },
        { title: 'Snapchat', icon: Camera, img: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop', bullets: ['AR Lens sponsorships and branded filters', 'Snapchat Spotlight creator fund rewards', 'Snap Ads with full-screen immersive experiences', 'Snapchat Discover publisher partnerships', 'Snapchat Public Profiles for business monetization', 'Snapchat Shopping with AR try-on features', 'Snapchat Games advertising integration', 'Snap Map location-based advertising'] },
        { title: 'LinkedIn', icon: Linkedin, img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop', bullets: ['LinkedIn Premium subscriptions and newsletter monetization', 'LinkedIn Learning course creation and sales', 'B2B lead generation with high-value prospects', 'LinkedIn Events monetization and ticket sales', 'LinkedIn Live streaming with sponsor integration', 'LinkedIn Sales Navigator for enterprise clients', 'LinkedIn Creator Accelerator Program', 'LinkedIn Marketing Solutions for B2B growth'] },
        { title: 'Twitter (X)', icon: Twitter, img: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1200&auto=format&fit=crop', bullets: ['Twitter Blue subscription revenue sharing', 'Twitter Spaces monetization with ticketed events', 'Twitter Creator Fund and Super Follows', 'Promoted Tweets and Twitter Ads campaigns', 'Twitter Shopping with product catalogs', 'Twitter API monetization for developers', 'Twitter Moments sponsorship opportunities', 'Twitter Live streaming with monetization features'] },
      ],
    },
    get: {
      title: 'What You Get',
      sub: 'Everything you need for profitable social growth.',
      items: [
        { t: 'Creative System', d: 'Hooks, concepts and storyboards turned into platform-native variations each week.' },
        { t: 'Audience Playbooks', d: 'Warm & cold audiences, look-alikes and exclusions with budget guardrails.' },
        { t: 'Measurement', d: 'CAPI/Pixel, UTMs and channel dashboards with weekly learnings.' },
        { t: 'Optimization', d: 'Creative rotation, bidding and placement testing to hit CPA/KPI goals.' },
      ],
    },
    cta: { title: "Let's Launch Your Best Social Yet", sub: 'Get a channel-wise plan with creatives, targeting, budgets and KPI projections.', to: '/socialmediamarketingquote', label: 'Get Started' },
  },

  monetisation: {
    badge: 'Revenue Optimization',
    title: 'Monetisation Solutions',
    tagline: 'Turn traffic into predictable revenue.',
    heroImage: 'https://images.unsplash.com/photo-1556157381-9713bf2721fa?q=80&w=1200&auto=format&fit=crop',
    heroFallback: 'https://images.unsplash.com/photo-1558522195-e1201b090344?q=80&w=1200&auto=format&fit=crop',
    heroAlt: 'Monetisation dashboard',
    overview: [
      { title: 'App Monetization', desc: 'Increase ARPDAU with better placements, mediation and brand-safe demand.', icon: Rocket },
      { title: 'Web Monetization', desc: 'Optimize layout, formats and partners to lift eCPM and revenue.', icon: TrendingUp },
      { title: 'Game Monetization', desc: 'Balance ads and IAP for LTV growth across casual and mid-core.', icon: BarChart3 },
    ],
    blocks: [
      { title: 'App Monetization', sub: 'Turn your mobile app into a revenue engine with smarter ad strategy, mediation and premium demand.', cards: [
        { title: 'Mediation & Waterfall', bullets: ['Set up AdMob, MAX, IronSource', 'Floor price testing by geo', 'Hybrid bidding + waterfall'] },
        { title: 'Ad Placements', bullets: ['Rewarded ads for key actions', 'Interstitial pacing controls', 'Native and banner balance'] },
        { title: 'Demand Partners', bullets: ['Direct deals and PMPs', 'Brand-safe SDK networks', 'Video + Playables mix'] },
        { title: 'Measurement', bullets: ['Revenue per user/segment', 'Consent + privacy compliance', 'Server-to-server postbacks'] },
        { title: 'LTV Optimization', bullets: ['Cohort analysis & pacing', 'A/B tests for formats', 'Churn-aware ad frequency'] },
        { title: 'Store Growth', bullets: ['ASA & UAC support', 'Creative testing for store', 'SKAN v4+ mapping'] },
      ] },
      { title: 'Web Monetization', sub: 'Unlock new revenue with better layouts, header bidding and affiliate flows for your site.', cards: [
        { title: 'Header Bidding', bullets: ['Prebid set-up & analytics', 'Price floors by device/geo', 'Server-side bidding tests'] },
        { title: 'Ad Layouts', bullets: ['CLS-safe placements', 'Sticky units & adhesion', 'Video outstream opportunities'] },
        { title: 'Demand & PMP', bullets: ['SSP mix & direct deals', 'Contextual + semantic targeting', 'Brand safety + IVT control'] },
        { title: 'Affiliate & Commerce', bullets: ['Topical hubs & comparators', 'Link tracking and ROAS', 'Hybrid ad + affiliate model'] },
        { title: 'Performance', bullets: ['Core Web Vitals protection', 'Lazy loading & defer', 'CDN + image optimization'] },
        { title: 'Analytics', bullets: ['Revenue by page/template', 'RPM heatmaps', 'A/B testing toolkit'] },
      ] },
      { title: 'Game Monetization', sub: 'Grow LTV with the right balance of ads and in-app purchases across genres.', cards: [
        { title: 'Ad Mix', bullets: ['Rewarded videos around high-value events', 'Playable + video for UA and monetization', 'Interstitial pacing without churn'] },
        { title: 'Economy & IAP', bullets: ['Bundles and limited-time offers', 'Price testing by cohort', 'Reward loops that retain'] },
        { title: 'A/B & LiveOps', bullets: ['Event-based promos', 'Remote config for tests', 'Weekly content cadence'] },
        { title: 'Mediation & SDKs', bullets: ['MAX/AdMob/ironSource setup', 'Network prioritization', 'Crash-safe updates'] },
        { title: 'Measurement', bullets: ['Revenue by cohort & geo', 'Ad-engagement vs churn', 'Consent + privacy compliance'] },
        { title: 'Brand Deals', bullets: ['In-game sponsorships', 'Playable brand integrations', 'Creator campaigns for launches'] },
      ] },
    ],
    cta: { title: 'Build Your Monetization Plan', sub: 'Get an App/Web/Game strategy with projected RPM, ARPDAU and LTV improvements.', to: '/monetisationquote', label: 'Get Monetisation' },
  },

  digitalmarketing: {
    badge: 'Digital Marketing',
    title: 'Scale What Works',
    tagline: 'Google Ads, App Installs, Lead Gen, Affiliate and E-commerce - executed with measurement and speed.',
    sections: [
      { heading: 'Google Ads', cards: [
        { title: 'Search & Performance Max', icon: Search, desc: 'Capture high-intent demand across keywords and inventory.', bullets: ['Granular SKAG/intent clusters', 'Ad rank and QS improvements', 'PMax with feed & creative'] },
        { title: 'Tracking & Bidding', icon: BarChart3, desc: 'Measure correctly; bid for business goals.', bullets: ['CAPI/GA4 + conversions', 'TROAS/TCPA frameworks', 'Attribution sanity checks'] },
        { title: 'Creatives & Extensions', icon: Megaphone, desc: 'Compelling copy and assets that win auctions.', bullets: ['Responsive search ads', 'Sitelinks/callouts/price', 'Ad customizers'] },
      ] },
      { heading: 'App Install Campaigns', cards: [
        { title: 'UAC & ASA', icon: Rocket, desc: 'Scale installs with downstream event optimization.', bullets: ['Event mapping for ROAS', 'Creative iteration weekly', 'Store listings A/B tests'] },
        { title: 'Measurement', icon: Shield, desc: 'Privacy-safe installs and cohorts.', bullets: ['SKAN v4+ schema', 'MMP integrations', 'Cohort LTV tracking'] },
        { title: 'Retention & Monetization', icon: Wallet, desc: 'Turn installs into revenue.', bullets: ['Onboarding funnels', 'Push/CRM playbooks', 'Ads/IAP mix guidance'] },
      ] },
      { heading: 'Lead Generation', cards: [
        { title: 'Funnels & Offers', icon: FileText, desc: 'High-intent landers with clear value props.', bullets: ['Form simplification', 'Trust & proof blocks', 'Speed & mobile first'] },
        { title: 'Audiences & Nurture', icon: Users, desc: 'Warm + cold mixes with automation.', bullets: ['Look-alikes & exclusions', 'Email/SMS sequences', 'CRM + webhook piping'] },
        { title: 'Compliance & QA', icon: Shield, desc: 'Verified leads only.', bullets: ['Validation & dedupe', 'Geo/time routing', 'Spam prevention'] },
      ] },
      { heading: 'Affiliate Marketing', cards: [
        { title: 'Program Setup', icon: Link2, desc: 'Attract, approve and activate partners.', bullets: ['Offer structure & payouts', 'Tracking links & pixels', 'Comms & enablement'] },
        { title: 'Recruit & Manage', icon: Megaphone, desc: 'Grow top-performing partners.', bullets: ['Creator/influencer sourcing', 'Promo calendars', 'Fraud & compliance rules'] },
        { title: 'Reporting', icon: BarChart3, desc: 'Transparent performance.', bullets: ['Partner leaderboards', 'SKU/offer ROAS', 'Weekly insights'] },
      ] },
      { heading: 'E-Commerce Growth', cards: [
        { title: 'Feed & Catalogs', icon: FileText, desc: 'Perfect product data across channels.', bullets: ['Titles/attributes optimization', 'Merchant Center hygiene', 'Back-in-stock flows'] },
        { title: 'Conversion & AOV', icon: TrendingUp, desc: 'Raise CR and order value.', bullets: ['Upsells/cross-sells', 'Reviews & UGC', 'Checkout speedups'] },
        { title: 'Retention', icon: Users, desc: 'Repeat revenue engine.', bullets: ['Email/SMS segmentation', 'Loyalty & subscriptions', 'Win-back automations'] },
      ] },
    ],
    cta: { title: 'Get Your Digital Marketing Plan', sub: 'Channel mix, budgets and KPI projections for Google Ads, App, Lead Gen, Affiliate and E-commerce.', to: '/quote', label: 'Get Plan' },
  },
}
