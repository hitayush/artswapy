/* ==========================================================================
   ArtSwapy — typed site content (replaces the old src/content.js)
   Anything with `placeholder: true` renders with a visible "Placeholder" tag.
   Replace with confirmed content, then flip the flag before launch.
   ========================================================================== */
import type {
  AboutStat,
  ClosingCTA,
  ContactRoute,
  MailtoTemplate,
  NavLink,
  PhoneContact,
  SocialLink,
  IntroContent,
  MoleculeCaseStudyContent,
  PreloaderConfig,
  ProcessStage,
  Project,
  Service,
  ShowreelContent
} from '@/types/content';

export const site = {
  name: 'ArtSwapy',
  founder: 'Swapnil Gathibandhe',
  url: 'https://www.artswapy.com',
  email: {
    address: 'swapnilgathibandhe2494@gmail.com',
    placeholder: false
  },
  phone: {
    display: '+91 70589 26089',
    value: '+917058926089',
    whatsapp: 'https://wa.me/917058926089',
    placeholder: false
  } satisfies PhoneContact,
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@art_swapy',
      href: 'https://www.instagram.com/art_swapy/'
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@artswapy',
      href: 'https://www.youtube.com/@artswapy'
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Swapnil Gathibandhe',
      href: 'https://linkedin.com/in/swapnil-gathibandhe'
    }
  ] satisfies SocialLink[],
  credits: {
    left: 'Brand design and consulting',
    developer: 'Developed with ❤️ & ☕ by Hitayush Dange',
    right: 'Independent practice'
  }
};

export const navLinks: NavLink[] = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' }
];

/* Editorial loading screen copy — authentic studio philosophy on branding, identity & craft. */
export const preloader: PreloaderConfig = {
  kicker: 'Editorial Opening · Studio Notes',
  placeholder: false,
  placeholderLabel: '',
  skipLabel: 'Skip intro',
  footerLeft: 'STRATEGY  CONSULTING  DESIGN',
  footerRight: 'NAGPUR, IN  WORKING WORLDWIDE',
  quotes: [
    {
      id: 'think',
      index: '01',
      pillar: 'Think clearly.',
      quote: "You're not here",
      note: 'Strategy'
    },
    {
      id: 'distinct',
      index: '02',
      pillar: 'Look distinct.',
      quote: 'just for a logo.',
      note: 'Consulting'
    },
    {
      id: 'remember',
      index: '03',
      pillar: 'Be remembered.',
      quote: "You're here to build a brand.",
      note: 'Design'
    }
  ]
};

export const hero = {
  tag: '01 // BRAND STRATEGY, CONSULTING & DESIGN',
  founderTitle: 'Swapnil Gathibandhe — Brand Strategy Consultant & Brand Designer',
  line: 'An independent brand practice led by Swapnil Gathibandhe: strategy, identity and packaging.',
  portrait: {
    src: '/images/founder-image.png',
    alt: 'Portrait of Swapnil Gathibandhe, founder of ArtSwapy',
    placeholder: false
  },
  stats: [
    {
      kicker: 'EXPERTISE',
      text: 'Brand Strategy, Consulting / & Brand Design'
    },
    {
      kicker: 'HOW I WORK',
      text: 'One-to-one with founders. / I consult, design and deliver.'
    },
    {
      kicker: 'WHAT YOU GET',
      text: 'A brand that makes sense / and makes an impression.'
    }
  ]
};

export const showreel: ShowreelContent = {
  tag: 'SHOWREEL : PORTFOLIO 2026',
  headline: '[ ! ] BE THE BRAND THEY NEVER STOP TALKING ABOUT',
  statement:
    'Most brands don’t have a design problem. They have a clarity problem. I bring brand strategy and design together to find what makes you different and turn it into a brand people notice, trust and remember.',
  title: 'Logo Design Process — From Start to Finish',
  youtubeId: 'pTjizuQOoYo',
  caption: 'Craft, strategy and execution in motion.'
};

export const intro: IntroContent = {
  label: 'EXPERTISE',
  sublabel: 'Strategy · Consulting · Design',
  heading: 'Brand Strategy, Consulting & Brand Design',
  points: [
    {
      kicker: 'HOW I WORK',
      statement: 'One-to-one with founders. I consult, design and deliver.'
    },
    {
      kicker: 'WHAT YOU GET',
      statement: 'A brand that makes sense and makes an impression.'
    }
  ],
  lead: 'One-to-one with founders. I consult, design and deliver.',
  body: 'A brand that makes sense and makes an impression.'
};

