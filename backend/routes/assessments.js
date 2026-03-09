const express = require('express');
const router = express.Router();
const Assessment = require('../models/Assessment');
const auth = require('../middleware/auth');

// Get all assessments
router.get('/', auth, async (req, res) => {
    try {
        const assessments = await Assessment.find()
            .populate('patientId')
            .sort({ createdAt: -1 });
        res.json(assessments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get assessment by ID
router.get('/:id', auth, async (req, res) => {
    try {
        const assessment = await Assessment.findById(req.params.id)
            .populate('patientId');
        if (!assessment) {
            return res.status(404).json({ message: 'Assessment not found' });
        }
        res.json(assessment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get assessments for a specific patient
router.get('/patient/:patientId', auth, async (req, res) => {
    try {
        const assessments = await Assessment.find({ 
            patientId: req.params.patientId 
        }).sort({ createdAt: -1 });
        res.json(assessments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create new assessment
router.post('/', auth, async (req, res) => {
    try {
        const assessment = new Assessment({
            patientId: req.body.patientId,
            clinical_status: req.body.clinical_status,
            lab_results: req.body.lab_results,
            qol_assessment: req.body.qol_assessment,
            coping_assessment: req.body.coping_assessment,
            notes: req.body.notes
        });
        
        const newAssessment = await assessment.save();
        res.status(201).json(newAssessment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update assessment
router.put('/:id', auth, async (req, res) => {
    try {
        const assessment = await Assessment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!assessment) {
            return res.status(404).json({ message: 'Assessment not found' });
        }
        res.json(assessment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete assessment
router.delete('/:id', auth, async (req, res) => {
    try {
        const assessment = await Assessment.findByIdAndDelete(req.params.id);
        if (!assessment) {
            return res.status(404).json({ message: 'Assessment not found' });
        }
        res.json({ message: 'Assessment deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get assessment statistics
router.get('/stats/summary', auth, async (req, res) => {
    try {
        const stats = await Assessment.aggregate([
            {
                $group: {
                    _id: null,
                    totalAssessments: { $sum: 1 },
                    avgPainLevel: { $avg: '$clinical_status.pain_level' },
                    avgFatigueLevel: { $avg: '$clinical_status.fatigue_level' },
                    avgPhysicalFunction: { $avg: '$qol_assessment.physical_functioning' },
                    avgMentalHealth: { $avg: '$qol_assessment.mental_health' },
                    avgSocialFunction: { $avg: '$qol_assessment.social_functioning' }
                }
            }
        ]);
        
        res.json(stats[0] || {});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;