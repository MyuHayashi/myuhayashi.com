# myuhayashi.com

個人開発のアプリ・サービスを紹介するポートフォリオサイトです。[Astro](https://astro.build/) で作り、GitHub Pages で公開します。

このサイトを **全アプリ・Webサービスの規約・ポリシー・サポート窓口の置き場所（一元管理）** として使います。
ストアに登録する「サポートURL」「プライバシーポリシーURL」「アカウント削除URL」などはすべてここを指します。

## ページ構成

| URL | 内容 |
| --- | --- |
| `/` | 自己紹介とアプリ一覧 |
| `/apps/<slug>/` | アプリ紹介ページ（関連文書・問い合わせへのリンク付き） |
| `/apps/<slug>/<文書>/` | `src/legal/<slug>/<文書>.md` から自動生成 |
| `/contact/` | お問い合わせ・サポート（アプリと種類を選んでメール作成） |
| `/contact/?app=<slug>` | そのアプリが選択された状態のお問い合わせ（ストアのサポートURL向け） |

### 文書の種類（`src/legal/<slug>/` に置くファイル名）

| ファイル | 表示名 | 用途 |
| --- | --- | --- |
| `terms.md` | 利用規約 | |
| `privacy.md` | プライバシーポリシー | 両ストアで必須 |
| `data-deletion.md` | データ削除について | Google Play / App Store のアカウント・データ削除URL |
| `tokushoho.md` | 特定商取引法に基づく表記 | 有料アプリ・アプリ内課金がある場合 |
| `faq.md` | よくある質問 | |

上記以外の名前でも、md の先頭に `title: 表示名` を書けばページになります。種類の追加は `src/lib/docs.ts`。
英語の文書は、md の先頭に `lang: en` を書くと、ページの枠（メニュー・最終更新日・関連ページ）も英語になります（例: `src/legal/shibori/privacy-en.md`）。

## 新しいアプリを追加する

```sh
npm run new-app -- my-app "アプリ名"          # 規約・ポリシー・データ削除の雛形
npm run new-app -- my-app "アプリ名" --paid   # ＋特定商取引法に基づく表記
```

`src/data/apps.ts` にアプリが追加され、`src/legal/my-app/` に文書の雛形ができます。
あとは中身を書き換えるだけで、アプリページ・各文書ページ・お問い合わせの選択肢・一覧に自動で反映されます。
規約・ポリシーが作品側のサイトにある場合（Webサービスなど）は、`src/legal` に書かずに `externalDocs` にリンクを書けば、作品ページと問い合わせページに表示されます。
スクリーンショットは `public/screenshots/` に置いて `screenshots` に指定します。
アイコンは `public/icons/<slug>.png` に置いて `icon: '/icons/<slug>.png'` を指定してください。

## 編集するファイル

- `src/data/site.ts` … 名前・自己紹介・共通の問い合わせ先・SNSリンク
- `src/data/apps.ts` … アプリ一覧（アプリ専用の問い合わせ先は `supportEmail`）
- `src/legal/<slug>/*.md` … 各アプリの文書
- `src/legal/_templates/` … 新アプリ用の雛形
- `public/` … 画像や `app-ads.txt` など、そのままルートで配信したいファイル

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
