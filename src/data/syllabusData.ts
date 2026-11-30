import type { ClassItem, ClassSyllabusResponse, SubjectGroup } from '../types/syllabus';

export const SCHOOL_INFO = {
  name: '2 in 1 Omega Public School and Kindergarten',
  portalTitle: 'OMEGA SYLLABUS 2026',
  subtitle: 'Final Examination Syllabus Portal · Academic Year 2026',
  appsScriptUrl:
    'https://script.google.com/macros/s/AKfycbz-rI6ukWOoDnA7oldkGUjvu65F0DTpWzayxLKilf-YfJhhDD1FsdUAbQezlFGLJAU6/exec',
};

const class3Subjects: SubjectGroup[] = [
  {
    subject: 'English',
    teacher: 'Ms. Deepika Sen',
    lessons: [
      { no: 'Ch. 5', detail: 'The Whispering Palms — reading comprehension and character traits' },
      { no: 'Ch. 7', detail: 'A Journey to the Moon — factual passage, synonyms, and antonyms' },
      { no: 'Ch. 9', detail: 'Adverbs of manner, time, and place; degrees of comparison of adjectives' },
      { no: 'Gr. 6', detail: 'Informal letter writing and unseen passage comprehension' },
    ],
  },
  {
    subject: 'Mathematics',
    teacher: 'Mr. Arvind Kulkarni',
    lessons: [
      { no: 'Unit 5', detail: '4-digit operations: Addition, subtraction, and estimation' },
      { no: 'Unit 6', detail: 'Multiplication of 3-digit numbers and long division by 1-digit divisor' },
      { no: 'Unit 8', detail: 'Fractions: Like fractions addition/subtraction and equivalent fractions' },
      { no: 'Unit 10', detail: 'Perimeter of plane figures and interpreting pictographs' },
    ],
  },
  {
    subject: 'Science',
    teacher: 'Ms. Shalini Iyer',
    lessons: [
      { no: 'Ch. 5', detail: 'The Human Body — skeletal, muscular, and digestive systems' },
      { no: 'Ch. 7', detail: 'States of Matter: Solids, liquids, gases, and simple changes' },
      { no: 'Ch. 9', detail: 'Soil Formation, Layers of Soil, and Conservation' },
    ],
  },
  {
    subject: 'Social Studies',
    teacher: 'Mr. Vikramaditya Rao',
    lessons: [
      { no: 'Ch. 6', detail: 'Physical Features of India — mountains, plains, plateaus, and islands' },
      { no: 'Ch. 8', detail: 'Early Humans — discovery of fire, tools, and settled farming' },
      { no: 'Ch. 10', detail: 'Local Self-Government: Gram Panchayat and Municipal Committees' },
    ],
  },
];

const class4Subjects: SubjectGroup[] = [
  {
    subject: 'English',
    teacher: 'Ms. Deepika Sen',
    lessons: [
      { no: 'Ch. 6', detail: 'The Boy Who Harnessed the Wind — biographical extract & comprehension' },
      { no: 'Ch. 8', detail: 'Poetic devices: Simile, alliteration, and rhyme scheme analysis' },
      { no: 'Gr. 5', detail: 'Continuous tenses, subject-verb agreement, and modal auxiliaries' },
      { no: 'Gr. 7', detail: 'Formal leave application and descriptive essay writing' },
    ],
  },
  {
    subject: 'Mathematics',
    teacher: 'Ms. Pallavi Gupta',
    lessons: [
      { no: 'Unit 5', detail: 'Factors, Multiples, Prime & Composite numbers, HCF and LCM basics' },
      { no: 'Unit 7', detail: 'Decimals: Place value up to hundredths and conversion to fractions' },
      { no: 'Unit 8', detail: 'Geometry: Types of angles, triangles, and circles (radius & diameter)' },
      { no: 'Unit 10', detail: 'Area and perimeter of squares and rectangles; bar graph interpretation' },
    ],
  },
  {
    subject: 'Science',
    teacher: 'Ms. Shalini Iyer',
    lessons: [
      { no: 'Ch. 6', detail: 'Adaptations in Plants and Animals across Terrestrial & Aquatic Biomes' },
      { no: 'Ch. 8', detail: 'Force, Work, and Energy — simple machines and renewable sources' },
      { no: 'Ch. 10', detail: 'Water Cycle, Purification Methods, and Rainwater Harvesting' },
    ],
  },
  {
    subject: 'Social Studies',
    teacher: 'Mr. Vikramaditya Rao',
    lessons: [
      { no: 'Ch. 5', detail: 'Northern Plains and Coastal Plains — climate, crops, and culture' },
      { no: 'Ch. 7', detail: 'Our Mineral & Forest Wealth — conservation of natural resources' },
      { no: 'Ch. 9', detail: 'Fundamental Rights and Duties in the Constitution of India' },
    ],
  },
];

