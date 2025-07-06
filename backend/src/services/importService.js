const fs = require('fs');
const path = require('path');
const { Course, Chapter, Paragraph, Theme, Level, Grade } = require('../models');

// Strategy Pattern - Interface pour les parsers
class ParserStrategy {
  parse(content) {
    throw new Error('parse() must be implemented');
  }
}

// Concrete Strategy - Parser Markdown
class MarkdownParser extends ParserStrategy {
  parse(content) {
    const lines = content.split('\n');
    const result = {
      title: '',
      description: '',
      chapters: []
    };

    let currentChapter = null;
    let currentParagraph = '';
    let inCodeBlock = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      // Détecter les blocs de code
      if (line.startsWith('```')) {
        inCodeBlock = !inCodeBlock;
        if (inCodeBlock) {
          currentParagraph += '\n```\n';
        } else {
          currentParagraph += '\n```\n';
        }
        continue;
      }

      // Si on est dans un bloc de code, ajouter la ligne telle quelle
      if (inCodeBlock) {
        currentParagraph += line + '\n';
        continue;
      }

      // Titre principal (# )
      if (line.startsWith('# ') && !result.title) {
        result.title = line.substring(2).trim();
        continue;
      }

      // Description (## Description)
      if (line.startsWith('## Description')) {
        let desc = '';
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('#')) {
          if (lines[i].trim()) {
            desc += lines[i].trim() + ' ';
          }
          i++;
        }
        result.description = desc.trim();
        i--; // Reculer d'une ligne
        continue;
      }

      // Chapitres (## )
      if (line.startsWith('## ') && !line.startsWith('## Description')) {
        // Sauvegarder le chapitre précédent
        if (currentChapter && currentParagraph.trim()) {
          currentChapter.paragraphs.push(currentParagraph.trim());
          result.chapters.push(currentChapter);
        }

        // Nouveau chapitre
        currentChapter = {
          title: line.substring(3).trim(),
          paragraphs: []
        };
        currentParagraph = '';
        continue;
      }

      // Paragraphes
      if (line) {
        currentParagraph += line + '\n';
      } else if (currentParagraph.trim()) {
        // Ligne vide = fin de paragraphe
        if (currentChapter) {
          currentChapter.paragraphs.push(currentParagraph.trim());
        }
        currentParagraph = '';
      }
    }

    // Ajouter le dernier paragraphe et chapitre
    if (currentParagraph.trim()) {
      if (currentChapter) {
        currentChapter.paragraphs.push(currentParagraph.trim());
      }
    }
    if (currentChapter) {
      result.chapters.push(currentChapter);
    }

    // Si pas de chapitres, créer un chapitre par défaut
    if (result.chapters.length === 0 && result.description) {
      result.chapters.push({
        title: 'Introduction',
        paragraphs: [result.description]
      });
    }

    return result;
  }
}

// Concrete Strategy - Parser HTML (existant)
class HtmlParser extends ParserStrategy {
  parse(content) {
    const titleMatch = content.match(/<title>(.*?)<\/title>/i) || content.match(/<h1.*?>(.*?)<\/h1>/i);
    const title = titleMatch ? titleMatch[1].trim() : 'Cours sans titre';
    let body = content.replace(/<title>.*?<\/title>/i, '').replace(/<h1.*?>.*?<\/h1>/i, '').trim();

    const chapterRegex = /<h2.*?>(.*?)<\/h2>/gi;
    let chapters = [];
    let chapterTitles = [];
    let match;
    
    while ((match = chapterRegex.exec(body)) !== null) {
      chapterTitles.push({ title: match[1].trim(), index: match.index });
    }
    
    if (chapterTitles.length === 0) {
      chapters.push({ title: 'Chapitre unique', paragraphs: [body] });
    } else {
      for (let i = 0; i < chapterTitles.length; i++) {
        const start = chapterTitles[i].index + chapterTitles[i].title.length + 5;
        const end = chapterTitles[i + 1] ? chapterTitles[i + 1].index : body.length;
        const content = body.slice(start, end);
        
        const paras = [];
        const paraRegex = /<p.*?>(.*?)<\/p>/gi;
        let m;
        while ((m = paraRegex.exec(content)) !== null) {
          paras.push(m[1].trim());
        }
        
        chapters.push({
          title: chapterTitles[i].title,
          paragraphs: paras.length > 0 ? paras : [content.trim()]
        });
      }
    }

    return { title, chapters };
  }
}

