const bcrypt = require('bcryptjs');

async function generateHashes() {
  const passwords = {
    admin: 'admin123',
    manager: 'manager123',
    viewer: 'viewer123'
  };

  console.log('Generating password hashes...\n');

  for (const [role, password] of Object.entries(passwords)) {
    const hash = await bcrypt.hash(password, 10);
    const verify = await bcrypt.compare(password, hash);
    console.log(`${role}:`);
    console.log(`  Password: ${password}`);
    console.log(`  Hash: ${hash}`);
    console.log(`  Verified: ${verify}`);
    console.log('');
  }
}

generateHashes();