export const work = {
  sectionHeading: 'Case Studies',
  supportingHeading: 'Where Strategy Takes Shape.',
  description:
    'From the first question to the final mark, see how clear thinking becomes a brand you can’t ignore.',
  // Aliases for compatibility with other components
  tag: 'Case Studies',
  heading: 'Where Strategy Takes Shape.',
  body:
    'From the first question to the final mark, see how clear thinking becomes a brand you can’t ignore.',
  enquiry: {
    subjectPrefix: 'Project enquiry — like ',
    body: 'Hi Swapnil,\n\nI saw the concept project and would like something like it.\nMy business is …\nWhat I need help with: …\n\nThanks,'
  },
  nextStep: {
    tag: '[ ✦ NEXT STEP ]',
    headline: 'Have a business? Let’s give it a brand.',
    heading: ['Have a business?', 'Let’s give it a brand.'] as [string, string],
    body: 'Start with a strategy session. Leave with clarity, a distinct identity and a brand ready to be remembered.',
    button: 'Book a Strategy Session'
  }
};

const moleculeImage = (file: string, alt: string, width = 1600, height = 1000) => ({
  src: `/images/projects/molecule/${file}`,
  alt,
  width,
  height
});

export const moleculeCaseStudy: MoleculeCaseStudyContent = {
  heroImage: moleculeImage(
    'molecule-01-hero-cups.jpg',
    'Three Molecule Coffee Co. kraft cups alongside glass laboratory beakers and coffee beans against a lab green wall'
  ),
  specs: [
    { label: 'Work', value: 'Logo, Signage & Menu' },
    { label: 'Category', value: 'Café & Coffee' },
    { label: 'Location', value: 'Nagpur, India' },
    { label: 'Year', value: '2026' }
  ],
  logoStory: {
    heading: 'A molecule, hidden in the name.',
    paragraphs: [
      'The logo hides a molecule inside the name. The O of MOLECULE becomes a hexagon, the carbon ring at the heart of caffeine, and small bonds and atoms branch out from it. The wordmark reads like a structure diagram without losing its clarity as a name.',
      'A positive version in lab green and a reversed version in white cover every surface. A hexagon badge carries the mark where the full logo would be too small: the Instagram profile, stickers, cup sleeves and the hanging sign.'
    ],
    images: [
      moleculeImage('molecule-02-logo-white-on-green.jpg', 'Molecule Coffee Co. white wordmark with carbon-ring hexagon mark on lab green'),
      moleculeImage('molecule-03-logo-green-on-grey.jpg', 'Molecule Coffee Co. positive lab green wordmark on a clean off-white ground')
    ]
  },
  bigIdea: {
    heading: 'A coffee lab, not a coffee shop.',
    body: 'Coffee is chemistry. Heat, pressure, time and ratio decide every cup. Molecule treats each drink as a formula and each order as an experiment, served with the care of a scientist and the warmth of a neighbourhood café.',
    principles: [
      {
        symbol: 'Pr',
        number: '01',
        name: 'Precision',
        detail: 'Measured doses, exact grams and millilitres. Numbers on the menu, not adjectives.'
      },
      {
        symbol: 'Cu',
        number: '02',
        name: 'Curiosity',
        detail: 'New formulas and playful reactions. A menu that invites you to experiment.'
      },
      {
        symbol: 'Wa',
        number: '03',
        name: 'Warmth',
        detail: 'Clean like a lab, never cold. Plants, kraft paper and people who know your order.'
      }
    ]
  },
  typePalette: {
    heading: 'Green for calm. Kraft for coffee.',
    body: 'Lab green leads every surface, clean whites keep it clinical, and kraft brown brings it back to coffee. Poppins ExtraBold carries headlines and prices, Montserrat sets the wide-tracked labels, and a Palatino italic adds a human, handwritten-note voice.',
    image: moleculeImage(
      'molecule-04-brand-system.jpg',
      'Molecule typography and colour system showing logo lockup, Aa specimens, lab green, white, kraft swatches, and periodic menu tiles'
    ),
    interiorImage: moleculeImage(
      'molecule-16-interior-wall.jpg',
      'Molecule Coffee Co. espresso bar interior featuring the illuminated white wordmark on a deep lab green wall with warm lighting and plants',
      1600,
      905
    ),
    colors: [
      { name: 'Lab Green', hex: '#4D6447', share: 55, label: 'LAB GREEN #4D6447 · 55%' },
      { name: 'White', hex: '#F1F2F2', share: 25, label: 'WHITE #F1F2F2 · 25%', darkText: true },
      { name: 'Kraft', hex: '#B88D63', share: 15, label: 'KRAFT' },
      { name: 'Ink', hex: '#1A1A18', share: 5, label: '' }
    ]
  },
  graphicSystem: {
    heading: 'A lattice, a table and a stamp.',
    body: 'The hexagon lattice from the signage frames edges and corners. Every menu item becomes a periodic-table tile with its own number and symbol. A tilted lab stamp handles status and offers, and a hexagon bullet leads every label.',
    image: moleculeImage(
      'molecule-14-graphic-elements.jpg',
      'Molecule graphic elements: hexagon lattice pattern, periodic menu tiles, and tilted Lab Status Open stamp'
    )
  },
  collateral: {
    heading: 'The identity, beyond the signboard.',
    body: 'Visiting cards for the Chief Scientist, tees and aprons for the Lab Scientists behind the counter, bean pouches for the retail shelf, and a hexagon sign that hangs off the wall like a lab marker.',
    primaryImage: moleculeImage(
      'molecule-09-visiting-card.jpg',
      'Molecule Chief Scientist visiting cards in lab green and white with hexagon badge details'
    ),
    stackedImages: [
      moleculeImage('molecule-10-tshirt.jpg', 'Lab green Molecule Coffee Co. staff tee with minimalist white chest wordmark'),
      moleculeImage('molecule-11-hanging-sign.jpg', 'Hexagonal lab green blade sign mounted on an exterior wall with the white Molecule wordmark')
    ],
    bottomImages: [
      moleculeImage(
        'molecule-18-barista-apron.jpg',
        'Lab Scientist behind the counter wearing a lab green Molecule apron while pouring a drink',
        1600,
        905
      ),
      moleculeImage(
        'molecule-17-coffee-pouch.jpg',
        'Molecule Coffee Co. retail kraft coffee bean pouch with lab green label and clear bean window',
        1600,
        905
      )
    ]
  },
  challenge: {
    heading: 'A coffee lab that never feels cold.',
    body: 'Molecule wanted a café built on chemistry: measured doses, exact ratios, a menu with real numbers. The risk was a space that felt clinical. The brand had to be precise like a lab and warm like a neighbourhood café at the same time.'
  },
  solution: {
    heading: 'Every word in the café speaks science.',
    body: 'A naming system turned the whole café into a lab, so the theme lives in conversation and not just on the walls. The menu became a Lab Manual, and the 31 drinks became a periodic table of liquid formulas, grouped by family.',
    periodicImage: moleculeImage(
      'molecule-15-periodic-menu.jpg',
      'Periodic table of 31 Molecule liquid formulas grouped by drink family with atomic-style numbers and symbols'
    ),
    manualImage: moleculeImage(
      'molecule-07-menu-pages.jpg',
      'Molecule Menu Manual Vol. 01 cover and interior pages listing Hot Coffee, Matcha, and Cold Coffee liquid formulas'
    ),
    naming: [
      { label: 'Menu', value: 'Lab Manual' },
      { label: 'Drinks', value: 'Liquid Formulas' },
      { label: 'Food', value: 'Solid Samples' },
      { label: 'Order #25', value: 'Experiment #25' },
      { label: 'Barista', value: 'Lab Scientist' },
      { label: 'Founder', value: 'Chief Scientist' },
      { label: 'Rate us', value: 'Share your observation' }
    ]
  },
  photography: {
    heading: 'Clean lab, real coffee.',
    body: 'A flat lab green wall or a bright white lab, with the top of the frame left empty for headlines. Glass beakers, flasks and test tubes as props, soft daylight from one side, and the kraft cup always turned logo-first to camera.',
    images: [
      moleculeImage('molecule-photo-cappuccino.jpg', 'Molecule kraft cup of cappuccino with latte art against a flat lab green backdrop', 800, 1000),
      moleculeImage('molecule-photo-matcha.jpg', 'Iced matcha served beside glass laboratory beakers on a bright white lab surface', 800, 1000),
      moleculeImage('molecule-photo-latte-art.jpg', 'Barista pouring latte art into a logo-forward Molecule kraft cup in daylight', 800, 1000),
      moleculeImage('molecule-photo-fizz.jpg', 'Layered Molecule coffee lab fizz drinks in laboratory glassware against lab green', 800, 1000)
    ]
  },
  applications: {
    heading: 'Storefront & Signage',
    body: 'A lab green fascia with the white molecule mark, easy to spot from across the road in Somalwada.',
    image: moleculeImage(
      'molecule-05-storefront-signage.jpg',
      'Molecule Coffee Co. storefront in Somalwada with a wide lab green fascia and illuminated white wordmark above glass doors'
    )
  },
  social: {
    heading: 'Nine formulas for launch',
    body: 'Launch posts shot with lab glassware and the kraft Molecule cup, with headlines in the lab voice. Green and white posts alternate, so the profile reads as one grid.',
    image: moleculeImage(
      'molecule-13-social-media-grid.jpg',
      'Nine-post Molecule Instagram launch grid alternating lab green and white frames with coffee glassware and formula headlines'
    )
  },
  collaboration: {
    heading: 'Ready for a brand with its own language?',
    body: 'Founder-to-founder work, from the first idea through signage, menus and every touchpoint your customers hold.'
  }
};

