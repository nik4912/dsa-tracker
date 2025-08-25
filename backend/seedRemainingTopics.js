const mongoose = require('mongoose');
const Question = require('./models/Question');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/dsa-tracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const linkedListQuestions = [
  // LINKED LISTS QUESTIONS (30 questions)
  {
    title: "Create a singly linked list with insert and display",
    description: "Implement basic singly linked list with insertion and display operations",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 1,
    link: ""
  },
  {
    title: "Insert at beginning of linked list",
    description: "Insert new node at the beginning of linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 2,
    link: ""
  },
  {
    title: "Insert at end of linked list",
    description: "Insert new node at the end of linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 3,
    link: ""
  },
  {
    title: "Insert at given position in linked list",
    description: "Insert new node at specific position in linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 4,
    link: ""
  },
  {
    title: "Delete first node of linked list",
    description: "Remove the first node from linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 5,
    link: ""
  },
  {
    title: "Delete last node of linked list",
    description: "Remove the last node from linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 6,
    link: ""
  },
  {
    title: "Delete node at given position",
    description: "Remove node at specific position in linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 7,
    link: ""
  },
  {
    title: "Delete node with given value",
    description: "Remove node containing specific value from linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 8,
    link: ""
  },
  {
    title: "Count total nodes in linked list",
    description: "Count total number of nodes in linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 9,
    link: ""
  },
  {
    title: "Find length of linked list using recursion",
    description: "Calculate length of linked list using recursive approach",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 10,
    link: ""
  },
  {
    title: "Reverse a linked list iteratively",
    description: "Reverse linked list using iterative approach",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 11,
    link: ""
  },
  {
    title: "Reverse a linked list recursively",
    description: "Reverse linked list using recursive approach",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 12,
    link: ""
  },
  {
    title: "Search for element in linked list",
    description: "Search for specific element in linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 13,
    link: ""
  },
  {
    title: "Find middle element of linked list",
    description: "Find middle node of linked list (slow-fast pointer technique)",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 14,
    link: ""
  },
  {
    title: "Check if linked list has cycle (loop detection)",
    description: "Detect if linked list contains cycle using Floyd's algorithm",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 15,
    link: ""
  },
  {
    title: "Find nth node from end",
    description: "Find nth node from the end of linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 16,
    link: ""
  },
  {
    title: "Remove duplicates from sorted linked list",
    description: "Remove duplicate nodes from sorted linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 17,
    link: ""
  },
  {
    title: "Remove duplicates from unsorted linked list",
    description: "Remove duplicate nodes from unsorted linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 18,
    link: ""
  },
  {
    title: "Merge two sorted linked lists",
    description: "Merge two sorted linked lists into single sorted list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 19,
    link: ""
  },
  {
    title: "Check if linked list is palindrome",
    description: "Check if linked list forms palindrome",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 20,
    link: ""
  },
  {
    title: "Split linked list into two halves",
    description: "Split linked list into two equal halves",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 21,
    link: ""
  },
  {
    title: "Rotate linked list by k positions",
    description: "Rotate linked list to right by k positions",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 22,
    link: ""
  },
  {
    title: "Add two numbers represented as linked lists",
    description: "Add numbers where each digit is node in linked list",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 23,
    link: ""
  },
  {
    title: "Clone a linked list with random pointers",
    description: "Deep copy linked list with additional random pointers",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 24,
    link: ""
  },
  {
    title: "Intersection point of two linked lists",
    description: "Find node where two linked lists intersect",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 25,
    link: ""
  },
  {
    title: "Implement doubly linked list",
    description: "Create doubly linked list with forward and backward pointers",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 26,
    link: ""
  },
  {
    title: "Implement circular linked list",
    description: "Create circular linked list where last node points to first",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 27,
    link: ""
  },
  {
    title: "Sort linked list using merge sort",
    description: "Sort linked list using merge sort algorithm",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 28,
    link: ""
  },
  {
    title: "Flatten a multilevel linked list",
    description: "Flatten linked list with child pointers to single level",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 29,
    link: ""
  },
  {
    title: "Reverse nodes in k-group",
    description: "Reverse linked list in groups of k nodes",
    category: "Foundation",
    topic: "Linked Lists",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 30,
    link: ""
  }
];