// Factory Pattern - Créer le bon parser selon l'extension
class ParserFactory {
  static createParser(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    
    switch (ext) {
      case '.md':
      case '.markdown':
        return new MarkdownParser();
      case '.html':
      case '.htm':
        return new HtmlParser();
      default:
        throw new Error(`Format non supporté: ${ext}`);
    }
  }
}

// Builder Pattern - Construire les objets Course
class CourseBuilder {
  constructor() {
    this.reset();
  }

  reset() {
    this.course = {
      title: '',
      description: '',
      content: '',
      theme_id: null,
      level_id: null,
      grade_id: null,
      created_by: 1,
      chapters: []
    };
  }

  setTitle(title) {
    this.course.title = title;
    return this;
  }

  setDescription(description) {
    this.course.description = description;
    return this;
  }

  setTheme(themeName) {
    this.course.theme_id = themeName;
    return this;
  }

  setLevel(levelName) {
    this.course.level_id = levelName;
    return this;
  }

  setGrade(gradeName) {
    this.course.grade_id = gradeName;
    return this;
  }

  setChapters(chapters) {
    this.course.chapters = chapters;
    return this;
  }

  build() {
    return { ...this.course };
  }
}

// Service principal d'import
class ImportService {
  constructor() {
    this.observers = [];
  }

  // Observer Pattern - Ajouter des observateurs
  addObserver(observer) {
    this.observers.push(observer);
  }

  // Notifier les observateurs
  notify(event, data) {
    this.observers.forEach(observer => {
      if (typeof observer === 'function') {
        observer(event, data);
      } else if (observer[event]) {
        observer[event](data);
      }
    });
  }

  // Template Method Pattern - Workflow d'import
  async importFile(filePath, options = {}) {
    try {
      this.notify('start', { filePath });

      // 1. Lire le fichier
      const content = fs.readFileSync(filePath, 'utf-8');
      this.notify('read', { filePath, size: content.length });

      // 2. Parser le contenu
      const parser = ParserFactory.createParser(filePath);
      const parsed = parser.parse(content);
      this.notify('parsed', { filePath, chapters: parsed.chapters.length });

      // 3. Construire l'objet Course
      const builder = new CourseBuilder();
      const courseData = builder
        .setTitle(parsed.title)
        .setDescription(parsed.description || '')
        .setChapters(parsed.chapters)
        .setTheme(options.theme || 'Informatique')
        .setLevel(options.level || 'Débutant')
        .setGrade(options.grade || 'Supérieur')
        .build();

      // 4. Sauvegarder en base
      const result = await this.saveCourse(courseData);
      this.notify('saved', { filePath, courseId: result.courseId });

      return result;
    } catch (error) {
      this.notify('error', { filePath, error: error.message });
      throw error;
    }
  }

  // Sauvegarder le cours avec ses chapitres et paragraphes
  async saveCourse(courseData) {
    // Récupérer les IDs des thèmes, niveaux et classes
    const theme = await Theme.findOne({ where: { name: courseData.theme_id } });
    const level = await Level.findOne({ where: { name: courseData.level_id } });
    const grade = await Grade.findOne({ where: { name: courseData.grade_id } });

    // Créer le cours
    const course = await Course.create({
      title: courseData.title,
      description: courseData.description,
      content: courseData.content,
      theme_id: theme ? theme.id : null,
      level_id: level ? level.id : null,
      grade_id: grade ? grade.id : null,
      created_by: courseData.created_by
    });

    // Créer les chapitres et paragraphes
    for (let i = 0; i < courseData.chapters.length; i++) {
      const chapterData = courseData.chapters[i];
      const chapter = await Chapter.create({
        title: chapterData.title,
        position: i + 1,
        course_id: course.id
      });

      for (let j = 0; j < chapterData.paragraphs.length; j++) {
        await Paragraph.create({
          content: chapterData.paragraphs[j],
          order: j + 1,
          chapter_id: chapter.id
        });
      }
    }

    return {
      courseId: course.id,
      title: course.title,
      chaptersCount: courseData.chapters.length
    };
  }

  // Importer plusieurs fichiers
  async importFiles(filePaths, options = {}) {
    const results = [];
    
    for (let i = 0; i < filePaths.length; i++) {
      try {
        const result = await this.importFile(filePaths[i], options);
        results.push({ success: true, ...result });
        this.notify('progress', { current: i + 1, total: filePaths.length, filePath: filePaths[i] });
      } catch (error) {
        results.push({ success: false, filePath: filePaths[i], error: error.message });
      }
    }

    this.notify('complete', { results });
    return results;
  }
}

module.exports = {
  ImportService,
  ParserFactory,
  MarkdownParser,
  HtmlParser,
  CourseBuilder
}; 