/* Selected work — CONCEPT PLACEHOLDERS ONLY, not client projects. */
/* Selected work — Curated showcase matching Dzinr Studio scale */
export const projects: Project[] = [
  {
    id: 'softtouch',
    name: 'Softtouch',
    year: '',
    category: 'Paints, Textures & Coatings',
    discipline: 'Brand Identity & Packaging',
    summary: 'Brand identity, packaging system, and retail collateral for Softtouch Paints, Textures, Coatings & Wallputty.',
    placeholder: false,
    comingSoon: false,
    href: '/work/softtouch/',
    image: '/images/projects/softtouch/softtouch case study-02.jpg',
    preview: { alt: 'Softtouch paint buckets lineup on orange background', mark: 'softtouch' },
    theme: {
      bg: '#1c1613',
      text: '#f6f4ef',
      accent: '#E87124'
    }
  },
  {
    id: 'molecule',
    name: 'Molecule',
    year: '2026',
    category: 'Café & Coffee',
    discipline: 'Brand Identity & Café Experience',
    summary: 'Brand identity, signage, menu system and café collateral for Molecule Coffee Co., a coffee lab in Nagpur that treats every cup as a formula.',
    placeholder: false,
    comingSoon: false,
    href: '/work/molecule/',
    image: '/images/projects/molecule/molecule-01-hero-cups.jpg',
    preview: { alt: 'Molecule Coffee Co. kraft cups and coffee beans in front of a lab green wall' },
    theme: {
      bg: '#161614',
      text: '#f6f4ef',
      accent: '#ff551f'
    },
    caseStudy: {
      clientType: 'Café & Coffee · Nagpur, India',
      timeline: '',
      deliverables: ['Logo', 'Signage', 'Menu system', 'Café collateral'],
      challenge: moleculeCaseStudy.challenge.body,
      solution: moleculeCaseStudy.solution.body,
      pillars: {
        strategy: {
          title: '01 · Strategy',
          summary: 'A coffee lab, not a coffee shop.',
          details: ['Precision', 'Curiosity', 'Warmth']
        },
        identity: {
          title: '02 · Visual Identity',
          summary: 'The O becomes a caffeine-inspired carbon hexagon.',
          details: ['Molecule mark and bonds', 'Positive lab green and reversed white wordmarks', 'Hexagon badge applications']
        },
        packaging: {
          title: '03 · Packaging & Menu',
          summary: 'A Lab Manual with 31 drinks arranged as liquid formulas.',
          details: ['Periodic-table menu tiles', 'Kraft coffee cups and bean pouches', 'Hexagon bullets and lab stamps']
        },
        communications: {
          title: '04 · Communications',
          summary: 'Nine formulas for launch.',
          details: ['Green and white social posts', 'Lab voice headlines', 'Coffee and glassware photography direction']
        },
        applications: {
          title: '05 · Café Applications',
          summary: 'A warm coffee lab across signage, staff pieces, and café touchpoints.',
          details: ['Storefront fascia and hanging sign', 'Chief Scientist cards', 'Lab Scientist tees and aprons']
        }
      }
    }
  },
  {
    id: 'common-ground',
    name: 'Common Ground',
    year: '2025',
    category: 'Civic Culture & Cafe',
    discipline: 'Strategy · Identity',
    summary: 'A positioning and visual identity system for everyday civic dialogue and community culture.',
    placeholder: true,
    comingSoon: true,
    preview: { alt: 'Brand identity mockup for Common Ground cafe and space', mark: 'common' },
    theme: {
      bg: '#1f1613',
      text: '#f6f4ef',
      accent: '#ff551f'
    },
    caseStudy: {
      clientType: 'Urban Cultural Hub & Micro-Roastery',
      timeline: '6 Weeks',
      deliverables: [
        'Civic Brand Manifesto & Naming',
        'Modular Typography System',
        'Custom Iconography & Wayfinding',
        'Packaging for Small-Batch Beans',
        'Spatial Signage & Event Posters'
      ],
      challenge: 'Urban coffee shops frequently oscillate between elitist specialty minimalism and kitschy communal warmth. Common Ground sought to be an unpretentious civic hearth—a place for debate, literature, and outstanding coffee.',
      solution: 'Developed an energetic, typographic identity rooted in vintage newsprint, modern civic posters, and bold contrast. Two overlapping circles form the core mark, representing community convergence.',
      pillars: {
        strategy: {
          title: '01 · Strategy',
          summary: 'Positioned as "The Third Place with a Point of View"—accessible, democratic, and intellectually curious.',
          details: [
            'Neighborhood cultural demographic survey',
            'Mission statement: "Coffee, Conversation, Common Ground"',
            'Community event programming and editorial guidelines'
          ]
        },
        identity: {
          title: '02 · Visual Identity',
          summary: 'Heavy grotesque display type combined with bold editorial rules and a vivid dual-circle emblem.',
          details: [
            'Geometric double-circle logomark representing dialogue',
            'Space Grotesk headline system paired with sturdy newsprint sans',
            'Warm terra-cotta, newsprint white, and high-contrast carbon black'
          ]
        },
        packaging: {
          title: '03 · Packaging',
          summary: 'Recycled foil-free coffee pouches with modular roast date stamps and origin story labels.',
          details: [
            'Kraft compostable bean bags with bright label bands',
            'Takeaway cups made with unbleached fiber and dynamic typography',
            'Custom ceramic diner mugs with debossed emblems'
          ]
        },
        communications: {
          title: '04 · Communications',
          summary: 'A monthly printed broadsheet newsletter, discussion posters, and vibrant street banners.',
          details: [
            'Bi-weekly cultural broadsheet "The Ground Wire"',
            'Screen-printed event posters for book launches and open forums',
            'High-contrast typographic Instagram announcements'
          ]
        },
        applications: {
          title: '05 · Applications',
          summary: 'Enamel spatial signage, menu boards, and digital mobile order interface.',
          details: [
            'Cast-iron architectural hanging blade signage',
            'Modular wooden magnetic menu boards behind the brew bar',
            'Quick-order mobile web experience with minimal friction'
          ]
        }
      }
    }
  },
  {
    id: 'good-habit',
    name: 'Good Habit',
    year: '2024',
    category: 'Sparkling Energy',
    discipline: 'Packaging · Campaign',
    summary: 'A high-octane consumer wellness drink with electric typography, citrus accents, and bold shelf presence.',
    placeholder: true,
    comingSoon: true,
    preview: { alt: 'Product photography of Good Habit beverage cans', mark: 'habit' },
    theme: {
      bg: '#121110',
      text: '#f6f4ef',
      accent: '#ff551f'
    },
    caseStudy: {
      clientType: 'Functional Beverage Venture',
      timeline: '10 Weeks',
      deliverables: [
        'Category Positioning & Tone',
        'Can Packaging Architecture (4 Flavors)',
        'Display Typography & 3D Renders',
        'Retail Shipper Display Units',
        'Launch Campaign Art Direction'
      ],
      challenge: 'Energy drinks were trapped between hyper-masculine neon gaming cans and timid pastel seltzers. Good Habit needed a vibrant, punchy aesthetic that made clean natural caffeine look exciting on crowded supermarket shelves.',
      solution: 'Engineered an iconic slim-can design featuring ultra-condensed typography wrapping 180 degrees, vivid color-blocking, and an arched archway motif signaling routine and ritual.',
      pillars: {
        strategy: {
          title: '01 · Strategy',
          summary: 'Claiming the intersection of clean wellness and unstoppable kinetic momentum.',
          details: [
            'Shelf-impact audit across leading beverage retailers',
            'Brand positioning: "Energy without the Apology"',
            'Flavor taxonomy and functional benefit hierarchy'
          ]
        },
        identity: {
          title: '02 · Visual Identity',
          summary: 'Monumental condensed lettering with electric citrus accents on matte obsidian fields.',
          details: [
            'Custom flared grotesque wordmark with kinetic angles',
            'High-contrast electric citrus and vibrant orange accents',
            'Archway iconography symbolizing daily positive habits'
          ]
        },
        packaging: {
          title: '03 · Packaging',
          summary: 'Tactile matte slim aluminum cans with gloss spot UV varnish highlighting flavor bursts.',
          details: [
            '330ml sleek can packaging with 360-degree typography wrap',
            'Full color-coded flavor architecture: Yuzu Ginger, Blood Orange, Lime Mint',
            'Point-of-sale corrugated retail endcap display units'
          ]
        },
        communications: {
          title: '04 · Communications',
          summary: 'High-speed motion graphics, outdoor billboard campaigns, and athletic sponsorship collateral.',
          details: [
            'Animated 3D can reveals and liquid splash direction',
            'Wild-posting poster campaigns in urban financial and transit hubs',
            'Digital creator launch kit with branded merchandise'
          ]
        },
        applications: {
          title: '05 · Applications',
          summary: 'DTC subscription web store, refrigerated retail point-of-sale displays, and event sampling bars.',
          details: [
            'High-conversion Shopify Plus e-commerce storefront',
            'Custom event beverage cart and sampling tent for festivals',
            'Production guidelines and color calibration for aluminum can printing'
          ]
        }
      }
    }
  },
  {
    id: 'kavita',
    name: 'Kavita',
    year: '2024',
    category: 'Independent Press',
    discipline: 'Editorial · Publishing',
    summary: 'A contemporary poetry press with bespoke linen bindings, blind debossing, and signature bookmark thread.',
    placeholder: true,
    comingSoon: true,
    preview: { alt: 'Editorial book design mockup for Kavita press', mark: 'kavita' },
    theme: {
      bg: '#0f1722',
      text: '#f6f4ef',
      accent: '#ff551f'
    },
    caseStudy: {
      clientType: 'Literary Publisher & Translation House',
      timeline: '8 Weeks',
      deliverables: [
        'Editorial Strategy & Colophon',
        'Book Series Grid & Typographic Standards',
        'Cover Design System (12 Titles)',
        'Paper & Binding Production Specifications',
        'Publishing Website & Catalogue'
      ],
      challenge: 'Poetry publishing often succumbs to sterile academic austerity or decorative amateurism. Kavita required a deeply collectible, tactile format that honored modern voices in translation while commanding space in independent bookstores.',
      solution: 'Created an enduring editorial system with strict grid proportions, linen-wrapped hardcovers, and an iconic orange ribbon bookmark that threads through every edition.',
      pillars: {
        strategy: {
          title: '01 · Strategy',
          summary: 'Re-imagining poetry as a tactile collector\'s artifact and accessible literary refuge.',
          details: [
            'Comparative analysis of international art press imprints',
            'Editorial mission: "Words that Demand to be Held"',
            'Distribution strategy targeting museum shops and premier bookshops'
          ]
        },
        identity: {
          title: '02 · Visual Identity',
          summary: 'A contemplative logotype set in refined proportions with poetic restraint and quiet dignity.',
          details: [
            'Subtle ligature-rich wordmark inspired by early 20th-century typesetting',
            'Deep midnight indigo, stone gray, and signature vermillion orange thread',
            'Minimalist book colophon and publisher seal'
          ]
        },
        packaging: {
          title: '03 · Packaging',
          summary: 'Bespoke cloth-bound volumes with foil debossing, deckled edges, and woven thread markers.',
          details: [
            'Archival Munken cream paper stock specification',
            'Cloth spine bindings with foil-stamped author signatures',
            'Protective slipcases for limited-edition author series'
          ]
        },
        communications: {
          title: '04 · Communications',
          summary: 'Literary catalogue brochures, poetry broadsides, and intimate reading salon invitations.',
          details: [
            'Quarterly seasonal release catalogue with excerpt typography',
            'Hand-pressed letterpress poetry bookmarks',
            'Audiobook covers and author interview podcast visual assets'
          ]
        },
        applications: {
          title: '05 · Applications',
          summary: 'An archival reader website, digital bookstore, and bookstore exhibition display units.',
          details: [
            'Minimalist online reading catalogue with excerpt previewers',
            'Modular wooden book displays for independent retailers',
            'Complete production handbook for print houses'
          ]
        }
      }
    }
  },
  {
    id: 'dhara',
    name: 'Dhara',
    year: '2023',
    category: 'Architectural Studio',
    discipline: 'Spatial · Monograph',
    summary: 'An architectural studio monograph and material branding system anchored in raw earth and quiet light.',
    placeholder: true,
    comingSoon: true,
    preview: { alt: 'Architectural monograph mockup for Dhara studio', mark: 'dhara' },
    theme: {
      bg: '#1e1613',
      text: '#f6f4ef',
      accent: '#ff551f'
    },
    caseStudy: {
      clientType: 'Sustainable Architecture & Landscape Practice',
      timeline: '7 Weeks',
      deliverables: [
        'Studio Philosophy & Positioning',
        'Spatial Identity & Material Palette',
        '10-Year Retrospective Monograph',
        'Architectural Signage & Wayfinding',
        'Digital Portfolio & Project Archival System'
      ],
      challenge: 'Dhara builds with rammed earth, stone, and reclaimed teak, rejecting ostentatious glass towers. Their visual identity needed to feel carved from the land itself, reflecting spatial honesty rather than graphic gloss.',
      solution: 'Crafted an elemental branding system using brutalist geometric letterforms, raw textured unbleached stock, and a monograph that captures the tactile weight of architecture.',
      pillars: {
        strategy: {
          title: '01 · Strategy',
          summary: 'Grounding the studio\'s architectural narrative in ecological permanence and material truth.',
          details: [
            'Strategic positioning: "Architecture Born of the Earth"',
            'Narrative framework focusing on vernacular Indian craft and modernism',
            'Client pitch portfolio architecture for institutional commissions'
          ]
        },
        identity: {
          title: '02 · Visual Identity',
          summary: 'Monolithic letterforms and architectural grid ratios echoing structural floorplans.',
          details: [
            'Custom architectural monogram carved from geometric stone archetypes',
            'Space Grotesk typography applied as structural beams and columns',
            'Warm terra, raw plaster white, and basalt charcoal'
          ]
        },
        packaging: {
          title: '03 · Packaging',
          summary: 'Hardbound monograph encased in custom raw linen boards with terracotta pigmented dust jacket.',
          details: [
            '280-page retrospective monograph printed on uncoated recycled stock',
            'Blind debossed architectural blueprint diagrams on the cover',
            'Custom presentation boxes for client project handovers'
          ]
        },
        communications: {
          title: '04 · Communications',
          summary: 'Project monograph sheets, exhibition guides, and design competition submissions.',
          details: [
            'Exhibition design system for Venice Architecture Biennale collateral',
            'Technical project drawing presentation standards',
            'Press kit and architectural media release package'
          ]
        },
        applications: {
          title: '05 · Applications',
          summary: 'Site construction hoardings, brass project plaques, and a fast, minimal digital archive.',
          details: [
            'Brushed brass studio plaques with engraved typographic signature',
            'Minimalist digital archive organized by climate and material',
            'On-site safety and architectural signage standards'
          ]
        }
      }
    }
  }
];

