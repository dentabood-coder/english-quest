# English Quest

An English level test and practice game for Arabic-speaking children. It is one web page, `index.html`, and needs no server or build step.

- **Level test:** reading, listening, grammar and speaking. It gives a level from Starter to B2 on the CEFR scale.
- **Game:** a desert map with four stations (Reading, Listening, Writing, Speaking). Each round uses questions at the player's own level in that skill.
- **After each round:** a review of the mistakes in English and Arabic, then homework built from them.
- **Players:** each player has a 4-digit PIN. Progress is saved in that device's browser.

The voice and the speech recognition come from the browser. The microphone needs an `https://` address (GitHub Pages gives one) and the player's permission.

## Hosting

`netlify.toml` publishes the repository root on Netlify with no build step. The site asks search engines not to list it: through the `robots` meta tag, `robots.txt` and an `X-Robots-Tag` header.

## Admin page setup

`admin.html` shows every player: level per skill, stars, XP, homework, and each round with its mistakes. It needs a free Firebase database (Spark plan, no card needed). Until it is set up, the game works as before and keeps progress only on each device.

1. Go to https://console.firebase.google.com, click **Create a project**, name it `english-quest`. You can turn off Google Analytics.
2. **Build → Authentication → Get started → Sign-in method:** turn on **Anonymous**, then turn on **Google** (pick your email as the support email).
3. **Authentication → Settings → Authorized domains → Add domain:** `dentabood-coder.github.io`
4. **Build → Firestore Database → Create database:** choose a location near you and **Start in production mode**.
5. **Firestore Database → Rules:** paste the contents of `firestore.rules`, replace `YOUR_EMAIL@gmail.com` with your Google email, and click **Publish**.
6. **Project settings (gear icon) → General → Your apps → Web (</>):** register an app named `english-quest`, then copy the `firebaseConfig` object.
7. In `config.js`, replace `null` with that object, for example `window.EQ_FIREBASE = { apiKey: "…", authDomain: "…", projectId: "…", … };`

Then open `https://dentabood-coder.github.io/english-quest/admin.html` and sign in with the Google account you put in the rules.

Players' devices sign in anonymously and can only write their own players. Only the admin account can read everything. The PIN is never sent to the database.
