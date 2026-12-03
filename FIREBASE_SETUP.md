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