export const services = {
  heading: 'Services',
  subtitle: 'Strategic thinking and hands-on design, from your first brand decision to long-term growth.',
  items: [
    {
      id: 'growth-strategy',
      title: 'Growth Strategy',
      fact: 'Positioning, audience, roadmap',
      description:
        'I help you define what your brand stands for, who it’s for and why it should be chosen over the rest. You get a clear strategy and growth roadmap that guides every design, marketing and business decision that follows.'
    },
    {
      id: 'logo-design',
      title: 'Logo Design',
      fact: 'Mark, type, colour, identity',
      description:
        'Your logo is the face of your brand, so I design it to be simple, distinctive and built to last. Every mark comes with a complete identity system of typography, colours and guidelines, so your brand stays consistent, clear and recognizable everywhere.'
    },
    {
      id: 'packaging',
      title: 'Packaging',
      fact: 'Structure, label, print-ready',
      description:
        'Packaging is often a customer’s first real touch of your brand, and I design it to win that moment on the shelf. From label design to finishes and print-ready files, every detail is crafted to look premium and sell.'
    },
    {
      id: 'social-media',
      title: 'Social Media',
      fact: 'Content direction, grid, voice',
      description:
        'I audit your social presence and show you exactly what to post, how it should look and how your brand should sound. You get a clear content direction and visual system that turns scrolling into following, and following into buying.'
    },
    {
      id: 'branding-partner',
      title: 'Branding Partner',
      fact: 'Ongoing strategy & design support',
      description:
        'For brands that are growing, I work as your long-term branding partner, a strategist and designer on call without the agency overhead. From new launches to campaigns and refreshes, your brand stays consistent, sharp and moving forward.'
    }
  ] satisfies Service[]
};

