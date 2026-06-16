# Data Grid PWA

A simple CRUD data grid Progressive Web App built with Angular, Material, AG Grid, and Firebase.

## Features

- Google Authentication
- Real-time data synchronization with Cloud Firestore
- AG Grid (Community Edition) for data display
- CRUD operations (Create, Read, Update, Delete)
- PWA support (installable, offline-capable)
- Responsive Material Design

## Prerequisites

- Node.js 18+ and npm
- Firebase account (free tier)
- Angular CLI (`npm install -g @angular/cli`)
- Firebase CLI (`npm install -g firebase-tools`)

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** > **Google** provider
4. Create a **Cloud Firestore** database (start in test mode, then apply rules)
5. Enable **Hosting**

### 3. Configure Firebase

1. Get your Firebase config from Project Settings > General > Your apps > Web app
2. Update `src/environments/environment.ts` and `environment.prod.ts` with your Firebase config:

```typescript
export const environment = {
  production: false,
  firebase: {
    apiKey: 'YOUR_API_KEY',
    authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
    projectId: 'YOUR_PROJECT_ID',
    storageBucket: 'YOUR_PROJECT_ID.appspot.com',
    messagingSenderId: 'YOUR_SENDER_ID',
    appId: 'YOUR_APP_ID'
  }
};
```

3. Update `.firebaserc` with your project ID:

```json
{
  "projects": {
    "default": "YOUR_PROJECT_ID"
  }
}
```

### 4. Set Firestore Rules

Deploy the security rules to protect user data:

```bash
firebase deploy --only firestore
```

The rules ensure users can only read/write their own data.

### 5. Generate PWA Icons

Generate PNG icons for all required sizes and place them in `src/assets/icons/`:
- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png

Use tools like [PWA Builder Image Generator](https://www.pwabuilder.com/imageGenerator).

## Development

```bash
npm start
```

Navigate to `http://localhost:4200/`. The app will auto-reload on changes.

## Build

```bash
npm run build:prod
```

Build artifacts are stored in `dist/wchw1/browser`.

## Deploy to Firebase

```bash
# Login to Firebase (first time)
firebase login

# Deploy
npm run deploy
```

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── confirm-dialog/
│   │   └── item-dialog/
│   ├── models/
│   │   └── item.model.ts
│   ├── services/
│   │   ├── auth.service.ts
│   │   └── data.service.ts
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
├── assets/
│   └── icons/
├── index.html
├── main.ts
├── manifest.webmanifest
└── styles.scss
```

## Technologies

- **Angular 18** - Frontend framework
- **Angular Material** - UI components
- **AG Grid Community** - Data grid (free tier)
- **Cloud Firestore** - Data persistence
- **Firebase Authentication** - Google sign-in
- **Firebase Hosting** - Static hosting
- **Angular PWA** - Service worker & manifest

## License

MIT
