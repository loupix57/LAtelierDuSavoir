const { Grade } = require('../models');

// Récupérer toutes les classes
const getAllGrades = async (req, res) => {
  try {
    const grades = await Grade.findAll({
      order: [['order', 'ASC']]
    });
    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des classes', error: error.message });
  }
};

// Récupérer les classes par cycle
const getGradesByCycle = async (req, res) => {
  try {
    const { cycle } = req.params;
    const grades = await Grade.findAll({
      where: { cycle },
      order: [['order', 'ASC']]
    });
    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des classes', error: error.message });
  }
};

// Récupérer une classe par ID
const getGradeById = async (req, res) => {
  try {
    const grade = await Grade.findByPk(req.params.id);
    if (!grade) {
      return res.status(404).json({ message: 'Classe non trouvée' });
    }
    res.json(grade);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération de la classe', error: error.message });
  }
};

// Créer une nouvelle classe
const createGrade = async (req, res) => {
  try {
    const { name, description, order, cycle, color } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: 'Le nom de la classe est requis' });
    }

    if (!cycle) {
      return res.status(400).json({ message: 'Le cycle est requis (primaire, collège, lycée, supérieur)' });
    }

    const grade = await Grade.create({
      name,
      description,
      order: order || 0,
      cycle,
      color: color || '#E53E3E'
    });

    res.status(201).json(grade);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Une classe avec ce nom existe déjà' });
    }
    res.status(500).json({ message: 'Erreur lors de la création de la classe', error: error.message });
  }
};

// Mettre à jour une classe
const updateGrade = async (req, res) => {
  try {
    const grade = await Grade.findByPk(req.params.id);
    if (!grade) {
      return res.status(404).json({ message: 'Classe non trouvée' });
    }

    const { name, description, order, cycle, color } = req.body;
    await grade.update({
      name: name || grade.name,
      description: description !== undefined ? description : grade.description,
      order: order !== undefined ? order : grade.order,
      cycle: cycle || grade.cycle,
      color: color || grade.color
    });

    res.json(grade);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Une classe avec ce nom existe déjà' });
    }
    res.status(500).json({ message: 'Erreur lors de la mise à jour de la classe', error: error.message });
  }
};

// Supprimer une classe
const deleteGrade = async (req, res) => {
  try {
    const grade = await Grade.findByPk(req.params.id);
    if (!grade) {
      return res.status(404).json({ message: 'Classe non trouvée' });
    }

    await grade.destroy();
    res.json({ message: 'Classe supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la suppression de la classe', error: error.message });
  }
};

module.exports = {
  getAllGrades,
  getGradesByCycle,
  getGradeById,
  createGrade,
  updateGrade,
  deleteGrade
}; 