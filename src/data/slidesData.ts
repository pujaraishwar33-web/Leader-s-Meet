import { CountryCaseStudy, FlashcardItem, SlideData } from '../types/presentation';

export const IMAGE_ASSETS = {
  slide1Cartoon: import.meta.env.BASE_URL + 'assets/aistudio/image_d14c7a5d.png',
  slide1CoderPhoto: import.meta.env.BASE_URL + 'src/assets/images/hero_student_coder_1796047203857.jpg',
  slide2ClassroomLab: import.meta.env.BASE_URL + 'src/assets/images/slide2_classroom_vs_lab_1796047885817.jpg',
  slide3Cricket: import.meta.env.BASE_URL + 'src/assets/images/leadership_cricket_huddle_1796047204415.jpg',
  slide4FounderProto: import.meta.env.BASE_URL + 'src/assets/images/slide4_founder_prototype_1796047886081.jpg',
  slide5Office: import.meta.env.BASE_URL + 'src/assets/images/startup_founders_team_1796047204840.jpg',
  slide5LocalOwner: import.meta.env.BASE_URL + 'src/assets/images/slide5_local_product_startup_1796049207147.jpg',
  slide5TechTeam: import.meta.env.BASE_URL + 'src/assets/images/io_agentic_code_launch_1796048465406.jpg',
  slide5LocalProduct: import.meta.env.BASE_URL + 'src/assets/images/io_generative_media_studio_1796048466932.jpg',
  slide7Evidence: import.meta.env.BASE_URL + 'src/assets/images/slide7_evidence_investigation_1796047886444.jpg',
  slide8IkigaiHuman: import.meta.env.BASE_URL + 'src/assets/images/slide8_ikigai_human_moment_1796047887604.jpg',
  slide9FactoryVisit: import.meta.env.BASE_URL + 'src/assets/images/real_world_exposure_1796047205863.jpg',
  slide9Workflow: import.meta.env.BASE_URL + 'src/assets/images/io_student_workflow_1796048466201.jpg',
  slide9WearablesLab: import.meta.env.BASE_URL + 'src/assets/images/io_future_wearables_lab_1796048467741.jpg',
  slide10SketchIdea: import.meta.env.BASE_URL + 'src/assets/images/io_multimodal_creativity_1796048465320.jpg',
  slide10Prototype: import.meta.env.BASE_URL + 'src/assets/images/prototype_mvp_workspace_1796047206573.jpg',
  slide10StageOpening: import.meta.env.BASE_URL + 'src/assets/images/io_opening_stage_montage_1796048464201.jpg',
  slide11Multimodal: import.meta.env.BASE_URL + 'src/assets/images/slide11_multimodal_omni_1796049205074.jpg',
  slide12DigitalTrust: import.meta.env.BASE_URL + 'src/assets/images/slide12_digital_trust_c2pa_1796049206130.jpg',
  slide13NepalMarkets: import.meta.env.BASE_URL + 'src/assets/images/slide13_nepal_opportunities_1796049206692.jpg',
  slide13NepalStudents: import.meta.env.BASE_URL + 'src/assets/images/community_innovation_nepal_1796047206134.jpg',
  slide14CommunityAction: import.meta.env.BASE_URL + 'src/assets/images/slide14_community_challenge_1796049207032.jpg',
  slide16CaptainsTable: import.meta.env.BASE_URL + 'src/assets/images/slide13_captains_roundtable_1796047887775.jpg',
  slide17FutureHorizon: import.meta.env.BASE_URL + 'src/assets/images/slide15_future_innovators_1796047887946.jpg',
  eduUsa: import.meta.env.BASE_URL + 'src/assets/images/edu_usa_1796051393239.jpg',
  eduUk: import.meta.env.BASE_URL + 'src/assets/images/edu_uk_1796051394226.jpg',
  eduJapan: import.meta.env.BASE_URL + 'src/assets/images/edu_japan_1796051394923.jpg',
  eduEstonia: import.meta.env.BASE_URL + 'src/assets/images/edu_estonia_1796051394679.jpg',
  eduIndia: import.meta.env.BASE_URL + 'src/assets/images/edu_india_1796051394671.jpg',
  eduNepal: import.meta.env.BASE_URL + 'src/assets/images/edu_nepal_1796051395829.jpg',
  aiModalityText: import.meta.env.BASE_URL + 'src/assets/images/ai_modality_text_1796053261252.jpg',
  aiModalityImages: import.meta.env.BASE_URL + 'src/assets/images/ai_modality_images_1796053260711.jpg',
  aiModalityAudio: import.meta.env.BASE_URL + 'src/assets/images/ai_modality_audio_1796053260870.jpg',
  aiModalityVideo: import.meta.env.BASE_URL + 'src/assets/images/ai_modality_video_1796053262714.jpg',
  communityEducation: import.meta.env.BASE_URL + 'src/assets/images/community_education_nepal_1796053263741.jpg',
  communityAgriculture: import.meta.env.BASE_URL + 'src/assets/images/community_agriculture_nepal_1796053263023.jpg',
  slide5CricketDecide: import.meta.env.BASE_URL + 'src/assets/images/cricket_decide_field_1796054472655.jpg',
  slide5CricketSupport: import.meta.env.BASE_URL + 'src/assets/images/cricket_support_teammate_1796054474871.jpg',
  slide5CricketLead: import.meta.env.BASE_URL + 'src/assets/images/cricket_lead_team_1796054475194.jpg',
  captainsFindProblem: import.meta.env.BASE_URL + 'src/assets/images/captains_find_problem_1796055477309.jpg',
  captainsPresentImprove: import.meta.env.BASE_URL + 'src/assets/images/captains_present_improve_1796055477264.jpg',
  criticalWhy: import.meta.env.BASE_URL + 'src/assets/images/critical_why_observe_1796055870583.jpg',
  criticalWho: import.meta.env.BASE_URL + 'src/assets/images/critical_who_affected_1796055871967.jpg',
  entrepreneurshipIdea: import.meta.env.BASE_URL + 'src/assets/images/entrepreneurship_sketch_idea_1796055872442.jpg',
  trustSynthid: import.meta.env.BASE_URL + 'src/assets/images/trust_synthid_watermark_1796055873519.jpg',
  trustC2pa: import.meta.env.BASE_URL + 'src/assets/images/trust_c2pa_camera_1796055873575.jpg',
  nepalTourism: import.meta.env.BASE_URL + 'src/assets/images/nepal_eco_tourism_1796055873834.jpg',
  countryUsaAi: import.meta.env.BASE_URL + 'src/assets/images/country_usa_ai_studio_1796056359003.jpg',
  countryUkChip: import.meta.env.BASE_URL + 'src/assets/images/country_uk_chip_science_1796056359093.jpg',
  countryJapanRobotics: import.meta.env.BASE_URL + 'src/assets/images/country_japan_robotics_sensors_1796056359085.jpg',
};

