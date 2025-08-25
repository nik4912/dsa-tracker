const mongoose = require('mongoose');
const Question = require('./models/Question');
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

const sampleQuestions = [
  // Foundation - Arrays
  { title: "Sum of array elements", category: "Foundation", topic: "Arrays", difficulty: "Easy", questionNumber: 1, section: "Foundation" },
  { title: "Find maximum value in array", category: "Foundation", topic: "Arrays", difficulty: "Easy", questionNumber: 2, section: "Foundation" },
  { title: "Reverse the array", category: "Foundation", topic: "Arrays", difficulty: "Easy", questionNumber: 3, section: "Foundation" },
  { title: "Find all pairs with given sum", category: "Foundation", topic: "Arrays", difficulty: "Medium", questionNumber: 4, section: "Foundation" },
  { title: "Find missing number in array 1 to N", category: "Foundation", topic: "Arrays", difficulty: "Medium", questionNumber: 5, section: "Foundation" },
  
  // Foundation - Strings
  { title: "Count vowels in a string", category: "Foundation", topic: "Strings", difficulty: "Easy", questionNumber: 6, section: "Foundation" },
  { title: "Check if string is palindrome", category: "Foundation", topic: "Strings", difficulty: "Easy", questionNumber: 7, section: "Foundation" },
  { title: "Reverse words in a sentence", category: "Foundation", topic: "Strings", difficulty: "Medium", questionNumber: 8, section: "Foundation" },
  
  // Foundation - Linked Lists
  { title: "Create a singly linked list", category: "Foundation", topic: "Linked Lists", difficulty: "Easy", questionNumber: 9, section: "Foundation" },
  { title: "Reverse a linked list", category: "Foundation", topic: "Linked Lists", difficulty: "Medium", questionNumber: 10, section: "Foundation" },
  
  // LeetCode Problems
  { title: "Two Sum", category: "LeetCode", topic: "Arrays", difficulty: "Easy", questionNumber: 11, section: "LeetCode", leetcodeNumber: 1, link: "https://leetcode.com/problems/two-sum/" },
  { title: "Valid Parentheses", category: "LeetCode", topic: "Stacks and Queues", difficulty: "Easy", questionNumber: 12, section: "LeetCode", leetcodeNumber: 20, link: "https://leetcode.com/problems/valid-parentheses/" },
  { title: "Merge Two Sorted Lists", category: "LeetCode", topic: "Linked Lists", difficulty: "Easy", questionNumber: 13, section: "LeetCode", leetcodeNumber: 21, link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
  { title: "Maximum Subarray", category: "LeetCode", topic: "Arrays", difficulty: "Medium", questionNumber: 14, section: "LeetCode", leetcodeNumber: 53, link: "https://leetcode.com/problems/maximum-subarray/" },
  { title: "Climbing Stairs", category: "LeetCode", topic: "Dynamic Programming", difficulty: "Easy", questionNumber: 15, section: "LeetCode", leetcodeNumber: 70, link: "https://leetcode.com/problems/climbing-stairs/" }
];

const seedQuestions = async () => {
  try {
    await connectDB();

    // Clear existing questions
    await Question.deleteMany({});
    console.log('Cleared existing questions');

    // Insert sample questions
    const result = await Question.insertMany(sampleQuestions);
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

seedQuestions();
