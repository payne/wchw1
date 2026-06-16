# Interactions Log

## Session: 2026-06-15

### Initial Request
- Create a PWA using Angular, Material, AG Grid (free tier)
- Host on Firebase free tier
- Use Firebase Realtime Database
- Use Google Authentication
- Follow wireframe design from provided link

### Actions Taken

1. **Fetching wireframe design** - Retrieving design specifications from shared link
2. **Creating interactions.md** - This file to track all interactions
3. **Wireframe clarification** - User selected "Simple data grid app" - Basic CRUD with AG Grid, auth, and persistence

### App Specifications
- **Type**: Simple CRUD data grid application
- **Framework**: Angular PWA
- **UI**: Angular Material
- **Grid**: AG Grid Community (free tier)
- **Backend**: Firebase Realtime Database
- **Auth**: Google Authentication
- **Hosting**: Firebase Hosting (free tier)

### Building Application
4. **Creating Angular project structure** - Complete

### Files Created

**Configuration:**
- `package.json` - Dependencies and scripts
- `angular.json` - Angular CLI config
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.spec.json` - TypeScript config
- `firebase.json` - Firebase hosting config
- `.firebaserc` - Firebase project reference
- `database.rules.json` - Realtime Database security rules
- `ngsw-config.json` - Service worker config
- `.gitignore` - Git ignore rules

**Source Files:**
- `src/index.html` - Main HTML
- `src/main.ts` - Bootstrap
- `src/styles.scss` - Global styles
- `src/manifest.webmanifest` - PWA manifest
- `src/app/app.component.ts` - Main component with toolbar and grid
- `src/app/app.config.ts` - App providers
- `src/app/app.routes.ts` - Routing config
- `src/app/services/auth.service.ts` - Google auth service
- `src/app/services/data.service.ts` - Firebase CRUD service
- `src/app/models/item.model.ts` - Data model
- `src/app/components/item-dialog/item-dialog.component.ts` - Add/Edit dialog
- `src/app/components/confirm-dialog/confirm-dialog.component.ts` - Delete confirmation
- `src/environments/environment.ts` - Dev config (needs Firebase credentials)
- `src/environments/environment.prod.ts` - Prod config (needs Firebase credentials)
- `src/assets/icons/icon.svg` - App icon (SVG base)
- `src/assets/icons/placeholder.txt` - Instructions for PNG icons

**Documentation:**
- `README.md` - Setup and usage instructions

### Build Verification
5. **npm install** - Complete (1340 packages)
6. **npm run build** - Complete (bundle: 1.87 MB, due to AG Grid)
7. **Budget adjustment** - Updated angular.json to accommodate AG Grid size

---

## Session: 2026-06-16 (continued)

### Database Switch: Realtime Database -> Cloud Firestore

**Reason:** User requested switch for better querying, offline support, and scalability.

**Files Modified:**
- `src/app/app.config.ts` - Changed from `provideDatabase` to `provideFirestore`
- `src/app/services/data.service.ts` - Rewrote to use Firestore APIs
- `src/app/app.component.ts` - Updated to use new observable-based data service
- `firebase.json` - Changed from `database` to `firestore` config
- `src/environments/environment.ts` - Removed `databaseURL`
- `src/environments/environment.prod.ts` - Removed `databaseURL`
- `README.md` - Updated all references to Firestore

**Files Added:**
- `firestore.rules` - Security rules for Firestore
- `firestore.indexes.json` - Index configuration

**Files Removed:**
- `database.rules.json` - No longer needed

### Project Status: COMPLETE (with Firestore)

### Next Steps for User
1. Create Firebase project at https://console.firebase.google.com/
2. Enable Google Authentication in Firebase Console
3. Create Realtime Database (start in test mode)
4. Configure credentials in `src/environments/environment.ts`:
   - apiKey, authDomain, databaseURL, projectId, storageBucket, messagingSenderId, appId
5. Update `.firebaserc` with your project ID
6. Generate PWA icons (72-512px) - see `src/assets/icons/placeholder.txt`
7. Run `npm start` to test locally
8. Run `npm run deploy` to deploy to Firebase Hosting

---
