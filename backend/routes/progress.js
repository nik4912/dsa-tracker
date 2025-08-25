const express = require('express');
const Progress = require('../models/Progress');
const Question = require('../models/Question');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get user's progress for all questions (removed auth requirement)
router.get('/', async (req, res) => {
  try {
    // Return empty progress for public access
    res.json([]);
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ message: 'Server error while fetching progress' });
  }
});

// Get progress for specific question
router.get('/question/:questionId', authMiddleware, async (req, res) => {
  try {
    const progress = await Progress.findOne({
      userId: req.user._id,
      questionId: req.params.questionId
    }).populate('questionId');

    res.json(progress || { completed: false, notes: '', attempts: 0 });
  } catch (error) {
    console.error('Get question progress error:', error);
    res.status(500).json({ message: 'Server error while fetching question progress' });
  }
});

// Update progress for a question
router.post('/question/:questionId', authMiddleware, async (req, res) => {
  try {
    const { questionId } = req.params;
    const { completed, notes, timeSpent, difficulty } = req.body;

    // Check if question exists
    const question = await Question.findById(questionId);
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const updateData = {
      completed: completed || false,
      notes: notes || '',
      lastAttempted: new Date(),
      $inc: { attempts: 1 }
    };

    if (timeSpent) updateData.timeSpent = timeSpent;
    if (difficulty) updateData.difficulty = difficulty;
    if (completed) updateData.completedAt = new Date();

    const progress = await Progress.findOneAndUpdate(
      { userId: req.user._id, questionId },
      updateData,
      { 
        new: true, 
        upsert: true, 
        runValidators: true 
      }
    ).populate('questionId');

    res.json({
      message: 'Progress updated successfully',
      progress
    });
  } catch (error) {
    console.error('Update progress error:', error);
    res.status(500).json({ message: 'Server error while updating progress' });
  }
});

// Get progress statistics
router.get('/stats', authMiddleware, async (req, res) => {
  try {
    const userId = req.user._id;

    // Get total questions count
    const totalQuestions = await Question.countDocuments();

    // Get user's completed questions count
    const completedCount = await Progress.countDocuments({
      userId,
      completed: true
    });

    // Get progress by topic
    const topicProgress = await Progress.aggregate([
      { $match: { userId } },
      {
        $lookup: {
          from: 'questions',
          localField: 'questionId',
          foreignField: '_id',
          as: 'question'
        }
      },
      { $unwind: '$question' },
      {
        $group: {
          _id: '$question.topic',
          completed: {
            $sum: { $cond: ['$completed', 1, 0] }
          },
          total: { $sum: 1 }
        }
      }
    ]);

    // Get all topics with their question counts
    const allTopics = await Question.aggregate([
      {
        $group: {
          _id: '$topic',
          total: { $sum: 1 }
        }
      }
    ]);

    // Merge topic progress with all topics
    const topicStats = allTopics.map(topic => {
      const progress = topicProgress.find(p => p._id === topic._id);
      return {
        topic: topic._id,
        completed: progress ? progress.completed : 0,
        total: topic.total,
        percentage: progress ? Math.round((progress.completed / topic.total) * 100) : 0
      };
    });

    // Get progress by difficulty
    const difficultyProgress = await Progress.aggregate([
      { $match: { userId } },
      {
        $lookup: {
          from: 'questions',
          localField: 'questionId',
          foreignField: '_id',
          as: 'question'
        }
      },
      { $unwind: '$question' },
      {
        $group: {
          _id: '$question.difficulty',
          completed: {
            $sum: { $cond: ['$completed', 1, 0] }
          },
          total: { $sum: 1 }
        }
      }
    ]);

    // Get recent activity
    const recentActivity = await Progress.find({ userId })
      .sort({ lastAttempted: -1 })
      .limit(10)
      .populate('questionId', 'title topic difficulty');

    res.json({
      overview: {
        totalQuestions,
        completedCount,
        percentage: Math.round((completedCount / totalQuestions) * 100)
      },
      topicProgress: topicStats,
      difficultyProgress,
      recentActivity
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error while fetching statistics' });
  }
});

// Get progress by topic
router.get('/topic/:topic', authMiddleware, async (req, res) => {
  try {
    const { topic } = req.params;
    const userId = req.user._id;

    const questions = await Question.find({ topic });
    const questionIds = questions.map(q => q._id);

    const progress = await Progress.find({
      userId,
      questionId: { $in: questionIds }
    }).populate('questionId');

    res.json({
      topic,
      questions,
      progress
    });
  } catch (error) {
    console.error('Get topic progress error:', error);
    res.status(500).json({ message: 'Server error while fetching topic progress' });
  }
});

// Delete progress for a question
router.delete('/question/:questionId', authMiddleware, async (req, res) => {
  try {
    const deleted = await Progress.findOneAndDelete({
      userId: req.user._id,
      questionId: req.params.questionId
    });

    if (!deleted) {
      return res.status(404).json({ message: 'Progress not found' });
    }

    res.json({ message: 'Progress deleted successfully' });
  } catch (error) {
    console.error('Delete progress error:', error);
    res.status(500).json({ message: 'Server error while deleting progress' });
  }
});

module.exports = router;