const class5Subjects: SubjectGroup[] = [
  {
    subject: 'English',
    teacher: 'Mr. Siddharth Roy',
    lessons: [
      { no: 'Ch. 6', detail: 'Robinson Crusoe — adventure prose analysis and inferential questions' },
      { no: 'Ch. 8', detail: 'The Road Not Taken (abridged) — central theme and poetic imagery' },
      { no: 'Gr. 6', detail: 'Active & Passive Voice (simple tenses) and direct-indirect speech basics' },
      { no: 'Gr. 8', detail: 'Notice writing, diary entry, and formal letter to the Principal' },
    ],
  },
  {
    subject: 'Mathematics',
    teacher: 'Ms. Pallavi Gupta',
    lessons: [
      { no: 'Unit 5', detail: 'Operations on Fractions & Decimals including multi-step word problems' },
      { no: 'Unit 7', detail: 'Percentage, Profit & Loss, and Simple Unitary Method' },
      { no: 'Unit 9', detail: 'Volume of cubes & cuboids; triangles classification by sides & angles' },
      { no: 'Unit 11', detail: 'Average, Speed-Distance-Time basics, and Line Graphs' },
    ],
  },
  {
    subject: 'Science',
    teacher: 'Dr. Kavita Subramanian',
    lessons: [
      { no: 'Ch. 6', detail: 'Nervous System & Sense Organs — brain structure and reflex actions' },
      { no: 'Ch. 8', detail: 'Rocks, Minerals, and Fossil Fuels — igneous, sedimentary, metamorphic' },
      { no: 'Ch. 10', detail: 'Natural Disasters: Earthquakes, Floods, Cyclones, and Preparedness' },
    ],
  },
  {
    subject: 'Social Studies',
    teacher: 'Mr. Vikramaditya Rao',
    lessons: [
      { no: 'Ch. 6', detail: 'Climatic Zones of the World — Torrid, Temperate, and Frigid zones' },
      { no: 'Ch. 8', detail: 'The Revolt of 1857 and Rise of the Indian Freedom Struggle' },
      { no: 'Ch. 10', detail: 'The United Nations — organs, specialized agencies, and peacekeeping' },
    ],
  },
];

const class6Subjects: SubjectGroup[] = [
  {
    subject: 'English Literature & Grammar',
    teacher: 'Mr. Siddharth Roy',
    lessons: [
      { no: 'Unit 4', detail: 'An Indian-American Woman in Space: Kalpana Chawla — comprehension & vocabulary' },
      { no: 'Unit 6', detail: 'Who I Am & Fair Play — character empathy and critical response' },
      { no: 'Unit 8', detail: 'Vocation (Poem) — imagery, tone, and structured stanza summary' },
      { no: 'Gr. 5', detail: 'Clauses, prepositional phrases, determiners, and formal letter writing' },
    ],
  },
  {
    subject: 'Mathematics',
    teacher: 'Ms. Nandini Chatterjee',
    lessons: [
      { no: 'Ch. 6', detail: 'Integers — representation on number line, addition, and subtraction' },
      { no: 'Ch. 8', detail: 'Decimals & Fractions — comparison, addition, and word applications' },
      { no: 'Ch. 10', detail: 'Mensuration — perimeter & area of irregular polygons and rectangles' },
      { no: 'Ch. 11', detail: 'Algebra — introduction to variables, matchstick patterns, and expressions' },
      { no: 'Ch. 12', detail: 'Ratio and Proportion — unitary method and equivalent ratios' },
    ],
  },
  {
    subject: 'Science',
    teacher: 'Dr. Kavita Subramanian',
    lessons: [
      { no: 'Ch. 7', detail: 'Getting to Know Plants — venation, root systems, and flower anatomy' },
      { no: 'Ch. 9', detail: 'Living Organisms & Their Surroundings — terrestrial and aquatic habitats' },
      { no: 'Ch. 11', detail: 'Light, Shadows, and Reflections — pinhole camera and plane mirrors' },
      { no: 'Ch. 12', detail: 'Electricity and Circuits — dry cell, switch, conductors, and insulators' },
    ],
  },
  {
    subject: 'Social Science',
    teacher: 'Ms. Farida Begum',
    lessons: [
      { no: 'Hist 6', detail: 'New Questions and Ideas — Upanishads, Buddhism, and Jainism' },
      { no: 'Hist 8', detail: 'Ashoka, the Emperor Who Gave Up War — Dhamma and Mauryan administration' },
      { no: 'Geo 5', detail: 'Major Domains of the Earth — Lithosphere, Hydrosphere, Atmosphere, Biosphere' },
      { no: 'Civ 6', detail: 'Rural and Urban Administration — roles of Patwari, Tehsildar, and Ward Councillor' },
    ],
  },
  {
    subject: 'Computer Science',
    teacher: 'Mr. Rohan Bhat',
    lessons: [
      { no: 'Ch. 5', detail: 'Introduction to HTML5 — document structure, headings, lists, and links' },
      { no: 'Ch. 6', detail: 'Algorithmic Thinking — flowcharts, loops, and Scratch event scripts' },
    ],
  },
];

