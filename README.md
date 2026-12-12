# PULSE — Gym & Fitness Studio Website

A complete, engaging gym website with **WhatsApp lead capture** and **member accounts**.

```
index.html      Page structure (hero, programs, trainers, pricing, schedule, BMI, stories, contact)
css/style.css   All styling — dark volt theme, responsive
js/app.js       Data + interactivity, WhatsApp links, auth, bookings, BMI engine
```

## ▶ Run it

Just open `index.html` in a browser, or serve it:

```bash
npx serve .        # or: python3 -m http.server 8000
```

## 💬 Set YOUR WhatsApp number (important!)

Open `js/app.js`, line ~8:

```js
const WHATSAPP_NUMBER = "919876543210";  // ← change this
```

Country code + number, digits only. Every WhatsApp button on the site
(floating button, plan CTAs, trainer chat, trial form, BMI, bookings)
opens `wa.me/<this number>` with a pre-filled message.

## 👥 Member accounts (how they work)

- **Create account** (name, email, WhatsApp number, password, goal) → saved in the browser (`localStorage`)
- **Log in / log out**, persistent session — refresh keeps you logged in
- **Demo account**: on the login form, tap *"Try demo account instantly"* (demo@pulse.fit)
- Logged-in members get a **dashboard drawer**: profile, streak, goal, membership plan,
  upcoming class bookings (book/cancel), and a direct WhatsApp line to their coach
- Booking a class while logged out prompts signup, then completes the booking automatically

> ⚠️ This is a front-end prototype: accounts live in `localStorage` on one device.
> For production, swap the storage functions in `js/app.js` (`getUsers`/`saveUsers`,
> marked `AUTH` section) for **Firebase Auth / Supabase / your own backend API**.
> Password hashing there is demo-only — never ship it as real security.

## ✨ Features

| Section | Highlights |
|---|---|
| Hero | Live "next class" card (auto-computed from today's schedule), animated stats, social proof |
| Programs | 9 programs, category filter, Book / Ask-on-WhatsApp per card |
| Trainers | 4 coaches, each with a direct WhatsApp chat CTA |
| Pricing | Monthly/annual toggle with live prices, "choose plan" → pre-filled WhatsApp payment enquiry |
| Schedule | Day tabs (Mon–Sun), spots-left indicators, waitlist-via-WhatsApp when full |
| BMI check | Live sliders, colour scale, sends BMI to a coach on WhatsApp |
| Stories | Auto-rotating testimonial carousel + transformation strip |
| Trial form | Builds a formatted WhatsApp message with name, goal, preferred time |
| Floating WhatsApp | Expandable quick-action menu (trial, prices, trainer, tour) |

## 🎨 Customise

- **Prices / plans / classes / trainers**: edit the `PLANS`, `SCHEDULE`, `TRAINERS`, `PROGRAMS` arrays at the top of `js/app.js`
- **Brand colour**: `--volt` in `css/style.css` (`:root`)
- **Photos**: Unsplash URLs in `js/app.js` data + `index.html` hero
