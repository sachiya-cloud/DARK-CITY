# DARK CITY — MTA:SA Web Portal

A responsive starter portal for an MTA:SA Owl Gaming server.

## Important architecture

- **GitHub Pages** can host the `frontend/` website.
- PHP + MySQL API code in `backend/` must run on a PHP hosting account that can reach your MTA MySQL database.
- Firebase Authentication handles email/password securely. Realtime Database stores profile metadata only — never store plaintext passwords.
- The MTA Owl database schema is not standardized. Character/account table names, columns, password hashing and item inventory implementation must be mapped to your exact server schema before enabling live game actions.

This package is a working UI/auth starter, not a verified drop-in integration with an unknown Owl database. Do not advertise purchases/name changes as live until the backend schema mapping has been completed and tested.

## 1. Firebase setup

1. Open Firebase Console and select the project that owns `dark-city-5717e-default-rtdb`.
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Register a Web App and copy its Firebase config into `frontend/firebase-config.js`.
4. In Realtime Database Rules, use authenticated-user rules. Example:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    }
  }
}
```

Do not use public read/write rules.

## 2. GitHub Pages

1. Upload the contents of this project to a GitHub repository.
2. In repository Settings → Pages, deploy from the `main` branch and `/frontend` (or move frontend contents to repository root if the Pages UI does not offer `/frontend`).
3. Edit `frontend/app-config.js` and set `API_BASE_URL` to your PHP API URL after backend deployment.

GitHub Pages is static hosting. It cannot execute PHP or connect directly to MySQL.

## 3. PHP API setup

1. Upload the `backend/` directory to PHP hosting with HTTPS and PHP 8.1+.
2. Run `composer install` inside `backend/`.
3. Copy `backend/config/config.example.php` to `backend/config/config.php`.
4. Set MySQL connection details and Firebase service-account JSON path.
5. Set exact Owl table/column mappings after checking your server database.
6. Set `CORS_ORIGINS` to your GitHub Pages origin.
7. Test `/api/health.php`.

Create a Firebase service account in Firebase Console → Project settings → Service accounts. Keep its JSON file outside the public web root where possible. Never commit it to GitHub.

## 4. MTA database mapping

The screenshot supplied with the request shows database connection credentials, but it does not show the table structure. This project deliberately does not guess the Owl schema.

Before connecting characters, identify:
- account table and account ID / username / email columns
- how Owl stores account passwords (the website must NOT compare plaintext to a game password)
- character table and the account foreign-key column
- character ID and character display-name columns
- gamecoin balance column/table
- inventory / item ownership tables and exact item identifiers

Use `backend/config/config.example.php` as the mapping template. Do not enable rename or item purchases until the SQL mapping and transaction logic are tested on a backup database.

## 5. Security checklist

- Rotate the MySQL password shown in the uploaded screenshot immediately. Treat it as compromised.
- Use HTTPS for both the site and API.
- Keep Firebase service-account JSON and MySQL credentials out of GitHub.
- Never store website passwords in Realtime Database.
- Use Firebase Authentication and verify ID tokens on every protected API request.
- Restrict Firebase Realtime Database rules to each authenticated user's UID.
- Back up the MTA database before testing purchases or character renames.

## Included now

- Dark City responsive dashboard UI
- Firebase email/password register and login
- User profile metadata saved to Realtime Database
- Character selection UI
- Gamecoin balance and spin/shop/name-change screens
- PHP API starter with Firebase ID-token verification
- MySQL schema placeholder for web shop transaction records

Live character reads and game actions require the exact Owl database schema and must be configured before use.