const class7Subjects: SubjectGroup[] = [
  {
    subject: 'English Literature & Grammar',
    teacher: 'Ms. Aparna Krishnan',
    lessons: [
      { no: 'Unit 5', detail: 'Quality — prose study on craftsmanship and changing markets' },
      { no: 'Unit 7', detail: 'The Invention of Vita-Wonk & Dad and the Cat and the Tree' },
      { no: 'Gr. 6', detail: 'Reported Speech, Active & Passive Voice across all tenses' },
      { no: 'Gr. 8', detail: 'Article writing, story completion, and integrated editing/omission' },
    ],
  },
  {
    subject: 'Mathematics',
    teacher: 'Ms. Nandini Chatterjee',
    lessons: [
      { no: 'Ch. 6', detail: 'The Triangle and Its Properties — angle sum, exterior angle, Pythagoras theorem' },
      { no: 'Ch. 8', detail: 'Comparing Quantities — percentage increase/decrease and simple interest' },
      { no: 'Ch. 9', detail: 'Rational Numbers — standard form and operations on rational numbers' },
      { no: 'Ch. 11', detail: 'Perimeter and Area — parallelogram, triangle, and circumference of circle' },
      { no: 'Ch. 12', detail: 'Algebraic Expressions — terms, coefficients, and adding/subtracting polynomials' },
    ],
  },
  {
    subject: 'Science',
    teacher: 'Mr. Harishankar Iyer',
    lessons: [
      { no: 'Ch. 7', detail: 'Transportation in Animals and Plants — heart chambers, xylem & phloem' },
      { no: 'Ch. 9', detail: 'Motion and Time — uniform/non-uniform motion, simple pendulum, distance-time graphs' },
      { no: 'Ch. 10', detail: 'Electric Current and Its Effects — heating effect, fuse, and electromagnet' },
      { no: 'Ch. 11', detail: 'Light — concave & convex mirrors, lenses, and Newton disc spectrum' },
    ],
  },
  {
    subject: 'Social Science',
    teacher: 'Ms. Farida Begum',
    lessons: [
      { no: 'Hist 4', detail: 'The Mughals (16th to 17th Century) — Mansabdari system and Akbarnama' },
      { no: 'Geo 5', detail: 'Water — ocean circulation, tides, waves, and freshwater distribution' },
      { no: 'Civ 6', detail: 'Understanding Media — agenda setting, independence, and digital literacy' },
    ],
  },
  {
    subject: 'Computer Science',
    teacher: 'Mr. Rohan Bhat',
    lessons: [
      { no: 'Ch. 5', detail: 'Introduction to Python — variables, input/output, and conditional statements' },
      { no: 'Ch. 6', detail: 'Cyber Safety — strong authentication, phishing awareness, and digital footprint' },
    ],
  },
];

