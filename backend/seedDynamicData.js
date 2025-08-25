const mongoose = require('mongoose');
const Section = require('./models/Section');
const Topic = require('./models/Topic');
const Question = require('./models/Question');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/dsa-tracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedDatabase = async () => {
  try {
    console.log('🗑️ Clearing existing data...');
    await Section.deleteMany({});
    await Topic.deleteMany({});
    await Question.deleteMany({});

    console.log('📚 Creating sections...');
    
    // Create sections
    const foundationSection = await Section.create({
      name: 'Foundation',
      description: 'Core data structures and algorithms concepts that form the foundation of computer science',
      color: '#007bff',
      icon: '🏗️',
      order: 1
    });

    const leetcodeSection = await Section.create({
      name: 'LeetCode',
      description: 'Practice problems from LeetCode platform to enhance problem-solving skills',
      color: '#ff6b35',
      icon: '💻',
      order: 2
    });

    const interviewSection = await Section.create({
      name: 'Interview Prep',
      description: 'Common interview questions and patterns for technical interviews',
      color: '#28a745',
      icon: '🎯',
      order: 3
    });

    console.log('🔥 Creating topics...');

    // Foundation Topics
    const foundationTopics = [
      {
        name: 'Arrays',
        description: 'Linear data structure to store elements of same type',
        sectionName: 'Foundation',
        section: foundationSection._id,
        difficulty: 'Beginner',
        estimatedTime: '1-2 weeks',
        icon: '📋',
        color: '#e74c3c',
        order: 1,
        prerequisites: []
      },
      {
        name: 'Strings',
        description: 'Character arrays and string manipulation techniques',
        sectionName: 'Foundation',
        section: foundationSection._id,
        difficulty: 'Beginner',
        estimatedTime: '1-2 weeks',
        icon: '🔤',
        color: '#3498db',
        order: 2,
        prerequisites: ['Arrays']
      },
      {
        name: 'Linked Lists',
        description: 'Dynamic data structure with nodes connected via pointers',
        sectionName: 'Foundation',
        section: foundationSection._id,
        difficulty: 'Intermediate',
        estimatedTime: '2-3 weeks',
        icon: '🔗',
        color: '#9b59b6',
        order: 3,
        prerequisites: ['Arrays']
      },
      {
        name: 'Stacks and Queues',
        description: 'LIFO and FIFO data structures for specific use cases',
        sectionName: 'Foundation',
        section: foundationSection._id,
        difficulty: 'Intermediate',
        estimatedTime: '1-2 weeks',
        icon: '📚',
        color: '#f39c12',
        order: 4,
        prerequisites: ['Arrays', 'Linked Lists']
      },
      {
        name: 'Trees',
        description: 'Hierarchical data structures including binary trees and BST',
        sectionName: 'Foundation',
        section: foundationSection._id,
        difficulty: 'Advanced',
        estimatedTime: '3-4 weeks',
        icon: '🌳',
        color: '#27ae60',
        order: 5,
        prerequisites: ['Linked Lists', 'Recursion']
      },
      {
        name: 'Recursion',
        description: 'Problem-solving technique where function calls itself',
        sectionName: 'Foundation',
        section: foundationSection._id,
        difficulty: 'Intermediate',
        estimatedTime: '2-3 weeks',
        icon: '🔄',
        color: '#e67e22',
        order: 6,
        prerequisites: ['Arrays', 'Strings']
      }
    ];

    // LeetCode Topics
    const leetcodeTopics = [
      {
        name: 'Two Pointers',
        description: 'Technique using two pointers to solve array/string problems',
        sectionName: 'LeetCode',
        section: leetcodeSection._id,
        difficulty: 'Intermediate',
        estimatedTime: '1-2 weeks',
        icon: '👉',
        color: '#8e44ad',
        order: 1,
        prerequisites: ['Arrays', 'Strings']
      },
      {
        name: 'Sliding Window',
        description: 'Technique for problems involving subarrays/substrings',
        sectionName: 'LeetCode',
        section: leetcodeSection._id,
        difficulty: 'Intermediate',
        estimatedTime: '2-3 weeks',
        icon: '🪟',
        color: '#2980b9',
        order: 2,
        prerequisites: ['Arrays', 'Two Pointers']
      },
      {
        name: 'Dynamic Programming',
        description: 'Optimization technique breaking problems into subproblems',
        sectionName: 'LeetCode',
        section: leetcodeSection._id,
        difficulty: 'Advanced',
        estimatedTime: '4-6 weeks',
        icon: '🧮',
        color: '#c0392b',
        order: 3,
        prerequisites: ['Recursion', 'Arrays']
      },
      {
        name: 'Graph Algorithms',
        description: 'Algorithms for traversing and processing graphs',
        sectionName: 'LeetCode',
        section: leetcodeSection._id,
        difficulty: 'Advanced',
        estimatedTime: '3-4 weeks',
        icon: '🕸️',
        color: '#16a085',
        order: 4,
        prerequisites: ['Trees', 'Stacks and Queues']
      },
      {
        name: 'Binary Search',
        description: 'Efficient search algorithm for sorted arrays',
        sectionName: 'LeetCode',
        section: leetcodeSection._id,
        difficulty: 'Intermediate',
        estimatedTime: '1-2 weeks',
        icon: '🔍',
        color: '#d35400',
        order: 5,
        prerequisites: ['Arrays', 'Recursion']
      }
    ];

    // Interview Prep Topics
    const interviewTopics = [
      {
        name: 'System Design Basics',
        description: 'Fundamentals of designing scalable systems',
        sectionName: 'Interview Prep',
        section: interviewSection._id,
        difficulty: 'Advanced',
        estimatedTime: '4-6 weeks',
        icon: '🏗️',
        color: '#34495e',
        order: 1,
        prerequisites: ['All Foundation Topics']
      },
      {
        name: 'Behavioral Questions',
        description: 'Common behavioral interview questions and STAR method',
        sectionName: 'Interview Prep',
        section: interviewSection._id,
        difficulty: 'Beginner',
        estimatedTime: '1 week',
        icon: '🗣️',
        color: '#95a5a6',
        order: 2,
        prerequisites: []
      }
    ];

    // Insert all topics
    const allTopics = [...foundationTopics, ...leetcodeTopics, ...interviewTopics];
    await Topic.insertMany(allTopics);

    console.log('❓ Creating sample questions...');

    // Sample questions for each topic
    const sampleQuestions = [
      // Arrays questions
      {
        title: 'Two Sum',
        description: 'Given an array of integers and a target sum, return indices of two numbers that add up to the target.',
        category: 'Foundation',
        topic: 'Arrays',
        difficulty: 'Easy',
        section: 'Foundation',
        questionNumber: 1,
        leetcodeNumber: 1,
        link: 'https://leetcode.com/problems/two-sum/'
      },
      {
        title: 'Best Time to Buy and Sell Stock',
        description: 'Find the maximum profit from buying and selling stocks.',
        category: 'Foundation',
        topic: 'Arrays',
        difficulty: 'Easy',
        section: 'Foundation',
        questionNumber: 2,
        leetcodeNumber: 121,
        link: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/'
      },
      {
        title: 'Maximum Subarray',
        description: 'Find the contiguous subarray with the largest sum.',
        category: 'Foundation',
        topic: 'Arrays',
        difficulty: 'Medium',
        section: 'Foundation',
        questionNumber: 3,
        leetcodeNumber: 53,
        link: 'https://leetcode.com/problems/maximum-subarray/'
      },
      
      // Strings questions
      {
        title: 'Valid Anagram',
        description: 'Determine if two strings are anagrams of each other.',
        category: 'Foundation',
        topic: 'Strings',
        difficulty: 'Easy',
        section: 'Foundation',
        questionNumber: 4,
        leetcodeNumber: 242,
        link: 'https://leetcode.com/problems/valid-anagram/'
      },
      {
        title: 'Longest Palindromic Substring',
        description: 'Find the longest palindromic substring in a string.',
        category: 'Foundation',
        topic: 'Strings',
        difficulty: 'Medium',
        section: 'Foundation',
        questionNumber: 5,
        leetcodeNumber: 5,
        link: 'https://leetcode.com/problems/longest-palindromic-substring/'
      },

      // Linked Lists questions
      {
        title: 'Reverse Linked List',
        description: 'Reverse a singly linked list iteratively and recursively.',
        category: 'Foundation',
        topic: 'Linked Lists',
        difficulty: 'Easy',
        section: 'Foundation',
        questionNumber: 6,
        leetcodeNumber: 206,
        link: 'https://leetcode.com/problems/reverse-linked-list/'
      },
      {
        title: 'Merge Two Sorted Lists',
        description: 'Merge two sorted linked lists into one sorted list.',
        category: 'Foundation',
        topic: 'Linked Lists',
        difficulty: 'Easy',
        section: 'Foundation',
        questionNumber: 7,
        leetcodeNumber: 21,
        link: 'https://leetcode.com/problems/merge-two-sorted-lists/'
      },

      // LeetCode questions
      {
        title: 'Container With Most Water',
        description: 'Find two lines that together with x-axis forms a container with most water.',
        category: 'LeetCode',
        topic: 'Two Pointers',
        difficulty: 'Medium',
        section: 'LeetCode',
        questionNumber: 8,
        leetcodeNumber: 11,
        link: 'https://leetcode.com/problems/container-with-most-water/'
      },
      {
        title: 'Longest Substring Without Repeating Characters',
        description: 'Find the length of the longest substring without repeating characters.',
        category: 'LeetCode',
        topic: 'Sliding Window',
        difficulty: 'Medium',
        section: 'LeetCode',
        questionNumber: 9,
        leetcodeNumber: 3,
        link: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/'
      },
      {
        title: 'Climbing Stairs',
        description: 'Count the number of ways to climb n stairs taking 1 or 2 steps at a time.',
        category: 'LeetCode',
        topic: 'Dynamic Programming',
        difficulty: 'Easy',
        section: 'LeetCode',
        questionNumber: 10,
        leetcodeNumber: 70,
        link: 'https://leetcode.com/problems/climbing-stairs/'
      }
    ];

    await Question.insertMany(sampleQuestions);

    console.log('✅ Database seeded successfully!');
    console.log(`📚 Created ${foundationTopics.length + leetcodeTopics.length + interviewTopics.length} topics`);
    console.log(`❓ Created ${sampleQuestions.length} sample questions`);
    console.log('🎯 Created 3 sections: Foundation, LeetCode, Interview Prep');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedDatabase();
