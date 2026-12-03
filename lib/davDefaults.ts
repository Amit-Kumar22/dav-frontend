import type { WebsiteContent } from './freeService';

// ─── DAV School: built-in website content ────────────────────────────────────
// The school's own fixed details, carried over from the previous DAV site.
// The CMS always wins: every value here is only a fallback for something the
// admin hasn't configured yet (a missing record, a blank field, an empty list),
// so the public site is complete on day one and still fully editable later.

export const DAV_LOGO_URL = '/images/logo.png';
export const DAV_DIARY_URL = '/dav-website-dairy.pdf';

export const DAV_ABOUT_TEXT =
  'An institution committed to character building, discipline, and excellence through the amalgamation of traditional values and modern education.';

const DAV_TAGLINE = 'Discipline & Excellence';

export const DAV_SCHOOL_TIMINGS = [
  { label: 'Summer Session', value: 'Monday – Saturday, 8:00 AM – 2:00 PM' },
  { label: 'Winter Session', value: 'Monday – Saturday, 8:30 AM – 3:00 PM' },
];

/** Default content, in the CMS payload's own shape so it merges field-for-field. */
const DAV_CONTENT: WebsiteContent = {
  setting: {
    id: 0,
    schoolName: 'DAV School',
    tagline: DAV_TAGLINE,
    establishedYear: 0,
    board: '',
    active: true,
    primaryColor: '',
    secondaryColor: '',
    accentColor: '',
    textColor: '',
    lightBackground: '',
    whiteColor: '',
  },
  contact: {
    id: 0,
    phone: '+91 9431456884',
    email: 'info@davschool.org',
    addressLine1: 'Dular Dih, Near Sub-divisional Hospital',
    addressLine2: 'Jagdishpur',
    city: 'Arrah (Bhojpur)',
    state: 'Bihar',
    pincode: '802158',
    country: 'India',
    workingDays: 'Monday – Saturday',
    workingTime: 'Summer 8:00 AM – 2:00 PM · Winter 8:30 AM – 3:00 PM',
  },
  header: {
    id: 0,
    logoUrl: DAV_LOGO_URL,
    logoAlt: 'DAV School logo',
    mobileMenuEnabled: true,
    ctaLabel: 'Apply Now',
    ctaUrl: '#admission-info',
  },
  holiday: null,
  floatingSetting: null,
  sections: [],
  socialLinks: [],
  navigationItems: [
    { id: -1, label: 'Home', url: '#home', displayOrder: 1, active: true },
    { id: -2, label: 'About', url: '#about', displayOrder: 2, active: true },
    { id: -3, label: 'Academics', url: '#academics', displayOrder: 3, active: true },
    { id: -4, label: 'Admissions', url: '#admission-info', displayOrder: 4, active: true },
    { id: -5, label: 'Gallery', url: '#gallery', displayOrder: 5, active: true },
    { id: -6, label: 'Contact', url: '#contact', displayOrder: 6, active: true },
  ],
  heroSlides: [
    ['/images/hero-campus.jpg', 'DAV School campus'],
    ['/images/campus-classroom.jpg', 'Modern classrooms'],
    ['/images/campus-lab.jpg', 'Science laboratories'],
    ['/images/campus-sports.jpg', 'Sports facilities'],
    ['/images/about-school.jpg', 'School community'],
  ].map(([backgroundImageUrl], index) => ({
    id: -(index + 1),
    backgroundImageUrl,
    badge: DAV_TAGLINE,
    title: 'DAV School',
    subtitle: 'Excellence in Education',
    description: 'Character building and man-making through an amalgamation of traditional values and modern education.',
    displayOrder: index + 1,
    active: true,
  })),
  heroButtons: [],
  features: [
    ['smart classroom', 'Smart Classrooms', 'Interactive boards and digital learning tools for immersive education'],
    ['lab', 'Advanced Labs', 'Well-equipped Physics, Chemistry, Biology & Computer laboratories'],
    ['library', 'Library', 'Wide range of informative books and online research access'],
    ['sports', 'Sports Complex', 'Spacious playground with indoor and outdoor sports facilities'],
    ['transport', 'Transportation', 'GPS-tracked fleet covering all major routes with safety protocols'],
    ['music', 'Music & Arts', 'Dedicated music and sports rooms for nurturing creative talents'],
    ['science', 'Maths & Social Studies Lab', 'Specialized labs for practical and interactive learning'],
    ['campus', 'Connected Campus', 'Modern infrastructure with high-speed connectivity'],
  ].map(([icon, title, description], index) => ({
    id: -(index + 1),
    icon,
    title,
    description,
    displayOrder: index + 1,
    active: true,
  })),
  galleryItems: [
    ['/images/event-annual.jpg', 'Annual Day', 'Proud to walk for the nation'],
    ['/images/campus-sports.jpg', 'Sports Day', 'Morning assembly with perfect discipline'],
    ['/images/project.jpeg', 'Little artists, big imagination', 'Drawing Competition'],
    ['/images/event-cultural.jpg', 'PT', 'Exercise'],
    ['/images/chathpuja.jpeg', 'Aastha aur Sanskriti ka sangam', 'Together we celebrate culture and devotion'],
    ['/images/campus-lab.jpg', 'Science Exhibition', 'Lab Experiments'],
    ['/images/about-school.jpg', 'Annual Day', 'Award Ceremony'],
    ['/images/sport.jpeg', 'Annual Sports Day', 'Students showcasing their speed and sportsmanship'],
    ['/images/morning.jpeg', 'Morning Assembly', 'Unity, Discipline and Devotion'],
    ['/images/library.jpeg', 'Group study session in the library', 'Books are the gateway to knowledge'],
    ['/images/puja.jpeg', 'Seeking blessings through havan ritual', 'School havan ceremony with students and teachers'],
    ['/images/play.jpeg', 'Badminton Team', 'Play hard, win big'],
    ['/images/visit.jpeg', 'Knowledge is the key to safety', 'Inspired by real-life role models'],
    ['/images/dance.jpeg', 'Cultural program', 'Little stars shining on stage'],
    ['/images/plant.jpeg', 'World Environment Day', 'Planting today for a greener tomorrow'],
  ].map(([imageUrl, category, title], index) => ({
    id: -(index + 1),
    title,
    category,
    imageUrl,
    type: 'IMAGE',
    displayOrder: index + 1,
    active: true,
  })),
  testimonials: [],
  statistics: [
    ['student', '1300+', 'Students'],
    ['faculty', '70+', 'Faculty'],
    ['award', '15+', 'Years of Excellence'],
  ].map(([icon, number, label], index) => ({
    id: -(index + 1),
    icon,
    number,
    label,
    displayOrder: index + 1,
    active: true,
  })),
  toppers: [],
  whyChoosePoints: [
    'Continuous Comprehensive Evaluation (CCE) as per CBSE guidelines',
    'Modern teaching methods including demonstration, experimentation, and project work',
    'Child-centered education with singing, dramatization, and play-way methods',
    'Harmonious blend of science and technology on a foundation of ancient Vedic culture',
    'Regular Parent-Teacher meetings after every evaluation',
    'Individual student profiles maintained for systematic progress tracking',
  ].map((point, index) => ({ id: -(index + 1), point, displayOrder: index + 1, active: true })),
};