const class8Subjects: SubjectGroup[] = [
  {
    subject: 'English Literature & Grammar',
    teacher: 'Ms. Aparna Krishnan',
    lessons: [
      { no: 'Unit 5', detail: 'The Summit Within — reflective memoir and character resilience analysis' },
      { no: 'Unit 7', detail: 'A Visit to Cambridge & When I Set Out for Lyonnesse (Poetry)' },
      { no: 'Unit 9', detail: 'The Great Stone Face I & II — allegory and literary themes' },
      { no: 'Gr. 7', detail: 'Conditionals, participles, gerunds, and formal letter to the Editor' },
    ],
  },
  {
    subject: 'Mathematics',
    teacher: 'Mr. Devendra Malhotra',
    lessons: [
      { no: 'Ch. 7', detail: 'Comparing Quantities — compound interest, sales tax, GST, and discounts' },
      { no: 'Ch. 8', detail: 'Algebraic Expressions & Identities — standard identities and binomial products' },
      { no: 'Ch. 9', detail: 'Mensuration — area of trapezium, rhombus; surface area & volume of cylinder' },
      { no: 'Ch. 10', detail: 'Exponents and Powers — laws of negative exponents and scientific notation' },
      { no: 'Ch. 12', detail: 'Factorisation — splitting the middle term and algebraic division' },
    ],
  },
  {
    subject: 'Science',
    teacher: 'Mr. Harishankar Iyer',
    lessons: [
      { no: 'Ch. 6', detail: 'Reproduction in Animals — fertilization, metamorphosis, and cloning basics' },
      { no: 'Ch. 8', detail: 'Force and Pressure — contact/non-contact forces and atmospheric pressure' },
      { no: 'Ch. 10', detail: 'Sound — amplitude, frequency, pitch, audible range, and noise pollution' },
      { no: 'Ch. 11', detail: 'Chemical Effects of Electric Current — electroplating and LED conductivity' },
      { no: 'Ch. 13', detail: 'Light — laws of reflection, multiple reflections, and human eye anatomy' },
    ],
  },
  {
    subject: 'Social Science',
    teacher: 'Ms. Farida Begum',
    lessons: [
      { no: 'Hist 7', detail: 'Women, Caste and Reform — 19th-century social reform movements' },
      { no: 'Hist 8', detail: 'The Making of the National Movement (1870s–1947)' },
      { no: 'Geo 4', detail: 'Industries — classification, locational factors, and IT industrial hubs' },
      { no: 'Civ 5', detail: 'Judiciary — structure of courts, PIL, and independence of the judiciary' },
    ],
  },
  {
    subject: 'Computer Science',
    teacher: 'Mr. Rohan Bhat',
    lessons: [
      { no: 'Ch. 6', detail: 'Python Loops & Functions — for/while iteration and list manipulation' },
      { no: 'Ch. 7', detail: 'Database Concepts — tables, primary keys, and introductory SQL queries' },
    ],
  },
];