export const process = {
  label: '[ FIVE-STEP PROCESS ]',
  rightText: 'From First Conversation to Final Results',
  heading: 'How I Work',
  stages: [
    {
      id: 'audit',
      index: '01',
      shortName: 'Audit',
      phase: 'Phase 01 · Listen & Assess',
      name: 'Brand Audit',
      line: 'Where your brand stands today, honestly.',
      description:
        'We begin with a one-to-one audit meeting. I review your current brand, visuals, social presence and competitors to see what’s working, what’s not and where the real opportunity lies.',
      timeline: '2–3 Days · Direct Founder Collaboration',
      gives: 'Audit and insights',
      deliverablesBox: 'Audit and insights',
      deliverables: [
        'One-to-One Discovery Meeting',
        'Current Brand & Visual Audit',
        'Competitor & Market Snapshot',
        'Strengths, Gaps & Opportunities'
      ],
      duration: '2–3 Days',
      output: 'Brand Audit Report'
    },
    {
      id: 'discovery',
      index: '02',
      shortName: 'Discovery',
      phase: 'Phase 02 · Understand & Define',
      name: 'Discovery',
      line: 'What you need, and who you’re really for.',
      description:
        'I dig into your business goals, your customers and what makes you different. This step turns assumptions into clarity, so every decision after this has a reason behind it.',
      timeline: '3–5 Days · Direct Founder Collaboration',
      gives: 'Goals and audience',
      deliverablesBox: 'Goals and audience',
      deliverables: [
        'Business Goals & Challenges Brief',
        'Target Audience Profiles',
        'Customer Needs & Motivations',
        'Unique Value Definition'
      ],
      duration: '3–5 Days',
      output: 'Discovery & Audience Brief'
    },
    {
      id: 'strategy',
      index: '03',
      shortName: 'Strategy',
      phase: 'Phase 03 · Think & Plan',
      name: 'Strategy',
      line: 'A clear plan before a single pixel moves.',
      description:
        'I build your brand strategy, covering positioning, messaging and visual direction, and map out exactly what will be created, when and why. You approve the plan before any design begins.',
      timeline: '1–2 Weeks · Direct Founder Collaboration',
      gives: 'Strategy and roadmap',
      deliverablesBox: 'Strategy and roadmap',
      deliverables: [
        'Brand Positioning & Messaging',
        'Creative Direction & Moodboards',
        'Project Scope & Priorities',
        'Milestone Timeline'
      ],
      duration: '1–2 Weeks',
      output: 'Brand Strategy & Action Plan'
    },
    {
      id: 'execution',
      index: '04',
      shortName: 'Execution',
      phase: 'Phase 04 · Design & Deliver',
      name: 'Execution',
      line: 'The plan brought to life, on time.',
      description:
        'This is where strategy becomes design: logo, identity, packaging or social content, crafted with care and delivered on schedule. You get regular updates and review rounds, never surprises.',
      timeline: '2–4 Weeks · Direct Founder Collaboration',
      gives: 'Design and delivery',
      deliverablesBox: 'Design and delivery',
      deliverables: [
        'Logo & Identity Design',
        'Packaging & Print Assets',
        'Social Media Creatives',
        'Review Rounds & Refinements'
      ],
      duration: '2–4 Weeks',
      output: 'Final Design Assets'
    },
    {
      id: 'report',
      index: '05',
      shortName: 'Report',
      phase: 'Phase 05 · Review & Grow',
      name: 'Final Report',
      line: 'Everything delivered, documented and ready to grow.',
      description:
        'I hand over every file, guideline and recommendation in one organised package. You walk away knowing exactly how to use your brand and what to do next to keep it growing.',
      timeline: '2–3 Days · Direct Founder Collaboration',
      gives: 'Handover and next steps',
      deliverablesBox: 'Handover and next steps',
      deliverables: [
        'Complete Brand Guidelines',
        'Organised Master File Archive',
        'Project Summary Report',
        'Growth Recommendations'
      ],
      duration: '2–3 Days',
      output: 'Final Brand Report & Handover Kit'
    }
  ] satisfies ProcessStage[]
};

