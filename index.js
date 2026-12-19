const { MongoClient } = require('mongodb');

const uri = 'your_connection_string';
const client = new MongoClient(uri);

async function run() {
  await client.connect();
  const db = client.db('test');
  const collection = db.collection('students');
  const result = await collection.find().toArray();
  console.log(result);
  await client.close();
}

run();