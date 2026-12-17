import {
  BookOpenText,
  Brain,
  Calculator,
  ChartNoAxesCombined,
  ClipboardList,
  Compass,
  Globe2,
  GraduationCap,
  Layers,
  MonitorPlay,
  NotebookPen,
  Puzzle,
  RefreshCcw,
  School,
  Target,
  UserRoundCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';

export type Feature = { icon: LucideIcon; title: string; description: string };

export const introPillars = [
  'Understanding concepts',
  'Developing language proficiency',
  'Applying mathematical reasoning',
  'Solving problems independently',
] as const;

export const aeisLevels = [
  {
    icon: School,
    title: 'Primary School',
    description: 'Preparation for students seeking admission to Singapore government primary schools.',
    levels: ['Primary 2', 'Primary 3', 'Primary 4', 'Primary 5'],
  },
  {
    icon: GraduationCap,
    title: 'Secondary School',
    description: 'Preparation for students seeking admission to Singapore government secondary schools.',
    levels: ['Secondary 1', 'Secondary 2', 'Secondary 3'],
  },
] as const;

export const features: Feature[] = [
  {
    icon: Layers,
    title: 'Concept-First Learning',
    description: 'Build a clear understanding of fundamental concepts before progressing to advanced topics.',
  },
  {
    icon: Compass,
    title: 'Structured Learning Pathways',
    description:
      "Follow a systematic preparation plan based on the student's academic level and target examination level.",
  },
  {
    icon: Target,
    title: 'Practice That Builds Confidence',
    description: 'Strengthen accuracy, speed and problem-solving ability through regular practice.',
  },
  {
    icon: UserRoundCheck,
    title: 'Personalised Academic Support',
    description: 'Identify learning gaps and focus on areas where each student needs additional guidance.',
  },
  {
    icon: MonitorPlay,
    title: 'Interactive Learning Experiences',
    description: 'Make learning engaging through technology-enabled lessons and interactive activities.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Progress Monitoring',
    description: 'Track learning progress, identify improvement areas and build consistent study habits.',
  },
];

export type SubjectTone = 'violet' | 'blue' | 'amber';

export type Subject = {
  id: string;
  number: string;
  icon: LucideIcon;
  title: string;
  label: string;
  description: string;
  topics: string[];
  tone: SubjectTone;
  note?: string;
};

export const subjects: Subject[] = [
  {
    id: 'english',
    number: '01',
    icon: BookOpenText,
    title: 'English Language',
    label: 'Core subject',
    description:
      'Develop language skills needed to understand questions, communicate effectively and approach English assessments with confidence.',
    topics: [
      'Reading comprehension',
      'Vocabulary development',
      'Grammar and sentence structure',
      'Language usage',
      'Comprehension strategies',
      'Reading accuracy and fluency',
    ],
    tone: 'violet',
  },
  {
    id: 'mathematics',
    number: '02',
    icon: Calculator,
    title: 'Mathematics',
    label: 'Core subject',
    description:
      'Strengthen mathematical understanding and develop the ability to solve unfamiliar problems independently.',
    topics: [
      'Number concepts and operations',
      'Fractions, decimals and percentages',
      'Ratios and proportions',
      'Measurement and geometry',
      'Word problems',
      'Multi-step problem-solving',
      'Accuracy and time management',
    ],
    tone: 'blue',
  },
  {
    id: 'reasoning',
    number: '03',
    icon: Puzzle,
    title: 'Reasoning and Problem-Solving',
    label: 'Supporting skill',
    description:
      'Develop the ability to analyse information, recognise patterns and apply concepts to new situations.',
    topics: [
      'Logical thinking',
      'Analytical reasoning',
      'Mathematical application',
      'Step-by-step problem-solving',
      'Question interpretation',
    ],
    tone: 'amber',
    note: 'Reasoning is developed as a supporting learning skill across English and Mathematics. It is not a separate AEIS examination paper.',
  },
];

export const journeySteps = [
  {
    icon: ClipboardList,
    title: "Understand Your Child's Current Level",
    description: 'Begin with an academic assessment to understand strengths, learning gaps and preparation needs.',
  },
  {
    icon: NotebookPen,
    title: 'Create a Personalised Study Plan',
    description:
      'Develop a preparation pathway based on target examination level, available preparation time and academic requirements.',
  },
  {
    icon: Brain,
    title: 'Learn and Strengthen Concepts',
    description: 'Build strong foundations through guided lessons, concept explanations and focused practice.',
  },
  {
    icon: Target,
    title: 'Practise and Improve',
    description: 'Apply learning through practice questions, revision exercises and examination-style activities.',
  },
  {
    icon: RefreshCcw,
    title: 'Review Progress and Refine',
    description: 'Review performance regularly, address weak areas and adapt the study plan.',
  },
] as const;

export const audiences: Feature[] = [
  {
    icon: Globe2,
    title: 'International students',
    description: 'Seeking admission to Singapore government schools.',
  },
  {
    icon: School,
    title: 'Primary pathway',
    description: 'Students preparing for Primary 2 to Primary 5 admission.',
  },
  {
    icon: GraduationCap,
    title: 'Secondary pathway',
    description: 'Students preparing for Secondary 1 to Secondary 3 admission.',
  },
  {
    icon: BookOpenText,
    title: 'Foundation building',
    description: 'Students who need stronger English or Mathematics foundations.',
  },
  {
    icon: Users,
    title: 'Parents and families',
    description: 'Parents looking for structured preparation and progress monitoring.',
  },
];

export const parentHighlights = [
  'Understand concepts deeply.',
  'Develop independent thinking.',
  'Improve academic confidence.',
  'Build consistent learning habits.',
  'Approach challenging questions with a clear strategy.',
] as const;

export const faqs = [
  {
    q: 'What is the AEIS examination?',
    a: "AEIS stands for the Admissions Exercise for International Students. It is conducted by Singapore's Ministry of Education (MOE) for eligible international students seeking admission to mainstream Singapore government primary and secondary schools. The exercise assesses students in English and Mathematics. Please refer to the official MOE and SEAB websites for the latest details.",
  },
  {
    q: 'Which levels can students prepare for?',
    a: "Students can prepare for admission to Primary 2 to Primary 5 and Secondary 1 to Secondary 3. Eligibility and assessment requirements depend on the student's age, target level and the latest official MOE criteria, so families should always check current MOE guidance.",
  },
  {
    q: 'Does the programme guarantee admission to a Singapore government school?',
    a: 'No. Intellia360 provides academic preparation and learning support only. Examination results, admission decisions and school placement are determined by the relevant Singapore authorities based on their own assessment and placement criteria. Participation in any preparation programme does not guarantee examination success, admission or placement.',
  },
  {
    q: 'Does the programme cover both English and Mathematics?',
    a: "Yes. The programme covers English Language and Mathematics, and develops reasoning and problem-solving as supporting skills across both subjects. Learning content is adapted to the student's target level and preparation needs.",
  },
  {
    q: 'Can students outside Singapore join?',
    a: 'Families outside Singapore are welcome to enquire about available online preparation options. Our academic team can explain the current delivery format and help you decide whether it suits your child.',
  },
  {
    q: 'How can I get started?',
    a: "Book a free demo or speak to an AEIS counsellor using the enquiry form on this page. We'll learn about your child's target level, current academic needs and preparation timeline, and suggest a suitable starting point.",
  },
] as const;

export const footerProgrammeLinks = [
  { label: 'English Preparation', href: '#curriculum' },
  { label: 'Mathematics Preparation', href: '#curriculum' },
  { label: 'Reasoning Skills', href: '#curriculum' },
  { label: 'Primary AEIS Preparation', href: '#aeis' },
  { label: 'Secondary AEIS Preparation', href: '#aeis' },
] as const;

export const targetLevels = [
  'Primary 2',
  'Primary 3',
  'Primary 4',
  'Primary 5',
  'Secondary 1',
  'Secondary 2',
  'Secondary 3',
  'Not sure yet',
] as const;

export const enquiryTypes = [
  { value: 'demo', label: 'Book a free demo' },
  { value: 'counsellor', label: 'Talk to an AEIS counsellor' },
  { value: 'general', label: 'General enquiry' },
] as const;

export type EnquiryIntent = (typeof enquiryTypes)[number]['value'];