export const about = {
  heading: 'Swapnil Gathibandhe',
  tag: 'THE PERSON BEHIND ARTSWAPY',
  name: 'Swapnil Gathibandhe',
  rolesLabel: 'WHAT I DO',
  roles: [
    'Founder',
    'Brand Designer',
    'Brand Strategist',
    'Tech Creator'
  ],
  story: [
    'For over a decade, I’ve been building brands from the ground up.',
    'I start with strategy, because clarity always comes before design.',
    'Then I craft identities, packaging and content that people notice.',
    'One person, one vision, from first meeting to final result.'
  ],
  statsLeft: [
    {
      number: '50+',
      label: 'Brand Consultations',
      subline: 'Founders guided to clarity'
    },
    {
      number: '500+',
      label: 'Logos Designed',
      subline: 'Marks built to last'
    }
  ] as AboutStat[],
  statsRight: [
    {
      number: '10+',
      label: 'Years of Experience',
      subline: 'Strategy, design & content'
    },
    {
      number: '3X',
      label: 'Growth Delivered',
      subline: 'For brands I’ve partnered with'
    }
  ] as AboutStat[],
  role: 'Brand Strategy Consultant & Brand Designer',
  location: 'Nagpur, India · Working Worldwide',
  disciplines: [
    'Brand Strategy',
    'Brand Identity',
    'Logo Design',
    'Packaging Design',
    'Social Media Direction'
  ],
  lead: 'One person, one vision, from first meeting to final result.',
  bio: {
    text: 'For over a decade, I’ve been building brands from the ground up. I start with strategy, because clarity always comes before design. Then I craft identities, packaging and content that people notice.',
    placeholder: false
  },
  portrait: {
    src: '/images/founder-image.png',
    alt: 'Portrait of Swapnil Gathibandhe, founder of ArtSwapy',
    placeholder: false
  }
};