const stackQueueQuestions = [
  // STACKS & QUEUES QUESTIONS (25 questions)
  {
    title: "Implement stack using array",
    description: "Create stack data structure using array with push, pop, top operations",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 1,
    link: ""
  },
  {
    title: "Implement stack using linked list",
    description: "Create stack data structure using linked list",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 2,
    link: ""
  },
  {
    title: "Implement queue using array",
    description: "Create queue data structure using array with enqueue, dequeue operations",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 3,
    link: ""
  },
  {
    title: "Implement queue using linked list",
    description: "Create queue data structure using linked list",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 4,
    link: ""
  },
  {
    title: "Check balanced parentheses",
    description: "Check if parentheses are balanced using stack",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 5,
    link: ""
  },
  {
    title: "Evaluate postfix expression",
    description: "Evaluate postfix expression using stack",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 6,
    link: ""
  },
  {
    title: "Convert infix to postfix",
    description: "Convert infix expression to postfix using stack",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 7,
    link: ""
  },
  {
    title: "Next greater element",
    description: "Find next greater element for each element using stack",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 8,
    link: ""
  },
  {
    title: "Valid parentheses combinations",
    description: "Check if string of parentheses, brackets, braces is valid",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 9,
    link: ""
  },
  {
    title: "Implement two stacks in one array",
    description: "Implement two stacks using single array efficiently",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 10,
    link: ""
  },
  {
    title: "Stack with min() operation in O(1)",
    description: "Design stack with constant time min operation",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 11,
    link: ""
  },
  {
    title: "Reverse string using stack",
    description: "Reverse string using stack data structure",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 12,
    link: ""
  },
  {
    title: "Check if queue is empty/full",
    description: "Implement methods to check queue status",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 13,
    link: ""
  },
  {
    title: "Implement circular queue",
    description: "Create circular queue with fixed size array",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 14,
    link: ""
  },
  {
    title: "Implement priority queue",
    description: "Create priority queue with heap or sorted list",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 15,
    link: ""
  },
  {
    title: "Implement deque (double-ended queue)",
    description: "Create deque with insertion/deletion at both ends",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 16,
    link: ""
  },
  {
    title: "Generate binary numbers from 1 to n using queue",
    description: "Generate binary representations using queue",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 17,
    link: ""
  },
  {
    title: "Sort stack using another stack",
    description: "Sort stack elements using additional stack",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 18,
    link: ""
  },
  {
    title: "Implement stack using two queues",
    description: "Create stack operations using two queues",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 19,
    link: ""
  },
  {
    title: "Implement queue using two stacks",
    description: "Create queue operations using two stacks",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 20,
    link: ""
  },
  {
    title: "Find maximum in sliding window",
    description: "Find maximum element in each sliding window using deque",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 21,
    link: ""
  },
  {
    title: "Largest rectangle in histogram",
    description: "Find largest rectangular area in histogram using stack",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 22,
    link: ""
  },
  {
    title: "Remove duplicate letters using stack",
    description: "Remove duplicate characters maintaining lexicographic order",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 23,
    link: ""
  },
  {
    title: "Design browser history using stacks",
    description: "Implement browser back/forward functionality",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 24,
    link: ""
  },
  {
    title: "Stock span problem",
    description: "Calculate stock span for each day using stack",
    category: "Foundation",
    topic: "Stacks & Queues",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 25,
    link: ""
  }
];

