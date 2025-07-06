const { Theme } = require('../models');

// Récupérer tous les thèmes
const getAllThemes = async (req, res) => {
  try {
    const themes = await Theme.findAll({
      order: [['name', 'ASC']]
    });
    res.json(themes);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des thèmes', error: error.message });
  }
};

// Récupérer un thème par ID
const getThemeById = async (req, res) => {
  try {
    const theme = await Theme.findByPk(req.params.id);
    if (!theme) {
      return res.status(404).json({ message: 'Thème non trouvé' });
    }
    res.json(theme);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération du thème', error: error.message });
  }
};

// Créer un nouveau thème
const createTheme = async (req, res) => {
  try {
    const { name, description, color, icon } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: 'Le nom du thème est requis' });
    }

    const theme = await Theme.create({
      name,
      description,
      color: color || '#3182CE',
      icon: icon || 'book'
    });

    res.status(201).json(theme);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Un thème avec ce nom existe déjà' });
    }
    res.status(500).json({ message: 'Erreur lors de la création du thème', error: error.message });
  }
};

// Mettre à jour un thème
const updateTheme = async (req, res) => {
  try {
    const theme = await Theme.findByPk(req.params.id);
    if (!theme) {
      return res.status(404).json({ message: 'Thème non trouvé' });
    }

    const { name, description, color, icon } = req.body;
    await theme.update({
      name: name || theme.name,
      description: description !== undefined ? description : theme.description,
      color: color || theme.color,
      icon: icon || theme.icon
    });

    res.json(theme);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Un thème avec ce nom existe déjà' });
    }
    res.status(500).json({ message: 'Erreur lors de la mise à jour du thème', error: error.message });
  }
};

// Supprimer un thème
const deleteTheme = async (req, res) => {
  try {
    const theme = await Theme.findByPk(req.params.id);
    if (!theme) {
      return res.status(404).json({ message: 'Thème non trouvé' });
    }

    await theme.destroy();
    res.json({ message: 'Thème supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la suppression du thème', error: error.message });
  }
};

module.exports = {
  getAllThemes,
  getThemeById,
  createTheme,
  updateTheme,
  deleteTheme
}; 