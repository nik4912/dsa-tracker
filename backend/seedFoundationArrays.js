const mongoose = require('mongoose');
const Question = require('./models/Question');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/dsa-tracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const foundationQuestions = [
  // 1D ARRAY QUESTIONS (52 questions)
  {
    title: "Sum of array elements",
    description: "Calculate the sum of all elements in an array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 1,
    link: ""
  },
  {
    title: "Linear Search (Find element x)",
    description: "Search for a specific element in an array using linear search",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 2,
    link: ""
  },
  {
    title: "Find maximum value in array",
    description: "Find the largest element in an array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 3,
    link: ""
  },
  {
    title: "Find second largest element",
    description: "Find the second largest element in an array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 4,
    link: ""
  },
  {
    title: "Count elements greater than a given number",
    description: "Count how many elements in array are greater than a given number",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 5,
    link: ""
  },
  {
    title: "Product of all array elements",
    description: "Calculate the product of all elements in an array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 6,
    link: ""
  },
  {
    title: "Find minimum value",
    description: "Find the smallest element in an array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 7,
    link: ""
  },
  {
    title: "Check for duplicates",
    description: "Check if an array contains duplicate elements",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 8,
    link: ""
  },
  {
    title: "Find all pairs (doublets) with a given sum",
    description: "Find all pairs of elements that sum to a target value",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 9,
    link: ""
  },
  {
    title: "Reverse the array",
    description: "Reverse all elements in an array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 10,
    link: ""
  },
  {
    title: "Sort array of 0s and 1s",
    description: "Sort an array containing only 0s and 1s",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 11,
    link: ""
  },
  {
    title: "Find second smallest element",
    description: "Find the second smallest element in an array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 12,
    link: ""
  },
  {
    title: "Sort first half ascending, second half descending",
    description: "Sort first half in ascending order and second half in descending order",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 13,
    link: ""
  },
  {
    title: "Find index of first occurrence of x",
    description: "Find the index of first occurrence of element x in array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 14,
    link: ""
  },
  {
    title: "Replace all negative numbers with 0",
    description: "Replace all negative numbers in array with 0",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 15,
    link: ""
  },
  {
    title: "Count even and odd elements in array",
    description: "Count the number of even and odd elements in an array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 16,
    link: ""
  },
  {
    title: "Check if array is sorted",
    description: "Check if array is sorted in ascending or descending order",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 17,
    link: ""
  },
  {
    title: "Rotate array by one position",
    description: "Rotate array by one position to left or right",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 18,
    link: ""
  },
  {
    title: "Rotate array by k positions",
    description: "Rotate array by k positions",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 19,
    link: ""
  },
  {
    title: "Print all elements at even index",
    description: "Print all elements at even indices",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 20,
    link: ""
  },
  {
    title: "Calculate average of all array elements",
    description: "Calculate the average of all elements in array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 21,
    link: ""
  },
  {
    title: "Count frequency of each element",
    description: "Count how many times each element appears in array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 22,
    link: ""
  },
  {
    title: "Find majority element",
    description: "Find element that appears more than n/2 times",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 23,
    link: ""
  },
  {
    title: "Count how many times a given number appears",
    description: "Count occurrences of a specific number in array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 24,
    link: ""
  },
  {
    title: "Find first non-repeating element",
    description: "Find the first element that appears only once",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 25,
    link: ""
  },
  {
    title: "Find all repeating elements",
    description: "Find all elements that appear more than once",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 26,
    link: ""
  },
  {
    title: "Binary Search (on sorted array)",
    description: "Search for element using binary search on sorted array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 27,
    link: ""
  },
  {
    title: "Triplets that sum to a given value",
    description: "Find all triplets that sum to a target value",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 28,
    link: ""
  },
  {
    title: "Count number of pairs with given sum",
    description: "Count pairs of elements that sum to target",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 29,
    link: ""
  },
  {
    title: "Find pair with maximum product",
    description: "Find pair of elements with maximum product",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 30,
    link: ""
  },
  {
    title: "Find the missing number in array 1 to N",
    description: "Find missing number in array containing numbers 1 to N",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 31,
    link: ""
  },
  {
    title: "Find two numbers such that their difference is K",
    description: "Find pair of numbers with difference K",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 32,
    link: ""
  },
  {
    title: "Sort array in ascending/descending order",
    description: "Implement sorting algorithm manually",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 33,
    link: ""
  },
  {
    title: "Sort array of 0s, 1s and 2s (Dutch Flag Algorithm)",
    description: "Sort array containing only 0s, 1s and 2s",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 34,
    link: ""
  },
  {
    title: "Remove duplicates from a sorted array",
    description: "Remove duplicate elements from sorted array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 35,
    link: ""
  },
  {
    title: "Remove duplicates from an unsorted array",
    description: "Remove duplicate elements from unsorted array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 36,
    link: ""
  },
  {
    title: "Move all zeroes to the end",
    description: "Move all zero elements to end without changing order",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 37,
    link: ""
  },
  {
    title: "Move all negative numbers to the beginning",
    description: "Move all negative numbers to beginning of array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 38,
    link: ""
  },
  {
    title: "Separate even and odd numbers",
    description: "Separate even and odd numbers in array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 39,
    link: ""
  },
  {
    title: "Find element which appears only once",
    description: "Find element that appears once while others appear twice",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 40,
    link: ""
  },
  {
    title: "Find second most frequent element",
    description: "Find element with second highest frequency",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 41,
    link: ""
  },
  {
    title: "Compute prefix sum array",
    description: "Create prefix sum array from given array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 42,
    link: ""
  },
  {
    title: "Find smallest positive missing number",
    description: "Find smallest positive number missing from array",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 43,
    link: ""
  },
  {
    title: "Count number of subarrays with even sum",
    description: "Count subarrays having even sum",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 44,
    link: ""
  },
  {
    title: "Find longest subarray with given sum",
    description: "Find longest subarray with specified sum",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 45,
    link: ""
  },
  {
    title: "Find max sum subarray (Kadane's Algorithm)",
    description: "Find maximum sum of contiguous subarray",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 46,
    link: ""
  },
  {
    title: "Compute difference between sum of even and odd indexed elements",
    description: "Calculate difference between sum at even and odd indices",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 47,
    link: ""
  },
  {
    title: "Empty array check",
    description: "Handle and check for empty array cases",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 48,
    link: ""
  },
  {
    title: "All elements same",
    description: "Handle array where all elements are same",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 49,
    link: ""
  },
  {
    title: "Single element array",
    description: "Handle array with single element",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 50,
    link: ""
  },
  {
    title: "Negative values only",
    description: "Handle array with only negative values",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 51,
    link: ""
  },
  {
    title: "Array with both large +ve and -ve numbers",
    description: "Handle array with large positive and negative numbers",
    category: "Foundation",
    topic: "Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 52,
    link: ""
  },

  // 2D ARRAY QUESTIONS (50 questions)
  {
    title: "Store roll no & marks of student",
    description: "Create 2D array to store student roll numbers and marks",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 53,
    link: ""
  },
  {
    title: "Largest element in a matrix",
    description: "Find the largest element in a 2D matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 54,
    link: ""
  },
  {
    title: "Sum of the matrix",
    description: "Calculate sum of all elements in matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 55,
    link: ""
  },
  {
    title: "Minimum element in a matrix",
    description: "Find the smallest element in a 2D matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 56,
    link: ""
  },
  {
    title: "Second largest element in matrix",
    description: "Find second largest element in 2D matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 57,
    link: ""
  },
  {
    title: "Transpose of a matrix",
    description: "Find transpose of given matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 58,
    link: ""
  },
  {
    title: "Reverse matrix (row-wise or column-wise)",
    description: "Reverse matrix elements row-wise or column-wise",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 59,
    link: ""
  },
  {
    title: "Wave print (zigzag pattern traversal)",
    description: "Print matrix in wave/zigzag pattern",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 60,
    link: ""
  },
  {
    title: "Pascal's triangle/tree",
    description: "Generate Pascal's triangle using 2D array",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 61,
    link: ""
  },
  {
    title: "Addition of two matrices",
    description: "Add two matrices and store result",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 62,
    link: ""
  },
  {
    title: "Print row number with maximum sum",
    description: "Find and print row with maximum sum",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 63,
    link: ""
  },
  {
    title: "Print both diagonals of square matrix",
    description: "Print primary and secondary diagonals",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 64,
    link: ""
  },
  {
    title: "Rotate matrix 90° anti-clockwise",
    description: "Rotate matrix 90 degrees anti-clockwise",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 65,
    link: ""
  },
  {
    title: "Set matrix rows and columns to 0 if any element is 0",
    description: "Set entire row and column to 0 if element is 0",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 66,
    link: ""
  },
  {
    title: "Find median in row-wise sorted matrix",
    description: "Find median element in row-wise sorted matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 67,
    link: ""
  },
  {
    title: "Row with maximum number of 1s",
    description: "Find row with maximum number of 1s",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 68,
    link: ""
  },
  {
    title: "Print elements in sorted order (row-column wise sorted matrix)",
    description: "Print all elements in sorted order from row-column sorted matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 69,
    link: ""
  },
  {
    title: "Find specific pair in matrix",
    description: "Find specific pair of elements in matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 70,
    link: ""
  },
  {
    title: "Kth smallest element in a sorted matrix",
    description: "Find Kth smallest element in sorted matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 71,
    link: ""
  },
  {
    title: "Common elements in all rows",
    description: "Find elements common to all rows",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 72,
    link: ""
  },
  {
    title: "Count even and odd numbers in matrix",
    description: "Count even and odd numbers in 2D matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 73,
    link: ""
  },
  {
    title: "Multiply two matrices",
    description: "Multiply two matrices and store result",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 74,
    link: ""
  },
  {
    title: "Store and print upper & lower triangular matrices",
    description: "Extract upper and lower triangular parts",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 75,
    link: ""
  },
  {
    title: "Search element in matrix",
    description: "Search for specific element in 2D matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 76,
    link: ""
  },
  {
    title: "Find frequency of a number in the matrix",
    description: "Count occurrences of number in matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 77,
    link: ""
  },
  {
    title: "Find row-wise and column-wise sum",
    description: "Calculate sum of each row and column",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 78,
    link: ""
  },
  {
    title: "Swap two rows / two columns in matrix",
    description: "Swap two rows or two columns in matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 79,
    link: ""
  },
  {
    title: "Mirror image of matrix (horizontal flip)",
    description: "Create horizontal mirror image of matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 80,
    link: ""
  },
  {
    title: "Boundary traversal of matrix",
    description: "Traverse only boundary elements of matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 81,
    link: ""
  },
  {
    title: "Count total prime numbers in a matrix",
    description: "Count prime numbers in 2D matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 82,
    link: ""
  },
  {
    title: "Spiral order traversal of a matrix",
    description: "Print matrix in spiral order",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 83,
    link: ""
  },
  {
    title: "Diagonal sum (primary + secondary diagonals)",
    description: "Calculate sum of both diagonals",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 84,
    link: ""
  },
  {
    title: "Saddle point in matrix",
    description: "Find element that is min in its row and max in column",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 85,
    link: ""
  },
  {
    title: "Convert 2D matrix to 1D array",
    description: "Flatten 2D matrix to 1D array",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 86,
    link: ""
  },
  {
    title: "Convert 1D array to 2D matrix",
    description: "Convert 1D array to 2D matrix given dimensions",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 87,
    link: ""
  },
  {
    title: "Sort each row of the matrix",
    description: "Sort all rows of matrix individually",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 88,
    link: ""
  },
  {
    title: "Sort each column of the matrix",
    description: "Sort all columns of matrix individually",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 89,
    link: ""
  },
  {
    title: "Check if matrix is symmetric",
    description: "Check if matrix is symmetric about main diagonal",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 90,
    link: ""
  },
  {
    title: "Check if matrix is identity matrix",
    description: "Check if given matrix is identity matrix",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 91,
    link: ""
  },
  {
    title: "Find the determinant of a 2x2 or 3x3 matrix",
    description: "Calculate determinant of small matrices",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 92,
    link: ""
  },
  {
    title: "Search a key in a matrix with sorted rows and columns",
    description: "Search element in row-column sorted matrix using staircase search",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 93,
    link: ""
  },
  {
    title: "Check if all rows are circular rotations of each other",
    description: "Verify if all rows are rotations of first row",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 94,
    link: ""
  },
  {
    title: "Find submatrix with maximum sum",
    description: "Find rectangular submatrix with maximum sum",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 95,
    link: ""
  },
  {
    title: "Print matrix in Z-shape",
    description: "Print matrix elements in Z-shape pattern",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 96,
    link: ""
  },
  {
    title: "Matrix multiplication optimized for sparse matrices",
    description: "Efficiently multiply sparse matrices",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 97,
    link: ""
  },
  {
    title: "Count square submatrices with all 1s",
    description: "Count number of square submatrices containing only 1s",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 98,
    link: ""
  },
  {
    title: "Check if matrix is magic square",
    description: "Check if matrix is a magic square",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 99,
    link: ""
  },
  {
    title: "Find maximum size square sub-matrix with all 1s",
    description: "Find largest square submatrix with all 1s",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 100,
    link: ""
  },
  {
    title: "Rotate matrix 180° or 270°",
    description: "Rotate matrix by 180 or 270 degrees",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 101,
    link: ""
  },
  {
    title: "Print matrix in snake pattern",
    description: "Print matrix in snake pattern traversal",
    category: "Foundation",
    topic: "2D Arrays",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 102,
    link: ""
  }
];

const addFoundationQuestions = async () => {
  try {
    console.log('🔄 Adding Foundation Array questions...');
    
    // Get current max question number
    const maxQuestion = await Question.findOne().sort({ questionNumber: -1 });
    const startNumber = maxQuestion ? maxQuestion.questionNumber + 1 : 1;
    
    // Update question numbers
    const questionsToAdd = foundationQuestions.map((q, index) => ({
      ...q,
      questionNumber: startNumber + index
    }));
    
    await Question.insertMany(questionsToAdd);
    
    console.log('✅ Foundation Array questions added successfully!');
    console.log(`📊 Added ${foundationQuestions.length} questions`);
    console.log(`🔢 Question numbers: ${startNumber} to ${startNumber + foundationQuestions.length - 1}`);
    
  } catch (error) {
    console.error('❌ Error adding Foundation questions:', error);
  } finally {
    mongoose.connection.close();
  }
};

addFoundationQuestions();
