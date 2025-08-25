const mongoose = require('mongoose');
const Question = require('./models/Question');
const Section = require('./models/Section');
const Topic = require('./models/Topic');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/dsa-tracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const testDatabase = async () => {
  try {
    console.log('🔍 Testing Database Contents...\n');

    // Test Sections
    const sections = await Section.find({}).sort({ order: 1 });
    console.log('📂 SECTIONS:');
    console.log('=============');
    sections.forEach(section => {
      console.log(`✅ ${section.name}: ${section.description}`);
      console.log(`   Color: ${section.color}, Icon: ${section.icon}, Order: ${section.order}`);
    });

    // Test Topics
    const topics = await Topic.find({}).sort({ order: 1 });
    console.log('\n📋 TOPICS:');
    console.log('===========');
    topics.forEach(topic => {
      console.log(`✅ ${topic.name} (${topic.sectionName})`);
      console.log(`   Difficulty: ${topic.difficulty}, Time: ${topic.estimatedTime}`);
      console.log(`   Prerequisites: [${topic.prerequisites.join(', ')}]`);
    });

    // Test Questions by Topic
    const questionsByTopic = await Question.aggregate([
      {
        $group: {
          _id: '$topic',
          count: { $sum: 1 },
          difficulties: { $addToSet: '$difficulty' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    console.log('\n📊 QUESTIONS BY TOPIC:');
    console.log('=======================');
    questionsByTopic.forEach(group => {
      console.log(`✅ ${group._id}: ${group.count} questions`);
      console.log(`   Difficulties: [${group.difficulties.join(', ')}]`);
    });

    // Sample questions from each topic
    console.log('\n🔍 SAMPLE QUESTIONS:');
    console.log('=====================');
    for (const group of questionsByTopic) {
      const sampleQuestions = await Question.find({ topic: group._id })
        .limit(3)
        .sort({ questionNumber: 1 });
      
      console.log(`\n📚 ${group._id} (showing first 3):`);
      sampleQuestions.forEach(q => {
        console.log(`   ${q.questionNumber}. ${q.title} (${q.difficulty})`);
        console.log(`      ${q.description.substring(0, 80)}...`);
      });
    }

    // Total statistics
    const totalQuestions = await Question.countDocuments();
    const totalSections = await Section.countDocuments();
    const totalTopics = await Topic.countDocuments();

    console.log('\n📈 FINAL STATISTICS:');
    console.log('====================');
    console.log(`✅ Total Sections: ${totalSections}`);
    console.log(`✅ Total Topics: ${totalTopics}`);
    console.log(`✅ Total Questions: ${totalQuestions}`);
    console.log('\n🎉 Database is fully populated and ready for DSA practice!');

  } catch (error) {
    console.error('❌ Error testing database:', error);
  } finally {
    mongoose.connection.close();
  }
};

testDatabase();
