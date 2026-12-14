# How the site is built and hosted

Three GitHub repositories work together, all in the Firebase project **aram-2026**:

| Repository | What it is | Where it runs |
|---|---|---|
| **Website** (this one) | The public Aram & Saalaram website | Firebase Hosting → `aram-2026.web.app` |
| **admin-portal** | Admin website to manage content, enquiries and expenses | Firebase Hosting site `aram-2026-admin` → `aram-2026-admin.web.app` |
| **website-api** | The API: the only thing that reads/writes the database | Cloud Function `api` (Mumbai, `asia-south1`) + Firestore + Cloud Storage |

```
Visitors ──► Website ─────┐
                          ├── /api/v1/... ──► website-api ──► Firestore (data)
Admins ───► admin-portal ─┘                               └─► Cloud Storage (photos, files)
```

- The system follows MVC: **models** (data, rules and database access) and
  **controllers** (request handling) live in `website-api`, organised in
  `models/`, `controllers/` and `routes/` folders; the website and admin
  portal are the **views**.
- Both websites call `/api/...` on their own address; Firebase Hosting forwards
  it to the API function (see `rewrites` in `firebase.json`).
- Browsers never touch the database directly. The security rules (in
  `website-api`) deny all direct access.
- The website shows its built-in text, example projects and example products
  whenever the API has nothing yet or can't be reached, so it never shows an
  empty page.
- Changes made in the admin portal appear on the website within about 2 minutes.

## One-time setup

Do these in order. Steps 1–3 are in the [Firebase console](https://console.firebase.google.com/) → project **aram-2026**.

### 1. Turn on the Firebase services

1. **Upgrade to the Blaze plan** (Cloud Functions and Storage need it). Blaze
   has a free monthly allowance; a site this size normally stays inside it.
   Set a **budget alert** in Google Cloud Billing (for example ₹500/month).
2. **Authentication** → Get started → enable **Email/Password**.
3. **Firestore Database** → Create database → production mode → `asia-south1` (Mumbai).
4. **Storage** → Get started → production mode → same region.
5. **Hosting** → *Add another site* → `aram-2026-admin` (for the admin portal).

### 2. Create the deploy key for GitHub

1. [Google Cloud console → IAM & Admin → Service accounts](https://console.cloud.google.com/iam-admin/serviceaccounts),
   project **aram-2026** → **Create service account** → name `github-deploy`.
2. Roles: **Firebase Admin**, **Cloud Functions Admin**, **Service Account User**,
   **Artifact Registry Administrator**, **Service Usage Admin**, **API Keys Viewer**.
   (The API's first deploy switches on Cloud Functions, Cloud Build, Cloud Run
   and Artifact Registry, which needs Service Usage Admin.)
3. Open it → **Keys** → Add key → **JSON**. Keep the file private, like a
   password; delete it after step 3.

### 3. Add the key and settings to each repository

GitHub → repository → **Settings → Secrets and variables → Actions**:

| Repository | Secrets | Variables |
|---|---|---|
| website-api | `FIREBASE_SERVICE_ACCOUNT` (the JSON file's contents) | — |
| admin-portal | `FIREBASE_SERVICE_ACCOUNT` | `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID` (from Firebase console → Project settings → General → Your apps → Web app) |
| Website | `FIREBASE_SERVICE_ACCOUNT` | — (the website needs no Firebase settings) |

### 4. Deploy, in this order

1. **website-api** first (the websites forward `/api` to it): GitHub → Actions →
   *Deploy API* → Run workflow.
2. **Website**: Actions → *Deploy to Firebase* → Run workflow.
3. **admin-portal**: Actions → *Deploy admin portal* → Run workflow.

After that, every merge into `main` deploys that repository automatically,
and every pull request on the Website gets a preview link.

### 5. Create the first admin

1. Firebase console → **Authentication → Users → Add user** (your email and a strong password).
2. Copy the user's **UID**.
3. **Firestore → Start collection** `admins` → Document ID = the UID → add a
   field `email` = your email → Save.
4. Sign in at `https://aram-2026-admin.web.app`.

Add further admins from the admin portal's **Admin users** page.

### 6. Check your content

In the admin portal, check **Contact details** first: the site's original
phone numbers and emails were inconsistent (some were placeholders), so the
starting values are a best guess.

## Custom domains (optional)

Firebase console → Hosting → each site → **Add custom domain**, e.g.
`www.aramarchitecture.in` for the website and `admin.aramarchitecture.in`
for the admin portal.

## Working on the website locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. `/api` is forwarded to the local API emulator
(start it in the `website-api` folder with `npm run emulators`). Without
it, the site shows its built-in content. To use the live API instead, create
`.env.local` with:

```
VITE_API_PROXY=https://aram-2026.web.app
```
