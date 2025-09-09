uTrack — React Native Articles App

This is a small, no‑Expo RN app I put together to browse and manage news articles. It’s intentionally lightweight, a bit opinionated, and tries to feel like a real app.

Highlights
- Login, browse articles, quick create/edit/delete
- Filters (search text + tag), simple sorting
- State persisted to disk (Zustand + AsyncStorage)
- Real data for reads, sensible local overlay for writes

Requirements
- React Native 0.74, TypeScript, no Expo

Getting started (2–3 minutes)
1) Install deps
```
npm install
```
2) iOS pods
```
npx pod-install ios
```
3) Run Metro and app
```
npm start
npx react-native run-ios
# or
npx react-native run-android
```

Tests
```
npm test
```

Structure
- `src/api/api.ts` — Auth via DummyJSON, articles from Spaceflight News
- `src/store/*Store.ts` — Zustand stores (persisted)
- `src/screens/*` — Feature folders per screen
- `src/components/*` — Reusable UI bits
- `src/AppRoot.tsx` — Routing + splash + auth gate

What’s real vs. local
- Real reads: Spaceflight News API `https://api.spaceflightnewsapi.net/v4/articles`
- Auth: DummyJSON `POST https://dummyjson.com/auth/login` (demo creds: `kminchelle` / `0lelplR`)
- Writes (create/edit/delete): Local overlay on top of the read‑only feed (feels real, no backend tears were shed)
- Bodies are HTML strings; list view strips tags for previews
- Filters are pragmatic: text + tag substring, then basic date sort

Android (quickest path to a device)
- Build: `cd android && ./gradlew assembleDebug`
- Install: `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`

iOS
- Pods: `cd ios && pod install`
- Open `ios/articleutrack.xcworkspace` in Xcode, pick your iPhone, set a Signing Team, and hit Run
- For TestFlight/App Store: Product → Archive, distribute from Organizer

Known limitations (honest bit)
- No write API: only real getArticles. Edits/deletes are layered locally (overrides, deleted IDs). Slightly more plumbing, but better than a full mock because the data you read is real and the UX is believable.

Tech notes (for the curious)
- RN 0.74, TS, Zustand (persist), react‑navigation native stack
- Simple theme: `src/theme/palette.ts` + `src/theme/typography.ts`
- Minimal tests with @testing-library/react-native
