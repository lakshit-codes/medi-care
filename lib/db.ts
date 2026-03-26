import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'lib', 'db.json');

export function readDB() {
  if (!fs.existsSync(DB_PATH)) {
    return {
      doctors: [],
      services: [],
      testimonials: [],
      specializations: [],
      leads: [],
      appointments: []
    };
  }
  const data = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(data);
}

export function writeDB(data: any) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}
