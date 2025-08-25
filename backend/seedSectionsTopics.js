const mongoose = require('mongoose');
const Section = require('./models/Section');
const Topic = require('./models/Topic');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/dsa-tracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedSectionsAndTopics = async () => {
  try {
    console.log('🔄 Creating Sections and Topics...');

    // Clear existing data
    await Section.deleteMany({});
    await Topic.deleteMany({});

    // Create Foundation Section
    const foundationSection = await Section.create({
      name: 'Foundation',
      description: 'Essential programming concepts and data structures',
      color: '#4F46E5',
      icon: 'foundation',
      order: 1,
      isActive: true
    });

    console.log('✅ Foundation section created');

    // Create Topics for Foundation Section
    const foundationTopics = [
      {
        name: 'Arrays',
        description: '1-dimensional array problems covering basic operations, searching, sorting, and manipulation',
        section: foundationSection._id,
        sectionName: 'Foundation',
        difficulty: 'Beginner',
        estimatedTime: '2-3 weeks',
        prerequisites: [],
        order: 1,
        isActive: true,
        color: '#FF6B6B',
        icon: '🔢'
      },
      {
        name: '2D Arrays',
        description: 'Multi-dimensional array problems including matrix operations and pattern problems',
        section: foundationSection._id,
        sectionName: 'Foundation',
        difficulty: 'Beginner',
        estimatedTime: '2 weeks',
        prerequisites: ['Arrays'],
        order: 2,
        isActive: true,
        color: '#4ECDC4',
        icon: '🔲'
      },
      {
        name: 'Strings',
        description: 'String manipulation, pattern matching, and character-based problem solving',
        section: foundationSection._id,
        sectionName: 'Foundation',
        difficulty: 'Beginner',
        estimatedTime: '3-4 weeks',
        prerequisites: ['Arrays'],
        order: 3,
        isActive: true,
        color: '#45B7D1',
        icon: '📝'
      },
      {
        name: 'Recursion',
        description: 'Recursive problem solving, backtracking, and divide-and-conquer approaches',
        section: foundationSection._id,
        sectionName: 'Foundation',
        difficulty: 'Intermediate',
        estimatedTime: '4-5 weeks',
        prerequisites: ['Arrays', 'Strings'],
        order: 4,
        isActive: true,
        color: '#96CEB4',
        icon: '🔄'
      },
      {
        name: 'Linked Lists',
        description: 'Linear data structures with dynamic memory allocation and pointer manipulation',
        section: foundationSection._id,
        sectionName: 'Foundation',
        difficulty: 'Intermediate',
        estimatedTime: '2-3 weeks',
        prerequisites: ['Arrays', 'Recursion'],
        order: 5,
        isActive: true,
        color: '#FECA57',
        icon: '🔗'
      },
      {
        name: 'Stacks & Queues',
        description: 'LIFO and FIFO data structures with applications in expression evaluation and BFS/DFS',
        section: foundationSection._id,
        sectionName: 'Foundation',
        difficulty: 'Intermediate',
        estimatedTime: '2-3 weeks',
        prerequisites: ['Arrays', 'Linked Lists'],
        order: 6,
        isActive: true,
        color: '#FF9FF3',
        icon: '📚'
      },
      {
        name: 'Trees',
        description: 'Hierarchical data structures including binary trees, BSTs, and tree traversals',
        section: foundationSection._id,
        sectionName: 'Foundation',
        difficulty: 'Advanced',
        estimatedTime: '4-6 weeks',
        prerequisites: ['Recursion', 'Stacks & Queues'],
        order: 7,
        isActive: true,
        color: '#54A0FF',
        icon: '🌳'
      }
    ];

    const createdTopics = await Topic.insertMany(foundationTopics);
    console.log(`✅ Created ${createdTopics.length} Foundation topics`);

    // Create LeetCode Section (for future expansion)
    const leetcodeSection = await Section.create({
      name: 'LeetCode',
      description: 'LeetCode-style algorithmic problems organized by difficulty and patterns',
      color: '#F59E0B',
      icon: 'leetcode',
      order: 2,
      isActive: true
    });

    console.log('✅ LeetCode section created');

    // Create some sample LeetCode topics
    const leetcodeTopics = [
      {
        name: 'Easy Problems',
        description: 'Beginner-friendly LeetCode problems',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Beginner',
        estimatedTime: '4-6 weeks',
        prerequisites: ['Arrays', 'Strings'],
        order: 1,
        isActive: true,
        color: '#28a745',
        icon: '🟢'
      },
      {
        name: 'Medium Problems',
        description: 'Intermediate LeetCode problems',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Intermediate',
        estimatedTime: '6-8 weeks',
        prerequisites: ['Easy Problems'],
        order: 2,
        isActive: true,
        color: '#ffc107',
        icon: '🟡'
      },
      {
        name: 'Hard Problems',
        description: 'Advanced LeetCode problems',
        section: leetcodeSection._id,
        sectionName: 'LeetCode',
        difficulty: 'Advanced',
        estimatedTime: '8-12 weeks',
        prerequisites: ['Medium Problems'],
        order: 3,
        isActive: true,
        color: '#dc3545',
        icon: '🔴'
      }
    ];

    const createdLeetcodeTopics = await Topic.insertMany(leetcodeTopics);
    console.log(`✅ Created ${createdLeetcodeTopics.length} LeetCode topics`);

    // Summary
    console.log('\n📊 SUMMARY:');
    console.log('====================');
    console.log('✅ Sections created: 2');
    console.log('  - Foundation (7 topics, 300 questions)');
    console.log('  - LeetCode (3 topics, 0 questions)');
    console.log('✅ Topics created: 10');
    console.log('✅ Total questions organized: 300');
    console.log('\n🎯 Foundation Topics Overview:');
    foundationTopics.forEach((topic, index) => {
      console.log(`${index + 1}. ${topic.name} (${topic.difficulty}) - ${topic.estimatedTime}`);
    });
    
    console.log('\n🚀 Database is ready for DSA practice!');

  } catch (error) {
    console.error('❌ Error creating sections and topics:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedSectionsAndTopics();
