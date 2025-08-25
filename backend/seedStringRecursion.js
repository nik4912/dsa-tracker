const mongoose = require('mongoose');
const Question = require('./models/Question');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/dsa-tracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const stringQuestions = [
  // STRING QUESTIONS (58 questions)
  {
    title: "Count all vowels in a string",
    description: "Count the number of vowels (a, e, i, o, u) in a string",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 1,
    link: ""
  },
  {
    title: "Update all even positions in string to 'a'",
    description: "Replace all characters at even positions with 'a'",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 2,
    link: ""
  },
  {
    title: "Reverse first half of even-length string",
    description: "Reverse only the first half of an even-length string",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 3,
    link: ""
  },
  {
    title: "Update all odd positions in string to '#'",
    description: "Replace all characters at odd positions with '#'",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 4,
    link: ""
  },
  {
    title: "Count all consonants in string",
    description: "Count the number of consonants in a string",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 5,
    link: ""
  },
  {
    title: "Toggle each character (lower ↔ upper)",
    description: "Convert lowercase to uppercase and vice versa",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 6,
    link: ""
  },
  {
    title: "Concatenate string with its reverse",
    description: "Append reversed string to original string",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 7,
    link: ""
  },
  {
    title: "Length of string without using strlen()",
    description: "Find string length without using built-in functions",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 8,
    link: ""
  },
  {
    title: "Print string in reverse order",
    description: "Print string characters in reverse order",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 9,
    link: ""
  },
  {
    title: "Remove all characters except alphabets",
    description: "Remove all non-alphabetic characters from string",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 10,
    link: ""
  },
  {
    title: "Remove spaces from string",
    description: "Remove all space characters from string",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 11,
    link: ""
  },
  {
    title: "Remove brackets from expression",
    description: "Remove all bracket characters from mathematical expression",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 12,
    link: ""
  },
  {
    title: "Replace a substring with another",
    description: "Replace all occurrences of substring with another substring",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 13,
    link: ""
  },
  {
    title: "Replace a word with another word",
    description: "Replace specific word with another word in sentence",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 14,
    link: ""
  },
  {
    title: "Check if character is vowel or consonant",
    description: "Determine if given character is vowel or consonant",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 15,
    link: ""
  },
  {
    title: "Check if character is alphabet",
    description: "Check if given character is an alphabet",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 16,
    link: ""
  },
  {
    title: "ASCII value of character",
    description: "Find ASCII value of given character",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 17,
    link: ""
  },
  {
    title: "Find second largest digit (0–9)",
    description: "Find second largest digit in string containing digits",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 18,
    link: ""
  },
  {
    title: "Most frequent character",
    description: "Find character that appears most frequently",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 19,
    link: ""
  },
  {
    title: "Most frequent word in a sentence",
    description: "Find word that appears most frequently in sentence",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 20,
    link: ""
  },
  {
    title: "Count sum of digits in a string",
    description: "Calculate sum of all digit characters in string",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 21,
    link: ""
  },
  {
    title: "Capitalize first & last character of each word",
    description: "Make first and last character of each word uppercase",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 22,
    link: ""
  },
  {
    title: "Find all non-repeating characters",
    description: "Find all characters that appear only once",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 23,
    link: ""
  },
  {
    title: "Check if string is palindrome",
    description: "Check if string reads same forwards and backwards",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 24,
    link: ""
  },
  {
    title: "Check if two strings are anagrams",
    description: "Check if two strings contain same characters with same frequency",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 25,
    link: ""
  },
  {
    title: "Count neighboring characters that differ",
    description: "Count adjacent characters that are different",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 26,
    link: ""
  },
  {
    title: "Count substrings with only vowels",
    description: "Count substrings containing only vowel characters",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 27,
    link: ""
  },
  {
    title: "Compare two strings without using strcmp()",
    description: "Compare strings without using built-in comparison function",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 28,
    link: ""
  },
  {
    title: "Copy one string to another without using strcpy()",
    description: "Copy string without using built-in copy function",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 29,
    link: ""
  },
  {
    title: "Count uppercase and lowercase letters",
    description: "Count number of uppercase and lowercase letters separately",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 30,
    link: ""
  },
  {
    title: "Convert string to uppercase/lowercase without library functions",
    description: "Convert case without using built-in functions",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 31,
    link: ""
  },
  {
    title: "Convert string to title case",
    description: "Capitalize first letter of each word",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 32,
    link: ""
  },
  {
    title: "Count digits, letters, spaces, and special characters",
    description: "Count different types of characters in string",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 33,
    link: ""
  },
  {
    title: "Find first non-repeating character",
    description: "Find first character that appears only once",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 34,
    link: ""
  },
  {
    title: "Remove duplicate characters from a string",
    description: "Remove all duplicate characters keeping first occurrence",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 35,
    link: ""
  },
  {
    title: "Reverse words in a sentence",
    description: "Reverse order of words in sentence (e.g., 'I am here' → 'here am I')",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 36,
    link: ""
  },
  {
    title: "Rotate string by k positions",
    description: "Rotate string left or right by k positions",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 37,
    link: ""
  },
  {
    title: "Reverse alternate words in a string",
    description: "Reverse every alternate word in sentence",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 38,
    link: ""
  },
  {
    title: "Reverse only vowels in the string",
    description: "Reverse positions of only vowel characters",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 39,
    link: ""
  },
  {
    title: "Check if a string is a rotation of another string",
    description: "Check if one string is rotation of another",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 40,
    link: ""
  },
  {
    title: "Find longest word in a sentence",
    description: "Find the longest word in given sentence",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 41,
    link: ""
  },
  {
    title: "Find smallest word in a sentence",
    description: "Find the shortest word in given sentence",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 42,
    link: ""
  },
  {
    title: "Count total words in a string",
    description: "Count number of words in given string",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 43,
    link: ""
  },
  {
    title: "Check if one string is a subsequence of another",
    description: "Check if string is subsequence (not necessarily contiguous)",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 44,
    link: ""
  },
  {
    title: "Count occurrence of each character",
    description: "Count frequency of each character using hashmap approach",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 45,
    link: ""
  },
  {
    title: "Longest palindromic substring",
    description: "Find longest substring that is palindrome",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 46,
    link: ""
  },
  {
    title: "Count total palindromic substrings",
    description: "Count all substrings that are palindromes",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 47,
    link: ""
  },
  {
    title: "Group anagrams from a list of words",
    description: "Group words that are anagrams of each other",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 48,
    link: ""
  },
  {
    title: "Check if string can be rearranged to a palindrome",
    description: "Check if characters can be rearranged to form palindrome",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 49,
    link: ""
  },
  {
    title: "Compress string",
    description: "Compress string (e.g., 'aaabbc' → 'a3b2c1')",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 50,
    link: ""
  },
  {
    title: "Check if two strings are isomorphic",
    description: "Check if characters in strings can be mapped one-to-one",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 51,
    link: ""
  },
  {
    title: "Remove adjacent duplicates",
    description: "Remove adjacent duplicate characters (e.g., 'aabbcc' → '')",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 52,
    link: ""
  },
  {
    title: "Count distinct substrings of a string",
    description: "Count number of distinct substrings",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 53,
    link: ""
  },
  {
    title: "Implement strstr() function",
    description: "Find substring in string (implement strstr)",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 54,
    link: ""
  },
  {
    title: "Validate if a string is a valid identifier",
    description: "Check if string is valid C/C++ style identifier",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 55,
    link: ""
  },
  {
    title: "Check balanced parentheses using stack",
    description: "Check if parentheses are balanced in expression",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 56,
    link: ""
  },
  {
    title: "Longest common prefix among array of strings",
    description: "Find longest common prefix among multiple strings",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 57,
    link: ""
  },
  {
    title: "Check if two strings are one edit away",
    description: "Check if strings differ by at most one edit (insert/delete/replace)",
    category: "Foundation",
    topic: "Strings",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 58,
    link: ""
  }
];

