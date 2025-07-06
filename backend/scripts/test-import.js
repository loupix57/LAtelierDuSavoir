const { ImportService } = require('../src/services/importService');
const path = require('path');

async function testImport() {
  console.log('🧪 Test de l\'import Markdown...\n');

  const importService = new ImportService();

  // Observer pour le suivi
  importService.addObserver((event, data) => {
    console.log(`📊 [${event}]`, data);
  });

  try {
    // Test avec le fichier d'exemple
    const filePath = path.join(__dirname, '../examples/cours-javascript.md');
    
    console.log('📁 Fichier à importer:', filePath);
    
    const options = {
      theme: 'Informatique',
      level: 'Intermédiaire',
      grade: 'Supérieur'
    };

    console.log('⚙️ Options:', options);
    console.log('🚀 Début de l\'import...\n');

    const result = await importService.importFile(filePath, options);

    console.log('\n✅ Import réussi !');
    console.log('📋 Résultat:', result);
    console.log(`📚 Cours créé avec ID: ${result.courseId}`);
    console.log(`📖 Titre: ${result.title}`);
    console.log(`📝 Nombre de chapitres: ${result.chaptersCount}`);

  } catch (error) {
    console.error('\n❌ Erreur lors de l\'import:', error.message);
    console.error('Stack:', error.stack);
  }
}

// Test avec plusieurs fichiers
async function testMultipleImport() {
  console.log('\n🧪 Test de l\'import multiple...\n');

  const importService = new ImportService();

  // Observer pour le suivi
  importService.addObserver((event, data) => {
    if (event === 'progress') {
      console.log(`📊 Progression: ${data.current}/${data.total} - ${data.filePath}`);
    } else {
      console.log(`📊 [${event}]`, data);
    }
  });

  try {
    const filePaths = [
      path.join(__dirname, '../examples/cours-javascript.md')
      // Ajouter d'autres fichiers ici
    ];
    
    const options = {
      theme: 'Informatique',
      level: 'Débutant',
      grade: 'Supérieur'
    };

    console.log('📁 Fichiers à importer:', filePaths.length);
    console.log('⚙️ Options:', options);
    console.log('🚀 Début de l\'import multiple...\n');

    const results = await importService.importFiles(filePaths, options);

    console.log('\n✅ Import multiple terminé !');
    console.log('📋 Résultats:', results);

    const successCount = results.filter(r => r.success).length;
    const errorCount = results.length - successCount;

    console.log(`✅ Succès: ${successCount}`);
    console.log(`❌ Erreurs: ${errorCount}`);

  } catch (error) {
    console.error('\n❌ Erreur lors de l\'import multiple:', error.message);
  }
}

// Fonction principale
async function main() {
  console.log('🎯 Test du système d\'import Markdown\n');
  console.log('=' .repeat(50));

  await testImport();
  
  console.log('\n' + '=' .repeat(50));
  await testMultipleImport();

  console.log('\n🎉 Tests terminés !');
  process.exit(0);
}

// Gestion des erreurs non capturées
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Promesse rejetée non gérée:', reason);
  process.exit(1);
});

process.on('uncaughtException', (error) => {
  console.error('❌ Exception non capturée:', error);
  process.exit(1);
});

// Lancer les tests
main(); 