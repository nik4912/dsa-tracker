const mongoose = require('mongoose');
const Question = require('./models/Question');
const { foundationQuestions } = require('../src/data/foundationQuestions');
const { leetcodeQuestions } = require('../src/data/leetcodeQuestions');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/dsa-tracker');
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

const topicMapping = {
  '1D_ARRAY': 'Arrays',
  '2D_ARRAY': 'Arrays',
  'STRING': 'Strings',
  'RECURSION': 'Recursion',
  'LINKED_LIST': 'Linked Lists',
  'STACK_QUEUE': 'Stacks and Queues',
  'TREE': 'Trees'
};

const difficultyMapping = {
  'EASY': 'Easy',
  'MEDIUM': 'Medium',
  'HARD': 'Hard'
};

const seedQuestions = async () => {
  try {
    await connectDB();

    // Clear existing questions
    await Question.deleteMany({});
    console.log('Cleared existing questions');

    const questionsToInsert = [];
    let questionNumber = 1;

    // Process foundation questions
    Object.keys(foundationQuestions).forEach(topic => {
      const topicName = topicMapping[topic] || 'Arrays';
      foundationQuestions[topic].forEach(q => {
        questionsToInsert.push({
          title: q.title,
          description: q.description || '',
          category: 'Foundation',
          topic: topicName,
          difficulty: difficultyMapping[q.difficulty] || 'Easy',
          questionNumber: questionNumber++,
          section: 'Foundation',
          link: q.link || ''
        });
      });
    });

    // Process LeetCode questions
    leetcodeQuestions.forEach(q => {
      questionsToInsert.push({
        title: q.title,
        description: q.description || '',
        category: 'LeetCode',
        topic: q.topic || 'Arrays',
        difficulty: q.difficulty || 'Easy',
        leetcodeNumber: q.number || q.leetcodeNumber,
        questionNumber: questionNumber++,
        section: 'LeetCode',
        link: q.link || `https://leetcode.com/problems/${q.title.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')}/`
      });
    });

    // Insert all questions
    const result = await Question.insertMany(questionsToInsert);
    console.log(`✅ Successfully seeded ${result.length} questions!`);
    
    // Print summary
    const foundationCount = await Question.countDocuments({ section: 'Foundation' });
    const leetcodeCount = await Question.countDocuments({ section: 'LeetCode' });
    
    console.log(`📊 Summary:`);
    console.log(`   Foundation Questions: ${foundationCount}`);
    console.log(`   LeetCode Questions: ${leetcodeCount}`);
    console.log(`   Total Questions: ${foundationCount + leetcodeCount}`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

    const questionsToInsert = [];

    // Add foundation questions
    Object.keys(foundationQuestions).forEach(topic => {
      foundationQuestions[topic].forEach(question => {
        questionsToInsert.push({
          title: question.title,
          category: 'foundation',
          topic: topic,
          difficulty: question.difficulty,
          questionNumber: question.id,
          section: 'foundation'
        });
      });
    });

    // Add LeetCode questions
    leetcodeQuestions.forEach((question, index) => {
      questionsToInsert.push({
        title: question.title,
        category: 'leetcode',
        topic: question.topic,
        difficulty: question.difficulty,
        leetcodeNumber: question.leetcodeNumber,
        questionNumber: index + 1,
        section: 'leetcode'
      });
    });

    // Insert all questions
    await Question.insertMany(questionsToInsert);
    console.log(`✅ Successfully seeded ${questionsToInsert.length} questions`);

    // Log summary
    const summary = await Question.aggregate([
      {
        $group: {
          _id: { section: '$section', topic: '$topic' },
          count: { $sum: 1 }
        }
      }
    ]);

    console.log('\nSeeding Summary:');
    summary.forEach(item => {
      console.log(`${item._id.section} - ${item._id.topic}: ${item.count} questions`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeding
seedQuestions();