export const closingCTA: ClosingCTA = {
  tag: '[ ✦ NEXT STEP ]',
  headline: 'Have a business? Let’s give it a brand.',
  body: 'Start with a strategy session. Leave with clarity, a distinct identity and a brand ready to be remembered.',
  button: 'Book a Strategy Session',
  bookingUrl: undefined,
  href: '#contact'
};

export const contact = {
  tag: '[ ✦ NEXT STEP ]',
  heading: ['Have a business?', 'Let’s give it a brand.'] as [string, string],
  headline: 'Have a business? Let’s give it a brand.',
  body: 'Start with a strategy session. Leave with clarity, a distinct identity and a brand ready to be remembered.',
  cta: 'Book a Strategy Session',
  bookingUrl: undefined as string | undefined,
  hello: 'Hello',
  mailto: {
    to: site.email.address,
    subject: 'Strategy session enquiry',
    body: 'Hi Swapnil,\n\nI’d like to book a strategy session for my business.\n\nBusiness name: …\nCurrent stage: …\nGoals: …\n\nThanks,'
  } satisfies MailtoTemplate,
  setName: {
    label: 'Your business name',
    hint: 'Shown in our type, and added to your email subject.',
    placeholder: 'Your name',
    sample: 'Your name'
  },
  routes: [
    { id: 'email', label: 'Email', value: site.email.address, href: `mailto:${site.email.address}`, placeholder: false },
    { id: 'phone', label: 'Phone / WhatsApp', value: site.phone.display, href: site.phone.whatsapp, placeholder: false },
    { id: 'instagram', label: 'Instagram', value: '@art_swapy', href: 'https://www.instagram.com/art_swapy/', placeholder: false },
    { id: 'youtube', label: 'YouTube', value: '@artswapy', href: 'https://youtube.com/@artswapy', placeholder: false },
    { id: 'linkedin', label: 'LinkedIn', value: 'Swapnil Gathibandhe', href: 'https://linkedin.com/in/swapnil-gathibandhe', placeholder: false },
    { id: 'location', label: 'Location', value: 'Nagpur, India', placeholder: false },
    { id: 'availability', label: 'Availability', value: 'Available for new projects', placeholder: false }
  ] satisfies ContactRoute[]
};
