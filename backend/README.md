# Portfolio CMS Backend (Spring Boot 3 + TiDB Cloud + JWT)

This is the dedicated Spring Boot 3.4 (Java 21) REST API powering the private `/admin` dashboard of Sumesh Shinde's portfolio.

## Zero Cold-Start Architecture
- **Public visitors (`/`)** NEVER call this backend — they load static `public/portfolio-snapshot.json` straight from Vercel CDN (~50ms worldwide).
- **Only YOU (`/admin`)** authenticate against Spring Boot + TiDB Cloud to add/edit/reorder/delete content.
- When you click **Publish Live**, `PublishService` commits the updated `public/portfolio-snapshot.json` to GitHub (and/or fires a Vercel Deploy Hook), updating the static CDN copy automatically.

## 1. Environment Variables
See `.env.example` for all supported variables:
- **Required:** `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET` (32+ chars), `ADMIN_EMAIL`, `ADMIN_INITIAL_PASSWORD`, `ALLOWED_ORIGINS`
- **Auto-Publish to Vercel CDN (optional but recommended):** `GITHUB_TOKEN` (fine-grained token with `Contents: Read & Write` on your repo), `GITHUB_REPO` (`owner/repo`), `GITHUB_BRANCH` (`main`), `VERCEL_DEPLOY_HOOK_URL`
- **Media Uploads (optional):** `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`

## 2. Deploy on Render (Docker — Recommended)
1. Push this repo to GitHub.
2. In Render, create a **Web Service** pointing to your repo.
3. Set **Root Directory** to `backend` and **Runtime** to **Docker**.
4. Add the environment variables from `.env.example`.
5. Keep startup fast: the included multi-stage `Dockerfile` builds the JAR once and runs with tuned 512MB container JVM flags (`-XX:MaxRAMPercentage=70.0 -XX:TieredStopAtLevel=1`) plus `lazy-initialization: true`.
6. *(Optional)* Add a **Cron-job.org** or **UptimeRobot** monitor hitting `GET /api/health` every 10 minutes during daytime hours if you want `/admin` instant too.

## 3. Deploy on Oracle Cloud Always Free (True 24/7, No Sleep)
- Provision an Always Free ARM Ubuntu instance, install Docker, build and run:
  ```bash
  docker build -t portfolio-api ./backend
  docker run -d --restart always -p 8080:8080 --env-file ./backend/.env portfolio-api
  ```
- Put Nginx or Caddy in front with free Let's Encrypt HTTPS.

## 4. Connect the Frontend
In Vercel (or `.env.local`), set:
```env
VITE_API_BASE_URL=https://your-backend-url.onrender.com
```
Redeploy the frontend. Now `/admin/login` uses real Spring Security JWT auth backed by TiDB Cloud!

## 5. Local Java Note
This backend targets **Java 21** (required by Spring Boot 3.4). Install JDK 21 + Maven locally, or build directly using the included `Dockerfile`.

## Key Endpoints
| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Lightweight keep-alive check |
| `GET` | `/api/public/portfolio` | Public | Published snapshot JSON |
| `POST` | `/api/public/messages` | Public | Save contact form message |
| `POST` | `/api/auth/login` | Public | Returns JWT + admin user |
| `GET` | `/api/auth/me` | Admin JWT | Verify current session |
| `POST` | `/api/auth/change-password` | Admin JWT | Update admin password |
| `GET` | `/api/admin/portfolio` | Admin JWT | Full draft + published snapshot |
| `PUT` | `/api/admin/profile` | Admin JWT | Save profile, hero, SEO, links |
| `PUT` | `/api/admin/projects` | Admin JWT | Save & reorder projects |
| `PUT` | `/api/admin/experiences` | Admin JWT | Save & reorder experiences |
| `PUT` | `/api/admin/educations` | Admin JWT | Save & reorder education |
| `PUT` | `/api/admin/skill-groups` | Admin JWT | Save & reorder skill groups |
| `PUT` | `/api/admin/courses` | Admin JWT | Save courses taught |
| `PUT` | `/api/admin/languages` | Admin JWT | Save spoken languages |
| `PUT` | `/api/admin/lists/{key}` | Admin JWT | Save `coreConcepts`, `teachingSubjects`, `certifications` |
| `PUT` | `/api/admin/settings` | Admin JWT | Save theme & section visibility |
| `POST` | `/api/admin/upload` | Admin JWT | Upload image/PDF to Cloudinary |
| `POST` | `/api/admin/publish` | Admin JWT | Commit snapshot to GitHub + trigger Vercel rebuild |
| `GET/PATCH/DELETE` | `/api/admin/messages` | Admin JWT | Contact inbox management |
