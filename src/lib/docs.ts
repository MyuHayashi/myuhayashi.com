// アプリごとの文書（規約・ポリシーなど）を src/legal/<slug>/<doc>.md から自動で集めます。
// md ファイルを置くだけで /apps/<slug>/<doc>/ のページが生成され、アプリページ等にリンクが出ます。

type DocModule = {
  frontmatter: { title?: string; updated?: string; order?: number; lang?: string };
  Content: any;
};

// 既知の文書の種類（表示名と並び順）。ここにないファイル名でも frontmatter の title があれば使えます。
export const docTypes: Record<string, { label: string; order: number }> = {
  terms: { label: '利用規約', order: 10 },
  privacy: { label: 'プライバシーポリシー', order: 20 },
  'data-deletion': { label: 'データ削除について', order: 30 },
  tokushoho: { label: '特定商取引法に基づく表記', order: 40 },
  faq: { label: 'よくある質問', order: 50 },
};

const modules = import.meta.glob<DocModule>('../legal/*/*.md', { eager: true });

export type Doc = {
  app: string;
  key: string;
  label: string;
  order: number;
  updated?: string;
  // 文書の言語。frontmatter に lang: en と書くと、そのページの枠も英語になります（省略時は日本語）
  lang: string;
  Content: any;
};

const allDocs: Doc[] = Object.entries(modules)
  .map(([path, mod]) => {
    const m = path.match(/\.\.\/legal\/([^/]+)\/([^/]+)\.md$/)!;
    const [, app, key] = m;
    const type = docTypes[key];
    return {
      app,
      key,
      label: mod.frontmatter.title ?? type?.label ?? key,
      order: mod.frontmatter.order ?? type?.order ?? 100,
      updated: mod.frontmatter.updated,
      lang: mod.frontmatter.lang ?? 'ja',
      Content: mod.Content,
    };
  })
  .filter((d) => !d.app.startsWith('_')); // _templates などは除外

export function docsFor(slug: string): Doc[] {
  return allDocs.filter((d) => d.app === slug).sort((a, b) => a.order - b.order);
}

export function docUrl(slug: string, key: string) {
  return `/apps/${slug}/${key}/`;
}
