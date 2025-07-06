const { Level } = require('../models');

// Récupérer tous les niveaux
const getAllLevels = async (req, res) => {
  try {
    const levels = await Level.findAll({
      order: [['order', 'ASC']]
    });
    res.json(levels);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des niveaux', error: error.message });
  }
};

// Récupérer un niveau par ID
const getLevelById = async (req, res) => {
  try {
    const level = await Level.findByPk(req.params.id);
    if (!level) {
      return res.status(404).json({ message: 'Niveau non trouvé' });
    }
    res.json(level);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération du niveau', error: error.message });
  }
};

// Créer un nouveau niveau
const createLevel = async (req, res) => {
  try {
    const { name, description, order, color } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: 'Le nom du niveau est requis' });
    }

    const level = await Level.create({
      name,
      description,
      order: order || 0,
      color: color || '#38A169'
    });

    res.status(201).json(level);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Un niveau avec ce nom existe déjà' });
    }
    res.status(500).json({ message: 'Erreur lors de la création du niveau', error: error.message });
  }
};

// Mettre à jour un niveau
const updateLevel = async (req, res) => {
  try {
    const level = await Level.findByPk(req.params.id);
    if (!level) {
      return res.status(404).json({ message: 'Niveau non trouvé' });
    }

    const { name, description, order, color } = req.body;
    await level.update({
      name: name || level.name,
      description: description !== undefined ? description : level.description,
      order: order !== undefined ? order : level.order,
      color: color || level.color
    });

    res.json(level);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Un niveau avec ce nom existe déjà' });
    }
    res.status(500).json({ message: 'Erreur lors de la mise à jour du niveau', error: error.message });
  }
};

// Supprimer un niveau
const deleteLevel = async (req, res) => {
  try {
    const level = await Level.findByPk(req.params.id);
    if (!level) {
      return res.status(404).json({ message: 'Niveau non trouvé' });
    }

    await level.destroy();
    res.json({ message: 'Niveau supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la suppression du niveau', error: error.message });
  }
};

module.exports = {
  getAllLevels,
  getLevelById,
  createLevel,
  updateLevel,
  deleteLevel
}; 