export const COUNTRY_CASE_STUDIES: CountryCaseStudy[] = [
  {
    id: 'usa',
    country: 'United States',
    regionLabel: 'North America',
    focus: 'Startup ecosystems & experimentation',
    practice: 'University incubators let students test prototypes early.',
    lesson: 'Experimentation turns failure into fast learning.',
    schoolApplication: 'Weekly Student Idea Desk.',
    flagshipCompanies: 'OpenAI (ChatGPT) · Google · Apple · Microsoft',
    whatTheyMake: 'Frontier AI models (ChatGPT), global search, smartphones, and cloud platforms.',
    scaleHighlight:
      'OpenAI reaches 300M+ weekly ChatGPT users ($157B+ valuation); U.S. tech giants lead multi-trillion-dollar global ecosystems.',
    scaleMetric: '300M+ Weekly ChatGPT Users',
    coordinates: { x: 215, y: 155 },
    image: IMAGE_ASSETS.eduUsa,
    secondaryImage: IMAGE_ASSETS.countryUsaAi,
    sourceLabel: 'OpenAI & U.S. SBA',
    sourceUrl: 'https://openai.com',
  },
  {
    id: 'uk',
    country: 'United Kingdom',
    regionLabel: 'Europe',
    focus: 'Enterprise & deep science innovation',
    practice: 'Young Enterprise & university spinouts launch real ventures early.',
    lesson: 'Deep science and business skills solve global challenges.',
    schoolApplication: 'House-level social & STEM enterprise projects.',
    flagshipCompanies: 'Google DeepMind · ARM · Revolut',
    whatTheyMake: 'Nobel-winning AI science (AlphaFold), 99% of smartphone chip designs, and global fintech.',
    scaleHighlight:
      'ARM chip architectures power 99% of the world’s smartphones ($150B+ value); DeepMind mapped 200M+ proteins.',
    scaleMetric: '99% of Global Phone Chips',
    coordinates: { x: 455, y: 112 },
    image: IMAGE_ASSETS.eduUk,
    secondaryImage: IMAGE_ASSETS.countryUkChip,
    sourceLabel: 'DeepMind & ARM UK',
    sourceUrl: 'https://deepmind.google',
  },
  {
    id: 'japan',
    country: 'Japan',
    regionLabel: 'East Asia',
    focus: 'Kaizen & precision engineering',
    practice: 'Small daily improvements build extraordinary hardware & software quality.',
    lesson: 'Discipline compounds better than shortcuts.',
    schoolApplication: '10-minute event review after assemblies.',
    flagshipCompanies: 'Sony · Toyota · Nintendo',
    whatTheyMake: 'PlayStation & camera image sensors, hybrid vehicles, robotics, and iconic games.',
    scaleHighlight:
      'Toyota produces 10M+ vehicles yearly (~$250B+ cap); Sony supplies ~50% of the world’s smartphone camera sensors.',
    scaleMetric: '10M+ Vehicles/yr · ~50% Sensors',
    coordinates: { x: 832, y: 152 },
    image: IMAGE_ASSETS.eduJapan,
    secondaryImage: IMAGE_ASSETS.countryJapanRobotics,
    sourceLabel: 'Kaizen & Sony Global',
    sourceUrl: 'https://www.kaizen.com',
  },
  {
    id: 'estonia',
    country: 'Estonia',
    regionLabel: 'Northern Europe',
    focus: 'Digital-first public & startup nation',
    practice: 'Coding in schools and e-Estonia let tiny teams build global products.',
    lesson: 'Small countries can build billion-dollar global software.',
    schoolApplication: 'Digital club signups & student portals.',
    flagshipCompanies: 'Skype · Wise · Bolt',
    whatTheyMake: 'Global internet calling (Skype), low-fee cross-border money transfers (Wise), and mobility apps (Bolt).',
    scaleHighlight:
      'A country of just 1.3M people created 10+ billion-dollar "unicorns" — Europe’s highest startups per capita.',
    scaleMetric: '10+ Unicorns from 1.3M People',
    coordinates: { x: 535, y: 98 },
    image: IMAGE_ASSETS.eduEstonia,
    secondaryImage: IMAGE_ASSETS.slide5TechTeam,
    sourceLabel: 'e-Estonia Portal',
    sourceUrl: 'https://e-estonia.com',
  },
  {
    id: 'india',
    country: 'India',
    regionLabel: 'South Asia',
    focus: 'Student tinkering & digital public scale',
    practice: 'Atal Tinkering Labs and engineering colleges turn builders into founders.',
    lesson: 'Local engineers can scale products to a billion people.',
    schoolApplication: 'Monthly hardware & coding build afternoons.',
    flagshipCompanies: 'Zoho · Flipkart · UPI & Razorpay',
    whatTheyMake: 'Global cloud business software (Zoho), e-commerce logistics, and instant QR payments (UPI).',
    scaleHighlight:
      'India’s UPI processes 15B+ instant digital payments every month, alongside 110+ billion-dollar startups.',
    scaleMetric: '15B+ Monthly UPI Payments',
    coordinates: { x: 678, y: 192 },
    image: IMAGE_ASSETS.eduIndia,
    secondaryImage: IMAGE_ASSETS.slide5Office,
    sourceLabel: 'Atal Innovation & NPCI',
    sourceUrl: 'https://aim.gov.in',
  },
  {
    id: 'nepal',
    country: 'Nepal',
    regionLabel: 'Himalayas · Home',
    focus: 'Local fintech, AI talent & community startups',
    practice: 'Young Nepali founders modernize payments, AI engineering, farms, and travel.',
    lesson: 'We can build for Nepal — and reach global markets too.',
    schoolApplication: 'Solve one neighborhood challenge this month.',
    flagshipCompanies: 'eSewa & Fonepay · Fusemachines · Pathao Nepal',
    whatTheyMake: 'Digital wallets & QR payments, enterprise AI software & education, and daily delivery platforms.',
    scaleHighlight:
      'eSewa & Fonepay serve 10M+ users and 1M+ QR merchants; Nepali-founded Fusemachines reached NASDAQ in AI.',
    scaleMetric: '10M+ Wallet Users · NASDAQ AI',
    coordinates: { x: 702, y: 174 },
    image: IMAGE_ASSETS.eduNepal,
    secondaryImage: IMAGE_ASSETS.slide13NepalMarkets,
    sourceLabel: 'UNDP Nepal & Fonepay',
    sourceUrl: 'https://www.undp.org/nepal',
  },
];

