const express = require('express');
const Topic = require('../models/Topic');
const Section = require('../models/Section');
const Question = require('../models/Question');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all topics (removed auth requirement for public access)
router.get('/', async (req, res) => {
  try {
    const { section, difficulty } = req.query;
    let filter = { isActive: true };
    
    if (section) filter.sectionName = section;
    if (difficulty) filter.difficulty = difficulty;
    
    const topics = await Topic.find(filter)
      .populate('section', 'name color icon')
      .sort({ order: 1, name: 1 });
    
    // Get question count for each topic
    const topicsWithCounts = await Promise.all(
      topics.map(async (topic) => {
        const questionCount = await Question.countDocuments({ 
          topic: topic.name 
        });
        
        return {
          ...topic.toObject(),
          questionCount
        };
      })
    );
    
    res.json(topicsWithCounts);
  } catch (error) {
    console.error('Get topics error:', error);
    res.status(500).json({ message: 'Server error while fetching topics' });
  }
});

// Get topics by section
router.get('/section/:sectionName', authMiddleware, async (req, res) => {
  try {
    const { sectionName } = req.params;
    const topics = await Topic.find({ 
      sectionName, 
      isActive: true 
    }).sort({ order: 1, name: 1 });
    
    const topicsWithCounts = await Promise.all(
      topics.map(async (topic) => {
        const questionCount = await Question.countDocuments({ 
          topic: topic.name 
        });
        
        return {
          ...topic.toObject(),
          questionCount
        };
      })
    );
    
    res.json(topicsWithCounts);
  } catch (error) {
    console.error('Get topics by section error:', error);
    res.status(500).json({ message: 'Server error while fetching topics by section' });
  }
});

// Get single topic
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const topic = await Topic.findById(req.params.id).populate('section', 'name color icon');
    if (!topic) {
      return res.status(404).json({ message: 'Topic not found' });
    }
    
    const questionCount = await Question.countDocuments({ 
      topic: topic.name 
    });
    
    res.json({
      ...topic.toObject(),
      questionCount
    });
  } catch (error) {
    console.error('Get topic error:', error);
    res.status(500).json({ message: 'Server error while fetching topic' });
  }
});

// Create new topic
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { 
      name, 
      description, 
      sectionName, 
      color, 
      icon, 
      difficulty, 
      order, 
      estimatedTime,
      prerequisites 
    } = req.body;
    
    // Check if section exists
    const section = await Section.findOne({ name: sectionName });
    if (!section) {
      return res.status(400).json({ message: 'Section not found' });
    }
    
    // Check if topic with same name already exists
    const existingTopic = await Topic.findOne({ 
      name: { $regex: new RegExp(`^${name}$`, 'i') } 
    });
    
    if (existingTopic) {
      return res.status(400).json({ message: 'Topic with this name already exists' });
    }
    
    const topic = new Topic({
      name: name.trim(),
      description,
      section: section._id,
      sectionName,
      color: color || '#28a745',
      icon: icon || '🔥',
      difficulty: difficulty || 'Beginner',
      order: order || 0,
      estimatedTime: estimatedTime || '1-2 weeks',
      prerequisites: prerequisites || []
    });
    
    await topic.save();
    
    const populatedTopic = await Topic.findById(topic._id).populate('section', 'name color icon');
    
    res.status(201).json({
      message: 'Topic created successfully',
      topic: populatedTopic
    });
  } catch (error) {
    console.error('Create topic error:', error);
    res.status(500).json({ message: 'Server error while creating topic' });
  }
});

// Update topic
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { 
      name, 
      description, 
      sectionName, 
      color, 
      icon, 
      difficulty, 
      order, 
      estimatedTime,
      prerequisites,
      isActive 
    } = req.body;
    
    // Check if section exists (if sectionName is being updated)
    if (sectionName) {
      const section = await Section.findOne({ name: sectionName });
      if (!section) {
        return res.status(400).json({ message: 'Section not found' });
      }
    }
    
    // Check if another topic with same name exists
    if (name) {
      const existingTopic = await Topic.findOne({ 
        name: { $regex: new RegExp(`^${name}$`, 'i') },
        _id: { $ne: req.params.id }
      });
      
      if (existingTopic) {
        return res.status(400).json({ message: 'Topic with this name already exists' });
      }
    }
    
    const updateData = {
      ...(name && { name: name.trim() }),
      ...(description !== undefined && { description }),
      ...(sectionName && { sectionName }),
      ...(color && { color }),
      ...(icon && { icon }),
      ...(difficulty && { difficulty }),
      ...(order !== undefined && { order }),
      ...(estimatedTime && { estimatedTime }),
      ...(prerequisites && { prerequisites }),
      ...(isActive !== undefined && { isActive }),
      updatedAt: Date.now()
    };
    
    // Update section reference if sectionName changed
    if (sectionName) {
      const section = await Section.findOne({ name: sectionName });
      updateData.section = section._id;
    }
    
    const topic = await Topic.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('section', 'name color icon');

    if (!topic) {
      return res.status(404).json({ message: 'Topic not found' });
    }

    // If topic name changed, update related questions
    if (name && name !== topic.name) {
      await Question.updateMany(
        { topic: topic.name },
        { topic: name.trim() }
      );
    }

    res.json({
      message: 'Topic updated successfully',
      topic
    });
  } catch (error) {
    console.error('Update topic error:', error);
    res.status(500).json({ message: 'Server error while updating topic' });
  }
});

// Delete topic
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const topic = await Topic.findById(req.params.id);
    
    if (!topic) {
      return res.status(404).json({ message: 'Topic not found' });
    }
    
    // Check if topic has questions
    const questionCount = await Question.countDocuments({ topic: topic.name });
    
    if (questionCount > 0) {
      return res.status(400).json({ 
        message: `Cannot delete topic. It has ${questionCount} questions. Please move or delete them first.`,
        questionCount
      });
    }
    
    await Topic.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Topic deleted successfully' });
  } catch (error) {
    console.error('Delete topic error:', error);
    res.status(500).json({ message: 'Server error while deleting topic' });
  }
});

// Get topic statistics
router.get('/:id/stats', authMiddleware, async (req, res) => {
  try {
    const topic = await Topic.findById(req.params.id).populate('section', 'name');
    
    if (!topic) {
      return res.status(404).json({ message: 'Topic not found' });
    }
    
    const questions = await Question.find({ topic: topic.name });
    
    const questionsByDifficulty = await Question.aggregate([
      { $match: { topic: topic.name } },
      { $group: { _id: '$difficulty', count: { $sum: 1 } } }
    ]);
    
    res.json({
      topic: topic.name,
      section: topic.section.name,
      totalQuestions: questions.length,
      questionsByDifficulty,
      topicInfo: {
        difficulty: topic.difficulty,
        estimatedTime: topic.estimatedTime,
        prerequisites: topic.prerequisites
      }
    });
  } catch (error) {
    console.error('Get topic stats error:', error);
    res.status(500).json({ message: 'Server error while fetching topic statistics' });
  }
});

module.exports = router;
