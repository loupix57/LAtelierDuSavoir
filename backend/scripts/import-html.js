const fs = require('fs');
const path = require('path');
const db = require('../src/config');
const env = process.env.NODE_ENV || 'development';
const isSQLite = env !== 'production';
const Chapter = require('../src/models/chapter');
const Paragraph = require('../src/models/paragraph');

function extractCourseStructure(html) {
  const titleMatch = html.match(/<title>(.*?)<\/title>/i) || html.match(/<h1.*?>(.*?)<\/h1>/i);
  const title = titleMatch ? titleMatch[1].trim() : 'Cours sans titre';
  let body = html.replace(/<title>.*?<\/title>/i, '').replace(/<h1.*?>.*?<\/h1>/i, '').trim();

  // Découpage en chapitres (<h2>)
  const chapterRegex = /<h2.*?>(.*?)<\/h2>/gi;
  let chapters = [];
  let lastIndex = 0;
  let match;
  let chapterTitles = [];
  while ((match = chapterRegex.exec(body)) !== null) {
    chapterTitles.push({ title: match[1].trim(), index: match.index });
  }
  if (chapterTitles.length === 0) {
    // Pas de <h2>, tout le contenu est un seul chapitre
    chapters.push({ title: 'Chapitre unique', content: body });
  } else {
    for (let i = 0; i < chapterTitles.length; i++) {
      const start = chapterTitles[i].index + chapterTitles[i].title.length + 5; // 5 = longueur de <h2></h2>
      const end = chapterTitles[i + 1] ? chapterTitles[i + 1].index : body.length;
      chapters.push({
        title: chapterTitles[i].title,
        content: body.slice(start, end)
      });
    }
  }
  // Pour chaque chapitre, découper en paragraphes (<p>)
  chapters = chapters.map(chap => {
    const paras = [];
    const paraRegex = /<p.*?>(.*?)<\/p>/gi;
    let m;
    while ((m = paraRegex.exec(chap.content)) !== null) {
      paras.push(m[1].trim());
    }
    return { title: chap.title, paragraphs: paras };
  });
  return { title, chapters };
}

async function insertCourseWithChapters(title, chapters) {
  // Crée le cours
  const courseId = await new Promise((resolve, reject) => {
    const q = isSQLite
      ? 'INSERT INTO courses (title, description, content, created_by) VALUES (?, ?, ?, 1)'
      : 'INSERT INTO courses (title, description, content, created_by) VALUES ($1, $2, $3, 1) RETURNING id';
    const values = [title, '', ''];
    if (isSQLite) {
      db.run(q, values, function (err) {
        if (err) return reject(err);
        resolve(this.lastID);
      });
    } else {
      db.query(q, values, (err, res) => {
        if (err) return reject(err);
        resolve(res.rows[0].id);
      });
    }
  });
  // Crée les chapitres et paragraphes
  for (let i = 0; i < chapters.length; i++) {
    const chap = chapters[i];
    const chapter = await Chapter.create(courseId, chap.title, i);
    for (let j = 0; j < chap.paragraphs.length; j++) {
      await Paragraph.create(chapter.id, chap.paragraphs[j], j);
    }
  }
  return courseId;
}

async function main() {
  const files = process.argv.slice(2);
  if (files.length === 0) {
    console.log('Usage : node scripts/import-html.js fichier1.html fichier2.html ...');
    process.exit(1);
  }
  for (const file of files) {
    try {
      const html = fs.readFileSync(path.resolve(file), 'utf-8');
      const { title, chapters } = extractCourseStructure(html);
      const courseId = await insertCourseWithChapters(title, chapters);
      console.log(`Importé : ${title} (id ${courseId}) avec ${chapters.length} chapitres`);
    } catch (err) {
      console.error(`Erreur sur ${file} :`, err.message);
    }
  }
  process.exit(0);
}

main(); 