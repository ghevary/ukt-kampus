const { Client } = require('pg');
require('dotenv').config({ path: '.env.local' });

async function enableExtension() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL
  });

  try {
    await client.connect();
    console.log('Connected to DB');
    await client.query('CREATE EXTENSION IF NOT EXISTS vector;');
    console.log('Successfully created vector extension');
  } catch (err) {
    console.error('Failed to create extension:', err.message);
  } finally {
    await client.end();
  }
}

enableExtension();
