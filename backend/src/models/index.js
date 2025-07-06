const { User, sequelize } = require('./user');
const Course = require('./course');
const Chapter = require('./chapter');
const Paragraph = require('./paragraph');
const Formation = require('./formation');
const Test = require('./test');
const Payment = require('./payment');
const FormationCourse = require('./formationCourse');
const UserCourse = require('./userCourse');

// Relations
User.hasMany(Course, { foreignKey: 'created_by' });
Course.belongsTo(User, { foreignKey: 'created_by' });

Course.hasMany(Chapter, { foreignKey: 'course_id' });
Chapter.belongsTo(Course, { foreignKey: 'course_id' });

Chapter.hasMany(Paragraph, { foreignKey: 'chapter_id' });
Paragraph.belongsTo(Chapter, { foreignKey: 'chapter_id' });

// Table de liaison Formation <-> Course
Formation.belongsToMany(Course, { through: FormationCourse, foreignKey: 'formation_id', otherKey: 'course_id' });
Course.belongsToMany(Formation, { through: FormationCourse, foreignKey: 'course_id', otherKey: 'formation_id' });

// Table de liaison User <-> Course (achats)
User.belongsToMany(Course, { through: UserCourse, foreignKey: 'user_id', otherKey: 'course_id' });
Course.belongsToMany(User, { through: UserCourse, foreignKey: 'course_id', otherKey: 'user_id' });

Test.belongsTo(Course, { foreignKey: 'course_id' });
Course.hasMany(Test, { foreignKey: 'course_id' });

module.exports = { User, Course, Chapter, Paragraph, Formation, Test, Payment, FormationCourse, UserCourse, sequelize }; 