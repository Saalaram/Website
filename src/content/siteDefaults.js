// Built-in website content. The site shows this if the API cannot be
// reached; normally the text comes from the API (GET /api/v1/site), where
// admins edit it. Copy of website-api functions/src/models/contentDefaults.js —
// keep the two in sync.

export const CONTENT_DEFAULTS = {
  aramHero: {
    slides: [
      {
        image: '/assets/images/Aram-Slider-1.png',
        kicker: 'Turnkey Civil Engineering',
        headline: 'We engineer\nspaces that\nlast generations.',
        sub: 'From foundation to rooftop — structural precision, luxury finish.',
        ctaLabel: 'Our Engineering Services',
        ctaLink: '/services',
        sideImage: 'https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=700&q=85',
        sideCaption: 'Active Site Supervision',
      },
      {
        image: '/assets/images/Aram-Slider-2.png',
        kicker: 'Premium Architectural Products',
        headline: 'Elevate every\nopening with\nprecision craft.',
        sub: 'Soundproof windows, thermal doors & motorized blinds — built different.',
        ctaLabel: 'Browse Our Catalog',
        ctaLink: '/saalaram',
        sideImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=85',
        sideCaption: 'Premium Fenestration',
      },
      {
        image: '/assets/images/Aram-Slider-3.png',
        kicker: 'Portfolio of Excellence',
        headline: '150+ projects.\nOne standard —\nperfection.',
        sub: 'Explore our delivered projects across Tamil Nadu and beyond.',
        ctaLabel: 'View Portfolio',
        ctaLink: '/projects',
        sideImage: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=700&q=85',
        sideCaption: 'Delivered Projects',
      },
    ],
    stats: [
      { value: '150+', label: 'Projects Completed' },
      { value: '8 Yrs', label: 'Engineering Experience' },
      { value: '10,000+', label: 'Windows & Blinds Installed' },
    ],
  },

  aramAbout: {
    heading: 'Crafting Landmarks. Defining Legacies',
    // **bold** and [link text](/path) are supported.
    paragraphs: [
      'Founded in **2018** by **Er. Kumaravel Muthusamy, ARAM Architecture** is a contemporary architecture and design studio based in Coimbatore, specializing in architecture, structural engineering, interior design, and construction. We create spaces that balance functionality, aesthetics, and lasting value.',
      'Our multidisciplinary approach combines **engineering precision, architectural creativity, technology, and meticulous craftsmanship** to deliver projects that are thoughtfully designed and expertly executed. Every space reflects our commitment to innovation, quality, and enduring design.',
      'Together with our sister concern, [SAALARAM](/saalaram), we provide a complete solution under one roof - offering **premium windows, doors, blinds, glazing systems, and façade solutions** alongside our design and construction services. This integrated expertise ensures a seamless journey from concept to completion, delivering spaces built to inspire and endure.',
    ],
    whyChooseUs: [
      'Architecture, Engineering & Construction under one roof',
      'Premium Windows, Doors, Blinds & Glazing Systems',
      'Thoughtful Design Backed by Structural Expertise',
      'End-to-End Project Delivery',
      'Technology-Driven, Detail-Oriented Approach',
      'Based in Coimbatore, Serving Clients Across Tamil Nadu',
    ],
  },

  homeServices: {
    eyebrow: 'Civil Engineering',
    heading: 'Complete structural solutions, built to last',
    intro: 'From first soil test to roof parapet — we manage every phase of your construction with licensed civil engineers on site, every day.',
    items: [
      {
        category: 'CONSTRUCTION',
        title: 'Turnkey House & Villa Construction',
        description: 'End-to-end residential construction from excavation to premium elevation finishes.',
        features: ['Earthquake-resistant RCC framing', 'M25/M30 grade concrete', 'Daily engineer site supervision'],
        image: 'https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=900&q=85',
      },
      {
        category: 'STRUCTURAL',
        title: 'Apartment & Multi-Storey Buildings',
        description: 'Large-scale residential and commercial complex execution with safety-first engineering.',
        features: ['Multi-storey column & beam framing', 'Fire safety compliance', 'Basement waterproofing'],
        image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=900&q=85',
      },
      {
        category: 'ADVISORY',
        title: 'Structural Consultation & Audit',
        description: 'Independent structural auditing, load-bearing assessment, and retrofitting advisory.',
        features: ['Non-destructive NDT testing', 'Load distribution analysis', 'Structural stability certification'],
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85',
      },
      {
        category: 'PLANNING',
        title: 'Blueprint & Sanction Approval',
        description: 'CAD blueprints, 3D elevations, and seamless local government permit facilitation.',
        features: ['2D floor plans & 3D renderings', 'Municipal rule compliance', 'Fast-track permit paperwork'],
        image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=900&q=85',
      },
    ],
  },

  servicesPage: {
    items: [
      {
        icon: 'ruler',
        title: 'Design',
        subtitle: 'Architectural & Structural Design',
        description: 'Our in-house team of licensed architects and structural engineers create bespoke designs tailored to your vision, site conditions, and budget. From conceptual sketches to full-scale 3D renderings and structural drawings.',
        highlights: ['Conceptual design & ideation', '3D architectural renderings', 'Structural & foundation design', 'Facade and elevation design', 'Space planning & flow optimization'],
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85',
      },
      {
        icon: 'message',
        title: 'Consultation',
        subtitle: 'Expert Site & Structural Consultation',
        description: 'Get professional guidance from our senior engineers before breaking ground. We conduct free site visits, soil testing analysis, structural feasibility assessments, and cost-benefit evaluations to ensure your project is built on a solid foundation.',
        highlights: ['Free initial site assessment', 'Soil testing & analysis', 'Structural feasibility study', 'Cost estimation & BOQ', 'Regulatory compliance review'],
        image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=85',
      },
      {
        icon: 'file',
        title: 'Blueprint',
        subtitle: 'CAD Blueprints & Technical Drawings',
        description: 'Precision is at the heart of everything we build. Our CAD team produces detailed, engineer-stamped technical drawings for every project — from working drawings and section details to MEP coordination drawings and as-built documentation.',
        highlights: ['AutoCAD & Revit working drawings', 'Structural drawing sets', 'MEP (plumbing, electrical) plans', 'Section & detail drawings', 'As-built documentation'],
        image: 'https://images.unsplash.com/photo-1574359411659-15573a27fd0c?auto=format&fit=crop&w=1200&q=85',
      },
      {
        icon: 'clipboard',
        title: 'Plan Approval',
        subtitle: 'Municipal Plan Approval Facilitation',
        description: 'Navigating municipal regulations and government approvals can be complex. Our experienced team handles the entire approval process on your behalf — from preparing DTCP/CMDA/panchayat submission sets to liaising with relevant authorities.',
        highlights: ['DTCP / CMDA approval drawings', 'Panchayat building permit documentation', 'Setback & FSI compliance review', 'Fire NOC coordination', 'Completion certificate assistance'],
        image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=85',
      },
      {
        icon: 'sofa',
        title: 'Interiors',
        subtitle: 'Interior Design & Execution',
        description: "Transform your space with Saalaram's premium interior design service. Our interior specialists work with you to create functional, beautiful interiors that reflect your personality — from modular kitchens and wardrobes to false ceilings and flooring solutions.",
        highlights: ['Concept moodboards & 3D interiors', 'Modular kitchen & wardrobe design', 'False ceiling & lighting design', 'Flooring, tiling & wall finishes', 'Furniture & décor procurement'],
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85',
      },
      {
        icon: 'chart',
        title: 'Project Management',
        subtitle: 'End-to-End Project Management',
        description: 'Saalaram provides complete project management services — ensuring your project is delivered on time, within budget, and to the highest quality standards. Our dedicated site engineers provide daily supervision, progress tracking, and milestone-based billing.',
        highlights: ['Dedicated site engineer supervision', 'Daily progress tracking & reporting', 'Milestone-based billing system', 'Quality control & inspection', 'Post-construction warranty support'],
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85',
      },
    ],
  },

  saalaramHome: {
    heroEyebrow: 'Architectural Fenestration & Lighting',
    heroText: 'Engineered soundproof windows, thermal doors, motorized blinds, and architectural lighting systems built for acoustic isolation and luxury homes in South India.',
    aboutHeading: 'Pioneering High-Performance Fenestration & Architectural Lighting',
    aboutParagraphs: [
      "Saalaram Solutions is South India's premier manufacturer and installer of acoustic uPVC windows, architectural aluminum doors, motorized blinds, and luxury lighting systems.",
      'Combining precision German hardware with ISO-certified fabrication, every window and door is engineered to withstand tropical heat, monsoon wind loads, and urban noise pollution.',
    ],
    aboutHighlights: [
      '10,000+ Window Units Installed',
      'ISO 9001:2015 Certified Plant',
      'German Multi-Point Locks',
      'Acoustic STC Rating Up to 42dB',
    ],
  },

  contact: {
    aram: {
      phone: '+91 81221 98345',
      whatsapp: '',
      email: 'saalaramsolutions@gmail.com',
      address: 'Coimbatore, Tamil Nadu',
      hours: 'Mon – Sat, 9:00 AM – 7:00 PM',
    },
    saalaram: {
      phone: '+91 81221 98345',
      whatsapp: '',
      email: 'solutions@saalaram.com',
      address: 'Saalaram Office & Showroom, Madurai, Tamil Nadu — 625001',
      hours: 'Mon – Sat, 9:00 AM – 7:00 PM',
    },
    social: {
      instagram: '',
      facebook: '',
      linkedin: '',
      youtube: '',
    },
  },
};

export const CONTENT_KEYS = Object.keys(CONTENT_DEFAULTS);
