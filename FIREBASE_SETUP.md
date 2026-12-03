# Going live on Firebase

The site runs in **demo mode** (sample data, nothing saved online) until it is
connected to a Firebase project. These steps connect it to the `aram-2026`
project and publish it. Do them once, on the computer you deploy from.

## 1. Turn on the Firebase services

In the [Firebase console](https://console.firebase.google.com/) → project **aram-2026**:

1. **Upgrade to the Blaze plan** (Spark → Upgrade). Cloud Storage needs it.
   Blaze still has a free monthly allowance; a small site normally stays inside it.
   Then set a **budget alert** in Google Cloud Billing (for example ₹500/month).
2. **Authentication** → Get started → Sign-in method → enable **Email/Password**.
3. **Firestore Database** → Create database → production mode → region
   `asia-south1` (Mumbai).
4. **Storage** → Get started → production mode → same region.

## 2. Add the website settings

1. Project settings (gear icon) → General → *Your apps* → add a **Web app** if
   there is none → copy the `firebaseConfig` values.
2. In the project folder, copy `.env.example` to `.env` and paste the values in.
   `.env` is ignored by git.

## 3. Create the admin login

1. **Authentication** → Users → **Add user** → your email and a strong password.
2. Copy that user's **User UID**.
3. **Firestore** → Start collection `admins` → Document ID = the UID → add any
   field (for example `email` = your email) → Save.

Only users listed in `admins` can open `/admin`. Repeat for each extra admin.
To remove someone, delete their `admins` document.

## 4. Deploy

```bash
npm install
npm install -g firebase-tools
firebase login
firebase deploy
```

`firebase deploy` builds the site and publishes the hosting files, the
Firestore and Storage security rules, and the database index.

To try a change on a temporary URL first (expires after 7 days):

```bash
firebase hosting:channel:deploy preview --expires 7d
```

## Automatic deploys from GitHub

Once this is set up you no longer run `firebase deploy` yourself:

- **Merge into `main`** → GitHub builds the site and deploys it live
  (`.github/workflows/firebase-deploy.yml`).
- **Open a pull request** → GitHub publishes a temporary preview link (7 days)
  and posts it as a comment on the pull request
  (`.github/workflows/firebase-preview.yml`).

Progress and errors show in the repository's **Actions** tab.

### One-time setup

**1. Create a key that lets GitHub deploy**

1. Open [Google Cloud console → IAM & Admin → Service accounts](https://console.cloud.google.com/iam-admin/serviceaccounts)
   and pick project **aram-2026**.
2. **Create service account** → name `github-deploy` → Create and continue.
3. Give it these roles: **Firebase Admin**, **API Keys Viewer**,
   **Service Account User** and **Service Usage Consumer** → Done.
4. Open the new account → **Keys** → Add key → Create new key → **JSON**.
   A `.json` file downloads. Treat it like a password: never commit it or
   share it, and delete the downloaded file after step 2.

**2. Give GitHub the key and the website settings**

GitHub → `Saalaram/Website` → **Settings** → **Secrets and variables** → **Actions**:

- **Secrets** tab → New repository secret → name `FIREBASE_SERVICE_ACCOUNT`,
  value = the whole contents of the JSON file.
- **Variables** tab → add six variables with the same names and values as in
  your `.env` file: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`,
  `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`,
  `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`.

If the variables are missing, the live deploy stops with an error instead of
publishing a site that runs in demo mode.

**3. Test it**

GitHub → **Actions** → *Deploy to Firebase* → **Run workflow**. It takes about
two minutes. A green tick means the site is live.

## 5. Custom domain (optional)

Hosting → **Add custom domain** → follow the DNS steps shown.

## Testing locally without touching live data

Create `.env.local` with any values plus the emulator switch:

```
VITE_FIREBASE_API_KEY=demo-key
VITE_FIREBASE_PROJECT_ID=demo-aram
VITE_FIREBASE_APP_ID=1:1:web:1
VITE_FIREBASE_AUTH_DOMAIN=demo-aram.firebaseapp.com
VITE_FIREBASE_STORAGE_BUCKET=demo-aram.appspot.com
VITE_USE_FIREBASE_EMULATORS=true
```

Then run `firebase emulators:start --only auth,firestore,storage --project demo-aram`
in one terminal and `npm run dev` in another. (The emulators need Java.)
Delete `.env.local` when done, otherwise `npm run dev` keeps using the emulators.

## Who can do what (enforced by `firestore.rules` and `storage.rules`)

| | Visitors | Admins |
|---|---|---|
| View projects and products | ✓ | ✓ |
| Send an enquiry (with a blueprint up to 15 MB) | ✓ | ✓ |
| Read enquiries and open blueprints | — | ✓ |
| Add or edit projects and products (photos up to 10 MB) | — | ✓ |
| Make someone an admin | — | — (Firebase console only) |