const RAW_SYLLABUS_BY_CLASS: Record<string, { level: ClassItem['level']; subjects: SubjectGroup[] }> = {
  '3A': { level: 'Primary', subjects: class3Subjects },
  '3B': { level: 'Primary', subjects: class3Subjects },
  '4A': { level: 'Primary', subjects: class4Subjects },
  '4B': { level: 'Primary', subjects: class4Subjects },
  '5A': { level: 'Primary', subjects: class5Subjects },
  '5B': { level: 'Primary', subjects: class5Subjects },
  '6A': { level: 'Middle', subjects: class6Subjects },
  '6B': { level: 'Middle', subjects: class6Subjects },
  '7A': { level: 'Middle', subjects: class7Subjects },
  '7B': { level: 'Middle', subjects: class7Subjects },
  '8A': { level: 'Middle', subjects: class8Subjects },
  '8B': { level: 'Middle', subjects: class8Subjects },
  '9': {
    level: 'Secondary',
    subjects: [
      {
        subject: 'English Language & Literature',
        teacher: 'Dr. Nandita Bose',
        lessons: [
          { no: 'Beehive 6', detail: 'My Childhood — Abdul Kalam’s autobiography and social harmony' },
          { no: 'Beehive 8', detail: 'Reach for the Top — Santosh Yadav & Maria Sharapova profiles' },
          { no: 'Poem 6', detail: 'No Men Are Foreign — universal brotherhood and poetic metaphors' },
          { no: 'Moments 7', detail: 'The Last Leaf — plot irony, sacrifice, and theme analysis' },
          { no: 'Writing', detail: 'Descriptive paragraph, story writing, gap filling, and sentence transformation' },
        ],
      },
      {
        subject: 'Mathematics',
        teacher: 'Mr. Devendra Malhotra',
        lessons: [
          { no: 'Ch. 6', detail: 'Lines and Angles — transversal theorems and angle sum proofs' },
          { no: 'Ch. 7', detail: 'Triangles — SAS, ASA, SSS, RHS congruence criteria and inequalities' },
          { no: 'Ch. 8', detail: 'Quadrilaterals — parallelogram properties and Mid-Point Theorem' },
          { no: 'Ch. 9', detail: 'Circles — chords, angles subtended at centre, and cyclic quadrilaterals' },
          { no: 'Ch. 11', detail: 'Surface Areas and Volumes — right circular cone and sphere' },
          { no: 'Ch. 12', detail: 'Statistics — bar graphs, histograms with varying widths, and frequency polygons' },
        ],
      },
      {
        subject: 'Science (Physics, Chemistry, Biology)',
        teacher: 'Dr. Vivek Nambiar',
        lessons: [
          { no: 'Phy 9', detail: 'Gravitation — universal law, free fall, Archimedes’ principle, and buoyancy' },
          { no: 'Phy 10', detail: 'Work and Energy — kinetic/potential energy, conservation law, and power' },
          { no: 'Phy 11', detail: 'Sound — longitudinal waves, echo, reverberation, and ultrasound applications' },
          { no: 'Chem 3', detail: 'Atoms and Molecules — laws of chemical combination, mole concept, valency' },
          { no: 'Chem 4', detail: 'Structure of the Atom — Bohr model, isotopes, isobars, electronic configuration' },
          { no: 'Bio 12', detail: 'Improvement in Food Resources — crop rotation, irrigation, and animal husbandry' },
        ],
      },
      {
        subject: 'Social Science',
        teacher: 'Mr. Raghavendra Rao',
        lessons: [
          { no: 'Hist 3', detail: 'Nazism and the Rise of Hitler — Weimar Republic and world war context' },
          { no: 'Geo 4', detail: 'Climate — Indian monsoon mechanism, onset/withdrawal, and seasons' },
          { no: 'Pol 4', detail: 'Working of Institutions — Parliament, Executive, and Supreme Court' },
          { no: 'Eco 3', detail: 'Poverty as a Challenge — poverty line estimation and alleviation programs' },
        ],
      },
    ],
  },
  '10': {
    level: 'Secondary',
    subjects: [
      {
        subject: 'English Language & Literature',
        teacher: 'Dr. Nandita Bose',
        lessons: [
          { no: 'First Flight 7', detail: 'Madam Rides the Bus — narrative perspective and theme of curiosity' },
          { no: 'First Flight 9', detail: 'The Proposal — one-act play satire and character conflict' },
          { no: 'Poem 8', detail: 'For Anne Gregory — poetic contrast between inner character and appearance' },
          { no: 'Footprints 8', detail: 'Bholi — education as empowerment and character transformation' },
          { no: 'Writing', detail: 'Analytical paragraph from data charts and formal letter of complaint/enquiry' },
        ],
      },
      {
        subject: 'Mathematics (Standard)',
        teacher: 'Mr. Devendra Malhotra',
        lessons: [
          { no: 'Ch. 4', detail: 'Quadratic Equations — factorization, quadratic formula, and discriminant roots' },
          { no: 'Ch. 5', detail: 'Arithmetic Progressions — nth term, sum of first n terms, and applications' },
          { no: 'Ch. 6', detail: 'Triangles — Basic Proportionality Theorem (Thales) and similarity criteria' },
          { no: 'Ch. 8–9', detail: 'Trigonometry & Applications — identities, heights, and distances' },
          { no: 'Ch. 10', detail: 'Circles — tangent perpendicularity and lengths of tangents from external point' },
          { no: 'Ch. 13–14', detail: 'Statistics (Mean, Median, Mode) and Classical Probability' },
        ],
      },
      {
        subject: 'Science (Physics, Chemistry, Biology)',
        teacher: 'Dr. Vivek Nambiar',
        lessons: [
          { no: 'Phy 9', detail: 'Light: Reflection & Refraction — mirror/lens formulas and magnification' },
          { no: 'Phy 11', detail: 'Electricity — Ohm’s law, series/parallel resistance, and Joule heating' },
          { no: 'Phy 12', detail: 'Magnetic Effects of Electric Current — solenoid, Fleming’s left-hand rule, domestic circuits' },
          { no: 'Chem 3', detail: 'Metals and Non-Metals — reactivity series, ionic bonding, and metallurgy' },
          { no: 'Chem 4', detail: 'Carbon and Its Compounds — covalent bonding, homologous series, ethanol & ethanoic acid' },
          { no: 'Bio 8', detail: 'Heredity — Mendel’s laws of inheritance and sex determination' },
        ],
      },
      {
        subject: 'Social Science',
        teacher: 'Mr. Raghavendra Rao',
        lessons: [
          { no: 'Hist 2', detail: 'Nationalism in India — Non-Cooperation, Civil Disobedience, and Salt March' },
          { no: 'Geo 5', detail: 'Minerals and Energy Resources — conventional & non-conventional energy map work' },
          { no: 'Pol 4', detail: 'Political Parties — national/state parties, challenges, and democratic reforms' },
          { no: 'Eco 4', detail: 'Globalisation and the Indian Economy — MNCs, trade barriers, and WTO' },
        ],
      },
    ],
  },
  '11A': {
    level: 'Senior Secondary',
    subjects: [
      {
        subject: 'English Core',
        teacher: 'Dr. Nandita Bose',
        lessons: [
          { no: 'Hornbill 5', detail: 'The Ailing Planet: The Green Movement’s Role — ecological awareness' },
          { no: 'Hornbill 7', detail: 'The Adventure — alternate history narrative and historical perspective' },
          { no: 'Snapshots 5', detail: 'Mother’s Day — dramatic dialogue, domestic roles, and satire' },
          { no: 'Writing', detail: 'Note-making, summarisation, speech writing, and debate composition' },
        ],
      },
      {
        subject: 'History',
        teacher: 'Mr. Raghavendra Rao',
        lessons: [
          { no: 'Theme 5', detail: 'Nomadic Empires — social organisation and conquests of Genghis Khan' },
          { no: 'Theme 7', detail: 'Changing Cultural Traditions — Renaissance humanism, art, and science' },
          { no: 'Theme 10', detail: 'Displacing Indigenous Peoples — settler expansion in North America & Australia' },
          { no: 'Theme 11', detail: 'Paths to Modernisation — Meiji Japan and 20th-century China' },
        ],
      },
      {
        subject: 'Political Science',
        teacher: 'Ms. Farida Begum',
        lessons: [
          { no: 'Part A-5', detail: 'Legislature — Lok Sabha, Rajya Sabha, law-making process, and committees' },
          { no: 'Part A-7', detail: 'Federalism — division of powers, centre-state relations, and special provisions' },
          { no: 'Part B-4', detail: 'Social Justice — Rawls’ theory of justice and equitable distribution' },
          { no: 'Part B-6', detail: 'Citizenship & Secularism — universal citizenship and Indian secular model' },
        ],
      },
      {
        subject: 'Economics',
        teacher: 'Ms. Sunita Deshpande',
        lessons: [
          { no: 'Stat 5', detail: 'Measures of Central Tendency & Dispersion — Mean, Median, Mode, Standard Deviation' },
          { no: 'Stat 7', detail: 'Correlation & Index Numbers — Karl Pearson, Spearman rank, Laspeyres index' },
          { no: 'Micro 4', detail: 'Production Function, Costs, and Revenue — short-run & long-run curves' },
          { no: 'Micro 6', detail: 'Market Equilibrium under Perfect Competition and Price Ceiling/Floor' },
        ],
      },
    ],
  },
  '11SC': {
    level: 'Senior Secondary',
    subjects: [
      {
        subject: 'English Core',
        teacher: 'Dr. Nandita Bose',
        lessons: [
          { no: 'Hornbill 5', detail: 'The Ailing Planet: The Green Movement’s Role — ecological awareness' },
          { no: 'Hornbill 7', detail: 'The Adventure — alternate history narrative and historical perspective' },
          { no: 'Snapshots 5', detail: 'Mother’s Day — dramatic dialogue, domestic roles, and satire' },
          { no: 'Writing', detail: 'Note-making, summarisation, speech writing, and debate composition' },
        ],
      },
      {
        subject: 'Physics',
        teacher: 'Dr. Vivek Nambiar',
        lessons: [
          { no: 'Ch. 6', detail: 'System of Particles & Rotational Motion — torque, angular momentum, moment of inertia' },
          { no: 'Ch. 8', detail: 'Mechanical Properties of Fluids — Pascal’s law, Bernoulli’s principle, viscosity' },
          { no: 'Ch. 11', detail: 'Thermodynamics — first & second laws, Carnot engine efficiency' },
          { no: 'Ch. 13–14', detail: 'Oscillations (SHM) and Mechanical Waves — standing waves and beats' },
        ],
      },
      {
        subject: 'Chemistry',
        teacher: 'Ms. Anjali Kulkarni',
        lessons: [
          { no: 'Unit 5', detail: 'Chemical Thermodynamics — enthalpy, Hess’s law, entropy, and Gibbs free energy' },
          { no: 'Unit 6', detail: 'Equilibrium — Le Chatelier’s principle, ionic equilibrium, pH & buffer solutions' },
          { no: 'Unit 8', detail: 'Organic Chemistry — IUPAC nomenclature, isomerism, inductive & resonance effects' },
          { no: 'Unit 9', detail: 'Hydrocarbons — alkanes, alkenes, alkynes, and aromatic electrophilic substitution' },
        ],
      },
      {
        subject: 'Mathematics',
        teacher: 'Mr. Devendra Malhotra',
        lessons: [
          { no: 'Ch. 6', detail: 'Permutations and Combinations — counting principle and binomial theorem' },
          { no: 'Ch. 9', detail: 'Straight Lines & Conic Sections — circle, parabola, ellipse, hyperbola' },
          { no: 'Ch. 12', detail: 'Limits and Derivatives — standard trigonometric & algebraic limits' },
          { no: 'Ch. 14', detail: 'Probability — events, axiomatic approach, and conditional theorems' },
        ],
      },
      {
        subject: 'Biology / Computer Science',
        teacher: 'Mr. Rohan Bhat',
        lessons: [
          { no: 'Bio 13', detail: 'Photosynthesis in Higher Plants — light reaction, Calvin cycle, C3 & C4 pathways' },
          { no: 'Bio 17', detail: 'Neural Control & Coordination — nerve impulse conduction and synapse' },
          { no: 'CS 7', detail: 'Python Lists, Tuples & Dictionaries — sorting, searching, and file handling' },
        ],
      },
    ],
  },
  '12A': {
    level: 'Senior Secondary',
    subjects: [
      {
        subject: 'English Core',
        teacher: 'Dr. Nandita Bose',
        lessons: [
          { no: 'Flamingo 6', detail: 'Poets and Pancakes — Gemini Studios memoir and subtle humour' },
          { no: 'Flamingo 8', detail: 'Going Places — adolescent fantasy vs reality' },
          { no: 'Vistas 6', detail: 'On the Face of It — empathy, disability, and overcoming alienation' },
          { no: 'Writing', detail: 'Formal invitation replies, job application with biodata, and report writing' },
        ],
      },
      {
        subject: 'History',
        teacher: 'Mr. Raghavendra Rao',
        lessons: [
          { no: 'Theme 9', detail: 'Colonialism and the Countryside — Permanent Settlement and Santhal rebellion' },
          { no: 'Theme 10', detail: 'Rebels and the Raj — 1857 uprising, leaders, and visual representations' },
          { no: 'Theme 11', detail: 'Mahatma Gandhi and the Nationalist Movement — Non-Cooperation to Quit India' },
          { no: 'Theme 12', detail: 'Framing the Constitution — Constituent Assembly debates on rights & language' },
        ],
      },
      {
        subject: 'Political Science',
        teacher: 'Ms. Farida Begum',
        lessons: [
          { no: 'Book 1-5', detail: 'Security in the Contemporary World & Environment and Natural Resources' },
          { no: 'Book 1-7', detail: 'Globalisation — political, economic, and cultural dimensions' },
          { no: 'Book 2-6', detail: 'Crisis of Democratic Order — 1975 Emergency and constitutional lessons' },
          { no: 'Book 2-8', detail: 'Recent Developments in Indian Politics — coalition era and regional aspirations' },
        ],
      },
      {
        subject: 'Economics',
        teacher: 'Ms. Sunita Deshpande',
        lessons: [
          { no: 'Macro 3', detail: 'Money and Banking — credit creation by commercial banks and RBI tools' },
          { no: 'Macro 4', detail: 'Determination of Income & Employment — AD/AS, investment multiplier' },
          { no: 'Macro 5', detail: 'Government Budget & Balance of Payments — fiscal deficit and exchange rates' },
          { no: 'IED 6', detail: 'Comparative Development Experiences of India, China, and Pakistan' },
        ],
      },
    ],
  },
  '12SC': {
    level: 'Senior Secondary',
    subjects: [
      {
        subject: 'English Core',
        teacher: 'Dr. Nandita Bose',
        lessons: [
          { no: 'Flamingo 6', detail: 'Poets and Pancakes — Gemini Studios memoir and subtle humour' },
          { no: 'Flamingo 8', detail: 'Going Places — adolescent fantasy vs reality' },
          { no: 'Vistas 6', detail: 'On the Face of It — empathy, disability, and overcoming alienation' },
          { no: 'Writing', detail: 'Formal invitation replies, job application with biodata, and report writing' },
        ],
      },
      {
        subject: 'Physics',
        teacher: 'Dr. Vivek Nambiar',
        lessons: [
          { no: 'Ch. 6–7', detail: 'Electromagnetic Induction & Alternating Current — Faraday’s laws, LCR circuit' },
          { no: 'Ch. 9–10', detail: 'Ray Optics & Wave Optics — lens maker formula, Young’s double slit interference' },
          { no: 'Ch. 11–12', detail: 'Dual Nature of Radiation & Matter; Atoms and Nuclei — photoelectric effect' },
          { no: 'Ch. 14', detail: 'Semiconductor Electronics — p-n junction diode, rectifiers, and energy bands' },
        ],
      },
      {
        subject: 'Chemistry',
        teacher: 'Ms. Anjali Kulkarni',
        lessons: [
          { no: 'Unit 3', detail: 'Electrochemistry — Nernst equation, Kohlrausch’s law, and fuel cells' },
          { no: 'Unit 4', detail: 'Chemical Kinetics — rate law, order of reaction, integrated rate equations' },
          { no: 'Unit 8', detail: 'Aldehydes, Ketones & Carboxylic Acids — nucleophilic addition & named reactions' },
          { no: 'Unit 10', detail: 'Biomolecules — carbohydrates, proteins, enzymes, and nucleic acids' },
        ],
      },
      {
        subject: 'Mathematics',
        teacher: 'Mr. Devendra Malhotra',
        lessons: [
          { no: 'Ch. 7', detail: 'Integrals — substitution, partial fractions, integration by parts, definite integrals' },
          { no: 'Ch. 9', detail: 'Differential Equations — variable separable, homogeneous, and linear equations' },
          { no: 'Ch. 10–11', detail: 'Vectors & 3D Geometry — dot/cross products and shortest distance between skew lines' },
          { no: 'Ch. 13', detail: 'Probability — Bayes’ theorem, random variables, and probability distribution' },
        ],
      },
      {
        subject: 'Biology / Computer Science',
        teacher: 'Mr. Rohan Bhat',
        lessons: [
          { no: 'Bio 6', detail: 'Molecular Basis of Inheritance — DNA replication, transcription, lac operon' },
          { no: 'Bio 11', detail: 'Biotechnology: Principles & Processes — recombinant DNA and PCR' },
          { no: 'CS 8', detail: 'SQL Joins & Python-MySQL Connectivity — parameterized queries and stack structures' },
        ],
      },
    ],
  },
};

