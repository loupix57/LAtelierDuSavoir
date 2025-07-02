const { User, sequelize } = require('./user');
const Course = require('./course');
const Chapter = require('./chapter');
const Paragraph = require('./paragraph');
const Formation = require('./formation');
const Test = require('./test');
const Payment = require('./payment');

// Relations
User.hasMany(Course, { foreignKey: 'created_by' });
Course.belongsTo(User, { foreignKey: 'created_by' });

Course.hasMany(Chapter, { foreignKey: 'course_id' });
Chapter.belongsTo(Course, { foreignKey: 'course_id' });

Chapter.hasMany(Paragraph, { foreignKey: 'chapter_id' });
Paragraph.belongsTo(Chapter, { foreignKey: 'chapter_id' });

Formation.hasMany(Course, { foreignKey: 'formation_id' }); // à adapter selon ta logique
Course.belongsTo(Formation, { foreignKey: 'formation_id' });

Test.belongsTo(Course, { foreignKey: 'course_id' });
Course.hasMany(Test, { foreignKey: 'course_id' });

module.exports = { User, Course, Chapter, Paragraph, Formation, Test, Payment, sequelize }; 