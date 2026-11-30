# Rebecca Admin mobile app

This is a Capacitor Android shell for the existing Rebecca seller dashboard. It opens the live admin route in the WebView, so the website remains the source of truth and the seller uses the same account and admin functionality.

## Production admin URL

The app is configured by default to open:

`https://rebecca.catpad.shop/admin`

If the production URL ever changes, override it with `REBECCA_ADMIN_URL` before running the configure/sync/build commands.

## Session behavior

Rebecca's admin authentication uses an HTTP-only signed cookie with a 7-day lifetime. Android WebView stores website cookies persistently, so closing/reopening the app should keep the seller signed in while the cookie is valid. The app starts at `/admin`; Rebecca's existing server-side auth redirects to `/admin/login` only when the session is missing or expired. Signing out or clearing app data removes the session.

## Offline behavior

- The local Capacitor launch page is bundled with the app.
- If the device is offline at launch, it shows a Rebecca-branded offline page and retry button.
- When connectivity returns, it automatically opens the admin website.
- The admin site itself also displays an offline overlay while a dashboard page is open.

This is an online-first app: it does not provide offline order management or queue admin changes.

## Setup

From this directory:

```bash
npm install
npm run configure
```

The configure command uses the production URL above automatically. To override:

```bash
export REBECCA_ADMIN_URL="https://your-live-domain.example/admin"
npm run configure
```

Generate the Android project and sync Capacitor:

```bash
npm run add:android
npm run sync:android
```

Open Android Studio:

```bash
npm run open:android
```

Run on a connected device:

```bash
npm run run:android
```

Build an APK in Android Studio using **Build → Build APK(s)**. Do not put database or Paystack secrets in this mobile project.

## Important

The native `android/` project is generated locally by `npm run add:android`; do not commit generated signing keys or local secrets. This repository contains the Capacitor configuration and offline launch shell.
