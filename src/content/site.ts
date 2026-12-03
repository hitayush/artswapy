/* ==========================================================================
   ArtSwapy — typed site content (replaces the old src/content.js)
   Anything with `placeholder: true` renders with a visible "Placeholder" tag.
   Replace with confirmed content, then flip the flag before launch.
   ========================================================================== */
import type {
  AboutStat,
  AoneSalesCaseStudyContent,
  BonsaiBloomsCaseStudyContent,
  ClosingCTA,
  ContactRoute,
  MailtoTemplate,
  NavLink,
  PhoneContact,
  SocialLink,
  IntroContent,
  MateroCaseStudyContent,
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
      { name: 'Kraft', hex: '#B88D63', share: 15, label: 'KRAFT', darkText: true },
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

const materoImage = (file: string, alt: string, width = 1600, height = 1000) => ({
  src: `/images/projects/Matero/${file}`,
  alt,
  width,
  height
});

export const materoCaseStudy: MateroCaseStudyContent = {
  heroImage: materoImage(
    'matero-01-hero-truck.jpg',
    'Matero rust pickup truck loaded with cement bags and steel rods at golden hour'
  ),
  specs: [
    { label: 'Work', value: 'Logo, Packaging & Fleet' },
    { label: 'Category', value: 'Delivery & Logistics' },
    { label: 'Location', value: 'Nagpur, India' },
    { label: 'Year', value: '2026' }
  ],
  logoStory: {
    paragraphs: [
      'The wordmark is built around a custom m. Its left arm reaches out like a steel beam and its strokes lean forward, so the name carries weight and motion in one shape. The rest of the letters are round and friendly, which keeps a heavy industry approachable.',
      'Cream on rust is the hero version, rust on cream and white covers paper and packaging. The m on its own becomes the icon for the app, the favicon, the Instagram profile and the corner of every document.'
    ],
    images: [
      materoImage(
        'matero-02-logo-cream-on-rust.jpg',
        'Matero cream wordmark on Matero Rust background with the oversized custom m'
      ),
      materoImage(
        'matero-03-logo-rust-on-cream.jpg',
        'Matero Rust wordmark reversed onto warm cream ground'
      )
    ]
  },
  typePalette: {
    heading: 'One typeface. Two colours.',
    body: 'Geom, a round geometric sans, carries every headline, label and line of body copy, so the type sits naturally next to the wordmark. Matero Rust is warm like brick and loud enough to spot across a site; cream keeps it calm. Ink is kept for small text.',
    image: materoImage(
      'matero-04-brand-system.jpg',
      'Matero typography and colour system showing the cream m icon, Geom Aa specimen, Matero Rust, Cream, and Ink swatches, and the full wordmark with brand rule'
    ),
    colors: [
      {
        name: 'Matero Rust',
        hex: '#C25329',
        meta: 'RGB 194 83 41 · C0 M65 Y85 K20',
        share: 55,
        label: 'MATERO RUST #C25329 · 55%'
      },
      {
        name: 'Cream',
        hex: '#F1E8DF',
        meta: 'RGB 241 232 223 · C0 M4 Y7 K5',
        share: 30,
        label: 'CREAM #F1E8DF · 30%',
        darkText: true
      },
      {
        name: 'White',
        hex: '#FFFFFF',
        meta: 'RGB 255 255 255',
        share: 10,
        label: 'WHITE',
        darkText: true
      },
      {
        name: 'Ink',
        hex: '#1E1B19',
        meta: 'RGB 30 27 25',
        share: 5,
        label: ''
      }
    ]
  },
  frontageImage: materoImage(
    'matero-05-office-front.jpg',
    'Matero office and warehouse frontage with a wide rust fascia sign and cream wordmark'
  ),
  graphicElements: {
    heading: 'An icon, a rule and a pattern.',
    body: 'The m icon works alone on tiles from app icon to favicon. A heavy brand rule runs from the logo to the edge of the page like a road, and the repeating wordmark from the packing tape becomes a pattern for wraps, banners and uniforms.',
    images: [
      materoImage(
        'matero-06-icon-family.jpg',
        'Matero m icon family presented on rust, white, and ink rounded tiles'
      ),
      materoImage(
        'matero-19-wordmark-pattern.jpg',
        'Repeating Matero wordmark pattern printed in cream across a Matero Rust field'
      )
    ]
  },
  collateral: {
    heading: 'The identity, beyond the truck.',
    body: 'Visiting cards and staff IDs for the team, an invoice and a bill book for site orders, notebooks for the office, and tees and safety helmets for the crew on site.',
    primaryImage: materoImage(
      'matero-07-stationery.jpg',
      'Matero stationery system including invoice, bill book, staff ID card and visiting card'
    ),
    stackedImages: [
      materoImage(
        'matero-11-tshirt.jpg',
        'Matero crew member wearing a rust branded t-shirt holding a hammer and yellow hard hat'
      ),
      materoImage(
        'matero-12-safety-helmet.jpg',
        'Matero Rust orange safety helmet featuring the cream Matero wordmark'
      )
    ],
    bottomImages: [
      materoImage(
        'matero-08-visiting-cards.jpg',
        'Matero visiting cards showing the Matero Rust front and cream reverse'
      ),
      materoImage(
        'matero-20-notebook.jpg',
        'Matero office notebooks in cream and rust featuring the oversized m mark'
      )
    ]
  },
  challenge: {
    heading: 'Heavy industry, light experience.',
    body: 'Building-material suppliers mostly look the same: plain signboards, no packaging, no presence on a phone. Matero wanted builders and homeowners to trust it like a big name and order from it as easily as food. The brand had to feel solid on a site and simple in an app.'
  },
  solution: {
    heading: 'Every delivery carries the name.',
    body: 'Instead of printing costly boxes, the brand lives on a rust packing tape with a repeating wordmark. Plain kraft boxes do the work, the tape does the branding, and every side of every box shows the name however it lands on the doorstep.',
    tapeImage: materoImage(
      'matero-09-packing-tape.jpg',
      'Kraft delivery box sealed with rust Matero packing tape beside a roll of branded tape'
    ),
    deliveryImages: [
      materoImage(
        'matero-10-boxes.jpg',
        'Stack of kraft boxes sealed with rust Matero packing tape inside a bright warehouse'
      ),
      materoImage(
        'matero-16-doorstep-delivery.jpg',
        'Matero delivery partner handing over a taped kraft box at a customer doorstep'
      )
    ]
  },
  applications: {
    heading: 'Fleet & Livery',
    body: 'A full rust body with the cream wordmark on the door. The same layout runs across pickups, tempos and scooters, so the fleet reads as one brand on the road.',
    truckImage: materoImage(
      'matero-13-truck-side.jpg',
      'Side profile of the Matero rust pickup truck with cream wordmark across the door'
    ),
    fieldImages: [
      materoImage(
        'matero-14-rider.jpg',
        'Matero delivery rider on a scooter carrying a branded rust delivery box'
      ),
      materoImage(
        'matero-15-supervisor.jpg',
        'Matero site supervisor wearing branded safety gear on a construction site'
      )
    ]
  },
  digital: {
    heading: 'One tap to order',
    body: 'The rust app tile with the cream m holds its own next to the biggest apps on a home screen. The same tile becomes the favicon and the Instagram profile picture.',
    image: materoImage(
      'matero-18-app-icon.jpg',
      'Smartphone home screen displaying the rust Matero delivery app icon with the cream m'
    )
  },
  collaboration: {
    heading: 'Ready for a brand people spot from the road?',
    body: 'Founder-to-founder work, from the first idea through packaging, fleet and every touchpoint your customers see.'
  }
};

const bonsaiImage = (file: string, alt: string, width = 1600, height = 1000) => ({
  src: `/images/projects/BonsaiBlooms/${file}`,
  alt,
  width,
  height
});

export const bonsaiBloomsCaseStudy: BonsaiBloomsCaseStudyContent = {
  heroImage: bonsaiImage(
    'bonsai-01-hero-gate.jpg',
    'Bonsai Blooms school gate with a colourful logo arch, rainbows and flowers'
  ),
  specs: [
    { label: 'Work', value: 'Logo, Uniform & Campus' },
    { label: 'Category', value: 'Preschool & Education' },
    { label: 'Location', value: 'Nagpur, India' },
    { label: 'Year', value: '2026' }
  ],
  logoStory: {
    paragraphs: [
      'The wordmark is hand-built from chunky, playful letters. Each one leans its own way and takes its own colour, orange, blue or yellow, so no two neighbours match. It reads like toy blocks stacked by small hands, and says that every child grows in their own way.',
      'Full colour on white or cream is the hero version. On orange, blue and photos it switches to white. The orange B on its own becomes the icon for profile pictures, stickers, badges and the favicon.'
    ],
    images: [
      bonsaiImage(
        'bonsai-02-logo-colour-on-cream.jpg',
        'Bonsai Blooms full-colour logo on cream'
      ),
      bonsaiImage(
        'bonsai-03-logo-white-on-orange.jpg',
        'Bonsai Blooms white logo on orange with coloured building blocks'
      )
    ]
  },
  typePalette: {
    heading: 'Two typefaces. Three bright colours.',
    body: 'Brady Bunch Remastered is the playful voice for headlines, names and big numbers. Montserrat is the clear voice for notices, forms and anything parents need to read properly. Bloom Orange leads, Sky Blue brings calm, Sunny Yellow brings joy, and Chalk White keeps it all easy on little eyes.',
    images: [
      bonsaiImage(
        'bonsai-04-fonts.jpg',
        'Bonsai Blooms typography specimen pairing Brady Bunch Remastered display lettering with Montserrat weights'
      ),
      bonsaiImage(
        'bonsai-05-colours.jpg',
        'Bonsai Blooms colour ratio system showing Bloom Orange, Sky Blue, Sunny Yellow, and Chalk White proportions'
      )
    ],
    colors: [
      {
        name: 'Chalk White',
        hex: '#F9F9F4',
        meta: 'RGB 249 249 244 · C2 M1 Y3 K0',
        share: 40,
        label: 'CHALK #F9F9F4 · 40%',
        darkText: true
      },
      {
        name: 'Bloom Orange',
        hex: '#DF5631',
        meta: 'RGB 223 86 49 · C8 M81 Y91 K1',
        share: 30,
        label: 'ORANGE #DF5631 · 30%',
        darkText: true
      },
      {
        name: 'Sky Blue',
        hex: '#6A9DC2',
        meta: 'RGB 106 157 194 · C60 M28 Y12 K0',
        share: 15,
        label: 'BLUE · 15%',
        darkText: true
      },
      {
        name: 'Sunny Yellow',
        hex: '#EBA920',
        meta: 'RGB 235 169 32 · C7 M36 Y100 K0',
        share: 15,
        label: 'YELLOW · 15%',
        darkText: true
      }
    ]
  },
  receptionImage: bonsaiImage(
    'bonsai-07-reception.jpg',
    'Bonsai Blooms reception with the logo in 3D letters above a wooden desk'
  ),
  graphicElements: {
    heading: 'One letter and a box of blocks.',
    body: 'The B icon stands in for the full name on tiles, badges and the favicon. Small squares in the three colours step in from a corner like toy blocks, on stationery, bottles, diaries and slides, and never cover the logo.',
    images: [
      bonsaiImage(
        'bonsai-09-icon-family.jpg',
        'Bonsai Blooms B icon on orange, white and blue tiles'
      ),
      bonsaiImage(
        'bonsai-18-building-blocks.jpg',
        'Building-block pattern of orange, blue and yellow squares around the B icon'
      )
    ]
  },
  collateral: {
    heading: 'From the front desk to the school bag.',
    body: 'Visiting cards and envelopes with the logo in a soft peach circle and bright geometric corners, illustrated book covers, and subject notebooks in one solid colour each.',
    topImages: [
      bonsaiImage(
        'bonsai-10-visiting-cards.jpg',
        'Bonsai Blooms visiting cards, logo front and contact back'
      ),
      bonsaiImage(
        'bonsai-11-envelope.jpg',
        'Bonsai Blooms envelope front and back'
      )
    ],
    bottomImages: [
      bonsaiImage(
        'bonsai-12-book-cover.jpg',
        'Illustrated Bonsai Blooms book cover with a girl reading'
      ),
      bonsaiImage(
        'bonsai-13-notebooks.jpg',
        'Orange, blue and yellow Bonsai Blooms notebooks with crayons and pencils'
      ),
      bonsaiImage(
        'bonsai-17-id-card.jpg',
        'Teacher holding a Bonsai Blooms ID card on an orange lanyard'
      )
    ]
  },
  challenge: {
    heading: 'Fun for kids, trusted by parents.',
    body: 'A preschool brand talks to two audiences at once. Children need it to feel like play. Parents need it to feel safe, caring and serious about early learning. Most preschools pick one and lose the other: either a cartoon free-for-all or a cold, corporate school crest.'
  },
  solution: {
    heading: 'Play in the letters, calm in the layout.',
    body: 'All the fun lives inside the wordmark and the three colours. Everything around it stays clean: white panels, lots of space and clear Montserrat type. The uniform follows the same rule, a Bloom Orange polo with a navy collar, so a Bonsai Blooms child is easy to spot and every outfit looks neat.',
    uniformImage: bonsaiImage(
      'bonsai-06-uniform.jpg',
      'Two smiling children in orange Bonsai Blooms polo uniforms'
    ),
    bagImages: [
      bonsaiImage(
        'bonsai-14-backpack.jpg',
        'Boy in uniform walking to school with an orange Bonsai Blooms backpack'
      ),
      bonsaiImage(
        'bonsai-19-school-bags.jpg',
        'Orange Bonsai Blooms school bag with colour options'
      )
    ]
  },
  applications: {
    heading: 'Campus & Classrooms',
    body: 'On the gate, the classroom walls and the school bus, the full-colour logo sits on a clean white or cream panel so it reads from across the road. The walls stay light and the toys, books and children bring the colour.',
    classroomImage: bonsaiImage(
      'bonsai-08-classroom.jpg',
      'Bonsai Blooms classroom with the logo painted on the wall above small tables and chairs'
    ),
    campusImages: [
      bonsaiImage(
        'bonsai-15-school-bus.jpg',
        'Yellow and white Bonsai Blooms school bus'
      ),
      bonsaiImage(
        'bonsai-16-bottle-lunchbox.jpg',
        'Blue Bonsai Blooms water bottle and orange lunch box'
      )
    ]
  },
  everyday: {
    heading: 'Stamped with care',
    body: 'The office stamp uses the single-colour logo in Sky Blue, so report cards, certificates and notes home carry the name in one clean impression.',
    image: bonsaiImage(
      'bonsai-20-stamp.jpg',
      'Bonsai Blooms rubber stamp, ink pad and blue impression'
    )
  },
  collaboration: {
    heading: 'Ready for a brand parents trust and kids love?',
    body: 'Founder-to-founder work, from the first idea through uniforms, signage and every touchpoint your families see.'
  }
};

const aoneImage = (file: string, alt: string, width = 1600, height = 1000) => ({
  src: `/images/projects/aone/${file}`,
  alt,
  width,
  height
});

export const aoneSalesCaseStudy: AoneSalesCaseStudyContent = {
  heroImage: aoneImage(
    'aone-01-hero-storefront.jpg',
    'Aone Sales shopfront with a navy and orange sign board above a glass front full of fans and lights'
  ),
  specs: [
    { label: 'Client', value: 'Aone Sales' },
    { label: 'Category', value: 'Electrical retail' },
    { label: 'Location', value: 'Nagpur, India' },
    { label: 'Scope', value: 'Identity & rollout' },
    { label: 'Year', value: '2026' }
  ],
  idea: {
    heading: 'One line. No breaks.',
    body: 'The A is drawn as a single flowing form, like current running through a cable. It is the whole brand in one shape: always moving, always connected.'
  },
  logoAnatomy: {
    image: aoneImage('aone-logo-colour.png', 'Aone Sales full-colour logo', 1720, 619),
    parts: [
      {
        number: '01',
        tag: '01 · Mark',
        title: 'The flowing A',
        detail: 'One unbroken orange line. Energy, movement and a business that keeps moving forward.'
      },
      {
        number: '02',
        tag: '02 · Name',
        title: 'A heavy ONE',
        detail: 'Bold navy letters that hold the A in place. One shop, one counter for every electrical need.'
      },
      {
        number: '03',
        tag: '03 · Descriptor',
        title: 'Wide SALES',
        detail: 'Spaced out so it reads cleanly from across the road, on a board or on a bill.'
      }
    ],
    variants: [
      aoneImage('aone-02-logo-colour-on-grey.jpg', 'Full-colour logo on light grey'),
      aoneImage('aone-03-logo-white-on-navy.jpg', 'Logo with white wordmark on navy'),
      aoneImage('aone-06-a-mark-family.jpg', 'A mark on orange, grey and navy tiles')
    ]
  },
  typePalette: {
    heading: 'One typeface. Two strong colours.',
    body: 'Montserrat does all the work, from the shop board to the bill. Navy carries most of every layout, orange makes the moment that matters.',
    images: [
      aoneImage(
        'aone-04-fonts.jpg',
        'Aone Sales typography specimen showcasing Montserrat across ExtraBold, Bold, SemiBold, Regular, and Light weights'
      ),
      aoneImage(
        'aone-05-colours.jpg',
        'Aone Sales colour system showing Deep Navy, Aone Orange, White, and Light Grey proportions'
      )
    ],
    colors: [
      {
        name: 'Deep Navy',
        hex: '#0F263A',
        meta: 'RGB 15 38 58 · C94 M77 Y50 K56',
        share: 40,
        label: 'DEEP NAVY #0F263A · 40%'
      },
      {
        name: 'White',
        hex: '#FFFFFF',
        meta: 'RGB 255 255 255',
        share: 25,
        label: 'WHITE #FFFFFF · 25%',
        darkText: true
      },
      {
        name: 'Aone Orange',
        hex: '#F16622',
        meta: 'RGB 241 102 34 · C1 M74 Y99 K0',
        share: 20,
        label: 'AONE ORANGE · 20%',
        darkText: true
      },
      {
        name: 'Light Grey',
        hex: '#F1F2F2',
        meta: 'RGB 241 242 242',
        share: 15,
        label: 'GREY · 15%',
        darkText: true
      }
    ]
  },
  flowGraphic: {
    heading: 'Blow it up. Let it run.',
    body: 'Cropped and oversized, the A becomes the flow graphic. It runs off the edge of cards, boards, vans and boxes, so the brand is recognisable even when the name is out of view.',
    image: aoneImage(
      'aone-18-flow-graphic.jpg',
      'Oversized orange A flow graphic cropped on a navy field'
    )
  },
  touchpoints: {
    heading: 'A day at Aone Sales.',
    stops: [
      {
        id: '0900',
        time: '09:00',
        title: 'Shutter up',
        body: 'The board reads from across the road: navy field, the full logo, one orange curve and just four products. No clutter of supplier logos.',
        wideImage: aoneImage('aone-07-signage.jpg', 'Aone Sales billboard with logo and product line'),
        gridImages: []
      },
      {
        id: '1030',
        time: '10:30',
        title: 'On the floor',
        body: 'Inside, a navy wall and an orange counter carry the brand. The team wears it too: navy polos with orange tips and the flow graphic on the front.',
        wideImage: aoneImage(
          'aone-08-showroom.jpg',
          'Aone Sales showroom with a backlit logo on a navy wall above an orange counter'
        ),
        gridImages: [
          aoneImage('aone-09-polo-tshirt.jpg', 'Aone Sales navy polo, front and back'),
          aoneImage('aone-19-team-in-store.jpg', 'Two Aone Sales staff in navy polos inside the showroom')
        ]
      },
      {
        id: '1300',
        time: '13:00',
        title: 'At the counter',
        body: 'Bills get an orange header row and total so the numbers are easy to check. A scan-and-pay standee and the visiting card finish the sale.',
        gridImages: [
          aoneImage('aone-13-invoice.jpg', 'Aone Sales bill with orange header and total rows'),
          aoneImage('aone-14-payment-standee.jpg', 'Aone Sales scan and pay standee'),
          aoneImage('aone-11-visiting-cards.jpg', 'Aone Sales visiting cards'),
          aoneImage('aone-12-letterhead-envelope.jpg', 'Aone Sales letterhead and envelopes')
        ]
      },
      {
        id: '1600',
        time: '16:00',
        title: 'Out for delivery',
        body: 'The van carries the flow graphic across its side. Boxes and cable drums carry the logo, so every order that leaves the shop is a small advert.',
        wideImage: aoneImage(
          'aone-15-delivery-van.jpg',
          'Aone Sales delivery truck wrapped in navy with an orange A graphic'
        ),
        gridImages: [
          aoneImage('aone-16-packaging-boxes.jpg', 'Aone Sales shipping and retail boxes'),
          aoneImage('aone-17-cable-drum.jpg', 'Aone Sales logo on a navy cable drum')
        ]
      }
    ]
  },
  counts: [
    { value: '1', label: 'Flowing mark' },
    { value: '2', label: 'Brand colours' },
    { value: '1', label: 'Typeface' },
    { value: '15+', label: 'Touchpoints' }
  ],
  collaboration: {
    heading: 'Ready for a shop people remember?',
    body: 'Founder-to-founder work, from the first idea through signage, stationery, uniforms and every touchpoint your customers see.'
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
    id: 'matero',
    name: 'Matero',
    year: '2026',
    category: 'Delivery & Logistics',
    discipline: 'Brand Identity & Brand Applications',
    summary:
      'Brand identity, packaging, fleet livery and stationery for Matero, a Nagpur brand that brings building materials from the warehouse to the site.',
    placeholder: false,
    comingSoon: false,
    href: '/work/matero/',
    image: '/images/projects/Matero/matero-01-hero-truck.jpg',
    preview: {
      alt: 'Matero rust pickup truck loaded with cement bags and steel rods at golden hour'
    },
    theme: {
      bg: '#161614',
      text: '#f6f4ef',
      accent: '#ff551f'
    },
    caseStudy: {
      clientType: 'Delivery & Logistics · Nagpur, India',
      timeline: '',
      deliverables: ['Logo', 'Packaging', 'Fleet livery', 'Stationery'],
      challenge: materoCaseStudy.challenge.body,
      solution: materoCaseStudy.solution.body,
      pillars: {
        strategy: {
          title: '01 · Strategy',
          summary: 'Heavy industry, light experience.',
          details: [
            'Built to feel solid on a construction site and simple in an app',
            'Trusted by builders and approachable for homeowners'
          ]
        },
        identity: {
          title: '02 · Visual Identity',
          summary: 'Custom steel-beam m wordmark, Geom typography, and Matero Rust & Cream palette.',
          details: [
            'Cream-on-rust hero wordmark and rust-on-cream paper version',
            'Standalone m icon for app tile, favicon, and social profile',
            'Heavy brand rule and repeating wordmark pattern'
          ]
        },
        packaging: {
          title: '03 · Packaging',
          summary: 'Every delivery carries the name via rust branded packing tape.',
          details: [
            'Repeating wordmark rust packing tape over plain kraft boxes',
            'Cost-effective branding visible from every side on the doorstep'
          ]
        },
        communications: {
          title: '04 · Collateral & Stationery',
          summary: 'The identity across office, warehouse, and site operations.',
          details: [
            'Invoices, bill books, visiting cards, and staff IDs',
            'Office notebooks in cream and rust',
            'Crew t-shirts and branded safety helmets'
          ]
        },
        applications: {
          title: '05 · Fleet & Digital Applications',
          summary: 'Unified fleet livery on the road and one-tap recognition on the home screen.',
          details: [
            'Consistent rust body and cream wordmark across pickups, tempos, and scooters',
            'Office and warehouse fascia signage',
            'App icon tile shared across mobile, favicon, and Instagram'
          ]
        }
      }
    }
  },
  {
    id: 'bonsai-blooms',
    name: 'Bonsai Blooms',
    year: '2026',
    category: 'Preschool & Education',
    discipline: 'Brand Identity & Brand Applications',
    summary:
      'Brand identity, uniforms, campus signage and stationery for Bonsai Blooms, a preschool in Nagpur built on one promise: mindful beginnings, bright futures.',
    placeholder: false,
    comingSoon: false,
    href: '/work/bonsai-blooms/',
    image: '/images/projects/BonsaiBlooms/bonsai-01-hero-gate.jpg',
    preview: {
      alt: 'Bonsai Blooms school gate with a colourful logo arch, rainbows and flowers'
    },
    theme: {
      bg: '#161614',
      text: '#f6f4ef',
      accent: '#ff551f'
    },
    caseStudy: {
      clientType: 'Preschool & Education · Nagpur, India',
      timeline: '',
      deliverables: ['Logo', 'Uniforms', 'Campus signage', 'Stationery'],
      challenge: bonsaiBloomsCaseStudy.challenge.body,
      solution: bonsaiBloomsCaseStudy.solution.body,
      pillars: {
        strategy: {
          title: '01 · Strategy',
          summary: 'Fun for kids, trusted by parents.',
          details: [
            'Balances joyful early-learning energy with parent-facing clarity and safety',
            'Built around the promise: mindful beginnings, bright futures'
          ]
        },
        identity: {
          title: '02 · Visual Identity',
          summary: 'Hand-built multi-colour wordmark, Brady Bunch Remastered, Montserrat, and three bright colours.',
          details: [
            'Playful leaning letters in Bloom Orange, Sky Blue, and Sunny Yellow on Chalk White',
            'Standalone B icon and building-block corner pattern',
            'Full-colour hero mark and white reversed mark on colour fields'
          ]
        },
        packaging: {
          title: '03 · Uniforms & School Gear',
          summary: 'Play in the letters, calm in the layout.',
          details: [
            'Bloom Orange polo uniforms with navy collars',
            'Custom school backpacks, water bottles, and lunch boxes'
          ]
        },
        communications: {
          title: '04 · Stationery & Collateral',
          summary: 'From the front desk to the school bag.',
          details: [
            'Visiting cards, envelopes, and teacher ID lanyards',
            'Illustrated book covers and colour-coded subject notebooks',
            'Sky Blue office stamp for report cards, certificates, and notes home'
          ]
        },
        applications: {
          title: '05 · Campus & Classrooms',
          summary: 'Clear panels and light walls across gates, reception, classrooms, and buses.',
          details: [
            'School gate arch and 3D reception signage',
            'Classroom wall graphics and yellow-and-white school bus livery'
          ]
        }
      }
    }
  },
  {
    id: 'aone-sales',
    name: 'Aone Sales',
    year: '2026',
    category: 'Electrical retail',
    discipline: 'Brand Identity & Rollout',
    summary:
      'A brand for a Nagpur shop that sells ceiling fans, lights, switches and cables, built around one flowing line.',
    placeholder: false,
    comingSoon: false,
    href: '/work/aone-sales/',
    image: '/images/projects/aone/aone-01-hero-storefront.jpg',
    preview: {
      alt: 'Aone Sales shopfront with a navy and orange sign board above a glass front full of fans and lights'
    },
    theme: {
      bg: '#161614',
      text: '#f6f4ef',
      accent: '#ff551f'
    },
    caseStudy: {
      clientType: 'Electrical retail · Nagpur, India',
      timeline: '',
      deliverables: ['Logo & flowing A mark', 'Shop signage', 'Stationery', 'Uniforms', 'Delivery fleet & packaging'],
      challenge:
        'Electrical retail shops often disappear behind a clutter of supplier boards. Aone Sales needed one clear, recognisable system across the storefront, counter, team, and delivery fleet.',
      solution: aoneSalesCaseStudy.idea.body,
      pillars: {
        strategy: {
          title: '01 · Strategy',
          summary: 'One line. No breaks.',
          details: [
            'Single flowing A mark inspired by current running through a cable',
            'Clean storefront and counter focus without supplier-logo clutter'
          ]
        },
        identity: {
          title: '02 · Visual Identity',
          summary: 'Flowing orange A, heavy navy ONE, wide SALES, and Montserrat.',
          details: [
            'Full-colour, reversed white-on-navy, and standalone A mark tiles',
            'Deep Navy #0F263A and Aone Orange #F16622 paired with White and Light Grey',
            'Oversized cropped A flow graphic for edges and wraps'
          ]
        },
        packaging: {
          title: '03 · Packaging & Fleet',
          summary: 'Every order that leaves the shop carries the brand.',
          details: [
            'Shipping and retail packaging boxes',
            'Navy cable drums with the Aone Sales mark',
            'Delivery van wrap with the oversized orange flow graphic'
          ]
        },
        communications: {
          title: '04 · Stationery & Counter',
          summary: 'Clear numbers and consistent branding at checkout.',
          details: [
            'Invoices with orange header and total rows',
            'Scan-and-pay counter standee, visiting cards, letterhead, and envelopes'
          ]
        },
        applications: {
          title: '05 · Storefront & Team',
          summary: 'From shutter-up signage to the showroom floor.',
          details: [
            'High-contrast navy and orange shopfront fascia and billboard',
            'Backlit showroom wall and orange counter',
            'Navy team polos with orange tipping and chest flow graphic'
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
