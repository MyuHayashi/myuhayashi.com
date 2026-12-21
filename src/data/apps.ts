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
  {
    slug: 'shibori',
    name: 'Shibori',
    tagline: '消していい写真だけ、まとめて。',
    description:
      'Shibori は、消していい写真を iPhone の中だけで見つける写真整理アプリです。暗い写真、ブレた写真、スクリーンショット、似た写真、大きい動画をアプリが選びます。あなたは見て、押すだけです。\n\n写真をどこにも送りません。買い切りで、サブスクも広告もありません。',
    icon: '/icons/shibori.png',
    platforms: ['iOS'],
    status: 'coming-soon',
    links: [],
    features: [
      'iPhone の中だけで判定します。写真をどこにも送りません',
      '買い切りです。サブスクも広告もありません',
      '消した写真は、写真アプリの「最近削除した項目」から30日は戻せます',
    ],
  },
  // ↑ 新しいアプリはこの上に追加（npm run new-app がここに挿入します）
];

export const statusLabel: Record<App['status'], string> = {
  released: '公開中',
  beta: 'ベータ版',
  'coming-soon': '近日公開',
};
