// Build private, genuinely expired JWT fixtures for the isolated HW06 SUT.
// The output environment belongs in .runtime/ or a CI temporary directory.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../../..');
const rootModule = path.join(root, 'backend/node_modules/jsonwebtoken');
const isolatedModule = path.join(__dirname, '../.runtime/backend/node_modules/jsonwebtoken');
const jwt = require(fs.existsSync(rootModule) ? rootModule : isolatedModule);
const server = fs.readFileSync(path.join(root, 'backend/server.js'), 'utf8');
const match = server.match(/const\s+SECRET_KEY\s*=\s*["']([^"']+)["']/);
if (!match) throw new Error('Không tìm thấy khóa JWT của SUT thử nghiệm');
const secret = match[1];

const templatePath = path.join(__dirname, 'eshop.postman_environment.json');
const outputPath = process.env.HW6_PRIVATE_ENV_OUT || path.join(__dirname, '../.runtime/expired.postman_environment.json');
const env = JSON.parse(fs.readFileSync(templatePath, 'utf8'));
const expiredAt = Math.floor(Date.now() / 1000) - 3600;
const values = {
  expiredJwt: jwt.sign({ id: 2, role: 'user', exp: expiredAt }, secret),
  expiredAdminJwt: jwt.sign({ id: 1, role: 'admin', exp: expiredAt }, secret),
};
for (const [key, token] of Object.entries(values)) {
  try { jwt.verify(token, secret); throw new Error(`${key} chưa hết hạn`); }
  catch (error) { if (error.name !== 'TokenExpiredError') throw error; }
  const entry = env.values.find(x => x.key === key);
  if (!entry) throw new Error(`Environment thiếu ${key}`);
  entry.value = token;
}
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(env, null, 2) + '\n', { encoding: 'utf8', mode: 0o600 });
console.log(`Đã tạo hai JWT hết hạn trong environment riêng: ${outputPath}`);
