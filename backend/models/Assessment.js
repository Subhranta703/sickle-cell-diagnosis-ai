const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema({
    patientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient',
        required: true
    },
    assessmentDate: {
        type: Date,
        default: Date.now
    },
    
    clinical_status: {
        pain_level: { type: Number, min: 1, max: 10, default: 5 },
        fatigue_level: { type: Number, min: 1, max: 10, default: 5 },
        fever: { type: Boolean, default: false },
        jaundice: { type: Boolean, default: false },
        swollen_hands_feet: { type: Boolean, default: false },
        acute_chest_syndrome: { type: Boolean, default: false },
        stroke_history: { type: Boolean, default: false },
        avascular_necrosis: { type: Boolean, default: false }
    },
    
    lab_results: {
        hemoglobin: Number,
        reticulocyte_count: Number,
        bilirubin: Number,
        ldh: Number
    },
    
    qol_assessment: {
        physical_functioning: { type: Number, min: 1, max: 5, default: 3 },
        role_physical: { type: Number, min: 1, max: 5, default: 3 },
        bodily_pain: { type: Number, min: 1, max: 5, default: 3 },
        general_health: { type: Number, min: 1, max: 5, default: 3 },
        vitality: { type: Number, min: 1, max: 5, default: 3 },
        social_functioning: { type: Number, min: 1, max: 5, default: 3 },
        role_emotional: { type: Number, min: 1, max: 5, default: 3 },
        mental_health: { type: Number, min: 1, max: 5, default: 3 }
    },
    
    coping_assessment: {
        active_coping: { type: Number, min: 1, max: 5, default: 3 },
        planning: { type: Number, min: 1, max: 5, default: 3 },
        emotional_support: { type: Number, min: 1, max: 5, default: 3 },
        instrumental_support: { type: Number, min: 1, max: 5, default: 3 },
        positive_reframing: { type: Number, min: 1, max: 5, default: 3 },
        acceptance: { type: Number, min: 1, max: 5, default: 3 },
        religion: { type: Number, min: 1, max: 5, default: 3 },
        humor: { type: Number, min: 1, max: 5, default: 3 },
        denial: { type: Number, min: 1, max: 5, default: 1 },
        substance_use: { type: Number, min: 1, max: 5, default: 1 },
        behavioral_disengagement: { type: Number, min: 1, max: 5, default: 1 },
        self_distraction: { type: Number, min: 1, max: 5, default: 3 }
    },
    
    notes: String,
    
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Check if model already exists before creating
const Assessment = mongoose.models.Assessment || mongoose.model('Assessment', assessmentSchema);
module.exports = Assessment;