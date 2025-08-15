import { PrismaClient } from '@prisma/client';
import { INDIAN_SUBJECTS } from '../src/lib/indian-curriculum';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database with Indian curriculum data...');

  // Clear existing data (optional - comment out if you want to preserve existing data)
  // await prisma.learningPathItem.deleteMany();
  // await prisma.learningPath.deleteMany();
  // await prisma.progress.deleteMany();
  // await prisma.testAnswer.deleteMany();
  // await prisma.testResult.deleteMany();
  // await prisma.testQuestion.deleteMany();
  // await prisma.test.deleteMany();
  // await prisma.question.deleteMany();
  // await prisma.topic.deleteMany();
  // await prisma.subject.deleteMany();

  // Seed subjects and topics for each grade
  for (const [gradeStr, subjects] of Object.entries(INDIAN_SUBJECTS)) {
    const grade = parseInt(gradeStr);
    
    for (const subjectData of subjects) {
      console.log(`Creating subject: ${subjectData.name} for grade ${grade}`);
      
      // Create subject
      const subject = await prisma.subject.create({
        data: {
          name: subjectData.name,
          description: subjectData.description,
          grade: grade,
          board: 'CBSE', // Default to CBSE
          subjectCode: subjectData.subjectCode,
          isCore: subjectData.isCore,
        },
      });

      // Create topics for this subject
      for (const topicData of subjectData.topics) {
        console.log(`  Creating topic: ${topicData.name}`);
        
        await prisma.topic.create({
          data: {
            name: topicData.name,
            description: topicData.description,
            subjectId: subject.id,
            grade: grade,
            difficulty: topicData.difficulty,
          },
        });
      }
    }
  }

  // Create sample questions for some subjects
  console.log('Creating sample questions...');
  
  // Sample questions for Mathematics Grade 1
  const mathSubject = await prisma.subject.findFirst({
    where: { 
      name: 'Mathematics', 
      grade: 1 
    }
  });

  if (mathSubject) {
    const numbersTopic = await prisma.topic.findFirst({
      where: { 
        subjectId: mathSubject.id,
        name: 'Numbers and Counting'
      }
    });

    if (numbersTopic) {
      await prisma.question.createMany({
        data: [
          {
            text: 'What comes after 5?',
            type: 'MULTIPLE_CHOICE',
            options: JSON.stringify(['4', '6', '7', '8']),
            correctAnswer: '6',
            explanation: 'After 5 comes 6 in counting numbers.',
            difficulty: 1,
            subjectId: mathSubject.id,
            topicId: numbersTopic.id,
          },
          {
            text: 'How many fingers are there in one hand?',
            type: 'MULTIPLE_CHOICE',
            options: JSON.stringify(['4', '5', '6', '10']),
            correctAnswer: '5',
            explanation: 'One hand has 5 fingers.',
            difficulty: 1,
            subjectId: mathSubject.id,
            topicId: numbersTopic.id,
          },
          {
            text: 'What is 2 + 3?',
            type: 'MULTIPLE_CHOICE',
            options: JSON.stringify(['4', '5', '6', '7']),
            correctAnswer: '5',
            explanation: '2 + 3 = 5',
            difficulty: 2,
            subjectId: mathSubject.id,
            topicId: numbersTopic.id,
          },
        ],
      });
    }
  }

  // Sample questions for English Grade 1
  const englishSubject = await prisma.subject.findFirst({
    where: { 
      name: 'English', 
      grade: 1 
    }
  });

  if (englishSubject) {
    const alphabetTopic = await prisma.topic.findFirst({
      where: { 
        subjectId: englishSubject.id,
        name: 'Alphabet and Phonics'
      }
    });

    if (alphabetTopic) {
      await prisma.question.createMany({
        data: [
          {
            text: 'Which letter comes after A?',
            type: 'MULTIPLE_CHOICE',
            options: JSON.stringify(['B', 'C', 'D', 'E']),
            correctAnswer: 'B',
            explanation: 'B comes after A in the alphabet.',
            difficulty: 1,
            subjectId: englishSubject.id,
            topicId: alphabetTopic.id,
          },
          {
            text: 'How many vowels are there in the English alphabet?',
            type: 'MULTIPLE_CHOICE',
            options: JSON.stringify(['4', '5', '6', '7']),
            correctAnswer: '5',
            explanation: 'There are 5 vowels: A, E, I, O, U.',
            difficulty: 2,
            subjectId: englishSubject.id,
            topicId: alphabetTopic.id,
          },
        ],
      });
    }
  }

  // Sample questions for EVS Grade 1
  const evsSubject = await prisma.subject.findFirst({
    where: { 
      name: 'Environmental Studies', 
      grade: 1 
    }
  });

  if (evsSubject) {
    const familyTopic = await prisma.topic.findFirst({
      where: { 
        subjectId: evsSubject.id,
        name: 'My Family'
      }
    });

    if (familyTopic) {
      await prisma.question.createMany({
        data: [
          {
            text: 'Who are the members of a family?',
            type: 'MULTIPLE_CHOICE',
            options: JSON.stringify(['Father, Mother, Children', 'Only children', 'Only parents', 'Friends']),
            correctAnswer: 'Father, Mother, Children',
            explanation: 'A family typically consists of father, mother, and children.',
            difficulty: 1,
            subjectId: evsSubject.id,
            topicId: familyTopic.id,
          },
          {
            text: 'What do we call our father\'s mother?',
            type: 'MULTIPLE_CHOICE',
            options: JSON.stringify(['Grandmother', 'Grandfather', 'Aunt', 'Uncle']),
            correctAnswer: 'Grandmother',
            explanation: 'Father\'s mother is called grandmother.',
            difficulty: 2,
            subjectId: evsSubject.id,
            topicId: familyTopic.id,
          },
        ],
      });
    }
  }

  console.log('✅ Database seeded successfully!');
  console.log('📚 Created subjects and topics for grades 1-12');
  console.log('❓ Created sample questions for demonstration');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });