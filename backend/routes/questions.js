const express = require('express');
const Question = require('../models/Question');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all questions (removed auth requirement for public access)
router.get('/', async (req, res) => {
  try {
    const { category, topic, difficulty } = req.query;
    let filter = {};

    if (category) filter.category = category;
    if (topic) filter.topic = topic;
    if (difficulty) filter.difficulty = difficulty;

    const questions = await Question.find(filter).sort({ questionNumber: 1 });
    res.json(questions);
  } catch (error) {
    console.error('Get questions error:', error);
    res.status(500).json({ message: 'Server error while fetching questions' });
  }
});

// Get questions by topic (removed auth requirement for public access)
router.get('/topic/:topic', async (req, res) => {
  try {
    const { topic } = req.params;
    const questions = await Question.find({ topic }).sort({ questionNumber: 1 });
    res.json(questions);
  } catch (error) {
    console.error('Get questions by topic error:', error);
    res.status(500).json({ message: 'Server error while fetching questions by topic' });
  }
});

// Get single question
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    res.json(question);
  } catch (error) {
    console.error('Get question error:', error);
    res.status(500).json({ message: 'Server error while fetching question' });
  }
});

// Create new question (Admin only - for now, any authenticated user)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const question = new Question(req.body);
    await question.save();
    res.status(201).json({
      message: 'Question created successfully',
      question
    });
  } catch (error) {
    console.error('Create question error:', error);
    res.status(500).json({ message: 'Server error while creating question' });
  }
});

// Update question
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const question = await Question.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    res.json({
      message: 'Question updated successfully',
      question
    });
  } catch (error) {
    console.error('Update question error:', error);
    res.status(500).json({ message: 'Server error while updating question' });
  }
});

// Delete question
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    res.json({ message: 'Question deleted successfully' });
  } catch (error) {
    console.error('Delete question error:', error);
    res.status(500).json({ message: 'Server error while deleting question' });
  }
});

// Get questions summary (count by topic, difficulty, etc.)
router.get('/stats/summary', authMiddleware, async (req, res) => {
  try {
    const summary = await Question.aggregate([
      {
        $group: {
          _id: {
            topic: '$topic',
            difficulty: '$difficulty',
            category: '$category'
          },
          count: { $sum: 1 }
        }
      },
      {
        $group: {
          _id: '$_id.topic',
          difficulties: {
            $push: {
              difficulty: '$_id.difficulty',
              category: '$_id.category',
              count: '$count'
            }
          },
          totalCount: { $sum: '$count' }
        }
      }
    ]);

    res.json(summary);
  } catch (error) {
    console.error('Get summary error:', error);
    res.status(500).json({ message: 'Server error while fetching summary' });
  }
});

// Simple test endpoint
router.get('/test/connection', async (req, res) => {
  try {
    res.json({
      message: 'Backend connection successful!',
      timestamp: new Date().toISOString(),
      questionsCount: await Question.countDocuments()
    });
  } catch (error) {
    res.status(500).json({ message: 'Connection test failed', error: error.message });
  }
});

// Test endpoint to check questions without auth
router.get('/test/all', async (req, res) => {
  try {
    const questions = await Question.find({}).limit(10).sort({ questionNumber: 1 });
    res.json({
      message: 'Questions found',
      count: questions.length,
      questions: questions.map(q => ({
        questionNumber: q.questionNumber,
        title: q.title,
        topic: q.topic,
        category: q.category,
        section: q.section
      }))
    });
  } catch (error) {
    console.error('Test questions error:', error);
    res.status(500).json({ message: 'Server error while fetching test questions' });
  }
});

// Debug endpoint for Foundation questions
router.get('/debug/foundation', async (req, res) => {
  try {
    const questions = await Question.find({ category: 'Foundation' }).limit(5);
    res.json({
      message: 'Foundation questions debug',
      total: await Question.countDocuments({ category: 'Foundation' }),
      samples: questions.map(q => ({
        id: q._id,
        questionNumber: q.questionNumber,
        title: q.title,
        topic: q.topic,
        category: q.category,
        section: q.section,
        difficulty: q.difficulty
      }))
    });
  } catch (error) {
    console.error('Debug foundation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
