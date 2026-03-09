const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const auth = require('../middleware/auth');

// Get all patients
router.get('/', auth, async (req, res) => {
    try {
        const patients = await Patient.find().sort({ createdAt: -1 });
        res.json(patients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get single patient
router.get('/:id', auth, async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }
        res.json(patient);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create patient
router.post('/', auth, async (req, res) => {
    try {
        const patient = new Patient(req.body);
        await patient.save();
        res.status(201).json(patient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update patient
router.put('/:id', auth, async (req, res) => {
    try {
        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }
        res.json(patient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete patient
router.delete('/:id', auth, async (req, res) => {
    try {
        const patient = await Patient.findByIdAndDelete(req.params.id);
        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }
        res.json({ message: 'Patient deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get statistics
router.get('/stats/overview', auth, async (req, res) => {
    try {
        const stats = await Patient.aggregate([
            {
                $group: {
                    _id: null,
                    totalPatients: { $sum: 1 },
                    avgAge: { $avg: '$age' },
                    avgHemoglobin: { $avg: '$clinical_data.hemoglobin' },
                    avgPainLevel: { $avg: '$quality_of_life.pain_level' },
                    avgPhysicalScore: { $avg: '$quality_of_life.physical_score' },
                    avgEmotionalScore: { $avg: '$quality_of_life.emotional_score' }
                }
            }
        ]);
        
        // Gender distribution
        const genderStats = await Patient.aggregate([
            {
                $group: {
                    _id: '$gender',
                    count: { $sum: 1 }
                }
            }
        ]);
        
        res.json({
            overview: stats[0] || {},
            genderDistribution: genderStats
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;