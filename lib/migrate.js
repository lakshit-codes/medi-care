const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function migrate() {
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB;

  if (!uri || !dbName) {
    console.error('Missing MONGODB_URI or MONGODB_DB in .env');
    return;
  }

  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db(dbName);
    
    const dbPath = path.join(__dirname, 'db.json');
    if (!fs.existsSync(dbPath)) {
      console.log('No db.json found');
      return;
    }

    const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

    for (const [collectionName, items] of Object.entries(data)) {
      if (Array.isArray(items) && items.length > 0) {
        console.log(`Migrating ${collectionName}...`);
        const collection = db.collection(collectionName);
        // Clear existing data for a clean migration
        await collection.deleteMany({});
        await collection.insertMany(items);
      } else if (typeof items === 'object' && items !== null) {
        // Handle single objects like landingPage
        console.log(`Migrating ${collectionName} (object)...`);
        const collection = db.collection(collectionName);
        await collection.deleteMany({});
        await collection.insertOne(items);
      }
    }

    console.log('Migration completed successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await client.close();
  }
}

migrate();