const isBlank = (value: unknown) => value === null || value === undefined || (typeof value === 'string' && value.trim() === '');

/** The CMS record with every blank field filled from the default; a missing record becomes the default. */
function fillRecord<T extends object>(cms: T | null, fallback: T | null): T | null {
  if (!cms) return fallback;
  if (!fallback) return cms;
  const merged = { ...fallback } as Record<string, unknown>;
  Object.entries(cms).forEach(([key, value]) => {
    if (!isBlank(value)) merged[key] = value;
  });
  return merged as T;
}

/** The CMS list when it has anything active, otherwise the default list. */
function fillList<T extends { active?: boolean }>(cms: T[], fallback: T[]): T[] {
  return cms.some((item) => item.active !== false) ? cms : fallback;
}

/**
 * Lays the CMS content over DAV's built-in content. Lists are replaced whole
 * (a half-merged gallery would be confusing), records are filled per field.
 */
export function withDavDefaults(cms: WebsiteContent): WebsiteContent {
  const heroSlides = fillList(cms.heroSlides, DAV_CONTENT.heroSlides);
  return {
    ...cms,
    setting: fillRecord(cms.setting, DAV_CONTENT.setting),
    contact: fillRecord(cms.contact, DAV_CONTENT.contact),
    header: fillRecord(cms.header, DAV_CONTENT.header),
    navigationItems: fillList(cms.navigationItems, DAV_CONTENT.navigationItems),
    heroSlides,
    // CMS buttons point at CMS slide ids, so they only apply to CMS slides.
    heroButtons: heroSlides === cms.heroSlides ? cms.heroButtons : DAV_HERO_BUTTONS,
    features: fillList(cms.features, DAV_CONTENT.features),
    galleryItems: fillList(cms.galleryItems, DAV_CONTENT.galleryItems),
    statistics: fillList(cms.statistics, DAV_CONTENT.statistics),
    whyChoosePoints: fillList(cms.whyChoosePoints, DAV_CONTENT.whyChoosePoints),
  };
}

