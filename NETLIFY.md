# نشر Nabda على Netlify (Frontend + API)

يعمل الموقع بالكامل على Netlify:
- الواجهة: Expo web → `nabda/dist`
- الـ API: Express عبر `serverless-http` → `netlify/functions/api`
- قاعدة البيانات: Neon PostgreSQL الحالية (بدون reset / بدون جداول جديدة)

## إعداد Netlify UI (مهم جدًا)

إذا بقي **Base directory = `nabda`** فسيُبنى الموقع بدون API Function، وستظهر أخطاء 500 على `/api/auth/login`.

1. Site settings → Build & deploy → Continuous deployment → **Edit settings**
   - **Base directory:** فارغ تمامًا (جذر المستودع) — ليس `nabda`
   - **Build command:** `npm run build:netlify`
   - **Publish directory:** `nabda/dist`
   - **Functions directory:** `netlify/functions`

2. Site settings → Environment variables أضيفي:
   - `DATABASE_URL` = رابط Neon (يفضّل pooled / `-pooler`)
   - `JWT_SECRET` = سر قوي عشوائي
   - `EXPO_PUBLIC_GEMINI_API_KEY` = اختياري
   - **لا تضعي** `EXPO_PUBLIC_API_URL` على Netlify (التطبيق يستخدم `/api` تلقائيًا)

3. Trigger **Clear cache and deploy site** بعد حفظ الإعدادات.

4. اختبرِ مباشرة: `https://YOUR_SITE.netlify.app/api/health`  
   يجب أن ترى `"ok": true` و `"hasDatabaseUrl": true` و `"hasJwtSecret": true`.

## تطوير محلي

```bash
# Terminal 1 — API
npm run dev:api

# Terminal 2 — Web
cd nabda
# تأكدي أن EXPO_PUBLIC_API_URL=http://localhost:3001 في nabda/.env
npm run web
```

## اختبار Function محليًا

```bash
cd api && npm run build && cd ..
node scripts/test-netlify-api.js
```

## مسارات API بعد النشر

- `GET /api/health`
- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/auth/me`
- وبقية المسارات كما كانت (`/journal`, `/profile`, …) تحت البادئة `/api`
