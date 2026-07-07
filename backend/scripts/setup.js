/**
 * First-run setup wizard.
 * Hashes the admin password and writes a .env file.
 *
 * Usage:  cd backend && npm run setup
 */

const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const ENV_PATH = path.join(__dirname, '../.env');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function ask(prompt) {
  return new Promise((resolve) => rl.question(prompt, (ans) => resolve(ans.trim())));
}

async function main() {
  console.log('\n╔══════════════════════════════════════╗');
  console.log('║     SPT Live Dashboard — Setup       ║');
  console.log('╚══════════════════════════════════════╝\n');

  if (fs.existsSync(ENV_PATH)) {
    const overwrite = await ask('.env already exists. Overwrite? [y/N]: ');
    if (overwrite.toLowerCase() !== 'y') {
      console.log('Aborted — existing .env kept.');
      rl.close();
      return;
    }
  }

  const username = (await ask('Admin username [admin]: ')) || 'admin';
  const password = await ask('Admin password (min 8 chars): ');

  if (!password || password.length < 8) {
    console.error('\nError: password must be at least 8 characters.');
    rl.close();
    process.exit(1);
  }

  const logPath = await ask('\nAbsolute path to your SPT log file\n  (e.g. C:\\SPT\\user\\logs\\server.log)\n  Leave blank to configure later: ');

  const port = (await ask('\nBackend port [3001]: ')) || '3001';

  console.log('\nHashing password...');
  const hash = await bcrypt.hash(password, 12);
  const jwtSecret = crypto.randomBytes(48).toString('hex');

  const envContent = [
    `PORT=${port}`,
    `JWT_SECRET=${jwtSecret}`,
    `DASHBOARD_USERNAME=${username}`,
    `DASHBOARD_PASSWORD_HASH=${hash}`,
    `SPT_LOG_PATH=${logPath}`,
    `ALLOWED_ORIGINS=http://localhost:5173,http://localhost:4173`,
    `LOG_LEVEL=info`
  ].join('\n') + '\n';

  fs.writeFileSync(ENV_PATH, envContent);

  console.log('\n✔  .env written successfully!\n');
  console.log('Next steps:');
  console.log('  1.  cd backend && npm start');
  console.log('  2.  cd frontend && npm install && npm run dev');
  console.log('  3.  Open http://localhost:5173 and log in\n');

  rl.close();
}

main().catch((err) => {
  console.error(err.message);
  rl.close();
  process.exit(1);
});
