export const BRAND_CONTENT = {
  name: 'NXT LVL',
  legalName: 'Next Level Ltd',
  tagline: 'Escape the Ordinary',
  secondaryTagline: 'Say Yes to New Adventures',
  communityName: 'Beautiful Souls',
  origin: 'Port Louis & Tamarin, Mauritius',
  foundedYear: '2014',
  stats: [
    { label: 'Years of Experience', value: '10+' },
    { label: 'Events & Productions', value: '450+' },
    { label: 'Attendees & Souls Moved', value: '85,000+' },
    { label: 'Curated Talents & Partners', value: '120+' }
  ],
  pillars: [
    {
      id: 'experiences',
      num: '01',
      title: 'EXPERIENCES',
      subtitle: 'We create experiences.',
      desc: 'From intimate boutique gatherings and sunset sessions to large-scale open-air music festivals and high-level corporate immersions. We engineer sensory environments where people connect authentically.',
      items: [
        'Open-Air Music Festivals',
        'Boutique Club & Sunset Sessions',
        'Corporate Summits & Brand Activations',
        'Private Retreats & Milestone Celebrations'
      ]
    },
    {
      id: 'services',
      num: '02',
      title: 'SERVICES',
      subtitle: 'We bring ideas to life.',
      desc: 'A full-service creative and production agency. Strategy, custom scenography, high-fidelity sound & architectural lighting, branding, film production and flawless on-site coordination.',
      items: [
        'Event Strategy & Scenography Design',
        'Technical AV, Lighting & Stage Architecture',
        'Visual Identity, Branding & Digital Content',
        'Hospitality, Guest Flow & 360° Project Management'
      ]
    },
    {
      id: 'ecosystem',
      num: '03',
      title: 'ECOSYSTEM',
      subtitle: 'We connect people and opportunities.',
      desc: 'Powered by Mycélium—our curated network uniting Mauritius\' finest DJs, sound engineers, scenographers, visual artists, mixologists, and production crew to collaborate on ambitious visions.',
      items: [
        'Curated Mauritian & Global DJ Roster',
        'Production Crew & Specialized Technicians',
        'Local Artisans & Sustainable Materials Collective',
        'Cross-Industry Business & Creative Collaborators'
      ]
    }
  ],
  experiencePillars: [
    {
      title: 'The DarkWoods Festival',
      capacity: '2,500 GUESTS',
      desc: 'Chamarel native forest open-air electronic gathering with custom organic stage architecture, spatial audio, and electric communal connection.'
    },
    {
      title: 'PURE Mauritius',
      capacity: '1,200 GUESTS',
      desc: 'Benchmark series of refined boutique club sessions showcasing cutting-edge international underground selectors and local electronic talent.'
    },
    {
      title: 'Groovboat Lagoon Sessions',
      capacity: '350 GUESTS',
      desc: 'Intimate boutique catamaran voyages across turquoise Mauritian lagoons pairing ocean horizons with pristine acoustic curation.'
    },
    {
      title: 'Corporate & Luxury Summits',
      capacity: '500+ GUESTS',
      desc: 'High-end institutional galas, luxury brand activations, and immersive milestone experiences with turnkey scenography and VIP hospitality.'
    }
  ],
  servicesCatalog: [
    {
      category: 'Event Strategy & Production',
      services: ['Concept Development & Storytelling', 'Budgeting & Feasibility Modeling', 'Full Turnkey Project Management', 'Permits, Safety & Logistics']
    },
    {
      category: 'Scenography & Space Design',
      services: ['Custom Stage & Environment Architecture', 'Ambient & Architectural Lighting', 'Sustainable Natural Decor & Installations', 'Furniture Rental & Layout Styling']
    },
    {
      category: 'Technical & Audiovisual',
      services: ['Line-Array High Definition Sound Systems', 'Stage Rigging & Structural Engineering', 'Live Video Mapping & Visual Displays', 'Power Distribution & Acoustic Tuning']
    },
    {
      category: 'Creative & Digital Media',
      services: ['Brand Identity & Campaign Artwork', 'Cinematography & Aftermovie Production', 'Event Photography & Real-Time Content', 'Social Media & Ticketing Integration']
    }
  ],
  projects: [
    {
      id: 'darkwoods',
      title: 'The DarkWoods Festival',
      category: 'Festival & Open Air',
      year: '2018 – Present',
      location: 'Chamarel Valley, Mauritius',
      attendance: '2,500+ Guests',
      image: '/assets/photos/darkwoods_1.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
      description: 'The premier open-air electronic festival in the mystical native forests of Mauritius. Custom organic stage architecture, immersive spatial audio, and an electric communal atmosphere under the stars.',
      tags: ['Festival', 'Scenography', 'Sound Architecture', 'Chamarel']
    },
    {
      id: 'pure',
      title: 'PURE Mauritius',
      category: 'Boutique Club Sessions',
      year: '2016 – Present',
      location: 'Coastal Venues & Warehouses',
      attendance: '1,200+ Guests',
      image: '/assets/photos/nxt_level_81514864_10221311333314853_6286808549032984576_o.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
      description: 'A benchmark series of refined boutique club experiences showcasing cutting-edge international underground selectors alongside the most talented local Mauritian electronic artists.',
      tags: ['Boutique Club', 'International DJs', 'Lighting Design']
    },
    {
      id: 'elements',
      title: 'Elements: Earth • Water • Fire • Air',
      category: 'Sensory Immersion',
      year: '2021',
      location: 'Black River Coastline',
      attendance: '1,500+ Guests',
      image: '/assets/photos/darkwoods_2.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
      description: 'An experimental multi-sensory concept uniting live percussion, organic scent installations, projected visual textures, and coastal natural topography into an unforgettable communal ritual.',
      tags: ['Multi-Sensory', 'Art Direction', 'Eco-Staging']
    },
    {
      id: 'equilibrium',
      title: 'Equilibrium Sessions',
      category: 'Industrial Audio-Visual',
      year: '2022 – 2023',
      location: 'Port Louis Heritage Vaults',
      attendance: '900 Guests',
      image: '/assets/photos/darkwoods_3.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
      description: 'Repurposing raw historical stone architecture into an acoustic sanctuary with synchronized LED kinetic bars, 3D spatial soundscapes, and uncompromising electronic curation.',
      tags: ['Industrial Space', 'Architectural Light', 'Vaults']
    },
    {
      id: 'hennessy-vip',
      title: 'Hennessy Art of Mastery Activation',
      category: 'Corporate Luxury',
      year: '2023',
      location: 'Grand Baie Luxury Estate',
      attendance: '350 VIPs',
      image: '/assets/brand/nxt-crowd-stage.png',
      fallbackImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
      description: 'High-end brand activation with custom copper scenography, tailored mixology stations, ambient live jazz-electronic fusion, and seamless VIP hospitality management.',
      tags: ['Brand Activation', 'Luxury Corporate', 'Custom Scenography']
    },
    {
      id: 'secret-model',
      title: 'Secret Model Nights',
      category: 'High-Fashion & Music Pop-Up',
      year: '2019 – 2024',
      location: 'Secret Mauritius Locations',
      attendance: '600 Guests',
      image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
      description: 'Intimate pop-ups disclosed only hours prior to the start, pairing emerging fashion designers, editorial runway presentations, and deep melodic techno in unreleased locations.',
      tags: ['Intimate', 'Fashion x Music', 'Pop-Up']
    }
  ],
  storyTimeline: [
    {
      year: '2014',
      title: 'The Underground Spark',
      desc: 'Ryan and a small collective of music enthusiasts host the first underground warehouse gatherings in Mauritius, driven by a desire to bring forward-thinking electronic culture to the island.'
    },
    {
      year: '2016',
      title: 'Birth of PURE',
      desc: 'Establishing PURE as a household name for discerning music lovers in Mauritius, raising production standards with international DJ bookings and bespoke venue transformations.'
    },
    {
      year: '2018',
      title: 'The DarkWoods Vision',
      desc: 'Venturing into the lush forests of Chamarel to launch The DarkWoods Festival—a pioneering celebration of nature, community and world-class festival stage architecture.'
    },
    {
      year: '2021',
      title: 'Expanding into 360° Creative Services',
      desc: 'Formalizing full-service creative production: corporate brands, luxury resorts, and cultural institutions begin commissioning NXT LVL for custom scenography, technical AV, and media production.'
    },
    {
      year: '2023',
      title: 'The Mycélium Collective',
      desc: 'Establishing the Mycélium network: an open ecosystem connecting over 120 verified Mauritian freelance creators, technicians, and artisans with high-impact project opportunities.'
    },
    {
      year: '2024+',
      title: 'NXT LVL 2.0: Escape the Ordinary',
      desc: 'A decade of redefining experiences. Scaling our creative agency and event curation to represent Mauritius on the international stage while remaining fiercely authentic to our island roots.'
    }
  ],
  founderQuote: {
    quote: "Behind every event, there is an intention, a need, or a deep desire to create something memorable. Our role is to understand that heartbeat and bring together the right people, skills, and energy to give it life.",
    author: "Ryan",
    role: "Founder & Creative Director, NXT LVL"
  },
  contactOptions: [
    { id: 'event', label: 'I want to organise an event', desc: 'Full 360° event strategy, scenography, and production management' },
    { id: 'service', label: 'I need a creative / technical service', desc: 'AV, lighting, custom staging, branding, photo/video production' },
    { id: 'join', label: 'I want to join the Mycélium network', desc: 'Freelance creatives, technicians, and local artisans joining our roster' }
  ]
};
