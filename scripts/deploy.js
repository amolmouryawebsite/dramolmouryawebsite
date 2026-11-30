import * as ftp from 'basic-ftp';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function loadEnv() {
  const env = {};
  for (const filename of ['.env', '.env.local']) {
    const envPath = path.join(rootDir, filename);
    if (fs.existsSync(envPath)) {
      const lines = fs.readFileSync(envPath, 'utf8').split('\n');
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const idx = trimmed.indexOf('=');
        if (idx !== -1) {
          const key = trimmed.slice(0, idx).trim();
          const val = trimmed.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
          env[key] = val;
        }
      }
    }
  }
  return env;
}

const env = loadEnv();
const rawHost = process.env.FTP_HOST || env.FTP_HOST;
const host = rawHost ? rawHost.replace(/^ftp:\/\//, '') : '';
const user = process.env.FTP_USER || env.FTP_USER;
const password = process.env.FTP_PASSWORD || env.FTP_PASSWORD;
const port = parseInt(process.env.FTP_PORT || env.FTP_PORT || '21', 10);

if (!host || !user || !password) {
  console.error('\n❌ Missing FTP credentials in .env.local!');
  process.exit(1);
}

async function deploy() {
  console.log('\n📦 Step 1: Building production application with Vite...');
  execSync('npm run build', { stdio: 'inherit', cwd: rootDir });

  const distDir = path.join(rootDir, 'dist');
  if (!fs.existsSync(distDir)) {
    console.error('❌ dist/ directory not found after build!');
    process.exit(1);
  }

  const client = new ftp.Client();
  client.ftp.verbose = false;

  try {
    console.log(`\n🔌 Step 2: Connecting to Hostinger FTP (${host}:${port}) as ${user}...`);
    await client.access({
      host,
      user,
      password,
      port,
      secure: false
    });

    console.log('✅ Connected to Hostinger server.');

    // Check current directory contents to see if public_html exists or if we are already in it
    const list = await client.list();
    const hasPublicHtml = list.some(item => item.name === 'public_html');
    if (hasPublicHtml) {
      console.log('📂 Navigating to public_html...');
      await client.cd('public_html');
    } else {
      console.log('📂 Already in website root directory.');
    }

    // Clean old assets folder so old hashed JS/CSS files do not accumulate
    console.log('🧹 Cleaning old hashed files in assets/...');
    try {
      await client.removeDir('assets');
    } catch {
      // Ignore if assets directory did not exist yet
    }

    console.log('🚀 Step 3: Uploading fresh build to Hostinger...');
    await client.uploadFromDir(distDir);

    console.log('\n🎉 SUCCESS! Your latest website build is live on https://dramolmourya.com\n');
  } catch (err) {
    console.error('\n❌ Deployment failed:', err.message);
    process.exit(1);
  } finally {
    client.close();
  }
}

deploy();
