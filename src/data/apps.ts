// アプリ一覧。1アプリ = 1オブジェクト。
// 規約・ポリシーなどの文書は src/legal/<slug>/*.md に置くだけで自動でページ化されます。
// 新しいアプリは `npm run new-app -- <slug> "アプリ名"` で雛形を作れます。
export type App = {
  slug: string; // URL に使う名前（/apps/<slug>/）
  name: string;
  tagline: string; // 一覧に出る一行紹介
  description: string; // アプリページ本文（段落ごとに改行2つ）
  icon?: string; // public/ 以下の画像パス。無ければ頭文字を表示
  color?: string; // アイコンが無いときの背景色
  platforms: string[]; // 例: ['iOS', 'Android', 'Web']
  status: 'released' | 'beta' | 'coming-soon';
  links: { label: string; url: string }[]; // App Store / Google Play など
  features?: string[];
  supportEmail?: string; // アプリ専用の問い合わせ先（省略時はサイト共通のアドレス）
};

export const apps: App[] = [
  // ↑ 新しいアプリはこの上に追加（npm run new-app がここに挿入します）
];

export const statusLabel: Record<App['status'], string> = {
  released: '公開中',
  beta: 'ベータ版',
  'coming-soon': '近日公開',
};