export function getBuiltInClasses(): ClassItem[] {
  return Object.entries(RAW_SYLLABUS_BY_CLASS).map(([name, info]) => ({
    name,
    level: info.level,
    subjectCount: info.subjects.length,
    lessonCount: info.subjects.reduce((acc, s) => acc + s.lessons.length, 0),
  }));
}

export function getBuiltInClassSyllabus(className: string): ClassSyllabusResponse {
  const entry = RAW_SYLLABUS_BY_CLASS[className];
  if (!entry) {
    return {
      ok: false,
      notFound: true,
      error: `Syllabus tab for Class ${className} was not found.`,
      stats: { subjects: 0, lessons: 0 },
      subjects: [],
    };
  }
  const totalLessons = entry.subjects.reduce((acc, s) => acc + s.lessons.length, 0);
  return {
    ok: true,
    stats: {
      subjects: entry.subjects.length,
      lessons: totalLessons,
    },
    subjects: entry.subjects,
  };
}

export interface GlobalSearchHit {
  className: string;
  level: ClassItem['level'];
  subject: string;
  teacher?: string;
  lessonNo: string;
  detail: string;
}

export function searchAcrossAllClasses(query: string): GlobalSearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: GlobalSearchHit[] = [];

  for (const [className, info] of Object.entries(RAW_SYLLABUS_BY_CLASS)) {
    for (const subj of info.subjects) {
      const subjMatch = subj.subject.toLowerCase().includes(q);
      for (const lesson of subj.lessons) {
        if (
          subjMatch ||
          lesson.no.toLowerCase().includes(q) ||
          lesson.detail.toLowerCase().includes(q) ||
          `class ${className}`.toLowerCase().includes(q)
        ) {
          hits.push({
            className,
            level: info.level,
            subject: subj.subject,
            teacher: subj.teacher,
            lessonNo: lesson.no,
            detail: lesson.detail,
          });
        }
      }
    }
  }
  return hits;
}
