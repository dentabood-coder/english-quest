# English Quest

An English level test and practice game for Arabic-speaking children. It is one web page, `index.html`, and needs no server or build step.

- **Level test:** reading, listening, grammar and speaking. It gives a level from Starter to B2 on the CEFR scale.
- **Game:** a desert map with four stations (Reading, Listening, Writing, Speaking). Each round uses questions at the player's own level in that skill.
- **After each round:** a review of the mistakes in English and Arabic, then homework built from them.
- **Players:** each player has a 4-digit PIN. Progress is saved in that device's browser.

The voice and the speech recognition come from the browser. The microphone needs an `https://` address (GitHub Pages gives one) and the player's permission.

## Hosting

`netlify.toml` publishes the repository root on Netlify with no build step. The site asks search engines not to list it: through the `robots` meta tag, `robots.txt` and an `X-Robots-Tag` header.
