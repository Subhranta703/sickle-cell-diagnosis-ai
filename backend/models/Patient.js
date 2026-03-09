const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    patientId: {
        type: String,
        unique: true,
        sparse: true
    },
    age: {
        type: Number,
        required: [true, 'Age is required']
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other', 'Unknown'],
        required: [true, 'Gender is required']
    },
    
    clinical_data: {
        hemoglobin: Number,
        hematocrit: Number,
        mcv: Number,
        mch: Number,
        mchc: Number,
        rdw: Number,
        wbc: Number,
        platelets: Number,
        neutrophils: Number,
        lymphocytes: Number,
        monocytes: Number,
        eosinophils: Number,
        basophils: Number,
        fetal_hemoglobin: Number,
        reticulocyte_count: Number,
        
        pain_crisis_frequency: {
            type: String,
            enum: ['None', 'Rare', 'Monthly', 'Weekly', 'Daily', 'Unknown']
        },
        last_crisis_date: Date,
        hospitalization_count: Number,
        blood_transfusion_count: Number
    },
    
    quality_of_life: {
        physical_score: { type: Number, min: 0, max: 100, default: 50 },
        emotional_score: { type: Number, min: 0, max: 100, default: 50 },
        social_score: { type: Number, min: 0, max: 100, default: 50 },
        school_work_score: { type: Number, min: 0, max: 100, default: 50 },
        fatigue_level: { type: Number, min: 1, max: 10, default: 5 },
        pain_level: { type: Number, min: 1, max: 10, default: 5 },
        sleep_quality: { type: Number, min: 1, max: 10, default: 5 }
    },
    
    coping_strategies: {
        medication_adherence: { type: Number, min: 1, max: 5, default: 3 },
        hydration_practices: { type: Number, min: 1, max: 5, default: 3 },
        rest_management: { type: Number, min: 1, max: 5, default: 3 },
        social_support_use: { type: Number, min: 1, max: 5, default: 3 },
        stress_management: { type: Number, min: 1, max: 5, default: 3 },
        traditional_medicine_use: { type: Boolean, default: false },
        support_group_participation: { type: Boolean, default: false }
    },
    
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Check if model already exists before creating
const Patient = mongoose.models.Patient || mongoose.model('Patient', patientSchema);
module.exports = Patient;