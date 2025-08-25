const mongoose = require('mongoose');
const Question = require('./models/Question');
const Topic = require('./models/Topic');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/dsa_tracker');

async function verifyFoundationData() {
  try {
    console.log('🔍 Verifying Foundation Data...\n');

    // Get all Foundation questions grouped by topic
    const foundationTopics = await Question.aggregate([
      { $match: { category: 'Foundation' } },
      { 
        $group: {
          _id: '$topic',
          questionCount: { $sum: 1 },
          questions: { 
            $push: {
              questionNumber: '$questionNumber',
              title: '$title',
              difficulty: '$difficulty'
            }
          }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    console.log(`📊 Found ${foundationTopics.length} Foundation topics:\n`);

    foundationTopics.forEach(topic => {
      console.log(`🧩 ${topic._id}: ${topic.questionCount} questions`);
      console.log(`   Sample questions: ${topic.questions.slice(0, 3).map(q => `Q${q.questionNumber}: ${q.title}`).join(', ')}`);
      console.log('');
    });

    // Total count
    const totalFoundationQuestions = await Question.countDocuments({ category: 'Foundation' });
    console.log(`📈 Total Foundation questions: ${totalFoundationQuestions}\n`);

    // Create/Update topics in Topic collection
    console.log('🏷️ Ensuring topics exist in Topic collection...\n');
    
    for (const topicData of foundationTopics) {
      const existingTopic = await Topic.findOne({ name: topicData._id });
      
      if (!existingTopic) {
        const newTopic = new Topic({
          name: topicData._id,
          sectionName: 'Foundation',
          description: `Foundation ${topicData._id} problems`,
          color: '#28a745',
          icon: getTopicIcon(topicData._id),
          isActive: true,
          order: getTopicOrder(topicData._id)
        });
        await newTopic.save();
        console.log(`✅ Created topic: ${topicData._id}`);
      } else {
        console.log(`ℹ️  Topic exists: ${topicData._id}`);
      }
    }

    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error:', error);
    mongoose.connection.close();
  }
}

function getTopicIcon(topicName) {
  const icons = {
    'Sliding Window': '🔄',
    'Two Pointer': '👉',
    'Prefix Sum': '➕',
    'Greedy': '🎯',
    'Backtracking': '🔙',
    'Bit Manipulation': '🔢',
    'Hashing': '#️⃣',
    'Heap / Priority Queue': '🏔️',
    'Arrays': '📊',
    '2D Arrays': '📋',
    'Strings': '📝',
    'Recursion': '🔁'
  };
  return icons[topicName] || '🧩';
}

function getTopicOrder(topicName) {
  const orders = {
    'Arrays': 1,
    '2D Arrays': 2,
    'Strings': 3,
    'Sliding Window': 4,
    'Two Pointer': 5,
    'Prefix Sum': 6,
    'Hashing': 7,
    'Bit Manipulation': 8,
    'Greedy': 9,
    'Backtracking': 10,
    'Heap / Priority Queue': 11,
    'Recursion': 12
  };
  return orders[topicName] || 99;
}

verifyFoundationData();
