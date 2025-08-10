const fs = require('fs').promises;
const path = require('path');

class StoreService {
  constructor() {
    this.sessionsPath = process.env.SESSION_STORE_PATH || path.join(__dirname, '../data/sessions.json');
    this.sessions = {};
  }

  async loadSessions() {
    try {
      const data = await fs.readFile(this.sessionsPath, 'utf8');
      this.sessions = JSON.parse(data);
    } catch (error) {
      // File doesn't exist or is invalid, start with empty sessions
      this.sessions = {};
      await this.saveSessions();
    }
  }

  async saveSessions() {
    try {
      // Ensure directory exists
      const dir = path.dirname(this.sessionsPath);
      await fs.mkdir(dir, { recursive: true });
      
      await fs.writeFile(this.sessionsPath, JSON.stringify(this.sessions, null, 2));
    } catch (error) {
      console.error('Error saving sessions:', error);
    }
  }

  async saveMessage(userId, messageData) {
    if (!this.sessions[userId]) {
      this.sessions[userId] = [];
    }

    this.sessions[userId].push(messageData);

    // Keep only last 50 messages per user
    if (this.sessions[userId].length > 50) {
      this.sessions[userId] = this.sessions[userId].slice(-50);
    }

    await this.saveSessions();
  }

  async getUserHistory(userId) {
    if (!this.sessions[userId]) {
      return [];
    }
    return this.sessions[userId];
  }

  async getAllSessions() {
    return this.sessions;
  }

  async clearUserHistory(userId) {
    delete this.sessions[userId];
    await this.saveSessions();
  }
}

module.exports = StoreService;
