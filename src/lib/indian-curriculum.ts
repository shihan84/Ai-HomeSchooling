// Indian Education System Curriculum Data

export interface SubjectData {
  name: string;
  description: string;
  subjectCode?: string;
  isCore: boolean;
  topics: TopicData[];
}

export interface TopicData {
  name: string;
  description: string;
  difficulty: number;
}

export const INDIAN_SUBJECTS: Record<string, SubjectData[]> = {
  // Primary Classes (1-5)
  '1': [
    {
      name: 'English',
      description: 'English language and literature',
      subjectCode: 'ENG001',
      isCore: true,
      topics: [
        { name: 'Alphabet and Phonics', description: 'Learning English alphabet and basic sounds', difficulty: 1 },
        { name: 'Basic Vocabulary', description: 'Common English words and their meanings', difficulty: 1 },
        { name: 'Simple Sentences', description: 'Forming basic sentences in English', difficulty: 2 },
        { name: 'Reading Comprehension', description: 'Understanding simple stories and texts', difficulty: 2 },
        { name: 'Creative Writing', description: 'Writing short paragraphs and stories', difficulty: 3 },
      ]
    },
    {
      name: 'Hindi',
      description: 'Hindi language and literature',
      subjectCode: 'HIN001',
      isCore: true,
      topics: [
        { name: 'वर्णमाला और ध्वनियाँ', description: 'Hindi alphabet and basic sounds', difficulty: 1 },
        { name: 'बुनियादी शब्दावली', description: 'Basic Hindi vocabulary', difficulty: 1 },
        { name: 'सरल वाक्य', description: 'Forming simple sentences in Hindi', difficulty: 2 },
        { name: 'पढ़ने की समझ', description: 'Reading comprehension in Hindi', difficulty: 2 },
      ]
    },
    {
      name: 'Mathematics',
      description: 'Basic mathematical concepts',
      subjectCode: 'MATH001',
      isCore: true,
      topics: [
        { name: 'Numbers and Counting', description: 'Learning numbers 1-100', difficulty: 1 },
        { name: 'Addition and Subtraction', description: 'Basic arithmetic operations', difficulty: 2 },
        { name: 'Shapes and Patterns', description: 'Geometric shapes and patterns', difficulty: 1 },
        { name: 'Measurement', description: 'Basic concepts of length, weight, and time', difficulty: 2 },
      ]
    },
    {
      name: 'Environmental Studies',
      description: 'Study of environment and surroundings',
      subjectCode: 'EVS001',
      isCore: true,
      topics: [
        { name: 'My Family', description: 'Understanding family relationships', difficulty: 1 },
        { name: 'My School', description: 'School environment and community', difficulty: 1 },
        { name: 'Plants and Animals', description: 'Basic knowledge of flora and fauna', difficulty: 2 },
        { name: 'Seasons and Weather', description: 'Understanding different seasons', difficulty: 2 },
      ]
    }
  ],
  '2': [
    {
      name: 'English',
      description: 'English language and literature',
      subjectCode: 'ENG002',
      isCore: true,
      topics: [
        { name: 'Advanced Vocabulary', description: 'Building English vocabulary', difficulty: 2 },
        { name: 'Grammar Basics', description: 'Parts of speech and basic grammar', difficulty: 2 },
        { name: 'Reading Skills', description: 'Improved reading comprehension', difficulty: 2 },
        { name: 'Story Writing', description: 'Writing short stories and paragraphs', difficulty: 3 },
      ]
    },
    {
      name: 'Hindi',
      description: 'Hindi language and literature',
      subjectCode: 'HIN002',
      isCore: true,
      topics: [
        { name: 'विस्तृत शब्दावली', description: 'Advanced Hindi vocabulary', difficulty: 2 },
        { name: 'व्याकरण की मूल बातें', description: 'Basic Hindi grammar', difficulty: 2 },
        { name: 'पढ़ने के कौशल', description: 'Reading skills in Hindi', difficulty: 2 },
        { name: 'कहानी लेखन', description: 'Story writing in Hindi', difficulty: 3 },
      ]
    },
    {
      name: 'Mathematics',
      description: 'Mathematical concepts and operations',
      subjectCode: 'MATH002',
      isCore: true,
      topics: [
        { name: 'Number Operations', description: 'Advanced addition and subtraction', difficulty: 2 },
        { name: 'Introduction to Multiplication', description: 'Basic multiplication concepts', difficulty: 2 },
        { name: 'Geometry Basics', description: '2D and 3D shapes', difficulty: 2 },
        { name: 'Time and Money', description: 'Telling time and basic money concepts', difficulty: 2 },
      ]
    },
    {
      name: 'Environmental Studies',
      description: 'Environmental science and social studies',
      subjectCode: 'EVS002',
      isCore: true,
      topics: [
        { name: 'Our Neighbourhood', description: 'Community and neighborhood', difficulty: 2 },
        { name: 'Water and Air', description: 'Importance of water and air', difficulty: 2 },
        { name: 'Food and Health', description: 'Nutrition and health basics', difficulty: 2 },
        { name: 'Transport and Communication', description: 'Different modes of transport', difficulty: 2 },
      ]
    }
  ],
  '3': [
    {
      name: 'English',
      description: 'English language and literature',
      subjectCode: 'ENG003',
      isCore: true,
      topics: [
        { name: 'Reading Comprehension', description: 'Understanding texts and passages', difficulty: 3 },
        { name: 'Grammar and Composition', description: 'Advanced grammar and writing', difficulty: 3 },
        { name: 'Poetry and Prose', description: 'Literature appreciation', difficulty: 3 },
        { name: 'Creative Writing', description: 'Writing essays and stories', difficulty: 3 },
      ]
    },
    {
      name: 'Hindi',
      description: 'Hindi language and literature',
      subjectCode: 'HIN003',
      isCore: true,
      topics: [
        { name: 'पढ़ने की समझ', description: 'Reading comprehension in Hindi', difficulty: 3 },
        { name: 'व्याकरण और रचना', description: 'Hindi grammar and composition', difficulty: 3 },
        { name: 'कविता और गद्य', description: 'Hindi literature', difficulty: 3 },
        { name: 'रचनात्मक लेखन', description: 'Creative writing in Hindi', difficulty: 3 },
      ]
    },
    {
      name: 'Mathematics',
      description: 'Mathematical concepts and problem solving',
      subjectCode: 'MATH003',
      isCore: true,
      topics: [
        { name: 'Multiplication and Division', description: 'Advanced arithmetic operations', difficulty: 3 },
        { name: 'Fractions and Decimals', description: 'Introduction to fractions', difficulty: 3 },
        { name: 'Geometry and Measurement', description: 'Shapes, area, and perimeter', difficulty: 3 },
        { name: 'Data Handling', description: 'Basic statistics and data', difficulty: 3 },
      ]
    },
    {
      name: 'Environmental Studies',
      description: 'Environmental science and social awareness',
      subjectCode: 'EVS003',
      isCore: true,
      topics: [
        { name: 'Our Environment', description: 'Ecosystem and environment', difficulty: 3 },
        { name: 'Our Country India', description: 'Basic knowledge about India', difficulty: 3 },
        { name: 'Health and Hygiene', description: 'Personal health and hygiene', difficulty: 2 },
        { name: 'Safety and First Aid', description: 'Safety measures and first aid', difficulty: 2 },
      ]
    }
  ],
  '4': [
    {
      name: 'English',
      description: 'English language and literature',
      subjectCode: 'ENG004',
      isCore: true,
      topics: [
        { name: 'Advanced Grammar', description: 'Complex grammar concepts', difficulty: 4 },
        { name: 'Literature Study', description: 'Prose, poetry, and drama', difficulty: 4 },
        { name: 'Writing Skills', description: 'Essays, letters, and reports', difficulty: 4 },
        { name: 'Communication Skills', description: 'Speaking and listening skills', difficulty: 3 },
      ]
    },
    {
      name: 'Hindi',
      description: 'Hindi language and literature',
      subjectCode: 'HIN004',
      isCore: true,
      topics: [
        { name: 'उन्नत व्याकरण', description: 'Advanced Hindi grammar', difficulty: 4 },
        { name: 'साहित्य अध्ययन', description: 'Hindi literature study', difficulty: 4 },
        { name: 'लेखन कौशल', description: 'Writing skills in Hindi', difficulty: 4 },
        { name: 'संचार कौशल', description: 'Communication skills in Hindi', difficulty: 3 },
      ]
    },
    {
      name: 'Mathematics',
      description: 'Advanced mathematical concepts',
      subjectCode: 'MATH004',
      isCore: true,
      topics: [
        { name: 'Number System', description: 'Large numbers and number theory', difficulty: 4 },
        { name: 'Operations on Numbers', description: 'Complex arithmetic operations', difficulty: 4 },
        { name: 'Geometry', description: 'Advanced geometry concepts', difficulty: 4 },
        { name: 'Mensuration', description: 'Area, volume, and surface area', difficulty: 4 },
      ]
    },
    {
      name: 'Environmental Studies',
      description: 'Environmental science and social studies',
      subjectCode: 'EVS004',
      isCore: true,
      topics: [
        { name: 'Natural Resources', description: 'Conservation of natural resources', difficulty: 4 },
        { name: 'Indian Culture and Heritage', description: 'Cultural diversity of India', difficulty: 3 },
        { name: 'Agriculture and Industry', description: 'Economic activities', difficulty: 3 },
        { name: 'Disaster Management', description: 'Natural disasters and safety', difficulty: 3 },
      ]
    }
  ],
  '5': [
    {
      name: 'English',
      description: 'English language and literature',
      subjectCode: 'ENG005',
      isCore: true,
      topics: [
        { name: 'Literature Analysis', description: 'Critical analysis of literature', difficulty: 5 },
        { name: 'Advanced Writing', description: 'Creative and formal writing', difficulty: 5 },
        { name: 'Grammar and Usage', description: 'Advanced grammar concepts', difficulty: 4 },
        { name: 'Comprehension Skills', description: 'Advanced reading comprehension', difficulty: 4 },
      ]
    },
    {
      name: 'Hindi',
      description: 'Hindi language and literature',
      subjectCode: 'HIN005',
      isCore: true,
      topics: [
        { name: 'साहित्य विश्लेषण', description: 'Literature analysis in Hindi', difficulty: 5 },
        { name: 'उन्नत लेखन', description: 'Advanced writing in Hindi', difficulty: 5 },
        { name: 'व्याकरण और उपयोग', description: 'Advanced Hindi grammar', difficulty: 4 },
        { name: 'समझ कौशल', description: 'Comprehension skills in Hindi', difficulty: 4 },
      ]
    },
    {
      name: 'Mathematics',
      description: 'Mathematical reasoning and problem solving',
      subjectCode: 'MATH005',
      isCore: true,
      topics: [
        { name: 'Algebra Basics', description: 'Introduction to algebra', difficulty: 5 },
        { name: 'Geometry and Mensuration', description: 'Advanced geometry concepts', difficulty: 5 },
        { name: 'Fractions and Decimals', description: 'Operations with fractions', difficulty: 4 },
        { name: 'Data Handling', description: 'Statistics and probability', difficulty: 4 },
      ]
    },
    {
      name: 'Environmental Studies',
      description: 'Environmental science and social studies',
      subjectCode: 'EVS005',
      isCore: true,
      topics: [
        { name: 'Ecosystem and Biodiversity', description: 'Environmental ecosystems', difficulty: 5 },
        { name: 'Indian Constitution', description: 'Basic constitutional values', difficulty: 4 },
        { name: 'Global Environment', description: 'Global environmental issues', difficulty: 4 },
        { name: 'Civic Responsibilities', description: 'Rights and duties of citizens', difficulty: 3 },
      ]
    }
  ],
  // Upper Primary Classes (6-8)
  '6': [
    {
      name: 'English',
      description: 'English language and literature',
      subjectCode: 'ENG006',
      isCore: true,
      topics: [
        { name: 'Prose and Poetry', description: 'Literature appreciation', difficulty: 6 },
        { name: 'Grammar and Composition', description: 'Advanced grammar', difficulty: 6 },
        { name: 'Writing Skills', description: 'Essays, letters, and reports', difficulty: 6 },
        { name: 'Reading Comprehension', description: 'Advanced comprehension', difficulty: 6 },
      ]
    },
    {
      name: 'Hindi',
      description: 'Hindi language and literature',
      subjectCode: 'HIN006',
      isCore: true,
      topics: [
        { name: 'गद्य और पद्य', description: 'Hindi prose and poetry', difficulty: 6 },
        { name: 'व्याकरण और रचना', description: 'Hindi grammar', difficulty: 6 },
        { name: 'लेखन कौशल', description: 'Writing skills', difficulty: 6 },
        { name: 'पढ़ने की समझ', description: 'Reading comprehension', difficulty: 6 },
      ]
    },
    {
      name: 'Mathematics',
      description: 'Mathematical concepts and applications',
      subjectCode: 'MATH006',
      isCore: true,
      topics: [
        { name: 'Number System', description: 'Advanced number theory', difficulty: 6 },
        { name: 'Algebra', description: 'Algebraic expressions and equations', difficulty: 6 },
        { name: 'Geometry', description: 'Geometric concepts and theorems', difficulty: 6 },
        { name: 'Mensuration', description: 'Area, volume, and surface area', difficulty: 6 },
      ]
    },
    {
      name: 'Science',
      description: 'General science',
      subjectCode: 'SCI006',
      isCore: true,
      topics: [
        { name: 'Food: Where does it come from?', description: 'Food sources and nutrition', difficulty: 6 },
        { name: 'Components of Food', description: 'Nutrients and balanced diet', difficulty: 6 },
        { name: 'Fibre to Fabric', description: 'Natural and synthetic fibers', difficulty: 6 },
        { name: 'Sorting Materials into Groups', description: 'Material properties', difficulty: 6 },
      ]
    },
    {
      name: 'Social Science',
      description: 'History, Geography, and Civics',
      subjectCode: 'SST006',
      isCore: true,
      topics: [
        { name: 'What, Where, How and When?', description: 'Introduction to history', difficulty: 6 },
        { name: 'On the Trail of the Earliest People', description: 'Early human societies', difficulty: 6 },
        { name: 'The Earth in the Solar System', description: 'Solar system and planets', difficulty: 6 },
        { name: 'Understanding Diversity', description: 'Cultural diversity', difficulty: 6 },
      ]
    },
    {
      name: 'Sanskrit',
      description: 'Sanskrit language',
      subjectCode: 'SAN006',
      isCore: false,
      topics: [
        { name: 'संस्कृत वर्णमाला', description: 'Sanskrit alphabet', difficulty: 6 },
        { name: 'बुनियादी शब्दावली', description: 'Basic Sanskrit vocabulary', difficulty: 6 },
        { name: 'सरल वाक्य', description: 'Simple Sanskrit sentences', difficulty: 6 },
      ]
    }
  ],
  '7': [
    {
      name: 'English',
      description: 'English language and literature',
      subjectCode: 'ENG007',
      isCore: true,
      topics: [
        { name: 'Honeycomb (Textbook)', description: 'English prose and poetry', difficulty: 7 },
        { name: 'An Alien Hand (Supplementary)', description: 'Advanced reading', difficulty: 7 },
        { name: 'Grammar and Writing', description: 'Advanced composition', difficulty: 7 },
        { name: 'Communication Skills', description: 'Speaking and listening', difficulty: 7 },
      ]
    },
    {
      name: 'Hindi',
      description: 'Hindi language and literature',
      subjectCode: 'HIN007',
      isCore: true,
      topics: [
        { name: 'वसंत (पाठ्यपुस्तक)', description: 'Hindi textbook', difficulty: 7 },
        { name: 'दूर्वा (पूरक पुस्तक)', description: 'Supplementary reader', difficulty: 7 },
        { name: 'व्याकरण और रचना', description: 'Grammar and composition', difficulty: 7 },
        { name: 'संचार कौशल', description: 'Communication skills', difficulty: 7 },
      ]
    },
    {
      name: 'Mathematics',
      description: 'Mathematical concepts and problem solving',
      subjectCode: 'MATH007',
      isCore: true,
      topics: [
        { name: 'Integers', description: 'Integer operations and properties', difficulty: 7 },
        { name: 'Fractions and Decimals', description: 'Advanced fraction operations', difficulty: 7 },
        { name: 'Data Handling', description: 'Statistics and data analysis', difficulty: 7 },
        { name: 'Simple Equations', description: 'Linear equations', difficulty: 7 },
      ]
    },
    {
      name: 'Science',
      description: 'General science',
      subjectCode: 'SCI007',
      isCore: true,
      topics: [
        { name: 'Nutrition in Plants', description: 'Plant nutrition and photosynthesis', difficulty: 7 },
        { name: 'Nutrition in Animals', description: 'Animal nutrition and digestion', difficulty: 7 },
        { name: 'Heat', description: 'Heat transfer and temperature', difficulty: 7 },
        { name: 'Acids, Bases and Salts', description: 'Chemical properties', difficulty: 7 },
      ]
    },
    {
      name: 'Social Science',
      description: 'History, Geography, and Civics',
      subjectCode: 'SST007',
      isCore: true,
      topics: [
        { name: 'Tracing Changes through a Thousand Years', description: 'Medieval period', difficulty: 7 },
        { name: 'New Kings and Kingdoms', description: 'Medieval kingdoms', difficulty: 7 },
        { name: 'Environment', description: 'Natural environment', difficulty: 7 },
        { name: 'Inside our Earth', description: 'Earth\'s interior', difficulty: 7 },
      ]
    }
  ],
  '8': [
    {
      name: 'English',
      description: 'English language and literature',
      subjectCode: 'ENG008',
      isCore: true,
      topics: [
        { name: 'Honeydew (Textbook)', description: 'English prose and poetry', difficulty: 8 },
        { name: 'It So Happened (Supplementary)', description: 'Advanced reading', difficulty: 8 },
        { name: 'Grammar and Composition', description: 'Advanced writing skills', difficulty: 8 },
        { name: 'Literature Appreciation', description: 'Critical analysis', difficulty: 8 },
      ]
    },
    {
      name: 'Hindi',
      description: 'Hindi language and literature',
      subjectCode: 'HIN008',
      isCore: true,
      topics: [
        { name: 'भारत की खोज (पाठ्यपुस्तक)', description: 'Hindi textbook', difficulty: 8 },
        { name: 'वसंत (पूरक पुस्तक)', description: 'Supplementary reader', difficulty: 8 },
        { name: 'व्याकरण और रचना', description: 'Grammar and composition', difficulty: 8 },
        { name: 'साहित्य सराहना', description: 'Literature appreciation', difficulty: 8 },
      ]
    },
    {
      name: 'Mathematics',
      description: 'Mathematical concepts and applications',
      subjectCode: 'MATH008',
      isCore: true,
      topics: [
        { name: 'Rational Numbers', description: 'Rational number operations', difficulty: 8 },
        { name: 'Linear Equations in One Variable', description: 'Solving linear equations', difficulty: 8 },
        { name: 'Understanding Quadrilaterals', description: 'Properties of quadrilaterals', difficulty: 8 },
        { name: 'Practical Geometry', description: 'Geometric constructions', difficulty: 8 },
      ]
    },
    {
      name: 'Science',
      description: 'General science',
      subjectCode: 'SCI008',
      isCore: true,
      topics: [
        { name: 'Crop Production and Management', description: 'Agricultural practices', difficulty: 8 },
        { name: 'Microorganisms: Friend and Foe', description: 'Microbiology basics', difficulty: 8 },
        { name: 'Synthetic Fibres and Plastics', description: 'Polymer chemistry', difficulty: 8 },
        { name: 'Materials: Metals and Non-metals', description: 'Material properties', difficulty: 8 },
      ]
    },
    {
      name: 'Social Science',
      description: 'History, Geography, and Civics',
      subjectCode: 'SST008',
      isCore: true,
      topics: [
        { name: 'How, When and Where', description: 'Modern Indian history', difficulty: 8 },
        { name: 'From Trade to Territory', description: 'Colonial period', difficulty: 8 },
        { name: 'Resources', description: 'Natural resources', difficulty: 8 },
        { name: 'Land, Soil, Water, Natural Vegetation', description: 'Geography', difficulty: 8 },
      ]
    }
  ],
  // Secondary Classes (9-10)
  '9': [
    {
      name: 'English',
      description: 'English language and literature',
      subjectCode: 'ENG009',
      isCore: true,
      topics: [
        { name: 'Beehive (Textbook)', description: 'English prose and poetry', difficulty: 9 },
        { name: 'Moments (Supplementary)', description: 'Advanced reading', difficulty: 9 },
        { name: 'Grammar and Writing', description: 'Advanced composition', difficulty: 9 },
        { name: 'Literature Analysis', description: 'Critical analysis', difficulty: 9 },
      ]
    },
    {
      name: 'Hindi',
      description: 'Hindi language and literature',
      subjectCode: 'HIN009',
      isCore: true,
      topics: [
        { name: 'क्षितिज (पाठ्यपुस्तक)', description: 'Hindi textbook', difficulty: 9 },
        { name: 'कृतिका (पूरक पुस्तक)', description: 'Supplementary reader', difficulty: 9 },
        { name: 'व्याकरण और रचना', description: 'Grammar and composition', difficulty: 9 },
        { name: 'साहित्य विश्लेषण', description: 'Literature analysis', difficulty: 9 },
      ]
    },
    {
      name: 'Mathematics',
      description: 'Mathematical concepts and applications',
      subjectCode: 'MATH009',
      isCore: true,
      topics: [
        { name: 'Number Systems', description: 'Real numbers and number theory', difficulty: 9 },
        { name: 'Polynomials', description: 'Polynomial operations and equations', difficulty: 9 },
        { name: 'Coordinate Geometry', description: 'Cartesian coordinate system', difficulty: 9 },
        { name: 'Linear Equations in Two Variables', description: 'Linear equations', difficulty: 9 },
      ]
    },
    {
      name: 'Science',
      description: 'Physics, Chemistry, and Biology',
      subjectCode: 'SCI009',
      isCore: true,
      topics: [
        { name: 'Matter in Our Surroundings', description: 'States of matter', difficulty: 9 },
        { name: 'Is Matter Around Us Pure?', description: 'Mixtures and solutions', difficulty: 9 },
        { name: 'Atoms and Molecules', description: 'Atomic structure', difficulty: 9 },
        { name: 'Structure of the Atom', description: 'Atomic models', difficulty: 9 },
      ]
    },
    {
      name: 'Social Science',
      description: 'History, Geography, Political Science, and Economics',
      subjectCode: 'SST009',
      isCore: true,
      topics: [
        { name: 'The French Revolution', description: 'World history', difficulty: 9 },
        { name: 'Socialism in Europe and the Russian Revolution', description: 'Modern history', difficulty: 9 },
        { name: 'India: Size and Location', description: 'Indian geography', difficulty: 9 },
        { name: 'What is Democracy? Why Democracy?', description: 'Political science', difficulty: 9 },
      ]
    },
    {
      name: 'Sanskrit',
      description: 'Sanskrit language',
      subjectCode: 'SAN009',
      isCore: false,
      topics: [
        { name: 'शेमुषी (पाठ्यपुस्तक)', description: 'Sanskrit textbook', difficulty: 9 },
        { name: 'व्याकरण', description: 'Sanskrit grammar', difficulty: 9 },
        { name: 'रचना', description: 'Sanskrit composition', difficulty: 9 },
      ]
    }
  ],
  '10': [
    {
      name: 'English',
      description: 'English language and literature',
      subjectCode: 'ENG010',
      isCore: true,
      topics: [
        { name: 'First Flight (Textbook)', description: 'English prose and poetry', difficulty: 10 },
        { name: 'Footprints Without Feet (Supplementary)', description: 'Advanced reading', difficulty: 10 },
        { name: 'Grammar and Writing', description: 'Advanced composition', difficulty: 10 },
        { name: 'Literature Analysis', description: 'Critical analysis', difficulty: 10 },
      ]
    },
    {
      name: 'Hindi',
      description: 'Hindi language and literature',
      subjectCode: 'HIN010',
      isCore: true,
      topics: [
        { name: 'क्षितिज (पाठ्यपुस्तक)', description: 'Hindi textbook', difficulty: 10 },
        { name: 'स्पर्श (पूरक पुस्तक)', description: 'Supplementary reader', difficulty: 10 },
        { name: 'व्याकरण और रचना', description: 'Grammar and composition', difficulty: 10 },
        { name: 'साहित्य विश्लेषण', description: 'Literature analysis', difficulty: 10 },
      ]
    },
    {
      name: 'Mathematics',
      description: 'Mathematical concepts and applications',
      subjectCode: 'MATH010',
      isCore: true,
      topics: [
        { name: 'Real Numbers', description: 'Real number system', difficulty: 10 },
        { name: 'Polynomials', description: 'Polynomial equations', difficulty: 10 },
        { name: 'Pair of Linear Equations in Two Variables', description: 'Linear equations', difficulty: 10 },
        { name: 'Quadratic Equations', description: 'Quadratic equations', difficulty: 10 },
      ]
    },
    {
      name: 'Science',
      description: 'Physics, Chemistry, and Biology',
      subjectCode: 'SCI010',
      isCore: true,
      topics: [
        { name: 'Chemical Reactions and Equations', description: 'Chemical reactions', difficulty: 10 },
        { name: 'Acids, Bases and Salts', description: 'Chemical properties', difficulty: 10 },
        { name: 'Metals and Non-metals', description: 'Material properties', difficulty: 10 },
        { name: 'Carbon and its Compounds', description: 'Organic chemistry', difficulty: 10 },
      ]
    },
    {
      name: 'Social Science',
      description: 'History, Geography, Political Science, and Economics',
      subjectCode: 'SST010',
      isCore: true,
      topics: [
        { name: 'The Rise of Nationalism in Europe', description: 'World history', difficulty: 10 },
        { name: 'Nationalism in India', description: 'Indian history', difficulty: 10 },
        { name: 'Resources and Development', description: 'Geography', difficulty: 10 },
        { name: 'Power Sharing', description: 'Political science', difficulty: 10 },
      ]
    }
  ],
  // Senior Secondary Classes (11-12)
  '11': [
    {
      name: 'English Core',
      description: 'English language and literature',
      subjectCode: 'ENG011',
      isCore: true,
      topics: [
        { name: 'Reading Comprehension', description: 'Advanced reading skills', difficulty: 11 },
        { name: 'Writing Skills', description: 'Advanced composition', difficulty: 11 },
        { name: 'Literature Texts', description: 'Prose, poetry, and drama', difficulty: 11 },
        { name: 'Grammar and Usage', description: 'Advanced grammar', difficulty: 11 },
      ]
    },
    {
      name: 'Physics',
      description: 'Physics principles and applications',
      subjectCode: 'PHY011',
      isCore: false,
      topics: [
        { name: 'Physical World and Measurement', description: 'Introduction to physics', difficulty: 11 },
        { name: 'Kinematics', description: 'Motion in one and two dimensions', difficulty: 11 },
        { name: 'Laws of Motion', description: 'Newton\'s laws', difficulty: 11 },
        { name: 'Work, Energy and Power', description: 'Energy concepts', difficulty: 11 },
      ]
    },
    {
      name: 'Chemistry',
      description: 'Chemistry principles and applications',
      subjectCode: 'CHE011',
      isCore: false,
      topics: [
        { name: 'Some Basic Concepts of Chemistry', description: 'Introduction to chemistry', difficulty: 11 },
        { name: 'Structure of Atom', description: 'Atomic structure', difficulty: 11 },
        { name: 'Classification of Elements and Periodicity', description: 'Periodic table', difficulty: 11 },
        { name: 'Chemical Bonding and Molecular Structure', description: 'Chemical bonds', difficulty: 11 },
      ]
    },
    {
      name: 'Biology',
      description: 'Biology principles and applications',
      subjectCode: 'BIO011',
      isCore: false,
      topics: [
        { name: 'The Living World', description: 'Characteristics of living organisms', difficulty: 11 },
        { name: 'Biological Classification', description: 'Classification of organisms', difficulty: 11 },
        { name: 'Plant Kingdom', description: 'Plant diversity', difficulty: 11 },
        { name: 'Animal Kingdom', description: 'Animal diversity', difficulty: 11 },
      ]
    },
    {
      name: 'Mathematics',
      description: 'Mathematical concepts and applications',
      subjectCode: 'MATH011',
      isCore: false,
      topics: [
        { name: 'Sets and Functions', description: 'Set theory and functions', difficulty: 11 },
        { name: 'Algebra', description: 'Mathematical algebra', difficulty: 11 },
        { name: 'Coordinate Geometry', description: 'Cartesian geometry', difficulty: 11 },
        { name: 'Calculus', description: 'Differential calculus', difficulty: 11 },
      ]
    },
    {
      name: 'Accountancy',
      description: 'Financial accounting principles',
      subjectCode: 'ACC011',
      isCore: false,
      topics: [
        { name: 'Introduction to Accounting', description: 'Accounting basics', difficulty: 11 },
        { name: 'Theory Base of Accounting', description: 'Accounting principles', difficulty: 11 },
        { name: 'Recording of Transactions', description: 'Journal and ledger', difficulty: 11 },
        { name: 'Trial Balance and Rectification of Errors', description: 'Financial statements', difficulty: 11 },
      ]
    },
    {
      name: 'Business Studies',
      description: 'Business principles and management',
      subjectCode: 'BST011',
      isCore: false,
      topics: [
        { name: 'Nature and Purpose of Business', description: 'Business fundamentals', difficulty: 11 },
        { name: 'Forms of Business Organisations', description: 'Business structures', difficulty: 11 },
        { name: 'Private, Public and Global Enterprises', description: 'Business types', difficulty: 11 },
        { name: 'Business Services', description: 'Support services', difficulty: 11 },
      ]
    },
    {
      name: 'Economics',
      description: 'Economic principles and applications',
      subjectCode: 'ECO011',
      isCore: false,
      topics: [
        { name: 'Indian Economy on the Eve of Independence', description: 'Economic history', difficulty: 11 },
        { name: 'Indian Economy 1950-1990', description: 'Economic development', difficulty: 11 },
        { name: 'Liberalisation, Privatisation and Globalisation', description: 'Economic reforms', difficulty: 11 },
        { name: 'Poverty', description: 'Economic issues', difficulty: 11 },
      ]
    },
    {
      name: 'History',
      description: 'World and Indian history',
      subjectCode: 'HIS011',
      isCore: false,
      topics: [
        { name: 'From the Beginning of Time', description: 'Early human history', difficulty: 11 },
        { name: 'Writing and City Life', description: 'Ancient civilizations', difficulty: 11 },
        { name: 'An Empire Across Three Continents', description: 'Roman Empire', difficulty: 11 },
        { name: 'The Central Islamic Lands', description: 'Islamic history', difficulty: 11 },
      ]
    },
    {
      name: 'Political Science',
      description: 'Political theory and Indian politics',
      subjectCode: 'POL011',
      isCore: false,
      topics: [
        { name: 'Constitution: Why and How?', description: 'Constitutional basics', difficulty: 11 },
        { name: 'Rights in the Indian Constitution', description: 'Fundamental rights', difficulty: 11 },
        { name: 'Election and Representation', description: 'Electoral system', difficulty: 11 },
        { name: 'Executive', description: 'Government structure', difficulty: 11 },
      ]
    },
    {
      name: 'Geography',
      description: 'Physical and human geography',
      subjectCode: 'GEO011',
      isCore: false,
      topics: [
        { name: 'Geography as a Discipline', description: 'Introduction to geography', difficulty: 11 },
        { name: 'The Origin and Evolution of the Earth', description: 'Earth formation', difficulty: 11 },
        { name: 'Landforms', description: 'Geographic features', difficulty: 11 },
        { name: 'Climate', description: 'Weather and climate', difficulty: 11 },
      ]
    },
    {
      name: 'Hindi Core',
      description: 'Hindi language and literature',
      subjectCode: 'HIN011',
      isCore: false,
      topics: [
        { name: 'अपठित बोध', description: 'Unseen comprehension', difficulty: 11 },
        { name: 'निबंध और रचना', description: 'Essay and composition', difficulty: 11 },
        { name: 'पाठ्यपुस्तक', description: 'Hindi textbook', difficulty: 11 },
        { name: 'पूरक पुस्तक', description: 'Supplementary reader', difficulty: 11 },
      ]
    }
  ],
  '12': [
    {
      name: 'English Core',
      description: 'English language and literature',
      subjectCode: 'ENG012',
      isCore: true,
      topics: [
        { name: 'Reading Comprehension', description: 'Advanced reading skills', difficulty: 12 },
        { name: 'Advanced Writing Skills', description: 'Professional writing', difficulty: 12 },
        { name: 'Literature Texts', description: 'Prose, poetry, and drama', difficulty: 12 },
        { name: 'Grammar and Usage', description: 'Advanced grammar', difficulty: 12 },
      ]
    },
    {
      name: 'Physics',
      description: 'Advanced physics principles',
      subjectCode: 'PHY012',
      isCore: false,
      topics: [
        { name: 'Electric Charges and Fields', description: 'Electrostatics', difficulty: 12 },
        { name: 'Electromagnetic Induction', description: 'Electromagnetic theory', difficulty: 12 },
        { name: 'Optics', description: 'Light and optics', difficulty: 12 },
        { name: 'Dual Nature of Radiation and Matter', description: 'Modern physics', difficulty: 12 },
      ]
    },
    {
      name: 'Chemistry',
      description: 'Advanced chemistry principles',
      subjectCode: 'CHE012',
      isCore: false,
      topics: [
        { name: 'Solid State', description: 'Solid state chemistry', difficulty: 12 },
        { name: 'Solutions', description: 'Solution chemistry', difficulty: 12 },
        { name: 'Electrochemistry', description: 'Chemical electricity', difficulty: 12 },
        { name: 'Chemical Kinetics', description: 'Reaction rates', difficulty: 12 },
      ]
    },
    {
      name: 'Biology',
      description: 'Advanced biology principles',
      subjectCode: 'BIO012',
      isCore: false,
      topics: [
        { name: 'Reproduction in Organisms', description: 'Reproductive biology', difficulty: 12 },
        { name: 'Principles of Inheritance and Variation', description: 'Genetics', difficulty: 12 },
        { name: 'Molecular Basis of Inheritance', description: 'Molecular biology', difficulty: 12 },
        { name: 'Evolution', description: 'Evolutionary biology', difficulty: 12 },
      ]
    },
    {
      name: 'Mathematics',
      description: 'Advanced mathematical concepts',
      subjectCode: 'MATH012',
      isCore: false,
      topics: [
        { name: 'Relations and Functions', description: 'Advanced functions', difficulty: 12 },
        { name: 'Algebra', description: 'Advanced algebra', difficulty: 12 },
        { name: 'Calculus', description: 'Integral calculus', difficulty: 12 },
        { name: 'Vectors and Three-Dimensional Geometry', description: 'Vector geometry', difficulty: 12 },
      ]
    },
    {
      name: 'Accountancy',
      description: 'Advanced financial accounting',
      subjectCode: 'ACC012',
      isCore: false,
      topics: [
        { name: 'Accounting for Share Capital', description: 'Company accounts', difficulty: 12 },
        { name: 'Issue and Redemption of Debentures', description: 'Debenture accounting', difficulty: 12 },
        { name: 'Financial Statements of a Company', description: 'Company financials', difficulty: 12 },
        { name: 'Analysis of Financial Statements', description: 'Financial analysis', difficulty: 12 },
      ]
    },
    {
      name: 'Business Studies',
      description: 'Advanced business management',
      subjectCode: 'BST012',
      isCore: false,
      topics: [
        { name: 'Nature and Significance of Management', description: 'Management principles', difficulty: 12 },
        { name: 'Principles of Management', description: 'Management theories', difficulty: 12 },
        { name: 'Business Environment', description: 'Business context', difficulty: 12 },
        { name: 'Planning', description: 'Business planning', difficulty: 12 },
      ]
    },
    {
      name: 'Economics',
      description: 'Advanced economic principles',
      subjectCode: 'ECO012',
      isCore: false,
      topics: [
        { name: 'Introduction to Macroeconomics', description: 'Macroeconomic basics', difficulty: 12 },
        { name: 'National Income Accounting', description: 'Income measurement', difficulty: 12 },
        { name: 'Money and Banking', description: 'Monetary system', difficulty: 12 },
        { name: 'Government Budget and the Economy', description: 'Fiscal policy', difficulty: 12 },
      ]
    },
    {
      name: 'History',
      description: 'Advanced world and Indian history',
      subjectCode: 'HIS012',
      isCore: false,
      topics: [
        { name: 'Bricks, Beads and Bones', description: 'Harappan civilization', difficulty: 12 },
        { name: 'Kings, Farmers and Towns', description: 'Early states', difficulty: 12 },
        { name: 'Kinship, Caste and Class', description: 'Social history', difficulty: 12 },
        { name: 'Thinkers, Beliefs and Buildings', description: 'Cultural history', difficulty: 12 },
      ]
    },
    {
      name: 'Political Science',
      description: 'Advanced political theory',
      subjectCode: 'POL012',
      isCore: false,
      topics: [
        { name: 'The Cold War Era', description: 'Cold War politics', difficulty: 12 },
        { name: 'The End of Bipolarity', description: 'Post-Cold War world', difficulty: 12 },
        { name: 'US Hegemony in World Politics', description: 'American influence', difficulty: 12 },
        { name: 'Alternative Centres of Power', description: 'Emerging powers', difficulty: 12 },
      ]
    },
    {
      name: 'Geography',
      description: 'Advanced geography concepts',
      subjectCode: 'GEO012',
      isCore: false,
      topics: [
        { name: 'Human Geography: Nature and Scope', description: 'Human geography', difficulty: 12 },
        { name: 'The World Population: Distribution, Density and Growth', description: 'Population studies', difficulty: 12 },
        { name: 'Human Development', description: 'Development concepts', difficulty: 12 },
        { name: 'Primary Activities', description: 'Economic geography', difficulty: 12 },
      ]
    },
    {
      name: 'Hindi Core',
      description: 'Advanced Hindi language and literature',
      subjectCode: 'HIN012',
      isCore: false,
      topics: [
        { name: 'अपठित बोध', description: 'Unseen comprehension', difficulty: 12 },
        { name: 'निबंध और रचना', description: 'Essay and composition', difficulty: 12 },
        { name: 'पाठ्यपुस्तक', description: 'Hindi textbook', difficulty: 12 },
        { name: 'पूरक पुस्तक', description: 'Supplementary reader', difficulty: 12 },
      ]
    }
  ]
};

export const INDIAN_EDUCATION_BOARDS = [
  'CBSE',
  'ICSE',
  'STATE',
  'NIOS',
  'IB',
  'CAMBRIDGE'
];

export const INDIAN_LANGUAGES = [
  'ENGLISH',
  'HINDI',
  'BENGALI',
  'TAMIL',
  'TELUGU',
  'MARATHI',
  'GUJARATI',
  'KANNADA',
  'MALAYALAM',
  'PUNJABI',
  'URDU'
];

export const getSubjectsForGrade = (grade: string): SubjectData[] => {
  return INDIAN_SUBJECTS[grade] || [];
};

export const getSubjectByCode = (code: string): SubjectData | null => {
  for (const grade in INDIAN_SUBJECTS) {
    const subject = INDIAN_SUBJECTS[grade].find(s => s.subjectCode === code);
    if (subject) return subject;
  }
  return null;
};