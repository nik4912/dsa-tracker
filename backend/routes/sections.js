const express = require('express');
const Section = require('../models/Section');
const Topic = require('../models/Topic');
const Question = require('../models/Question');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all sections
router.get('/', authMiddleware, async (req, res) => {
  try {
    const sections = await Section.find({ isActive: true }).sort({ order: 1, name: 1 });
    
    // Get count of topics and questions for each section
    const sectionsWithCounts = await Promise.all(
      sections.map(async (section) => {
        const topicCount = await Topic.countDocuments({ 
          sectionName: section.name, 
          isActive: true 
        });
        const questionCount = await Question.countDocuments({ 
          section: section.name 
        });
        
        return {
          ...section.toObject(),
          topicCount,
          questionCount
        };
      })
    );
    
    res.json(sectionsWithCounts);
  } catch (error) {
    console.error('Get sections error:', error);
    res.status(500).json({ message: 'Server error while fetching sections' });
  }
});

// Get single section
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const section = await Section.findById(req.params.id);
    if (!section) {
      return res.status(404).json({ message: 'Section not found' });
    }
    
    // Get topics and questions count
    const topicCount = await Topic.countDocuments({ 
      sectionName: section.name, 
      isActive: true 
    });
    const questionCount = await Question.countDocuments({ 
      section: section.name 
    });
    
    res.json({
      ...section.toObject(),
      topicCount,
      questionCount
    });
  } catch (error) {
    console.error('Get section error:', error);
    res.status(500).json({ message: 'Server error while fetching section' });
  }
});

// Create new section
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, description, color, icon, order } = req.body;
    
    // Check if section with same name already exists
    const existingSection = await Section.findOne({ 
      name: { $regex: new RegExp(`^${name}$`, 'i') } 
    });
    
    if (existingSection) {
      return res.status(400).json({ message: 'Section with this name already exists' });
    }
    
    const section = new Section({
      name: name.trim(),
      description,
      color: color || '#007bff',
      icon: icon || '📚',
      order: order || 0
    });
    
    await section.save();
    
    res.status(201).json({
      message: 'Section created successfully',
      section
    });
  } catch (error) {
    console.error('Create section error:', error);
    res.status(500).json({ message: 'Server error while creating section' });
  }
});

// Update section
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { name, description, color, icon, order, isActive } = req.body;
    
    // Check if another section with same name exists
    if (name) {
      const existingSection = await Section.findOne({ 
        name: { $regex: new RegExp(`^${name}$`, 'i') },
        _id: { $ne: req.params.id }
      });
      
      if (existingSection) {
        return res.status(400).json({ message: 'Section with this name already exists' });
      }
    }
    
    const section = await Section.findByIdAndUpdate(
      req.params.id,
      { 
        ...(name && { name: name.trim() }),
        ...(description !== undefined && { description }),
        ...(color && { color }),
        ...(icon && { icon }),
        ...(order !== undefined && { order }),
        ...(isActive !== undefined && { isActive }),
        updatedAt: Date.now()
      },
      { new: true, runValidators: true }
    );

    if (!section) {
      return res.status(404).json({ message: 'Section not found' });
    }

    // If section name changed, update related topics and questions
    if (name && name !== section.name) {
      await Topic.updateMany(
        { sectionName: section.name },
        { sectionName: name.trim() }
      );
      
      await Question.updateMany(
        { section: section.name },
        { section: name.trim() }
      );
    }

    res.json({
      message: 'Section updated successfully',
      section
    });
  } catch (error) {
    console.error('Update section error:', error);
    res.status(500).json({ message: 'Server error while updating section' });
  }
});

// Delete section
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const section = await Section.findById(req.params.id);
    
    if (!section) {
      return res.status(404).json({ message: 'Section not found' });
    }
    
    // Check if section has topics or questions
    const topicCount = await Topic.countDocuments({ sectionName: section.name });
    const questionCount = await Question.countDocuments({ section: section.name });
    
    if (topicCount > 0 || questionCount > 0) {
      return res.status(400).json({ 
        message: `Cannot delete section. It has ${topicCount} topics and ${questionCount} questions. Please move or delete them first.`,
        topicCount,
        questionCount
      });
    }
    
    await Section.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Section deleted successfully' });
  } catch (error) {
    console.error('Delete section error:', error);
    res.status(500).json({ message: 'Server error while deleting section' });
  }
});

// Get section statistics
router.get('/:id/stats', authMiddleware, async (req, res) => {
  try {
    const section = await Section.findById(req.params.id);
    
    if (!section) {
      return res.status(404).json({ message: 'Section not found' });
    }
    
    const topics = await Topic.find({ sectionName: section.name, isActive: true });
    const questions = await Question.find({ section: section.name });
    
    const questionsByDifficulty = await Question.aggregate([
      { $match: { section: section.name } },
      { $group: { _id: '$difficulty', count: { $sum: 1 } } }
    ]);
    
    const questionsByTopic = await Question.aggregate([
      { $match: { section: section.name } },
      { $group: { _id: '$topic', count: { $sum: 1 } } }
    ]);
    
    res.json({
      section: section.name,
      totalTopics: topics.length,
      totalQuestions: questions.length,
      questionsByDifficulty,
      questionsByTopic,
      topics: topics.map(topic => ({
        name: topic.name,
        difficulty: topic.difficulty,
        order: topic.order
      }))
    });
  } catch (error) {
    console.error('Get section stats error:', error);
    res.status(500).json({ message: 'Server error while fetching section statistics' });
  }
});

module.exports = router;
