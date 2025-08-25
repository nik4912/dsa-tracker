const mongoose = require('mongoose');
const Section = require('./models/Section');
const Topic = require('./models/Topic');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/dsa-tracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const updateLeetcodeTopics = async () => {
  try {
    console.log('🔄 Updating LeetCode topics with actual question counts...');

    // Get LeetCode section
    const leetcodeSection = await Section.findOne({ name: 'LeetCode' });
    if (!leetcodeSection) {
      console.error('❌ LeetCode section not found');
      return;
    }

    // Delete existing LeetCode topics
    await Topic.deleteMany({ sectionName: 'LeetCode' });

    // Create comprehensive LeetCode topics based on actual questions added
    const leetcodeTopics = [
      {
        name: 'LC Arrays',
        description: 'Array manipulation, two pointers, sliding window, and matrix problems (35 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Beginner',
        estimatedTime: '3-4 weeks',
        prerequisites: [],
        order: 1,
        isActive: true,
        color: '#FF6B6B',
        icon: '🔢'
      },
      {
        name: 'LC Strings',
        description: 'String manipulation, pattern matching, and substring problems (14 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Beginner',
        estimatedTime: '2-3 weeks',
        prerequisites: ['LC Arrays'],
        order: 2,
        isActive: true,
        color: '#45B7D1',
        icon: '📝'
      },
      {
        name: 'LC Sorting',
        description: 'Sorting algorithms and related problems (7 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Intermediate',
        estimatedTime: '1-2 weeks',
        prerequisites: ['LC Arrays'],
        order: 3,
        isActive: true,
        color: '#96CEB4',
        icon: '🔄'
      },
      {
        name: 'LC Searching',
        description: 'Binary search and searching algorithms (12 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Intermediate',
        estimatedTime: '2-3 weeks',
        prerequisites: ['LC Arrays', 'LC Sorting'],
        order: 4,
        isActive: true,
        color: '#FECA57',
        icon: '🔍'
      },
      {
        name: 'LC Sliding Window',
        description: 'Sliding window technique for subarray problems (8 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Intermediate',
        estimatedTime: '2 weeks',
        prerequisites: ['LC Arrays'],
        order: 5,
        isActive: true,
        color: '#FF9FF3',
        icon: '🪟'
      },
      {
        name: 'LC Prefix Sum',
        description: 'Prefix sum technique for range queries (8 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Intermediate',
        estimatedTime: '1-2 weeks',
        prerequisites: ['LC Arrays'],
        order: 6,
        isActive: true,
        color: '#54A0FF',
        icon: '➕'
      },
      {
        name: 'LC Maths',
        description: 'Mathematical problems and number theory (7 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Intermediate',
        estimatedTime: '1-2 weeks',
        prerequisites: [],
        order: 7,
        isActive: true,
        color: '#5F27CD',
        icon: '🧮'
      },
      {
        name: 'LC Recursion',
        description: 'Recursive solutions and divide-and-conquer (11 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Intermediate',
        estimatedTime: '2-3 weeks',
        prerequisites: ['LC Arrays', 'LC Strings'],
        order: 8,
        isActive: true,
        color: '#00D2D3',
        icon: '🔄'
      },
      {
        name: 'LC Backtracking',
        description: 'Backtracking algorithms for combinatorial problems (7 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Advanced',
        estimatedTime: '2-3 weeks',
        prerequisites: ['LC Recursion'],
        order: 9,
        isActive: true,
        color: '#FF7675',
        icon: '⬅️'
      },
      {
        name: 'LC Linked Lists',
        description: 'Linked list operations and pointer manipulation (31 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Intermediate',
        estimatedTime: '3-4 weeks',
        prerequisites: ['LC Arrays'],
        order: 10,
        isActive: true,
        color: '#FDCB6E',
        icon: '🔗'
      },
      {
        name: 'LC Stacks',
        description: 'Stack-based problems and LIFO operations (10 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Intermediate',
        estimatedTime: '2 weeks',
        prerequisites: ['LC Arrays'],
        order: 11,
        isActive: true,
        color: '#6C5CE7',
        icon: '📚'
      },
      {
        name: 'LC Queues',
        description: 'Queue-based problems and FIFO operations (7 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Intermediate',
        estimatedTime: '1-2 weeks',
        prerequisites: ['LC Arrays'],
        order: 12,
        isActive: true,
        color: '#A29BFE',
        icon: '⏭️'
      },
      {
        name: 'LC Stacks & Queues',
        description: 'Combined stack and queue problems (9 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Intermediate',
        estimatedTime: '2 weeks',
        prerequisites: ['LC Stacks', 'LC Queues'],
        order: 13,
        isActive: true,
        color: '#FD79A8',
        icon: '🔄'
      },
      {
        name: 'LC Binary Trees',
        description: 'Binary tree traversals and operations (27 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Advanced',
        estimatedTime: '3-4 weeks',
        prerequisites: ['LC Recursion'],
        order: 14,
        isActive: true,
        color: '#00B894',
        icon: '🌳'
      },
      {
        name: 'LC Binary Search Trees',
        description: 'BST operations and properties (20 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Advanced',
        estimatedTime: '3 weeks',
        prerequisites: ['LC Binary Trees'],
        order: 15,
        isActive: true,
        color: '#00CECA',
        icon: '🌲'
      },
      {
        name: 'LC Hash & Map',
        description: 'Hash tables and mapping problems (16 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Intermediate',
        estimatedTime: '2-3 weeks',
        prerequisites: ['LC Arrays'],
        order: 16,
        isActive: true,
        color: '#E17055',
        icon: '#️⃣'
      },
      {
        name: 'LC Heap',
        description: 'Priority queues and heap-based problems (15 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Advanced',
        estimatedTime: '2-3 weeks',
        prerequisites: ['LC Binary Trees'],
        order: 17,
        isActive: true,
        color: '#D63031',
        icon: '⛰️'
      },
      {
        name: 'LC Greedy',
        description: 'Greedy algorithms and optimization (10 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Advanced',
        estimatedTime: '2 weeks',
        prerequisites: ['LC Arrays', 'LC Sorting'],
        order: 18,
        isActive: true,
        color: '#74B9FF',
        icon: '🎯'
      },
      {
        name: 'LC Tries',
        description: 'Trie data structure and prefix trees (3 questions)',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Advanced',
        estimatedTime: '1 week',
        prerequisites: ['LC Strings'],
        order: 19,
        isActive: true,
        color: '#81ECEC',
        icon: '🌿'
      }
    ];

    const createdTopics = await Topic.insertMany(leetcodeTopics);
    console.log(`✅ Created ${createdTopics.length} LeetCode topics`);

    console.log('\n📊 LEETCODE TOPICS SUMMARY:');
    console.log('============================');
    leetcodeTopics.forEach((topic, index) => {
      const questionCount = topic.description.match(/\((\d+) questions\)/);
      const count = questionCount ? questionCount[1] : '0';
      console.log(`${index + 1}. ${topic.name} - ${count} questions (${topic.difficulty})`);
    });

    const totalQuestions = leetcodeTopics.reduce((sum, topic) => {
      const match = topic.description.match(/\((\d+) questions\)/);
      return sum + (match ? parseInt(match[1]) : 0);
    }, 0);

    console.log(`\n🎯 Total LeetCode Questions: ${totalQuestions}`);
    console.log('🚀 LeetCode section is now fully organized and ready!');

  } catch (error) {
    console.error('❌ Error updating LeetCode topics:', error);
  } finally {
    mongoose.connection.close();
  }
};

updateLeetcodeTopics();
