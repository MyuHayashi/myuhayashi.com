// 新しいアプリの雛形を作るスクリプト
// 使い方: npm run new-app -- <slug> "<アプリ名>" [--paid]
//   --paid を付けると 特定商取引法に基づく表記 も作成します
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const paid = args.includes('--paid');
const [slug, name] = args.filter((a) => !a.startsWith('--'));

if (!slug || !name || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('使い方: npm run new-app -- <slug(英小文字・数字・ハイフン)> "<アプリ名>" [--paid]');
  process.exit(1);
}

const root = path.resolve(import.meta.dirname, '..');
const tplDir = path.join(root, 'src/legal/_templates');
const outDir = path.join(root, 'src/legal', slug);
if (fs.existsSync(outDir)) {
  console.error(`src/legal/${slug} はすでに存在します`);
  process.exit(1);
}

const d = new Date();
const date = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
const docs = ['terms', 'privacy', 'data-deletion', ...(paid ? ['tokushoho'] : [])];

fs.mkdirSync(outDir, { recursive: true });
for (const doc of docs) {
  const tpl = fs.readFileSync(path.join(tplDir, `${doc}.md`), 'utf8');
  const out = tpl.replaceAll('{{APP_NAME}}', name).replaceAll('{{SLUG}}', slug).replaceAll('{{DATE}}', date);
  fs.writeFileSync(path.join(outDir, `${doc}.md`), out);
}

const appsFile = path.join(root, 'src/data/apps.ts');
const marker = '  // ↑ 新しいアプリはこの上に追加';
const src = fs.readFileSync(appsFile, 'utf8');
if (!src.includes(marker)) {
  console.error('src/data/apps.ts に挿入位置のコメントが見つかりません。手動で追加してください。');
  process.exit(1);
}
const entry = `  {
    slug: '${slug}',
    name: '${name.replaceAll("'", "\\'")}',
    tagline: 'TODO: 一行紹介',
    description: 'TODO: アプリの説明',
    platforms: ['iOS', 'Android'],
    status: 'coming-soon',
    links: [],
  },
`;
fs.writeFileSync(appsFile, src.replace(marker, entry + marker));

console.log(`✔ src/data/apps.ts に「${name}」を追加しました`);
console.log(`✔ src/legal/${slug}/ に ${docs.join(', ')} を作成しました`);
console.log('→ 内容を確認・編集してから公開してください');
