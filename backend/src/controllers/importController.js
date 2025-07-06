const { ImportService } = require('../services/importService');
const multer = require('multer');
const path = require('path');

// Configuration multer pour l'upload de fichiers
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    const allowedExtensions = ['.md', '.markdown', '.html', '.htm'];
    const ext = path.extname(file.originalname).toLowerCase();
    
    if (allowedExtensions.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Format de fichier non supporté. Utilisez .md, .markdown, .html ou .htm'));
    }
  },
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB max
  }
});

const importService = new ImportService();

// Observer pour le suivi de progression
const progressObserver = (event, data) => {
  console.log(`[Import] ${event}:`, data);
};

importService.addObserver(progressObserver);

const importController = {
  // Upload et import d'un fichier
  async uploadAndImport(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({ 
          success: false, 
          message: 'Aucun fichier fourni' 
        });
      }

      const { theme, level, grade } = req.body;
      const options = {
        theme: theme || 'Informatique',
        level: level || 'Débutant',
        grade: grade || 'Supérieur'
      };

      const result = await importService.importFile(req.file.path, options);
      
      // Supprimer le fichier temporaire
      const fs = require('fs');
      fs.unlinkSync(req.file.path);

      res.json({
        success: true,
        message: 'Fichier importé avec succès',
        data: result
      });

    } catch (error) {
      console.error('Erreur import:', error);
      
      // Supprimer le fichier en cas d'erreur
      if (req.file) {
        const fs = require('fs');
        try {
          fs.unlinkSync(req.file.path);
        } catch (e) {
          console.error('Erreur suppression fichier:', e);
        }
      }

      res.status(500).json({
        success: false,
        message: 'Erreur lors de l\'import',
        error: error.message
      });
    }
  },

  // Upload et import de plusieurs fichiers
  async uploadAndImportMultiple(req, res) {
    try {
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({ 
          success: false, 
          message: 'Aucun fichier fourni' 
        });
      }

      const { theme, level, grade } = req.body;
      const options = {
        theme: theme || 'Informatique',
        level: level || 'Débutant',
        grade: grade || 'Supérieur'
      };

      const filePaths = req.files.map(file => file.path);
      const results = await importService.importFiles(filePaths, options);

      // Supprimer les fichiers temporaires
      const fs = require('fs');
      req.files.forEach(file => {
        try {
          fs.unlinkSync(file.path);
        } catch (e) {
          console.error('Erreur suppression fichier:', e);
        }
      });

      const successCount = results.filter(r => r.success).length;
      const errorCount = results.length - successCount;

      res.json({
        success: true,
        message: `${successCount} fichiers importés avec succès${errorCount > 0 ? `, ${errorCount} erreurs` : ''}`,
        data: {
          total: results.length,
          success: successCount,
          errors: errorCount,
          results: results
        }
      });

    } catch (error) {
      console.error('Erreur import multiple:', error);
      
      // Supprimer les fichiers en cas d'erreur
      if (req.files) {
        const fs = require('fs');
        req.files.forEach(file => {
          try {
            fs.unlinkSync(file.path);
          } catch (e) {
            console.error('Erreur suppression fichier:', e);
          }
        });
      }

      res.status(500).json({
        success: false,
        message: 'Erreur lors de l\'import',
        error: error.message
      });
    }
  },

  // Import depuis un chemin de fichier (pour les scripts)
  async importFromPath(req, res) {
    try {
      const { filePath, theme, level, grade } = req.body;
      
      if (!filePath) {
        return res.status(400).json({ 
          success: false, 
          message: 'Chemin de fichier requis' 
        });
      }

      const options = {
        theme: theme || 'Informatique',
        level: level || 'Débutant',
        grade: grade || 'Supérieur'
      };

      const result = await importService.importFile(filePath, options);

      res.json({
        success: true,
        message: 'Fichier importé avec succès',
        data: result
      });

    } catch (error) {
      console.error('Erreur import depuis chemin:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de l\'import',
        error: error.message
      });
    }
  },

  // Récupérer les formats supportés
  getSupportedFormats(req, res) {
    res.json({
      formats: [
        { extension: '.md', name: 'Markdown', description: 'Fichiers Markdown (.md, .markdown)' },
        { extension: '.html', name: 'HTML', description: 'Fichiers HTML (.html, .htm)' }
      ]
    });
  },

  // Configuration multer pour l'upload
  getUploadMiddleware() {
    return upload;
  },

  // Configuration multer pour l'upload multiple
  getUploadMultipleMiddleware() {
    return upload.array('files', 10); // Max 10 fichiers
  }
};

module.exports = importController; 