export const FLASHCARDS_DATA: FlashcardItem[] = [
  {
    id: 'entrepreneurship',
    term: 'Entrepreneurship',
    hint: 'Creating value',
    answer: 'Creating value by solving problems.',
    image: IMAGE_ASSETS.slide5LocalOwner,
  },
  {
    id: 'startup',
    term: 'Startup',
    hint: 'Scalable new venture',
    answer: 'A new venture testing a solution that can grow.',
    image: IMAGE_ASSETS.slide5Office,
  },
  {
    id: 'mvp',
    term: 'MVP',
    hint: 'Minimum Viable Product',
    answer: 'The simplest usable version of a product.',
    image: IMAGE_ASSETS.slide10Prototype,
  },
  {
    id: 'critical-thinking',
    term: 'Critical Thinking',
    hint: 'Logic & evidence',
    answer: 'Evaluating information using logic and evidence.',
    image: IMAGE_ASSETS.slide7Evidence,
  },
  {
    id: 'ikigai',
    term: 'Ikigai',
    hint: 'Purpose & meaning',
    answer: 'A concept connected with purpose and meaningful living.',
    image: IMAGE_ASSETS.slide8IkigaiHuman,
  },
];

export const INITIAL_SLIDES: SlideData[] = [
  {
    id: 1,
    kicker: 'Opening Sequence',
    headline: 'Empowering Student Leaders',
    subheadline: 'From Ideas to Impact',
    closingPrompt: 'Entrepreneurship | Startups | Critical Thinking | AI | Leadership',
    layout: 'opening-animated',
    image: IMAGE_ASSETS.slide1Cartoon,
    imageAlt: 'Illustration of a student at a desk with a laptop, books, plant, AI chip, code brackets, and lightbulb',
    hasAmbientMusic: true,
    speakerNote: {
      explanation:
        'A 20-second developer-keynote style opening: terminal cursor, letter-by-letter typing of Ishwar Pujara, 2D student illustration reveal, role fade-in, and title arrival before transitioning smoothly to Slide 2.',
      script:
        'Good morning teachers, captains, vice-captains, STEAM club members, and student leaders. I am Ishwar Pujara from Grade 12 Computer Engineering. Do not wait until you graduate to change the world—we can start solving real problems today.',
      example:
        'Look at how much happens in 20 seconds on screen—every major idea starts with one quiet moment of curiosity.',
      question:
        'Before we begin, think for a second: what is one problem around our school that nobody has fixed yet?',
      transition:
        'Let us start by asking an honest question about our education today.',
    },
  },
  {
    id: 2,
    kicker: 'Welcome',
    headline: 'Welcome!',
    subheadline: "Leaders' Meet",
    closingPrompt: 'School Captains · Vice-Captains · Club Leaders · Teachers',
    layout: 'welcome-simple',
    speakerNote: {
      explanation:
        'A calm, spacious welcome slide greeting all school captains, vice-captains, club representatives, and teachers.',
      script:
        'Welcome everyone to today’s Leaders’ Meet! It is an honor to stand in front of our school captains, vice-captains, club leaders, and respected teachers.',
      example:
        'Pause for a warm smile and eye contact across the room before introducing Ikigai.',
      question:
        'How many of you are leading a house, team, or club for the first time this year?',
      transition:
        'Before we talk about projects or startups, let us start with a powerful Japanese idea called Ikigai.',
    },
  },
  {
    id: 3,
    kicker: 'Ikigai',
    headline: 'DISCOVER WHAT MAKES YOUR WORK MEANINGFUL.',
    subheadline: 'Love · Skill · Need · Value',
    layout: 'ikigai-diagram',
    image: IMAGE_ASSETS.slide8IkigaiHuman,
    imageAlt: 'Young Nepali student smiling while helping a younger learner on a tablet in a community library',
    galleryImages: [
      { src: IMAGE_ASSETS.slide1CoderPhoto, label: 'What You Love' },
      { src: IMAGE_ASSETS.slide4FounderProto, label: 'What You Build' },
      { src: IMAGE_ASSETS.slide8IkigaiHuman, label: 'What People Need' },
      { src: IMAGE_ASSETS.slide13NepalStudents, label: 'What Creates Value' },
    ],
    speakerNote: {
      explanation:
        'Animates the four Ikigai circles together alongside four animated images showing passion, skill, community need, and real-world value.',
      script:
        'Ikigai is a Japanese idea connected with purpose and meaningful living. It is not a guaranteed formula for instant success—it is a gentle compass. Notice where what you love, what you are good at, what your community needs, and what creates value overlap.',
      example:
        'A student who loves coding and wants to help younger learners builds a simple bilingual study app.',
      question:
        'Which of those four circles feels clearest for you right now?',
      transition:
        'Keeping our purpose in mind, let us ask an honest question about our education today.',
    },
  },
  {
    id: 4,
    kicker: 'Education & The Future',
    headline: 'ARE WE READY FOR THE REAL WORLD?',
    subheadline: 'Marks matter. Skills matter too.',
    closingPrompt: 'What can we actually create with what we learn?',
    layout: 'perspective-contrast',
    image: IMAGE_ASSETS.slide2ClassroomLab,
    imageAlt: 'Split photograph contrasting exam classroom memorization with hands-on student robotics and coding',
    video: {
      id: 'cs-first-hands-on',
      title: 'Students Building & Experimenting',
      sourceName: 'Google CS First',
      durationCue: '10-sec clip (0:05–0:15)',
      caption: 'Moving from textbook memorization to active creative building.',
      embedUrl: 'https://www.youtube-nocookie.com/embed/2p6TSvBt3hc?start=5&end=15&rel=0',
      backupUrl: 'https://www.youtube.com/watch?v=2p6TSvBt3hc&t=5s',
    },
    speakerNote: {
      explanation:
        'Contrasts traditional exam preparation with practical making, coding, and teamwork.',
      script:
        'Marks matter—they reflect hard work and discipline. Skills matter too—because outside school, problems do not come with answer keys. We need to ask: what can we actually create with what we learn?',
      example:
        'Turning physics circuits or Python basics into an automated plant-watering monitor for the school garden.',
      question:
        'Which practical skill outside your textbooks has helped you most as a student leader?',
      transition:
        'To build real-world skills, we have to step outside our classrooms and see how work actually happens.',
    },
  },
  {
    id: 5,
    kicker: 'Real-World Exposure',
    headline: 'LEARN BEYOND THE CLASSROOM.',
    subheadline: 'Labs · Workshops · Startups · Local Businesses',
    layout: 'real-world-exposure',
    galleryImages: [
      { src: IMAGE_ASSETS.slide9FactoryVisit, label: 'Workshops & Labs' },
      { src: IMAGE_ASSETS.slide9Workflow, label: 'Team Planning' },
      { src: IMAGE_ASSETS.slide9WearablesLab, label: 'Innovation Centers' },
    ],
    video: {
      id: 'cs-first-exposure',
      title: 'Students Exploring Technology & Workplaces',
      sourceName: 'Google for Education',
      durationCue: '10-sec clip (0:10–0:20)',
      caption: 'Stepping into real engineering and creative environments.',
      embedUrl: 'https://www.youtube-nocookie.com/embed/vRvqE62zmy8?start=10&end=20&rel=0',
      backupUrl: 'https://www.youtube.com/watch?v=vRvqE62zmy8&t=10s',
    },
    speakerNote: {
      explanation:
        'Showcases real workplaces—engineering workshops, team planning tables, and modern innovation labs—plus a 10-second student exposure clip.',
      script:
        'One hour visiting a real workshop, factory, startup office, or neighborhood business teaches things no textbook explains. Observe how professionals solve delays, talk to customers, and organize teamwork.',
      example:
        'Organize a club visit to a local tech studio or agricultural cooperative and interview three people working there.',
      question:
        'Which workplace in our community could your club visit this semester?',
      transition:
        'Stepping beyond our own classrooms also means learning how schools and young builders thrive around the world.',
    },
  },
  {
    id: 6,
    kicker: 'Global Innovation',
    headline: 'WHAT COUNTRIES BUILD. HOW BIG THEY GROW.',
    subheadline: 'From OpenAI & DeepMind to Skype, UPI, and Nepal’s rising startups.',
    layout: 'world-map',
    video: {
      id: 'kaizen-japan',
      title: 'Kaizen: Continuous Improvement',
      sourceName: 'Kaizen Overview',
      durationCue: '10-sec clip (0:12–0:22)',
      caption: 'Japan’s Kaizen mindset: small daily improvements compounding over time.',
      embedUrl: 'https://www.youtube-nocookie.com/embed/AEGYz6vwnmA?start=12&end=22&rel=0',
      backupUrl: 'https://www.youtube.com/watch?v=AEGYz6vwnmA&t=12s',
    },
    speakerNote: {
      explanation:
        'Interactive global innovation gallery linking six countries’ learning habits to what flagship companies they built (like OpenAI, DeepMind, Sony, Wise, Zoho, and eSewa/Fusemachines) and their real global scale.',
      script:
        'Look at what happens when education turns into real building: the United States fostered OpenAI—reaching over 300 million weekly ChatGPT users—alongside Google and Apple. The UK gave us DeepMind and ARM, whose chip designs run 99% of smartphones. Japan’s Kaizen built Sony and Toyota. Tiny Estonia, with just 1.3 million people, created over 10 billion-dollar companies like Skype and Wise. India scaled UPI to 15 billion monthly transactions alongside 110+ unicorns. And right here in Nepal, eSewa and Fonepay serve over 10 million users while Nepali-founded Fusemachines reached NASDAQ in AI!',
      example:
        'Notice Estonia: population smaller than Kathmandu Valley, yet 10+ global billion-dollar tech companies started there.',
      question:
        'If a small nation like Estonia can build Skype and Wise, what global problem could Nepali students solve next?',
      transition:
        'And across every one of those countries, one truth stands out: entrepreneurship and startups are the backbone of the national economy.',
      sources: [
        { label: 'U.S. Small Business Administration', url: 'https://www.sba.gov' },
        { label: 'Young Enterprise UK', url: 'https://www.young-enterprise.org.uk' },
        { label: 'Kaizen Institute', url: 'https://www.kaizen.com' },
        { label: 'e-Estonia Official Portal', url: 'https://e-estonia.com' },
        { label: 'Atal Innovation Mission (NITI Aayog)', url: 'https://aim.gov.in' },
        { label: 'UNDP Nepal & World Bank NEHEP', url: 'https://www.undp.org/nepal' },
      ],
    },
  },
  {
    id: 7,
    kicker: 'National Economy',
    headline: 'Entrepreneurship & Startup Ecosystem',
    subheadline: 'Backbone of National Economy',
    closingPrompt: 'Jobs · Innovation · Exports · Self-Reliance',
    layout: 'ecosystem-backbone',
    points: ['Jobs & Careers', 'New Innovation', 'Global Exports', 'National Growth'],
    image: IMAGE_ASSETS.slide5Office,
    imageAlt: 'Startup founders building teams, jobs, and digital products for economic growth',
    galleryImages: [
      { src: IMAGE_ASSETS.slide5Office, label: 'Jobs & Careers' },
      { src: IMAGE_ASSETS.countryUsaAi, label: 'New Innovation' },
      { src: IMAGE_ASSETS.slide5LocalProduct, label: 'Global Exports' },
      { src: IMAGE_ASSETS.slide13NepalMarkets, label: 'National Growth' },
    ],
    speakerNote: {
      explanation:
        'Big animated keynote statement connecting global startup ecosystems to why entrepreneurship is the backbone of every modern national economy.',
      script:
        'Look at the pattern across every country we just saw—from OpenAI in the US to eSewa in Nepal. Entrepreneurship and a strong startup ecosystem are the true backbone of a national economy. Startups create skilled jobs for youth, turn local ideas into new innovation, bring global export revenue home, and build lasting national self-reliance.',
      example:
        'When young builders launch software or local products, one startup creates dozens of careers, suppliers, and digital services around it.',
      question:
        'Why do countries with strong startup ecosystems grow faster than countries that only import technology?',
      transition:
        'To build that kind of ecosystem, every founder needs one core skill first: critical thinking.',
    },
  },
  {
    id: 8,
    kicker: 'Critical Thinking',
    headline: 'QUESTION EVERYTHING. INVESTIGATE DEEPLY.',
    subheadline: 'Evidence before assumptions.',
    layout: 'critical-thinking',
    points: [
      'WHY?',
      'WHO IS AFFECTED?',
      'WHAT IS THE EVIDENCE?',
      'WHAT CAN WE CHANGE?',
    ],
    image: IMAGE_ASSETS.criticalWhy,
    imageAlt: 'Students observing a school problem and jotting root-cause notes',
    galleryImages: [
      { src: IMAGE_ASSETS.criticalWhy, label: 'WHY?' },
      { src: IMAGE_ASSETS.criticalWho, label: 'WHO IS AFFECTED?' },
      { src: IMAGE_ASSETS.slide7Evidence, label: 'WHAT IS THE EVIDENCE?' },
      { src: IMAGE_ASSETS.captainsPresentImprove, label: 'WHAT CAN WE CHANGE?' },
    ],
    video: {
      id: 'ted-ed-critical',
      title: '5 Tips to Improve Critical Thinking',
      sourceName: 'TED-Ed · Samantha Agoos',
      durationCue: '10-sec clip (0:15–0:25)',
      caption: 'Evaluating information carefully with evidence rather than guessing.',
      embedUrl: 'https://www.youtube-nocookie.com/embed/dItUGF8GdTw?start=15&end=25&rel=0',
      backupUrl: 'https://www.youtube.com/watch?v=dItUGF8GdTw&t=15s',
    },
    speakerNote: {
      explanation:
        'Progressively reveals four essential investigation questions alongside documentary research photography.',
      script:
        'Before jumping into building anything, good thinkers pause and investigate. Ask: Why does this happen? Who is affected daily? What evidence do we actually have? And what can we realistically change?',
      example:
        'Testing school drinking water quality or surveying attendance patterns before proposing a new rule.',
      question:
        'When a problem happens in your club, do you ask "Why?" enough times to find the real root cause?',
      transition:
        'Thinking critically helps us spot real needs—and that is exactly how every startup begins.',
    },
  },
  {
    id: 9,
    kicker: 'Entrepreneurship',
    headline: 'EVERY GREAT STARTUP BEGINS WITH A PROBLEM.',
    subheadline: 'Problem → Idea → Solution',
    layout: 'entrepreneurship-pipeline',
    points: ['Problem', 'Idea', 'Solution'],
    image: IMAGE_ASSETS.captainsFindProblem,
    imageAlt: 'School captains spotting a campus water station problem before designing a solution',
    galleryImages: [
      { src: IMAGE_ASSETS.captainsFindProblem, label: 'Problem' },
      { src: IMAGE_ASSETS.entrepreneurshipIdea, label: 'Idea' },
      { src: IMAGE_ASSETS.slide4FounderProto, label: 'Solution' },
    ],
    video: {
      id: 'sprouts-design-thinking',
      title: 'Building a Real Solution',
      sourceName: 'Sprouts · Design Thinking',
      durationCue: '10-sec clip (0:30–0:40)',
      caption: 'Turning a human problem into a sketched and tested prototype.',
      embedUrl: 'https://www.youtube-nocookie.com/embed/fbbbc2qb_vc?start=30&end=40&rel=0',
      backupUrl: 'https://www.youtube.com/watch?v=fbbbc2qb_vc&t=30s',
    },
    speakerNote: {
      explanation:
        'Shows entrepreneurship simply as observing a real problem, sketching a solution, and building an initial prototype—no big money needed to start.',
      script:
        'You do not need lakhs of rupees to think like an entrepreneur. Every great startup begins when someone spots an everyday problem, sketches a practical idea, and builds an early solution.',
      example:
        'Seeing younger students struggle to organize revision notes and building a shared digital study index.',
      question:
        'What is one small problem in our school that students complain about every week?',
      transition:
        'Once small ideas solve real needs, they create much wider value—let us see why startups matter.',
    },
  },
  {
    id: 10,
    kicker: 'Why Startups Matter',
    headline: 'SMALL IDEAS. BIG IMPACT.',
    subheadline: 'Innovation | Jobs | Value | Opportunity',
    layout: 'startups-impact',
    points: ['Innovation', 'Jobs', 'Value', 'Opportunity'],
    galleryImages: [
      { src: IMAGE_ASSETS.slide5Office, label: 'Startup Office' },
      { src: IMAGE_ASSETS.slide5LocalOwner, label: 'Young Business Owner' },
      { src: IMAGE_ASSETS.slide5TechTeam, label: 'Technology Team' },
      { src: IMAGE_ASSETS.slide5LocalProduct, label: 'Local Product' },
    ],
    video: {
      id: 'cameron-herold-ted',
      title: "Let's Raise Kids to Be Entrepreneurs",
      sourceName: 'TEDxEdmonton · Cameron Herold',
      durationCue: '10-sec clip (0:45–0:55)',
      caption: 'Why young people building ventures create lasting community value.',
      embedUrl: 'https://www.youtube-nocookie.com/embed/BdW_vxGNPhY?start=45&end=55&rel=0',
      backupUrl: 'https://www.youtube.com/watch?v=BdW_vxGNPhY&t=45s',
    },
    speakerNote: {
      explanation:
        'Combines four distinct real-world scenes—startup studio, young business owner, tech builders, and local craft product—to show how startups create jobs and opportunity.',
      script:
        'Startups are not distant Silicon Valley headlines. Whether it is a tech team writing software or a young founder packaging local organic tea, small ideas create real innovation, local jobs, genuine value, and new opportunities.',
      example:
        'A student helping neighborhood artisans sell handmade crafts online turns a local skill into steady income.',
      question:
        'Which local product or skill near our town deserves wider recognition?',
      transition:
        'Now let us trace the exact six stages from noticing a problem to building your first prototype.',
    },
  },
  {
    id: 11,
    kicker: 'Build a Startup',
    headline: 'FROM ZERO TO YOUR FIRST PROTOTYPE.',
    subheadline: 'Problem → Research → Idea → Prototype → Test → Improve',
    layout: 'startup-timeline-6',
    points: ['Problem', 'Research', 'Idea', 'Prototype', 'Test', 'Improve'],
    galleryImages: [
      { src: IMAGE_ASSETS.slide7Evidence, label: 'Problem' },
      { src: IMAGE_ASSETS.slide9Workflow, label: 'Research' },
      { src: IMAGE_ASSETS.slide10SketchIdea, label: 'Idea' },
      { src: IMAGE_ASSETS.slide10Prototype, label: 'Prototype' },
      { src: IMAGE_ASSETS.slide4FounderProto, label: 'Test' },
      { src: IMAGE_ASSETS.slide5Office, label: 'Improve' },
    ],
    video: {
      id: 'yc-mvp',
      title: 'How to Plan an MVP',
      sourceName: 'Y Combinator · Michael Seibel',
      durationCue: '10-sec clip (0:20–0:30)',
      caption: 'Why launching a small, testable Minimum Viable Product beats waiting for perfection.',
      embedUrl: 'https://www.youtube-nocookie.com/embed/1hHMwLxN6EM?start=20&end=30&rel=0',
      backupUrl: 'https://www.youtube.com/watch?v=1hHMwLxN6EM&t=20s',
    },
    speakerNote: {
      explanation:
        'Six-stage animated timeline with six distinct images. Explains MVP (Minimum Viable Product) clearly in speaker notes.',
      script:
        'You do not go from zero to a giant company overnight. You move through six honest stages: spot the problem, research users, shape an idea, build an MVP—your simplest usable version—test it with real people, and improve.',
      example:
        'For a school lost-and-found board, your MVP is a clean one-page web form tested on Friday—not a six-month app.',
      question:
        'What is the simplest version of an idea you could test in just one weekend?',
      transition:
        'And today, multimodal AI is making that prototyping journey faster and more creative than ever.',
    },
  },
  {
    id: 12,
    kicker: 'Multimodal AI',
    headline: 'AI IS CHANGING WHAT WE CAN CREATE.',
    subheadline: 'Text | Images | Audio | Video | Spatial',
    layout: 'ai-multimodal',
    points: ['Text', 'Images', 'Audio', 'Video', 'Spatial'],
    image: IMAGE_ASSETS.aiModalityText,
    imageAlt: 'Student workstation showing bilingual text synthesis, structured notes, and Python code',
    galleryImages: [
      { src: IMAGE_ASSETS.aiModalityText, label: 'Text' },
      { src: IMAGE_ASSETS.aiModalityImages, label: 'Images' },
      { src: IMAGE_ASSETS.aiModalityAudio, label: 'Audio' },
      { src: IMAGE_ASSETS.aiModalityVideo, label: 'Video' },
      { src: IMAGE_ASSETS.slide11Multimodal, label: 'Spatial' },
    ],
    video: {
      id: 'project-astra-vision',
      title: 'Multimodal AI & Understanding the World',
      sourceName: 'Google DeepMind · Project Astra',
      durationCue: '10-sec clip (0:20–0:30)',
      caption: 'Connecting sight, sound, physics, and scientific reasoning in real time.',
      embedUrl: 'https://www.youtube-nocookie.com/embed/XEzRZ35urlk?start=20&end=30&rel=0',
      backupUrl: 'https://www.youtube.com/watch?v=XEzRZ35urlk&t=20s',
    },
    speakerNote: {
      explanation:
        'Inspired by the Google I/O Gemini Omni segment: connects multimodal AI (text, images, audio, video, spatial understanding, physics, and protein folding like AlphaFold) to new creative possibilities for students.',
      script:
        'Modern AI is no longer just a text box—it is multimodal. Systems can reason across text, images, audio, video, spatial scenes, physics, and even scientific protein structures. For students, this means turning curiosity into prototypes faster than any generation before us.',
      example:
        'A biology or computer engineering student can use multimodal tools to visualize complex concepts, translate study guides, or build accessible audio helpers.',
      question:
        'How could combining text, voice, and images help students learn faster in our school?',
      transition:
        'Yet as AI makes creating media effortless, one question becomes critical: how do we know what is real?',
    },
  },
  {
    id: 13,
    kicker: 'Digital Trust',
    headline: 'CREATE WITH AI. THINK BEFORE YOU TRUST.',
    subheadline: 'Not everything we see online is real.',
    layout: 'digital-trust',
    points: ['SynthID · Imperceptible AI Watermark', 'C2PA · Verified Content Credentials'],
    image: IMAGE_ASSETS.slide12DigitalTrust,
    imageAlt: 'Split demonstration comparing AI-generated imagery with SynthID watermarking against verified C2PA camera Content Credentials',
    galleryImages: [
      { src: IMAGE_ASSETS.slide12DigitalTrust, label: 'both' },
      { src: IMAGE_ASSETS.trustSynthid, label: 'synthid' },
      { src: IMAGE_ASSETS.trustC2pa, label: 'c2pa' },
    ],
    speakerNote: {
      explanation:
        'Explains the real technical distinction between SynthID (imperceptible watermarking embedded directly inside AI-generated pixels/audio/text) and C2PA Content Credentials (open cryptographic provenance manifest recording capture & edit history).',
      script:
        'Creating with AI is powerful, but critical thinking matters more than ever online. Two tools help verify digital trust: Google DeepMind’s SynthID embeds an invisible watermark directly inside AI pixels or audio—surviving screenshots and compression. Meanwhile, C2PA Content Credentials act like a cryptographic passport attached by cameras and editors showing who captured or edited a file. Remember: not everything we see online is real.',
      example:
        'Before sharing a viral photo or news clip in a school group chat, check its original source and verification credentials.',
      question:
        'Why might a screenshot strip metadata, and why do we still need human critical thinking?',
      transition:
        'Now let us bring all of these tools and ideas right back home to Nepal.',
      sources: [
        { label: 'Google DeepMind SynthID', url: 'https://deepmind.google/technologies/synthid/' },
        { label: 'C2PA Open Specification', url: 'https://c2pa.org' },
      ],
    },
  },
  {
    id: 14,
    kicker: 'Build for Nepal',
    headline: 'OUR BIGGEST OPPORTUNITIES ARE AROUND US.',
    subheadline: 'Find a problem. Build a solution. Create value.',
    layout: 'nepal-opportunities',
    points: ['Agriculture', 'Tourism', 'Local Business', 'Education', 'Technology', 'Community'],
    image: IMAGE_ASSETS.communityAgriculture,
    imageAlt: 'Nepali students testing soil-moisture sensors beside terraced crops',
    secondaryImage: IMAGE_ASSETS.slide13NepalStudents,
    secondaryImageAlt: 'Nepali students collaborating outdoors with laptops and agricultural produce samples',
    galleryImages: [
      { src: IMAGE_ASSETS.communityAgriculture, label: 'Agriculture' },
      { src: IMAGE_ASSETS.nepalTourism, label: 'Tourism' },
      { src: IMAGE_ASSETS.slide13NepalMarkets, label: 'Local Business' },
      { src: IMAGE_ASSETS.communityEducation, label: 'Education' },
      { src: IMAGE_ASSETS.slide13NepalStudents, label: 'Technology' },
      { src: IMAGE_ASSETS.slide14CommunityAction, label: 'Community' },
    ],
    video: {
      id: 'nepal-tedx-youth',
      title: 'Building Opportunities in Nepal',
      sourceName: 'TEDxSoftwarica · Amigo Khadka',
      durationCue: '10-sec clip (0:30–0:40)',
      caption: 'Why Nepal’s young builders have huge opportunities solving local challenges.',
      embedUrl: 'https://www.youtube-nocookie.com/embed/F3r8kZ9QeOM?start=30&end=40&rel=0',
      backupUrl: 'https://www.youtube.com/watch?v=F3r8kZ9QeOM&t=30s',
    },
    speakerNote: {
      explanation:
        'Highlights Nepal’s real-world opportunities across agriculture, tourism, local commerce, education, technology, and community services.',
      script:
        'You do not have to leave Nepal to find meaningful problems worth solving. Look at our terraced farms, eco-tourism trails, neighborhood shops using QR payments, and local classrooms. Find a problem, build a solution, and create lasting value right here.',
      example:
        'Connecting rural vegetable growers directly to local hostels or helping community homestays manage bookings cleanly.',
      question:
        'Which sector in Nepal—agriculture, tourism, education, or local business—excites you most?',
      transition:
        'Now let us see how real teams turn local opportunities into action.',
    },
  },
  {
    id: 15,
    kicker: 'Teamwork & Leadership',
    headline: 'NO LEADER BUILDS ALONE.',
    subheadline: 'Vision · Builder · Communicator · Organizer',
    layout: 'team-leadership',
    points: ['Vision', 'Builder', 'Communicator', 'Organizer'],
    image: IMAGE_ASSETS.slide16CaptainsTable,
    imageAlt: 'Student leaders planning together around a table with notebooks and laptops',
    galleryImages: [
      { src: IMAGE_ASSETS.slide16CaptainsTable, label: 'Vision' },
      { src: IMAGE_ASSETS.slide1CoderPhoto, label: 'Builder' },
      { src: IMAGE_ASSETS.slide8IkigaiHuman, label: 'Communicator' },
      { src: IMAGE_ASSETS.slide9Workflow, label: 'Organizer' },
    ],
    speakerNote: {
      explanation:
        'Replaces siloed leadership with four complementary team roles that school captains and clubs need to ship real projects.',
      script:
        'No great startup or school initiative is built by one person doing everything alone. Great teams combine four roles: a Visionary who keeps the goal clear, a Builder who prototypes and codes, a Communicator who listens to users and shares the story, and an Organizer who keeps deadlines on track.',
      example:
        'Pair a STEAM club coder, an eloquent speaker, and a detail-oriented house vice-captain into one three-person squad.',
      question:
        'Which of those four roles comes most naturally to you, and who do you need on your team?',
      transition:
        'With your team roles clear, it is your turn to step into the builder’s seat.',
    },
  },
  {
    id: 16,
    kicker: 'Live Captain Challenge',
    headline: 'WHAT WOULD YOU CHANGE IN YOUR COMMUNITY?',
    subheadline: 'Pick one area. Propose one practical solution.',
    layout: 'community-activity',
    points: ['Education', 'Agriculture', 'Environment', 'Business', 'Technology'],
    image: IMAGE_ASSETS.communityEducation,
    imageAlt: 'Nepali high school student leaders organizing a bright school peer-tutoring and shared digital library',
    galleryImages: [
      { src: IMAGE_ASSETS.communityEducation, label: 'Education' },
      { src: IMAGE_ASSETS.communityAgriculture, label: 'Agriculture' },
      { src: IMAGE_ASSETS.slide14CommunityAction, label: 'Environment' },
      { src: IMAGE_ASSETS.slide13NepalMarkets, label: 'Business' },
      { src: IMAGE_ASSETS.slide9WearablesLab, label: 'Technology' },
    ],
    speakerNote: {
      explanation:
        'Interactive audience participation slide where captains choose one of five sectors and pitch a 20-second practical fix.',
      script:
        'Let us pause and hear from you. Pick one of these five areas—Education, Agriculture, Environment, Business, or Technology. Turn to the captain beside you for 60 seconds: name one real problem around our school or community, and propose one practical fix.',
      example:
        'Environment: setting up house-level refill stations and sorting bins for plastic, paper, and metal during sports week.',
      question:
        'Who is ready to share one community problem and one practical fix right now?',
      transition:
        'Great ideas! Let us test our shared vocabulary with a quick interactive flashcard challenge.',
    },
  },
  {
    id: 17,
    kicker: 'Interactive Flashcards',
    headline: "LET'S TEST OUR THINKING.",
    subheadline: 'Discuss each concept first—then click to flip.',
    layout: 'flashcard-challenge',
    speakerNote: {
      explanation:
        'Interactive click-to-reveal flashcard challenge covering Entrepreneurship, Startup, MVP, Critical Thinking, and Ikigai.',
      script:
        'Before we wrap up, let us check five core ideas together. Call out what each word means in simple language before I tap the card to reveal the answer!',
      example:
        'Ask a STEAM club member to give a 1-sentence example of an MVP before flipping Card 3.',
      question:
        'Who can explain Critical Thinking without looking at the card?',
      transition:
        'You understand the concepts—now what is our responsibility as school captains?',
    },
  },
  {
    id: 18,
    kicker: 'Captains in Action',
    headline: 'BE THE LEADER WHO CREATES MORE LEADERS.',
    subheadline: 'Think. Build. Collaborate. Empower.',
    layout: 'captains-four-week',
    points: ['Think', 'Build', 'Collaborate', 'Empower'],
    secondaryPoints: [
      'Find a problem',
      'Build a team',
      'Create a prototype',
      'Present and improve',
    ],
    image: IMAGE_ASSETS.captainsFindProblem,
    imageAlt: 'School captains inspecting a campus water refill station to spot a real problem',
    galleryImages: [
      { src: IMAGE_ASSETS.captainsFindProblem, label: 'Find a problem' },
      { src: IMAGE_ASSETS.slide16CaptainsTable, label: 'Build a team' },
      { src: IMAGE_ASSETS.slide10Prototype, label: 'Create a prototype' },
      { src: IMAGE_ASSETS.captainsPresentImprove, label: 'Present and improve' },
    ],
    speakerNote: {
      explanation:
        'Combines captains’ core responsibility with a concrete four-step action challenge they can start immediately.',
      script:
        'Leadership means creating space for others to think, build, collaborate, and feel empowered. Starting today, let every club follow four clear steps: Find a problem, Build a team, Create a prototype, and Present and improve.',
      example:
        'Bringing one problem, one team, and one testable prototype to next month’s captains’ meeting.',
      question:
        'Who commits to taking the first step—finding one real problem with their club this week?',
      transition:
        'Let us end with one shared conviction we can carry out of this hall today.',
    },
  },
  {
    id: 19,
    kicker: 'Closing Keynote',
    headline: 'Thank You!',
    subheadline: "Let's Make & Build Together.",
    closingPrompt: 'Ishwar Pujara · Grade 12 – Computer Engineering',
    layout: 'closing-finale',
    hasAmbientMusic: true,
    speakerNote: {
      explanation:
        'Simple pure-white closing slide with an animated waving hand farewell and interlocking builder blocks representing making and building together.',
      script:
        'Thank you so much for listening, captains and teachers! Let us take our ideas out of this room and make and build together—starting today.',
      example:
        'Wave warmly, smile, and invite captains to connect after the session to begin Step 1.',
      question:
        'What is the first small thing we will make together this week?',
      transition:
        'End of presentation — open the floor for questions and collaboration.',
    },
  },
];