const recursionQuestions = [
  // RECURSION QUESTIONS (50 questions)
  {
    title: "Print 'Good Morning' n times",
    description: "Use recursion to print 'Good Morning' n times",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 1,
    link: ""
  },
  {
    title: "Factorial using recursion",
    description: "Calculate factorial of number using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 2,
    link: ""
  },
  {
    title: "Print N to 1",
    description: "Print numbers from N to 1 using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 3,
    link: ""
  },
  {
    title: "Print 1 to N",
    description: "Print numbers from 1 to N using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 4,
    link: ""
  },
  {
    title: "Sum from 1 to N",
    description: "Calculate sum of numbers from 1 to N using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 5,
    link: ""
  },
  {
    title: "Sum from N to 1",
    description: "Calculate sum of numbers from N to 1 using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 6,
    link: ""
  },
  {
    title: "Power of a^b",
    description: "Calculate a raised to power b using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 7,
    link: ""
  },
  {
    title: "Fibonacci number",
    description: "Find nth Fibonacci number using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 8,
    link: ""
  },
  {
    title: "Power function (fast exponentiation)",
    description: "Calculate power using fast exponentiation with recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 9,
    link: ""
  },
  {
    title: "Stair path (ways to climb stairs with 1,2,3 steps)",
    description: "Count ways to climb stairs taking 1, 2, or 3 steps at a time",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 10,
    link: ""
  },
  {
    title: "Maze path (count ways from top-left to bottom-right)",
    description: "Count paths in maze from top-left to bottom-right",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 11,
    link: ""
  },
  {
    title: "Tower of Hanoi",
    description: "Solve Tower of Hanoi problem using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 12,
    link: ""
  },
  {
    title: "Traverse array using recursion",
    description: "Print all array elements using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 13,
    link: ""
  },
  {
    title: "Max value of array",
    description: "Find maximum element in array using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 14,
    link: ""
  },
  {
    title: "Skip characters from string",
    description: "Skip specific characters from string using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 15,
    link: ""
  },
  {
    title: "Print increasing-decreasing pattern",
    description: "Print numbers in increasing then decreasing pattern",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 16,
    link: ""
  },
  {
    title: "Sum of all odd numbers from a to b",
    description: "Calculate sum of odd numbers in range using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 17,
    link: ""
  },
  {
    title: "Check if number is power of 2",
    description: "Check if number is power of 2 using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 18,
    link: ""
  },
  {
    title: "Sum of digits of a number",
    description: "Calculate sum of digits using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 19,
    link: ""
  },
  {
    title: "Reverse digits of number",
    description: "Reverse digits of number using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 20,
    link: ""
  },
  {
    title: "Find minimum in array",
    description: "Find minimum element in array using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 21,
    link: ""
  },
  {
    title: "Find index of element in array (linear search)",
    description: "Find index of element using recursive linear search",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 22,
    link: ""
  },
  {
    title: "Print array in reverse order",
    description: "Print array elements in reverse using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 23,
    link: ""
  },
  {
    title: "Longest common substring (DP recursion)",
    description: "Find longest common substring using recursive DP",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 24,
    link: ""
  },
  {
    title: "Decimal to binary",
    description: "Convert decimal to binary using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 25,
    link: ""
  },
  {
    title: "Largest element using recursion",
    description: "Find largest element in array using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 26,
    link: ""
  },
  {
    title: "Smallest element using recursion",
    description: "Find smallest element in array using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 27,
    link: ""
  },
  {
    title: "HCF using recursion",
    description: "Find Highest Common Factor using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 28,
    link: ""
  },
  {
    title: "LCM using recursion",
    description: "Find Least Common Multiple using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 29,
    link: ""
  },
  {
    title: "Pascal triangle using recursion",
    description: "Generate Pascal's triangle using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 30,
    link: ""
  },
  {
    title: "Print all permutations of string",
    description: "Generate all permutations of string using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 31,
    link: ""
  },
  {
    title: "Count how many times an element appears in array",
    description: "Count occurrences of element using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 32,
    link: ""
  },
  {
    title: "Count vowels in a string using recursion",
    description: "Count vowels in string using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 33,
    link: ""
  },
  {
    title: "Remove duplicates from string using recursion",
    description: "Remove duplicate characters using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 34,
    link: ""
  },
  {
    title: "Replace all occurrences of pi with 3.14 in a string",
    description: "Replace substring 'pi' with '3.14' using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 35,
    link: ""
  },
  {
    title: "Reverse a string using recursion",
    description: "Reverse string using recursive approach",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 36,
    link: ""
  },
  {
    title: "Remove all adjacent duplicates in a string recursively",
    description: "Remove adjacent duplicate characters using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 37,
    link: ""
  },
  {
    title: "Check if a string is a palindrome using recursion",
    description: "Check palindrome using recursive approach",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Easy",
    section: "Foundation",
    questionNumber: 38,
    link: ""
  },
  {
    title: "Find nth term of any custom sequence (like tribonacci)",
    description: "Find nth term of custom sequence using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 39,
    link: ""
  },
  {
    title: "Check if number is palindrome using recursion",
    description: "Check if number is palindrome using recursive approach",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 40,
    link: ""
  },
  {
    title: "Print all prime numbers from 1 to N using recursion",
    description: "Find and print all prime numbers using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 41,
    link: ""
  },
  {
    title: "Binary search using recursion",
    description: "Implement binary search using recursive approach",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 42,
    link: ""
  },
  {
    title: "Find GCD of two numbers using Euclid's recursive algorithm",
    description: "Find Greatest Common Divisor using Euclidean algorithm",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 43,
    link: ""
  },
  {
    title: "Find product of two numbers without using *",
    description: "Multiply numbers using recursive addition",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 44,
    link: ""
  },
  {
    title: "Count all subsequences of a string",
    description: "Count total number of subsequences using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 45,
    link: ""
  },
  {
    title: "Generate all subsets of a set",
    description: "Generate all possible subsets using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 46,
    link: ""
  },
  {
    title: "Generate all combinations of balanced parentheses of length 2n",
    description: "Generate all valid parentheses combinations",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 47,
    link: ""
  },
  {
    title: "Count number of binary strings of length n without consecutive 1s",
    description: "Count valid binary strings using recursion",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Medium",
    section: "Foundation",
    questionNumber: 48,
    link: ""
  },
  {
    title: "Print all palindromic substrings of a string",
    description: "Find and print all palindromic substrings",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 49,
    link: ""
  },
  {
    title: "Solve N-Queens problem (basic 4×4 board) using recursion",
    description: "Solve N-Queens problem using backtracking",
    category: "Foundation",
    topic: "Recursion",
    difficulty: "Hard",
    section: "Foundation",
    questionNumber: 50,
    link: ""
  }
];

const addStringAndRecursionQuestions = async () => {
  try {
    console.log('🔄 Adding String and Recursion questions...');
    
    // Get current max question number
    const maxQuestion = await Question.findOne().sort({ questionNumber: -1 });
    const startNumber = maxQuestion ? maxQuestion.questionNumber + 1 : 1;
    
    // Combine all questions
    const allQuestions = [...stringQuestions, ...recursionQuestions];
    
    // Update question numbers
    const questionsToAdd = allQuestions.map((q, index) => ({
      ...q,
      questionNumber: startNumber + index
    }));
    
    await Question.insertMany(questionsToAdd);
    
    console.log('✅ String and Recursion questions added successfully!');
    console.log(`📊 Added ${stringQuestions.length} String questions`);
    console.log(`📊 Added ${recursionQuestions.length} Recursion questions`);
    console.log(`📊 Total: ${allQuestions.length} questions`);
    console.log(`🔢 Question numbers: ${startNumber} to ${startNumber + allQuestions.length - 1}`);
    
  } catch (error) {
    console.error('❌ Error adding String and Recursion questions:', error);
  } finally {
    mongoose.connection.close();
  }
};

addStringAndRecursionQuestions();