const treeQuestions = [
  // TREES QUESTIONS (35 questions)
  {
    title: "Create a binary tree with basic operations",
    description: "Implement binary tree with insert, search, display operations",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 1,
    link: ""
  },
  {
    title: "Tree traversal - Inorder (Left, Root, Right)",
    description: "Implement inorder traversal of binary tree",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 2,
    link: ""
  },
  {
    title: "Tree traversal - Preorder (Root, Left, Right)",
    description: "Implement preorder traversal of binary tree",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 3,
    link: ""
  },
  {
    title: "Tree traversal - Postorder (Left, Right, Root)",
    description: "Implement postorder traversal of binary tree",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 4,
    link: ""
  },
  {
    title: "Tree traversal - Level order (BFS)",
    description: "Implement level order traversal using queue",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 5,
    link: ""
  },
  {
    title: "Find height/depth of binary tree",
    description: "Calculate maximum depth of binary tree",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 6,
    link: ""
  },
  {
    title: "Count total nodes in binary tree",
    description: "Count total number of nodes in binary tree",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 7,
    link: ""
  },
  {
    title: "Count leaf nodes in binary tree",
    description: "Count nodes with no children in binary tree",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 8,
    link: ""
  },
  {
    title: "Search element in binary tree",
    description: "Search for specific element in binary tree",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 9,
    link: ""
  },
  {
    title: "Find minimum and maximum values in binary tree",
    description: "Find minimum and maximum elements in binary tree",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 10,
    link: ""
  },
  {
    title: "Check if two trees are identical",
    description: "Compare two binary trees for structural and value equality",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 11,
    link: ""
  },
  {
    title: "Mirror/Invert a binary tree",
    description: "Create mirror image of binary tree (swap left and right)",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 12,
    link: ""
  },
  {
    title: "Check if binary tree is symmetric",
    description: "Check if binary tree is mirror of itself",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 13,
    link: ""
  },
  {
    title: "Diameter of binary tree",
    description: "Find longest path between any two nodes",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 14,
    link: ""
  },
  {
    title: "Lowest common ancestor (LCA)",
    description: "Find lowest common ancestor of two nodes",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 15,
    link: ""
  },
  {
    title: "Check if tree is binary search tree (BST)",
    description: "Validate if binary tree satisfies BST property",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 16,
    link: ""
  },
  {
    title: "Insert node in BST",
    description: "Insert new node in binary search tree maintaining BST property",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 17,
    link: ""
  },
  {
    title: "Delete node from BST",
    description: "Delete node from BST handling all cases (leaf, one child, two children)",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 18,
    link: ""
  },
  {
    title: "Find kth smallest element in BST",
    description: "Find kth smallest element in binary search tree",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 19,
    link: ""
  },
  {
    title: "Find kth largest element in BST",
    description: "Find kth largest element in binary search tree",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 20,
    link: ""
  },
  {
    title: "Convert BST to sorted array",
    description: "Convert binary search tree to sorted array using inorder",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 21,
    link: ""
  },
  {
    title: "Convert sorted array to balanced BST",
    description: "Create balanced BST from sorted array",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 22,
    link: ""
  },
  {
    title: "Check if tree is balanced",
    description: "Check if binary tree is height-balanced",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 23,
    link: ""
  },
  {
    title: "Find sum of all nodes",
    description: "Calculate sum of all node values in binary tree",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 24,
    link: ""
  },
  {
    title: "Print all root-to-leaf paths",
    description: "Print all paths from root to leaf nodes",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 25,
    link: ""
  },
  {
    title: "Maximum path sum in binary tree",
    description: "Find maximum sum path between any two nodes",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 26,
    link: ""
  },
  {
    title: "Vertical order traversal",
    description: "Print nodes in vertical order from left to right",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 27,
    link: ""
  },
  {
    title: "Top view of binary tree",
    description: "Print nodes visible from top view",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 28,
    link: ""
  },
  {
    title: "Bottom view of binary tree",
    description: "Print nodes visible from bottom view",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 29,
    link: ""
  },
  {
    title: "Left view of binary tree",
    description: "Print leftmost nodes at each level",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 30,
    link: ""
  },
  {
    title: "Right view of binary tree",
    description: "Print rightmost nodes at each level",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 31,
    link: ""
  },
  {
    title: "Serialize and deserialize binary tree",
    description: "Convert tree to string and reconstruct from string",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 32,
    link: ""
  },
  {
    title: "Construct tree from inorder and preorder",
    description: "Build binary tree from inorder and preorder traversals",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 33,
    link: ""
  },
  {
    title: "Find distance between two nodes",
    description: "Calculate shortest distance between two nodes in tree",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 34,
    link: ""
  },
  {
    title: "Convert binary tree to doubly linked list",
    description: "Convert binary tree to doubly linked list in-place",
    category: "Foundation",
    topic: "Trees",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 35,
    link: ""
  }
];

const addRemainingQuestions = async () => {
  try {
    console.log('🔄 Adding Linked Lists, Stacks & Queues, and Trees questions...');
    
    // Get current max question number
    const maxQuestion = await Question.findOne().sort({ questionNumber: -1 });
    const startNumber = maxQuestion ? maxQuestion.questionNumber + 1 : 1;
    
    // Combine all questions
    const allQuestions = [...linkedListQuestions, ...stackQueueQuestions, ...treeQuestions];
    
    // Update question numbers
    const questionsToAdd = allQuestions.map((q, index) => ({
      ...q,
      questionNumber: startNumber + index
    }));
    
    await Question.insertMany(questionsToAdd);
    
    console.log('✅ Remaining Foundation questions added successfully!');
    console.log(`📊 Added ${linkedListQuestions.length} Linked Lists questions`);
    console.log(`📊 Added ${stackQueueQuestions.length} Stacks & Queues questions`);
    console.log(`📊 Added ${treeQuestions.length} Trees questions`);
    console.log(`📊 Total: ${allQuestions.length} questions`);
    console.log(`🔢 Question numbers: ${startNumber} to ${startNumber + allQuestions.length - 1}`);
    
  } catch (error) {
    console.error('❌ Error adding remaining questions:', error);
  } finally {
    mongoose.connection.close();
  }
};

addRemainingQuestions();
