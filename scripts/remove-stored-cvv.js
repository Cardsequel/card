const mongoose = require('mongoose');

const applyChanges = process.argv.includes('--apply');

async function removeStoredCvv() {
  const { mongoURI } = require('../config/keys');
  if (!mongoURI) {
    throw new Error('MongoDB URI is not configured. Set MONGO_URI or MONGODB_URI.');
  }

  await mongoose.connect(mongoURI);
  try {
    const collection = mongoose.connection.collection('users');
    const filter = { CVV: { $exists: true } };
    const matchingAccounts = await collection.countDocuments(filter);

    if (applyChanges) {
      const result = await collection.updateMany(filter, { $unset: { CVV: '' } });
      console.log(`Removed stored CVV values from ${result.modifiedCount} account(s).`);
    } else {
      console.log(`Found stored CVV values on ${matchingAccounts} account(s).`);
      console.log('Dry run only. Re-run with -- --apply to permanently remove them.');
    }
  } finally {
    await mongoose.disconnect();
  }
}

removeStoredCvv().catch(async error => {
  console.error('CVV cleanup failed:', error.message);
  await mongoose.disconnect();
  process.exitCode = 1;
});
