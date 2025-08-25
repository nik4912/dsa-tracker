const mongoose = require('mongoose');
const Question = require('./models/Question');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/dsa-tracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const leetcodeQuestions = [
  // ARRAY 1D/2D QUESTIONS
  // EASY
  { questionNumber: 1, title: "Two Sum", topic: "Arrays", difficulty: "Easy", link: "https://leetcode.com/problems/two-sum/" },
  { questionNumber: 26, title: "Remove Duplicates from Sorted Array", topic: "Arrays", difficulty: "Easy", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/" },
  { questionNumber: 88, title: "Merge Sorted Array", topic: "Arrays", difficulty: "Easy", link: "https://leetcode.com/problems/merge-sorted-array/" },
  { questionNumber: 118, title: "Pascal's Triangle", topic: "Arrays", difficulty: "Easy", link: "https://leetcode.com/problems/pascals-triangle/" },
  { questionNumber: 121, title: "Best Time to Buy and Sell Stock", topic: "Arrays", difficulty: "Easy", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
  { questionNumber: 136, title: "Single Number", topic: "Arrays", difficulty: "Easy", link: "https://leetcode.com/problems/single-number/" },
  { questionNumber: 283, title: "Move Zeroes", topic: "Arrays", difficulty: "Easy", link: "https://leetcode.com/problems/move-zeroes/" },
  { questionNumber: 1572, title: "Matrix Diagonal Sum", topic: "Arrays", difficulty: "Easy", link: "https://leetcode.com/problems/matrix-diagonal-sum/" },
  { questionNumber: 2341, title: "Maximum Number of Pairs in Array", topic: "Arrays", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-number-of-pairs-in-array/" },
  { questionNumber: 2965, title: "Find Missing and Repeated Values", topic: "Arrays", difficulty: "Easy", link: "https://leetcode.com/problems/find-missing-and-repeated-values/" },
  
  // MEDIUM
  { questionNumber: 11, title: "Container With Most Water", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/container-with-most-water/" },
  { questionNumber: 15, title: "3Sum", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/3sum/" },
  { questionNumber: 18, title: "4Sum", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/4sum/" },
  { questionNumber: 31, title: "Next Permutation", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/next-permutation/" },
  { questionNumber: 50, title: "Pow(x, n)", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/powx-n/" },
  { questionNumber: 53, title: "Maximum Subarray", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-subarray/" },
  { questionNumber: 54, title: "Spiral Matrix", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/spiral-matrix/" },
  { questionNumber: 56, title: "Merge Intervals", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/merge-intervals/" },
  { questionNumber: 59, title: "Spiral Matrix II", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/spiral-matrix-ii/" },
  { questionNumber: 73, title: "Set Matrix Zeroes", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/set-matrix-zeroes/" },
  { questionNumber: 74, title: "Search a 2D Matrix", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/search-a-2d-matrix/" },
  { questionNumber: 75, title: "Sort Colors", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/sort-colors/" },
  { questionNumber: 79, title: "Word Search", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/word-search/" },
  { questionNumber: 122, title: "Best Time to Buy and Sell Stock II", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/" },
  { questionNumber: 123, title: "Best Time to Buy and Sell Stock III", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/" },
  { questionNumber: 152, title: "Maximum Product Subarray", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-product-subarray/" },
  { questionNumber: 238, title: "Product of Array Except Self", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/product-of-array-except-self/" },
  { questionNumber: 240, title: "Search a 2D Matrix II", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/search-a-2d-matrix-ii/" },
  { questionNumber: 287, title: "Find the Duplicate Number", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/find-the-duplicate-number/" },
  { questionNumber: 560, title: "Subarray Sum Equals K", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/subarray-sum-equals-k/" },
  { questionNumber: 861, title: "Score After Flipping Matrix", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/score-after-flipping-matrix/" },
  { questionNumber: 1583, title: "Count Unhappy Friends", topic: "Arrays", difficulty: "Medium", link: "https://leetcode.com/problems/count-unhappy-friends/" },

  // HARD
  { questionNumber: 42, title: "Trapping Rain Water", topic: "Arrays", difficulty: "Hard", link: "https://leetcode.com/problems/trapping-rain-water/" },
  { questionNumber: 84, title: "Largest Rectangle in Histogram", topic: "Arrays", difficulty: "Hard", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/" },
  { questionNumber: 239, title: "Sliding Window Maximum", topic: "Arrays", difficulty: "Hard", link: "https://leetcode.com/problems/sliding-window-maximum/" },

  // STRING QUESTIONS
  // EASY
  { questionNumber: 14, title: "Longest Common Prefix", topic: "Strings", difficulty: "Easy", link: "https://leetcode.com/problems/longest-common-prefix/" },
  { questionNumber: 125, title: "Valid Palindrome", topic: "Strings", difficulty: "Easy", link: "https://leetcode.com/problems/valid-palindrome/" },
  { questionNumber: 205, title: "Isomorphic Strings", topic: "Strings", difficulty: "Easy", link: "https://leetcode.com/problems/isomorphic-strings/" },
  { questionNumber: 242, title: "Valid Anagram", topic: "Strings", difficulty: "Easy", link: "https://leetcode.com/problems/valid-anagram/" },
  { questionNumber: 709, title: "To Lower Case", topic: "Strings", difficulty: "Easy", link: "https://leetcode.com/problems/to-lower-case/" },

  // MEDIUM
  { questionNumber: 3, title: "Longest Substring Without Repeating Characters", topic: "Strings", difficulty: "Medium", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
  { questionNumber: 49, title: "Group Anagrams", topic: "Strings", difficulty: "Medium", link: "https://leetcode.com/problems/group-anagrams/" },
  { questionNumber: 151, title: "Reverse Words in a String", topic: "Strings", difficulty: "Medium", link: "https://leetcode.com/problems/reverse-words-in-a-string/" },
  { questionNumber: 443, title: "String Compression", topic: "Strings", difficulty: "Medium", link: "https://leetcode.com/problems/string-compression/" },
  { questionNumber: 567, title: "Permutation in String", topic: "Strings", difficulty: "Medium", link: "https://leetcode.com/problems/permutation-in-string/" },
  { questionNumber: 1248, title: "Count Number of Nice Subarrays", topic: "Strings", difficulty: "Medium", link: "https://leetcode.com/problems/count-number-of-nice-subarrays/" },
  { questionNumber: 1910, title: "Remove All Occurrences of a Substring", topic: "Strings", difficulty: "Medium", link: "https://leetcode.com/problems/remove-all-occurrences-of-a-substring/" },

  // HARD
  { questionNumber: 76, title: "Minimum Window Substring", topic: "Strings", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-window-substring/" },
  { questionNumber: 1392, title: "Longest Happy Prefix", topic: "Strings", difficulty: "Hard", link: "https://leetcode.com/problems/longest-happy-prefix/" },

  // SORTING QUESTIONS
  // EASY
  { questionNumber: 169, title: "Majority Element", topic: "Sorting", difficulty: "Easy", link: "https://leetcode.com/problems/majority-element/" },
  { questionNumber: 455, title: "Assign Cookies", topic: "Sorting", difficulty: "Easy", link: "https://leetcode.com/problems/assign-cookies/" },
  { questionNumber: 268, title: "Missing Number", topic: "Sorting", difficulty: "Easy", link: "https://leetcode.com/problems/missing-number/" },
  { questionNumber: 448, title: "Find All Numbers Disappeared in an Array", topic: "Sorting", difficulty: "Easy", link: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/" },

  // MEDIUM
  { questionNumber: 287, title: "Find the Duplicate Number", topic: "Sorting", difficulty: "Medium", link: "https://leetcode.com/problems/find-the-duplicate-number/" },

  // HARD
  { questionNumber: 41, title: "First Missing Positive", topic: "Sorting", difficulty: "Hard", link: "https://leetcode.com/problems/first-missing-positive/" },
  { questionNumber: 493, title: "Reverse Pairs", topic: "Sorting", difficulty: "Hard", link: "https://leetcode.com/problems/reverse-pairs/" },

  // SEARCHING QUESTIONS
  // EASY
  { questionNumber: 704, title: "Binary Search", topic: "Searching", difficulty: "Easy", link: "https://leetcode.com/problems/binary-search/" },
  { questionNumber: 69, title: "Sqrt(x)", topic: "Searching", difficulty: "Easy", link: "https://leetcode.com/problems/sqrtx/" },

  // MEDIUM
  { questionNumber: 33, title: "Search in Rotated Sorted Array", topic: "Searching", difficulty: "Medium", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
  { questionNumber: 34, title: "Find First and Last Position of Element in Sorted Array", topic: "Searching", difficulty: "Medium", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
  { questionNumber: 540, title: "Single Element in a Sorted Array", topic: "Searching", difficulty: "Medium", link: "https://leetcode.com/problems/single-element-in-a-sorted-array/" },
  { questionNumber: 633, title: "Sum of Square Numbers", topic: "Searching", difficulty: "Medium", link: "https://leetcode.com/problems/sum-of-square-numbers/" },
  { questionNumber: 658, title: "Find K Closest Elements", topic: "Searching", difficulty: "Medium", link: "https://leetcode.com/problems/find-k-closest-elements/" },
  { questionNumber: 852, title: "Peak Index in a Mountain Array", topic: "Searching", difficulty: "Medium", link: "https://leetcode.com/problems/peak-index-in-a-mountain-array/" },
  { questionNumber: 875, title: "Koko Eating Bananas", topic: "Searching", difficulty: "Medium", link: "https://leetcode.com/problems/koko-eating-bananas/" },
  { questionNumber: 1011, title: "Capacity To Ship Packages Within D Days", topic: "Searching", difficulty: "Medium", link: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/" },
  { questionNumber: 2064, title: "Minimized Maximum of Products Distributed to Any Store", topic: "Searching", difficulty: "Medium", link: "https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/" },
  { questionNumber: 2187, title: "Minimum Time to Complete Trips", topic: "Searching", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-time-to-complete-trips/" },

  // SLIDING WINDOW QUESTIONS
  // MEDIUM
  { questionNumber: 209, title: "Minimum Size Subarray Sum", topic: "Sliding Window", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-size-subarray-sum/" },
  { questionNumber: 713, title: "Subarray Product Less Than K", topic: "Sliding Window", difficulty: "Medium", link: "https://leetcode.com/problems/subarray-product-less-than-k/" },
  { questionNumber: 1004, title: "Max Consecutive Ones III", topic: "Sliding Window", difficulty: "Medium", link: "https://leetcode.com/problems/max-consecutive-ones-iii/" },
  { questionNumber: 1052, title: "Grumpy Bookstore Owner", topic: "Sliding Window", difficulty: "Medium", link: "https://leetcode.com/problems/grumpy-bookstore-owner/" },
  { questionNumber: 1248, title: "Count Number of Nice Subarrays", topic: "Sliding Window", difficulty: "Medium", link: "https://leetcode.com/problems/count-number-of-nice-subarrays/" },
  { questionNumber: 1343, title: "Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold", topic: "Sliding Window", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/" },
  { questionNumber: 1493, title: "Longest Subarray of 1's After Deleting One Element", topic: "Sliding Window", difficulty: "Medium", link: "https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/" },

  // HARD
  { questionNumber: 2302, title: "Count Subarrays With Score Less Than K", topic: "Sliding Window", difficulty: "Hard", link: "https://leetcode.com/problems/count-subarrays-with-score-less-than-k/" },

  // PREFIX SUM QUESTIONS
  // EASY
  { questionNumber: 724, title: "Find Pivot Index", topic: "Prefix Sum", difficulty: "Easy", link: "https://leetcode.com/problems/find-pivot-index/" },
  { questionNumber: 1480, title: "Running Sum of 1d Array", topic: "Prefix Sum", difficulty: "Easy", link: "https://leetcode.com/problems/running-sum-of-1d-array/" },
  { questionNumber: 2389, title: "Longest Subsequence With Limited Sum", topic: "Prefix Sum", difficulty: "Easy", link: "https://leetcode.com/problems/longest-subsequence-with-limited-sum/" },

  // MEDIUM
  { questionNumber: 238, title: "Product of Array Except Self", topic: "Prefix Sum", difficulty: "Medium", link: "https://leetcode.com/problems/product-of-array-except-self/" },
  { questionNumber: 1109, title: "Corporate Flight Bookings", topic: "Prefix Sum", difficulty: "Medium", link: "https://leetcode.com/problems/corporate-flight-bookings/" },
  { questionNumber: 2483, title: "Minimum Penalty for a Shop", topic: "Prefix Sum", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-penalty-for-a-shop/" },
  { questionNumber: 2640, title: "Find the Score of All Prefixes of an Array", topic: "Prefix Sum", difficulty: "Medium", link: "https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/" },

  // HARD
  { questionNumber: 1402, title: "Reducing Dishes", topic: "Prefix Sum", difficulty: "Hard", link: "https://leetcode.com/problems/reducing-dishes/" },

  // MATHS QUESTIONS
  // EASY
  { questionNumber: 263, title: "Ugly Number", topic: "Maths", difficulty: "Easy", link: "https://leetcode.com/problems/ugly-number/" },
  { questionNumber: 507, title: "Perfect Number", topic: "Maths", difficulty: "Easy", link: "https://leetcode.com/problems/perfect-number/" },
  { questionNumber: 2614, title: "Prime In Diagonal", topic: "Maths", difficulty: "Easy", link: "https://leetcode.com/problems/prime-in-diagonal/" },

  // MEDIUM
  { questionNumber: 204, title: "Count Primes", topic: "Maths", difficulty: "Medium", link: "https://leetcode.com/problems/count-primes/" },
  { questionNumber: 650, title: "2 Keys Keyboard", topic: "Maths", difficulty: "Medium", link: "https://leetcode.com/problems/2-keys-keyboard/" },
  { questionNumber: 2507, title: "Smallest Value After Replacing With Sum of Prime Factors", topic: "Maths", difficulty: "Medium", link: "https://leetcode.com/problems/smallest-value-after-replacing-with-sum-of-prime-factors/" },
  { questionNumber: 2521, title: "Distinct Prime Factors of Product of Array", topic: "Maths", difficulty: "Medium", link: "https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/" },

  // RECURSION QUESTIONS
  // MEDIUM
  { questionNumber: 22, title: "Generate Parentheses", topic: "Recursion", difficulty: "Medium", link: "https://leetcode.com/problems/generate-parentheses/" },
  { questionNumber: 38, title: "Count and Say", topic: "Recursion", difficulty: "Medium", link: "https://leetcode.com/problems/count-and-say/" },
  { questionNumber: 39, title: "Combination Sum", topic: "Recursion", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum/" },
  { questionNumber: 40, title: "Combination Sum II", topic: "Recursion", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum-ii/" },
  { questionNumber: 78, title: "Subsets", topic: "Recursion", difficulty: "Medium", link: "https://leetcode.com/problems/subsets/" },
  { questionNumber: 90, title: "Subsets II", topic: "Recursion", difficulty: "Medium", link: "https://leetcode.com/problems/subsets-ii/" },
  { questionNumber: 131, title: "Palindrome Partitioning", topic: "Recursion", difficulty: "Medium", link: "https://leetcode.com/problems/palindrome-partitioning/" },
  { questionNumber: 316, title: "Remove Duplicate Letters", topic: "Recursion", difficulty: "Medium", link: "https://leetcode.com/problems/remove-duplicate-letters/" },
  { questionNumber: 779, title: "K-th Symbol in Grammar", topic: "Recursion", difficulty: "Medium", link: "https://leetcode.com/problems/k-th-symbol-in-grammar/" },

  // HARD
  { questionNumber: 60, title: "Permutation Sequence", topic: "Recursion", difficulty: "Hard", link: "https://leetcode.com/problems/permutation-sequence/" },
  { questionNumber: 761, title: "Special Binary String", topic: "Recursion", difficulty: "Hard", link: "https://leetcode.com/problems/special-binary-string/" },

  // BACKTRACKING QUESTIONS
  // MEDIUM
  { questionNumber: 17, title: "Letter Combinations of a Phone Number", topic: "Backtracking", difficulty: "Medium", link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/" },
  { questionNumber: 46, title: "Permutations", topic: "Backtracking", difficulty: "Medium", link: "https://leetcode.com/problems/permutations/" },
  { questionNumber: 62, title: "Unique Paths", topic: "Backtracking", difficulty: "Medium", link: "https://leetcode.com/problems/unique-paths/" },
  { questionNumber: 912, title: "Sort an Array", topic: "Backtracking", difficulty: "Medium", link: "https://leetcode.com/problems/sort-an-array/" },
  { questionNumber: 2596, title: "Check Knight Tour Configuration", topic: "Backtracking", difficulty: "Medium", link: "https://leetcode.com/problems/check-knight-tour-configuration/" },

  // HARD
  { questionNumber: 37, title: "Sudoku Solver", topic: "Backtracking", difficulty: "Hard", link: "https://leetcode.com/problems/sudoku-solver/" },
  { questionNumber: 51, title: "N-Queens", topic: "Backtracking", difficulty: "Hard", link: "https://leetcode.com/problems/n-queens/" },

  // LINKED LIST QUESTIONS
  // EASY
  { questionNumber: 21, title: "Merge Two Sorted Lists", topic: "Linked Lists", difficulty: "Easy", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
  { questionNumber: 83, title: "Remove Duplicates from Sorted List", topic: "Linked Lists", difficulty: "Easy", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-list/" },
  { questionNumber: 141, title: "Linked List Cycle", topic: "Linked Lists", difficulty: "Easy", link: "https://leetcode.com/problems/linked-list-cycle/" },
  { questionNumber: 160, title: "Intersection of Two Linked Lists", topic: "Linked Lists", difficulty: "Easy", link: "https://leetcode.com/problems/intersection-of-two-linked-lists/" },
  { questionNumber: 206, title: "Reverse Linked List", topic: "Linked Lists", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-linked-list/" },
  { questionNumber: 234, title: "Palindrome Linked List", topic: "Linked Lists", difficulty: "Easy", link: "https://leetcode.com/problems/palindrome-linked-list/" },
  { questionNumber: 876, title: "Middle of the Linked List", topic: "Linked Lists", difficulty: "Easy", link: "https://leetcode.com/problems/middle-of-the-linked-list/" },
  { questionNumber: 1290, title: "Convert Binary Number in a Linked List to Integer", topic: "Linked Lists", difficulty: "Easy", link: "https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/" },

  // MEDIUM
  { questionNumber: 2, title: "Add Two Numbers", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/add-two-numbers/" },
  { questionNumber: 19, title: "Remove Nth Node From End of List", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
  { questionNumber: 61, title: "Rotate List", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/rotate-list/" },
  { questionNumber: 82, title: "Remove Duplicates from Sorted List II", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/" },
  { questionNumber: 86, title: "Partition List", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/partition-list/" },
  { questionNumber: 92, title: "Reverse Linked List II", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/reverse-linked-list-ii/" },
  { questionNumber: 138, title: "Copy List with Random Pointer", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" },
  { questionNumber: 142, title: "Linked List Cycle II", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/linked-list-cycle-ii/" },
  { questionNumber: 143, title: "Reorder List", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/reorder-list/" },
  { questionNumber: 147, title: "Insertion Sort List", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/insertion-sort-list/" },
  { questionNumber: 148, title: "Sort List", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/sort-list/" },
  { questionNumber: 237, title: "Delete Node in a Linked List", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/delete-node-in-a-linked-list/" },
  { questionNumber: 328, title: "Odd Even Linked List", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/odd-even-linked-list/" },
  { questionNumber: 430, title: "Flatten a Multilevel Doubly Linked List", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/" },
  { questionNumber: 725, title: "Split Linked List in Parts", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/split-linked-list-in-parts/" },
  { questionNumber: 1669, title: "Merge In Between Linked Lists", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/merge-in-between-linked-lists/" },
  { questionNumber: 1721, title: "Swapping Nodes in a Linked List", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/swapping-nodes-in-a-linked-list/" },
  { questionNumber: 2058, title: "Find the Minimum and Maximum Number of Nodes Between Critical Points", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/" },
  { questionNumber: 2074, title: "Reverse Nodes in Even Length Groups", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/reverse-nodes-in-even-length-groups/" },
  { questionNumber: 2095, title: "Delete the Middle Node of a Linked List", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/" },
  { questionNumber: 2326, title: "Spiral Matrix IV", topic: "Linked Lists", difficulty: "Medium", link: "https://leetcode.com/problems/spiral-matrix-iv/" },

  // HARD
  { questionNumber: 23, title: "Merge k Sorted Lists", topic: "Linked Lists", difficulty: "Hard", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
  { questionNumber: 25, title: "Reverse Nodes in k-Group", topic: "Linked Lists", difficulty: "Hard", link: "https://leetcode.com/problems/reverse-nodes-in-k-group/" },

  // STACK QUESTIONS
  // EASY
  { questionNumber: 20, title: "Valid Parentheses", topic: "Stacks", difficulty: "Easy", link: "https://leetcode.com/problems/valid-parentheses/" },
  { questionNumber: 682, title: "Baseball Game", topic: "Stacks", difficulty: "Easy", link: "https://leetcode.com/problems/baseball-game/" },
  { questionNumber: 1475, title: "Final Prices With a Special Discount in a Shop", topic: "Stacks", difficulty: "Easy", link: "https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/" },

  // MEDIUM
  { questionNumber: 155, title: "Min Stack", topic: "Stacks", difficulty: "Medium", link: "https://leetcode.com/problems/min-stack/" },
  { questionNumber: 1019, title: "Next Greater Node In Linked List", topic: "Stacks", difficulty: "Medium", link: "https://leetcode.com/problems/next-greater-node-in-linked-list/" },
  { questionNumber: 2487, title: "Remove Nodes From Linked List", topic: "Stacks", difficulty: "Medium", link: "https://leetcode.com/problems/remove-nodes-from-linked-list/" },

  // HARD
  { questionNumber: 84, title: "Largest Rectangle in Histogram", topic: "Stacks", difficulty: "Hard", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/" },
  { questionNumber: 85, title: "Maximal Rectangle", topic: "Stacks", difficulty: "Hard", link: "https://leetcode.com/problems/maximal-rectangle/" },
  { questionNumber: 239, title: "Sliding Window Maximum", topic: "Stacks", difficulty: "Hard", link: "https://leetcode.com/problems/sliding-window-maximum/" },
  { questionNumber: 1944, title: "Number of Visible People in a Queue", topic: "Stacks", difficulty: "Hard", link: "https://leetcode.com/problems/number-of-visible-people-in-a-queue/" },

  // QUEUE QUESTIONS
  // EASY
  { questionNumber: 232, title: "Implement Queue using Stacks", topic: "Queues", difficulty: "Easy", link: "https://leetcode.com/problems/implement-queue-using-stacks/" },
  { questionNumber: 1700, title: "Number of Students Unable to Eat Lunch", topic: "Queues", difficulty: "Easy", link: "https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/" },

  // MEDIUM
  { questionNumber: 622, title: "Design Circular Queue", topic: "Queues", difficulty: "Medium", link: "https://leetcode.com/problems/design-circular-queue/" },
  { questionNumber: 641, title: "Design Circular Deque", topic: "Queues", difficulty: "Medium", link: "https://leetcode.com/problems/design-circular-deque/" },
  { questionNumber: 649, title: "Dota2 Senate", topic: "Queues", difficulty: "Medium", link: "https://leetcode.com/problems/dota2-senate/" },
  { questionNumber: 950, title: "Reveal Cards In Increasing Order", topic: "Queues", difficulty: "Medium", link: "https://leetcode.com/problems/reveal-cards-in-increasing-order/" },

  // HARD
  { questionNumber: 239, title: "Sliding Window Maximum", topic: "Queues", difficulty: "Hard", link: "https://leetcode.com/problems/sliding-window-maximum/" },

  // STACKS & QUEUES COMBINED
  // EASY
  { questionNumber: 225, title: "Implement Stack using Queues", topic: "Stacks & Queues", difficulty: "Easy", link: "https://leetcode.com/problems/implement-stack-using-queues/" },
  { questionNumber: 387, title: "First Unique Character in a String", topic: "Stacks & Queues", difficulty: "Easy", link: "https://leetcode.com/problems/first-unique-character-in-a-string/" },
  { questionNumber: 496, title: "Next Greater Element I", topic: "Stacks & Queues", difficulty: "Easy", link: "https://leetcode.com/problems/next-greater-element-i/" },
  { questionNumber: 2073, title: "Time Needed to Buy Tickets", topic: "Stacks & Queues", difficulty: "Easy", link: "https://leetcode.com/problems/time-needed-to-buy-tickets/" },

  // MEDIUM
  { questionNumber: 134, title: "Gas Station", topic: "Stacks & Queues", difficulty: "Medium", link: "https://leetcode.com/problems/gas-station/" },
  { questionNumber: 146, title: "LRU Cache", topic: "Stacks & Queues", difficulty: "Medium", link: "https://leetcode.com/problems/lru-cache/" },
  { questionNumber: 901, title: "Online Stock Span", topic: "Stacks & Queues", difficulty: "Medium", link: "https://leetcode.com/problems/online-stock-span/" },
  { questionNumber: 994, title: "Rotting Oranges", topic: "Stacks & Queues", difficulty: "Medium", link: "https://leetcode.com/problems/rotting-oranges/" },
  { questionNumber: 1856, title: "Maximum Subarray Min-Product", topic: "Stacks & Queues", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-subarray-min-product/" },

  // BINARY TREE QUESTIONS
  // EASY
  { questionNumber: 94, title: "Binary Tree Inorder Traversal", topic: "Binary Trees", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
  { questionNumber: 100, title: "Same Tree", topic: "Binary Trees", difficulty: "Easy", link: "https://leetcode.com/problems/same-tree/" },
  { questionNumber: 101, title: "Symmetric Tree", topic: "Binary Trees", difficulty: "Easy", link: "https://leetcode.com/problems/symmetric-tree/" },
  { questionNumber: 110, title: "Balanced Binary Tree", topic: "Binary Trees", difficulty: "Easy", link: "https://leetcode.com/problems/balanced-binary-tree/" },
  { questionNumber: 144, title: "Binary Tree Preorder Traversal", topic: "Binary Trees", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-preorder-traversal/" },
  { questionNumber: 145, title: "Binary Tree Postorder Traversal", topic: "Binary Trees", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-postorder-traversal/" },
  { questionNumber: 226, title: "Invert Binary Tree", topic: "Binary Trees", difficulty: "Easy", link: "https://leetcode.com/problems/invert-binary-tree/" },
  { questionNumber: 257, title: "Binary Tree Paths", topic: "Binary Trees", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-paths/" },
  { questionNumber: 572, title: "Subtree of Another Tree", topic: "Binary Trees", difficulty: "Easy", link: "https://leetcode.com/problems/subtree-of-another-tree/" },
  { questionNumber: 783, title: "Minimum Distance Between BST Nodes", topic: "Binary Trees", difficulty: "Easy", link: "https://leetcode.com/problems/minimum-distance-between-bst-nodes/" },

  // MEDIUM
  { questionNumber: 102, title: "Binary Tree Level Order Traversal", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
  { questionNumber: 103, title: "Binary Tree Zigzag Level Order Traversal", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/" },
  { questionNumber: 105, title: "Construct Binary Tree from Preorder and Inorder Traversal", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/" },
  { questionNumber: 106, title: "Construct Binary Tree from Inorder and Postorder Traversal", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/" },
  { questionNumber: 114, title: "Flatten Binary Tree to Linked List", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/" },
  { questionNumber: 199, title: "Binary Tree Right Side View", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-right-side-view/" },
  { questionNumber: 236, title: "Lowest Common Ancestor of a Binary Tree", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
  { questionNumber: 437, title: "Path Sum III", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/path-sum-iii/" },
  { questionNumber: 513, title: "Find Bottom Left Tree Value", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/find-bottom-left-tree-value/" },
  { questionNumber: 543, title: "Diameter of Binary Tree", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
  { questionNumber: 662, title: "Maximum Width of Binary Tree", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-width-of-binary-tree/" },
  { questionNumber: 889, title: "Construct Binary Tree from Preorder and Postorder Traversal", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/" },
  { questionNumber: 1038, title: "Binary Search Tree to Greater Sum Tree", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/" },
  { questionNumber: 1161, title: "Maximum Level Sum of a Binary Tree", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/" },
  { questionNumber: 1514, title: "Path with Maximum Probability", topic: "Binary Trees", difficulty: "Medium", link: "https://leetcode.com/problems/path-with-maximum-probability/" },

  // HARD
  { questionNumber: 124, title: "Binary Tree Maximum Path Sum", topic: "Binary Trees", difficulty: "Hard", link: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },
  { questionNumber: 1483, title: "Kth Ancestor of a Tree Node", topic: "Binary Trees", difficulty: "Hard", link: "https://leetcode.com/problems/kth-ancestor-of-a-tree-node/" },

  // BST QUESTIONS
  // EASY
  { questionNumber: 94, title: "Binary Tree Inorder Traversal", topic: "Binary Search Trees", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
  { questionNumber: 108, title: "Convert Sorted Array to Binary Search Tree", topic: "Binary Search Trees", difficulty: "Easy", link: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/" },
  { questionNumber: 700, title: "Search in a Binary Search Tree", topic: "Binary Search Trees", difficulty: "Easy", link: "https://leetcode.com/problems/search-in-a-binary-search-tree/" },
  { questionNumber: 703, title: "Kth Largest Element in a Stream", topic: "Binary Search Trees", difficulty: "Easy", link: "https://leetcode.com/problems/kth-largest-element-in-a-stream/" },
  { questionNumber: 938, title: "Range Sum of BST", topic: "Binary Search Trees", difficulty: "Easy", link: "https://leetcode.com/problems/range-sum-of-bst/" },

  // MEDIUM
  { questionNumber: 98, title: "Validate Binary Search Tree", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
  { questionNumber: 99, title: "Recover Binary Search Tree", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/recover-binary-search-tree/" },
  { questionNumber: 114, title: "Flatten Binary Tree to Linked List", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/" },
  { questionNumber: 116, title: "Populating Next Right Pointers in Each Node", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/populating-next-right-pointers-in-each-node/" },
  { questionNumber: 173, title: "Binary Search Tree Iterator", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/binary-search-tree-iterator/" },
  { questionNumber: 230, title: "Kth Smallest Element in a BST", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
  { questionNumber: 235, title: "Lowest Common Ancestor of a Binary Search Tree", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
  { questionNumber: 450, title: "Delete Node in a BST", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/delete-node-in-a-bst/" },
  { questionNumber: 669, title: "Trim a Binary Search Tree", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/trim-a-binary-search-tree/" },
  { questionNumber: 701, title: "Insert into a Binary Search Tree", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/insert-into-a-binary-search-tree/" },
  { questionNumber: 1008, title: "Construct Binary Search Tree from Preorder Traversal", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/" },
  { questionNumber: 1038, title: "Binary Search Tree to Greater Sum Tree", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/" },
  { questionNumber: 1382, title: "Balance a Binary Search Tree", topic: "Binary Search Trees", difficulty: "Medium", link: "https://leetcode.com/problems/balance-a-binary-search-tree/" },

  // HARD
  { questionNumber: 297, title: "Serialize and Deserialize Binary Tree", topic: "Binary Search Trees", difficulty: "Hard", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" },
  { questionNumber: 1932, title: "Merge BSTs to Create Single BST", topic: "Binary Search Trees", difficulty: "Hard", link: "https://leetcode.com/problems/merge-bsts-to-create-single-bst/" },

  // HASH & MAP QUESTIONS
  // EASY
  { questionNumber: 1, title: "Two Sum", topic: "Hash & Map", difficulty: "Easy", link: "https://leetcode.com/problems/two-sum/" },
  { questionNumber: 242, title: "Valid Anagram", topic: "Hash & Map", difficulty: "Easy", link: "https://leetcode.com/problems/valid-anagram/" },
  { questionNumber: 1122, title: "Relative Sort Array", topic: "Hash & Map", difficulty: "Easy", link: "https://leetcode.com/problems/relative-sort-array/" },
  { questionNumber: 1207, title: "Unique Number of Occurrences", topic: "Hash & Map", difficulty: "Easy", link: "https://leetcode.com/problems/unique-number-of-occurrences/" },
  { questionNumber: 2094, title: "Finding 3-Digit Even Numbers", topic: "Hash & Map", difficulty: "Easy", link: "https://leetcode.com/problems/finding-3-digit-even-numbers/" },
  { questionNumber: 2774, title: "Array Upper Bound", topic: "Hash & Map", difficulty: "Easy", link: "https://leetcode.com/problems/array-upper-bound/" },

  // MEDIUM
  { questionNumber: 49, title: "Group Anagrams", topic: "Hash & Map", difficulty: "Medium", link: "https://leetcode.com/problems/group-anagrams/" },
  { questionNumber: 138, title: "Copy List with Random Pointer", topic: "Hash & Map", difficulty: "Medium", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" },
  { questionNumber: 560, title: "Subarray Sum Equals K", topic: "Hash & Map", difficulty: "Medium", link: "https://leetcode.com/problems/subarray-sum-equals-k/" },
  { questionNumber: 1497, title: "Check If Array Pairs Are Divisible by k", topic: "Hash & Map", difficulty: "Medium", link: "https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/" },
  { questionNumber: 1657, title: "Determine if Two Strings Are Close", topic: "Hash & Map", difficulty: "Medium", link: "https://leetcode.com/problems/determine-if-two-strings-are-close/" },
  { questionNumber: 1679, title: "Max Number of K-Sum Pairs", topic: "Hash & Map", difficulty: "Medium", link: "https://leetcode.com/problems/max-number-of-k-sum-pairs/" },
  { questionNumber: 1814, title: "Count Nice Pairs in an Array", topic: "Hash & Map", difficulty: "Medium", link: "https://leetcode.com/problems/count-nice-pairs-in-an-array/" },
  { questionNumber: 1865, title: "Finding Pairs With a Certain Sum", topic: "Hash & Map", difficulty: "Medium", link: "https://leetcode.com/problems/finding-pairs-with-a-certain-sum/" },
  { questionNumber: 2385, title: "Amount of Time for Binary Tree to Be Infected", topic: "Hash & Map", difficulty: "Medium", link: "https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/" },
  { questionNumber: 2442, title: "Count Number of Distinct Integers After Reverse Operations", topic: "Hash & Map", difficulty: "Medium", link: "https://leetcode.com/problems/count-number-of-distinct-integers-after-reverse-operations/" },

  // HEAP QUESTIONS
  // EASY
  { questionNumber: 88, title: "Merge Sorted Array", topic: "Heap", difficulty: "Easy", link: "https://leetcode.com/problems/merge-sorted-array/" },
  { questionNumber: 703, title: "Kth Largest Element in a Stream", topic: "Heap", difficulty: "Easy", link: "https://leetcode.com/problems/kth-largest-element-in-a-stream/" },
  { questionNumber: 1046, title: "Last Stone Weight", topic: "Heap", difficulty: "Easy", link: "https://leetcode.com/problems/last-stone-weight/" },

  // MEDIUM
  { questionNumber: 215, title: "Kth Largest Element in an Array", topic: "Heap", difficulty: "Medium", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
  { questionNumber: 347, title: "Top K Frequent Elements", topic: "Heap", difficulty: "Medium", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
  { questionNumber: 378, title: "Kth Smallest Element in a Sorted Matrix", topic: "Heap", difficulty: "Medium", link: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/" },
  { questionNumber: 658, title: "Find K Closest Elements", topic: "Heap", difficulty: "Medium", link: "https://leetcode.com/problems/find-k-closest-elements/" },
  { questionNumber: 767, title: "Reorganize String", topic: "Heap", difficulty: "Medium", link: "https://leetcode.com/problems/reorganize-string/" },
  { questionNumber: 786, title: "K-th Smallest Prime Fraction", topic: "Heap", difficulty: "Medium", link: "https://leetcode.com/problems/k-th-smallest-prime-fraction/" },
  { questionNumber: 973, title: "K Closest Points to Origin", topic: "Heap", difficulty: "Medium", link: "https://leetcode.com/problems/k-closest-points-to-origin/" },

  // HARD
  { questionNumber: 23, title: "Merge k Sorted Lists", topic: "Heap", difficulty: "Hard", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
  { questionNumber: 295, title: "Find Median from Data Stream", topic: "Heap", difficulty: "Hard", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
  { questionNumber: 632, title: "Smallest Range Covering Elements from K Lists", topic: "Heap", difficulty: "Hard", link: "https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/" },
  { questionNumber: 1675, title: "Minimize Deviation in Array", topic: "Heap", difficulty: "Hard", link: "https://leetcode.com/problems/minimize-deviation-in-array/" },
  { questionNumber: 1912, title: "Design Movie Rental System", topic: "Heap", difficulty: "Hard", link: "https://leetcode.com/problems/design-movie-rental-system/" },

  // GREEDY QUESTIONS
  // EASY
  { questionNumber: 455, title: "Assign Cookies", topic: "Greedy", difficulty: "Easy", link: "https://leetcode.com/problems/assign-cookies/" },
  { questionNumber: 1005, title: "Maximize Sum Of Array After K Negations", topic: "Greedy", difficulty: "Easy", link: "https://leetcode.com/problems/maximize-sum-of-array-after-k-negations/" },
  { questionNumber: 1710, title: "Maximum Units on a Truck", topic: "Greedy", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-units-on-a-truck/" },

  // MEDIUM
  { questionNumber: 56, title: "Merge Intervals", topic: "Greedy", difficulty: "Medium", link: "https://leetcode.com/problems/merge-intervals/" },
  { questionNumber: 435, title: "Non-overlapping Intervals", topic: "Greedy", difficulty: "Medium", link: "https://leetcode.com/problems/non-overlapping-intervals/" },
  { questionNumber: 646, title: "Maximum Length of Pair Chain", topic: "Greedy", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-length-of-pair-chain/" },
  { questionNumber: 781, title: "Rabbits in Forest", topic: "Greedy", difficulty: "Medium", link: "https://leetcode.com/problems/rabbits-in-forest/" },
  { questionNumber: 2182, title: "Construct String With Repeat Limit", topic: "Greedy", difficulty: "Medium", link: "https://leetcode.com/problems/construct-string-with-repeat-limit/" },

  // HARD
  { questionNumber: 480, title: "Sliding Window Median", topic: "Greedy", difficulty: "Hard", link: "https://leetcode.com/problems/sliding-window-median/" },
  { questionNumber: 1671, title: "Minimum Number of Removals to Make Mountain Array", topic: "Greedy", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/" },

  // TRIES QUESTIONS
  // EASY
  { questionNumber: 14, title: "Longest Common Prefix", topic: "Tries", difficulty: "Easy", link: "https://leetcode.com/problems/longest-common-prefix/" },

  // MEDIUM
  { questionNumber: 139, title: "Word Break", topic: "Tries", difficulty: "Medium", link: "https://leetcode.com/problems/word-break/" },
  { questionNumber: 208, title: "Implement Trie (Prefix Tree)", topic: "Tries", difficulty: "Medium", link: "https://leetcode.com/problems/implement-trie-prefix-tree/" }
];

const addLeetcodeQuestions = async () => {
  try {
    console.log('🔄 Adding LeetCode questions...');
    
    // Get current max question number
    const maxQuestion = await Question.findOne().sort({ questionNumber: -1 });
    const startNumber = maxQuestion ? maxQuestion.questionNumber + 1 : 1;
    
    // Prepare questions with proper structure
    const questionsToAdd = leetcodeQuestions.map((q, index) => ({
      title: q.title,
      description: `LeetCode ${q.questionNumber}: ${q.title}`,
      category: "LeetCode",
      topic: q.topic,
      difficulty: q.difficulty,
      section: "LeetCode",
      questionNumber: startNumber + index,
      link: q.link,
      tags: ["leetcode", q.topic.toLowerCase().replace(/\s+/g, '-')],
      hints: [],
      isCompleted: false,
      notes: '',
      originalLeetcodeNumber: q.questionNumber
    }));
    
    await Question.insertMany(questionsToAdd);
    
    // Calculate statistics by topic and difficulty
    const stats = {};
    questionsToAdd.forEach(q => {
      if (!stats[q.topic]) {
        stats[q.topic] = { Easy: 0, Medium: 0, Hard: 0, total: 0 };
      }
      stats[q.topic][q.difficulty]++;
      stats[q.topic].total++;
    });
    
    console.log('✅ LeetCode questions added successfully!');
    console.log(`📊 Added ${questionsToAdd.length} LeetCode questions`);
    console.log(`🔢 Question numbers: ${startNumber} to ${startNumber + questionsToAdd.length - 1}`);
    
    console.log('\n📈 TOPIC-WISE BREAKDOWN:');
    console.log('========================');
    Object.entries(stats).forEach(([topic, counts]) => {
      console.log(`${topic}: ${counts.total} questions`);
      console.log(`  - Easy: ${counts.Easy}, Medium: ${counts.Medium}, Hard: ${counts.Hard}`);
    });
    
    console.log('\n🎯 DIFFICULTY DISTRIBUTION:');
    console.log('============================');
    const totalEasy = Object.values(stats).reduce((sum, counts) => sum + counts.Easy, 0);
    const totalMedium = Object.values(stats).reduce((sum, counts) => sum + counts.Medium, 0);
    const totalHard = Object.values(stats).reduce((sum, counts) => sum + counts.Hard, 0);
    
    console.log(`Easy: ${totalEasy} questions (${Math.round((totalEasy / questionsToAdd.length) * 100)}%)`);
    console.log(`Medium: ${totalMedium} questions (${Math.round((totalMedium / questionsToAdd.length) * 100)}%)`);
    console.log(`Hard: ${totalHard} questions (${Math.round((totalHard / questionsToAdd.length) * 100)}%)`);
    
  } catch (error) {
    console.error('❌ Error adding LeetCode questions:', error);
  } finally {
    mongoose.connection.close();
  }
};

addLeetcodeQuestions();
