// アプリ一覧。1アプリ = 1オブジェクト。
// 規約・プライバシーポリシーの本文は src/legal/<slug>/terms.md, privacy.md に置きます。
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
  hasTerms?: boolean; // 利用規約ページを出すか
  hasPrivacy?: boolean; // プライバシーポリシーページを出すか
};

export const apps: App[] = [
  {
    // TODO: 実際のアプリ情報に置き換えてください（これはサンプルです）
    slug: 'sample-app',
    name: 'サンプルアプリ',
    tagline: 'ここにアプリの一行紹介が入ります。',
    description:
      'ここにアプリの説明文が入ります。どんな課題を解決するアプリなのか、誰のためのアプリなのかを書きましょう。\n\n段落を分けたいときは空行を入れてください。',
    color: '#6366f1',
    platforms: ['iOS', 'Android'],
    status: 'coming-soon',
    links: [
      // { label: 'App Store', url: 'https://apps.apple.com/app/idXXXXXXXXX' },
      // { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.example.app' },
    ],
    features: ['特徴その1', '特徴その2', '特徴その3'],
    hasTerms: true,
    hasPrivacy: true,
  },
];

export const statusLabel: Record<App['status'], string> = {
  released: '公開中',
  beta: 'ベータ版',
  'coming-soon': '近日公開',
};