const DAV_HERO_BUTTONS = DAV_CONTENT.heroSlides.flatMap((slide) => [
  { id: slide.id * 10 - 1, heroSlide: null, label: 'Apply Now', url: '#admission-info', style: 'PRIMARY', icon: '', displayOrder: 1, heroSlideId: slide.id },
  { id: slide.id * 10 - 2, heroSlide: null, label: 'Explore Campus', url: '#gallery', style: 'SECONDARY', icon: '', displayOrder: 2, heroSlideId: slide.id },
]);

// ─── Static sections with no CMS counterpart ─────────────────────────────────

export const DAV_PROGRAMS = [
  { title: 'Pre-Primary', grades: 'Nursery – KG', description: 'A nurturing environment fostering early learning through play-based activities, creativity, and foundational skill building.' },
  { title: 'Primary School', grades: 'Grades 1–5', description: 'Building a strong academic foundation with emphasis on curiosity, holistic development, and value-based education.' },
  { title: 'Secondary School', grades: 'Grades 6–10', description: 'Rigorous academics paired with co-curricular excellence, critical thinking, and character building aligned with CBSE curriculum.' },
  { title: 'Senior Secondary', grades: 'Grades 11–12', description: 'Specialized streams in Science, Commerce, and Humanities with focused university preparation and career counselling.' },
];

export const DAV_CO_SCHOLASTIC = [
  { title: 'House System', description: 'Four houses foster healthy competition through inter-house quizzes, sports, and plantation programs.' },
  { title: 'Nurturing Talent', description: 'Children are grouped by interests — reading, sketching, singing, dancing, gardening — and trained in yoga, martial arts, and music by experts.' },
  { title: 'Educational Tours', description: 'Students visit historical places, museums, factories, and research institutions for experiential learning.' },
  { title: 'Value Education', description: 'Performing Hawans, participation in Vedic Initiation Camps, and community service following the message of Maharshi Dayanand.' },
];

export const DAV_ADMISSION_STEPS = [
  { title: 'Collect Registration Form', description: "A duly filled form available from the school's cash counter is to be submitted with the non-refundable, non-transferable registration fee within 7 days from the date of issue." },
  { title: 'Submit Documents', description: 'Submit the registration form along with a copy of the Birth Certificate and Report Card of the previous year (for Class 1 onwards).' },
  { title: 'Entrance Test / Interview', description: 'Registered candidates are called for an admission test/interview as per the syllabus of the last class passed. No written or oral test for LKG admission — random selection procedure is followed.' },
  { title: 'Confirmation & Enrollment', description: 'Upon selection, complete the fee payment within 7 days. Failing this, the seat will be allotted to the next waiting candidate.' },
];

export const DAV_ADMISSION_DOCUMENTS = [
  'Evidence of having graduated from previous class',
  '4 photographs of the student',
  '2 photographs of the parents',
  'Original TC from the previous school (for Class 1 onwards)',
  'Proof of residence',
  'Aadhar Card',
];

export const DAV_ADMISSION_NOTES = [
  'Registration does not in any way guarantee admission.',
  '25% seats are reserved for talented weaker sections of the society in new admissions only.',
  'Children seeking admission in LKG should have completed the age of 4 years as on 1st April of that year.',
  'The school session runs from 1st April to 31st March.',
  '75% attendance is essential for promotion to the next higher class.',
];

export const DAV_UNIFORM = [
  { label: 'Summer', value: 'White half-sleeve shirts, dark brown trousers/skirt/tunic, dark brown socks and black plain leather shoes.' },
  { label: 'Winter', value: 'White full-sleeve shirts, dark brown trousers and maroon machine-knit plain V-neck pullovers. Maroon plain blazer from Class IX onwards is compulsory for both boys and girls.' },
  { label: 'P.T. Dress', value: 'White trousers with green/blue/yellow/red T-shirt, white socks and white tennis shoes.' },
  { label: 'N.B.', value: 'Turban/Patka worn by Sikh boys should be of dark brown colour.' },
  { label: 'Compulsory Dress', value: 'Salwar suit for +2 girls is compulsory in both seasons.' },
  { label: 'Class LKG to 1', value: 'Tunic' },
];

export const DAV_ADMISSION_SESSION = '2026–2027';
