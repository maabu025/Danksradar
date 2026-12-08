// Creates backend/.env from .env.example, with new random secret keys.
// Usage:  npm run setup-env -- <your MySQL password for the danksradar user>
// It never overwrites an existing .env.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
const target = path.join(root, '.env');
if (fs.existsSync(target)) {
  console.log('backend/.env already exists. Nothing changed. (Delete it first if you want a fresh one.)');
  process.exit(0);
}

const random = () => crypto.randomBytes(24).toString('base64');
let env = fs.readFileSync(path.join(root, '.env.example'), 'utf8');

env = env.replace(/^APP_KEYS=.*$/m, `APP_KEYS="${[1, 2, 3, 4].map(random).join(',')}"`);
for (const key of ['API_TOKEN_SALT', 'ADMIN_JWT_SECRET', 'TRANSFER_TOKEN_SALT', 'JWT_SECRET', 'ENCRYPTION_KEY']) {
  env = env.replace(new RegExp(`^${key}=.*$`, "m"), `${key}=${random()}`);
}

const password = process.argv[2];
if (password) env = env.replace(/^DATABASE_PASSWORD=.*$/m, `DATABASE_PASSWORD=${password}`);

fs.writeFileSync(target, env);
console.log('Created backend/.env with new secret keys.');
if (!password) console.log('Now open backend/.env and set DATABASE_PASSWORD to your MySQL password.');
console.log('Next: npm run develop');
