const fs = require('fs').promises;
const path = require('path');

class KBService {
  constructor() {
    this.kbPath = path.join(__dirname, '../data/kb');
    this.kbData = [];
  }

  async loadKB() {
    try {
      const files = await fs.readdir(this.kbPath);
      this.kbData = [];

      for (const file of files) {
        if (file.endsWith('.md')) {
          const content = await fs.readFile(path.join(this.kbPath, file), 'utf8');
          this.kbData.push({
            filename: file,
            content: content,
            keywords: this.extractKeywords(content)
          });
        }
      }
    } catch (error) {
      console.error('Error loading KB:', error);
      this.kbData = [];
    }
  }

  extractKeywords(content) {
    // Simple keyword extraction - split by spaces and filter common words
    const words = content.toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 3);
    
    return [...new Set(words)];
  }

  async getRelevantSnippets(query, limit = 2) {
    if (this.kbData.length === 0) {
      await this.loadKB();
    }

    const queryWords = query.toLowerCase().split(/\s+/);
    const scores = [];

    for (const kbItem of this.kbData) {
      let score = 0;
      for (const word of queryWords) {
        if (kbItem.keywords.includes(word)) {
          score += 1;
        }
      }
      if (score > 0) {
        scores.push({
          score,
          content: kbItem.content,
          filename: kbItem.filename
        });
      }
    }

    // Sort by score and return top results
    scores.sort((a, b) => b.score - a.score);
    return scores.slice(0, limit).map(item => item.content);
  }

  async getAllKB() {
    if (this.kbData.length === 0) {
      await this.loadKB();
    }
    return this.kbData;
  }
}

module.exports = KBService;
