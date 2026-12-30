// アプリ・Webサービスの一覧。1作品 = 1オブジェクト。
// 規約・ポリシーなどの文書は src/legal/<slug>/*.md に置くだけで自動でページ化されます。
// 新しいアプリは `npm run new-app -- <slug> "アプリ名"` で雛形を作れます。
export type App = {
  slug: string; // URL に使う名前（/apps/<slug>/）
  name: string;
  tagline: string; // 一覧に出る一行紹介
  description: string; // アプリページ本文（段落ごとに改行2つ）
  icon?: string; // public/ 以下の画像パス。無ければ頭文字を表示
  color?: string; // アイコンが無いときの背景色
  platforms: string[]; // 例: ['iOS', 'Android'] / ['Web']
  status: 'released' | 'beta' | 'coming-soon';
  links: { label: string; url: string }[]; // App Store / Google Play / サイトのURL など
  features?: string[];
  supportEmail?: string; // 作品専用の問い合わせ先（省略時はサイト共通のアドレス）
  screenshots?: { src: string; alt: string }[]; // public/ 以下の画像パス
  // 規約・ポリシーが作品側のサイトにある場合のリンク（src/legal に書く代わりに使う）
  externalDocs?: { label: string; url: string }[];
};

export const apps: App[] = [
  {
    slug: 'job-docs',
    name: 'job-docs',
    tagline: '個人情報を預けずに作れる、履歴書・職務経歴書メーカー',
    description:
      '厚生労働省の様式どおりの履歴書と、職務経歴書を無料で作れるWebサービスです。\n\n登録もメールアドレスも不要。入力した内容はお使いの端末の中だけで処理し、運営者にも送られません。',
    icon: '/icons/job-docs.png',
    platforms: ['Web'],
    status: 'released',
    links: [{ label: 'job-docs を開く', url: 'https://job-docs.com/' }],
    features: [
      '厚生労働省の様式例どおりの履歴書',
      '職務経歴書の作成',
      'PDFで保存・印刷',
      '登録・メールアドレス不要',
    ],
    screenshots: [{ src: '/screenshots/job-docs.jpg', alt: 'job-docs のトップページ' }],
    externalDocs: [
      { label: 'プライバシーポリシー', url: 'https://job-docs.com/privacy' },
      { label: '運営者情報・出典', url: 'https://job-docs.com/about' },
    ],
  },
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
  {
    slug: 'smokeless',
    name: 'SmokeLess',
    tagline: 'やめたい日から逆算して、たばこを減らす。',
    description:
      'SmokeLess は、たばこを少しずつ減らしてやめるための iPhone アプリです。やめたい日を決めると、その日に0本になるように、1日の本数を減らす計画を作ります。\n\n吸った記録は iPhone の中に保存します。開発者にも、広告の会社にも送りません。\n\n無料で使えます。広告が出ます。',
    icon: '/icons/smokeless.png',
    platforms: ['iOS'],
    status: 'released',
    links: [{ label: 'App Store で見る', url: 'https://apps.apple.com/jp/app/smokeless/id6743670846' }],
    features: [
      'やめたい日から逆算した、1日の本数の計画',
      '吸った本数の記録',
      '次の1本までの時間の表示',
    ],
  },
  // ↑ 新しいアプリはこの上に追加（npm run new-app がここに挿入します）
];

export const statusLabel: Record<App['status'], string> = {
  released: '公開中',
  beta: 'ベータ版',
  'coming-soon': '近日公開',
};
