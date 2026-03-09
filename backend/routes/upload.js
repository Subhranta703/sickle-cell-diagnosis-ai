const express = require('express');
const router = express.Router();
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const Patient = require('../models/Patient');
const auth = require('../middleware/auth');

const upload = multer({ dest: 'uploads/' });

// Upload CSV file
router.post('/csv', auth, upload.single('file'), async (req, res) => {
    try {
        const results = [];
        let successCount = 0;
        let errorCount = 0;
        
        fs.createReadStream(req.file.path)
            .pipe(csv())
            .on('data', (data) => results.push(data))
            .on('end', async () => {
                // Process and save each row to database
                for (const row of results) {
                    try {
                        // Map CSV columns to our schema (adjust based on your CSV structure)
                        const patient = new Patient({
                            age: parseInt(row.Age) || 0,
                            gender: row.Gender || 'Unknown',
                            clinical_data: {
                                hemoglobin: parseFloat(row.Hemoglobin) || null,
                                hematocrit: parseFloat(row.Hematocrit) || null,
                                mcv: parseFloat(row.MCV) || null,
                                mch: parseFloat(row.MCH) || null,
                                mchc: parseFloat(row.MCHC) || null,
                                rdw: parseFloat(row.RDW) || null,
                                wbc: parseFloat(row.WBC) || null,
                                platelets: parseFloat(row.Platelets) || null,
                                neutrophils: parseFloat(row.Neutrophils) || null,
                                lymphocytes: parseFloat(row.Lymphocytes) || null,
                                monocytes: parseFloat(row.Monocytes) || null,
                                eosinophils: parseFloat(row.Eosinophils) || null,
                                basophils: parseFloat(row.Basophils) || null,
                                fetal_hemoglobin: parseFloat(row.HbF) || null,
                                reticulocyte_count: parseFloat(row.Reticulocyte) || null
                            }
                        });
                        
                        await patient.save();
                        successCount++;
                    } catch (err) {
                        errorCount++;
                        console.error('Error saving row:', err.message);
                    }
                }
                
                // Delete uploaded file
                fs.unlinkSync(req.file.path);
                
                res.json({ 
                    message: 'CSV upload completed',
                    total: results.length,
                    success: successCount,
                    errors: errorCount
                });
            });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;