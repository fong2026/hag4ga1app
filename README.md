# HakkaCommute

為都會區忙碌上班族設計的客語微學習 PWA。提供腔調切換、每日生活句、語音練習、情境闖關、客幣兌換與雙北活動資訊。示範介面不需資料庫即可啟動；Prisma schema 與 seed 提供 PostgreSQL 初始資料。

## 本地啟動

需求：Node.js 20+、npm。複製 `.env.example` 為 `.env`，填入 PostgreSQL 連線字串。

```bash
npm install
npx prisma db push
npm run db:seed
npm run dev
```

開啟 [http://localhost:3000](http://localhost:3000)。麥克風錄音需在 localhost 或 HTTPS 網址上使用，並允許瀏覽器存取麥克風。

## 推送 GitHub

在 GitHub 建立空白 repository，再於專案目錄執行：

```bash
git init
git add .
git commit -m "Build HakkaCommute learning PWA"
git branch -M main
git remote add origin https://github.com/<your-account>/HakkaCommute.git
git push -u origin main
```

## 部署 Render

1. 在 Render 建立 **PostgreSQL** 資料庫，複製其 Internal Database URL。
2. 建立 **Web Service**，連結剛推送的 GitHub repository，Runtime 選 Node。
3. Build Command 設為 `npm install && npx prisma generate && npx prisma db push && npm run build`。
4. Start Command 設為 `npm start`，Instance Type 選擇符合需求的方案。
5. 在 Environment 加入 `DATABASE_URL`（貼上 Render PostgreSQL Internal Database URL）與 `NEXT_PUBLIC_APP_URL`（服務公開網址，例如 `https://hakkacommute.onrender.com`）。
6. 部署完成後，資料表已由 `prisma db push` 建立。可在 Render Shell 執行 `npm run db:seed` 載入初始客語句型、題目、獎勵與活動資料。

Render Web Service 建置時使用 Prisma generate，並在 build 前同步 schema。正式環境修改 schema 時，請一併部署資料庫遷移策略。`DATABASE_URL` 請使用 Render 資料庫提供的連線網址並保存在環境變數中。

## 技術

Next.js App Router、TypeScript、Tailwind CSS、Lucide React、Prisma ORM、PostgreSQL、Web Speech API、MediaRecorder API。介面目前使用完整 mock 資料；資料庫 schema/seed 可直接供後續 API 串接使用。
