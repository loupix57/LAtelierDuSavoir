const express = require('express');
const router = express.Router();
const importController = require('../controllers/importController');
const { requireAuth, requireRole } = require('../middlewares/auth');

// Créer le dossier uploads s'il n'existe pas
const fs = require('fs');
const path = require('path');
const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Routes publiques
router.get('/formats', importController.getSupportedFormats);

// Routes protégées (admin seulement)
router.post('/upload', 
  requireAuth, 
  requireRole('admin'), 
  importController.getUploadMiddleware().single('file'),
  importController.uploadAndImport
);

router.post('/upload-multiple', 
  requireAuth, 
  requireRole('admin'), 
  importController.getUploadMultipleMiddleware(),
  importController.uploadAndImportMultiple
);

router.post('/from-path', 
  requireAuth, 
  requireRole('admin'), 
  importController.importFromPath
);

module.exports = router; 