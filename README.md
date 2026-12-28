# ಶ್ರೀ ಮಹರ್ಷಿ ವಾಲ್ಮೀಕಿ ಯುವಕರ ಸಂಘ (ರಿ.), ಕೆಳಗನಹಳ್ಳಿ — Web App (PWA)

Reg No: KRN-4-00093-2026-27 | Dated: 12-11-2026 | Pin: 571108  
Email: valmeekikelaganahally@gmail.com  
Admins:
- ಶ್ರೀ ಲೋಹಿತ್ ಕುಮಾರ್.ಕೆ.ಕೆ (+91 99027 63780)
- ಶ್ರೀ ಕೀರ್ತಿ.ಕೆ.ಎಸ್ (+91 73536 84290)

## Files Included
- `index.html` — Complete self-contained Progressive Web App (with 3-step onboarding, OTP flow, 2-admin approval gate, moderated posts, registration fund balance sheet, 20 members directory with zero Aadhaar numbers, bye-laws, and events/birthdays).
- `manifest.json` — PWA manifest for "Add to Home Screen" on Android/iOS.
- `firebase.json` — Firebase Hosting configuration.
- `firestore.rules` — Strict 2-Admin RBAC Firestore security rules.

## Quick Start (Demo Mode)
- Demo OTP is `123456`.
- Host directly on **GitHub Pages**, **Netlify Drop**, or **Firebase Hosting**.
- Do NOT double-click `index.html` (`file://`), because ES modules require HTTP/HTTPS.

## Enable Live SMS OTP (Firebase)
1. Create a project at https://console.firebase.google.com
2. Enable **Authentication → Sign-in method → Phone**.
3. Create a **Firestore Database** (`asia-south1`).
4. Paste your Web App `firebaseConfig` inside `index.html`.
5. Add your hosted domain under **Authentication → Settings → Authorized domains**.
