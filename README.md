# myuhayashi.com

個人開発のアプリ・サービスを紹介するポートフォリオサイトです。[Astro](https://astro.build/) で作り、GitHub Pages で公開します。

## ページ構成

| URL | 内容 |
| --- | --- |
| `/` | 自己紹介とアプリ一覧 |
| `/apps/<slug>/` | アプリ紹介ページ |
| `/apps/<slug>/terms/` | 利用規約 |
| `/apps/<slug>/privacy/` | プライバシーポリシー |
| `/contact/` | お問い合わせ（ストアの「サポートURL」に使えます） |

## 編集するファイル

- `src/data/site.ts` … 名前・自己紹介・問い合わせ先・SNSリンク
- `src/data/apps.ts` … アプリ一覧（1アプリ = 1オブジェクト）
- `src/legal/<slug>/terms.md`, `privacy.md` … 各アプリの規約・ポリシー本文
- `public/` … 画像（アプリアイコンなど）や `app-ads.txt` など、そのままルートで配信したいファイル

### アプリを追加する

1. `src/data/apps.ts` にオブジェクトを追加（`slug` が URL になります）
2. アイコン画像を `public/icons/<slug>.png` に置き、`icon: '/icons/<slug>.png'` を指定
3. `src/legal/<slug>/terms.md` と `privacy.md` を作成（`sample-app` をコピーして書き換え）

### AdMob の app-ads.txt

AdMob の管理画面に表示される1行（`google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`）を
`public/app-ads.txt` として置くと `https://myuhayashi.com/app-ads.txt` で配信されます。
ストアに登録する「デベロッパーのウェブサイト」を `https://myuhayashi.com` にしておく必要があります。

## ローカルで確認

```sh
npm install
npm run dev   # http://localhost:4321
```

## 公開手順（初回のみ）

1. GitHub のリポジトリ **Settings → Pages → Build and deployment → Source** を **GitHub Actions** にする
2. `main` に push すると `.github/workflows/deploy.yml` が自動でビルド・公開
3. **Settings → Pages → Custom domain** に `myuhayashi.com` を入れて保存（`public/CNAME` も同梱済み）
4. お名前.com の DNS 設定に以下を **追加** する

| ホスト名 | TYPE | VALUE |
| --- | --- | --- |
| （空欄） | A | 185.199.108.153 |
| （空欄） | A | 185.199.109.153 |
| （空欄） | A | 185.199.110.153 |
| （空欄） | A | 185.199.111.153 |
| www | CNAME | myuhayashi.github.io |

> ⚠️ 既存の **MX レコード**（Google のメール）と **TXT レコード**（SPF やドメイン確認）は削除・変更しないでください。メールが届かなくなります。

5. DNS が反映されたら（数分〜数時間）、Pages 設定で **Enforce HTTPS** にチェック
