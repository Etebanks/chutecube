# ChuteCube: Backend Architecture & API Plan

**Role:** Senior Backend Architect
**Project:** ChuteCube (Spatial IQ Mobile Game)

This document outlines a scalable, real-world ready backend architecture optimized for high-concurrent mobile gameplay, social competition, and secure monetization.

---

## 1. Database Architecture (Firestore/NoSQL)

We use a NoSQL approach (Google Cloud Firestore) for global availability and real-time syncing of game state.

### Entities & Collections

#### `users` (Collection)
Primary user profile and persistent progress.
- `id` (uid): Unique Identifier (Firebase Auth)
- `displayName`: string
- `email`: string
- `currentSkin`: string (e.g., 'neon')
- `unlockedSkins`: string[]
- `coins`: number (Server-authoritative)
- `bestScore`: number
- `level`: number
- `experience`: number
- `stats`: { matches: int, objectsDestroyed: int, lastLogin: timestamp }

#### `leaderboard` (Collection)
Sharded score documentation for global rankings.
- `userId`: string (Reference)
- `displayName`: string (Denormalized for fast reading)
- `bestScore`: number
- `skinId`: string (For avatar display)
- `rank`: number (Calculated via scheduled cloud function)

#### `missions` (Collection)
Global mission configurations.
- `id`: string
- `type`: 'SCORE_REACH' | 'BOUNCE_COUNT' | 'LEVEL_UP'
- `description`: string
- `target`: number
- `reward`: number

#### `user_missions` (Sub-collection: `users/{uid}/missions`)
Tracks progress of specific missions per user.
- `missionId`: string
- `currentValue`: number
- `isClaimed`: boolean
- `expiresAt`: timestamp

---

## 2. Authentication System

- **Primary Provider:** Firebase Auth (Google, Apple Sign-In).
- **JWT Handling:** The mobile client receives a Firebase ID Token. This token is passed in the `Authorization: Bearer <token>` header for all API requests.
- **Server Validation:** The backend uses the `firebase-admin` SDK to verify tokens and extract the `uid`.

---

## 3. API Endpoints

### User & Profile
- `GET /api/v1/profile`: Returns full user document.
- `PATCH /api/v1/profile`: Updates display name or selected skin.

### Gameplay
- `POST /api/v1/game/session/start`: Validates entry fee (if any), returns session token.
- `POST /api/v1/game/session/end`: 
  - **Request:** `{ score: int, moves: [], events: [] }`
  - **Logic:** Server verifies score validity (Anti-cheat logic), updates coins (+score/10), increments level XP, and checks mission progress.
  - **Response:** `{ status: 'success', coinsEarned: int, levelUp: boolean }`

### Economy & Shop
- `POST /api/v1/shop/purchase`: 
  - **Request:** `{ itemId: string, itemType: 'skin' | 'powerup' }`
  - **Logic:** Transactional check: `if (user.coins >= item.price) { deduct; unlock; }`
- `POST /api/v1/missions/claim`: Updates user balance and marks mission as claimed.

---

## 4. Push Notification Flow

- **Infrastructure:** Firebase Cloud Messaging (FCM).
- **Triggers:**
  - **Retention:** "Supply Drop Ready!" (Triggered 24h after last claim).
  - **Social:** "You've been overtaken on the leaderboard!" 
  - **Marketing:** New seasonal skins added.
- **Worker:** A Node.js Cloud Function triggered by Firestore `onCreate` or `onUpdate` listeners.

---

## 5. Subscription & Payment Logic

- **Strategy:** In-App Purchases (IAP) for "No Ads" or "Coin Bundles".
- **Validation:** Server-side receipt validation (Apple App Store / Google Play).
- **Flow:**
  1. Client completes purchase.
  2. Client sends receipt to `POST /api/v1/payments/verify`.
  3. Backend calls App/Play Store API to verify validity.
  4. Backend awards coins/status to user document.

---

## 6. Admin Panel Needs

A secure React-based internal dashboard used by moderators.
- **Player Search:** View/Edit player balances or ban accounts.
- **Mission Config:** Add/edit weekly challenges without deploying code.
- **Analytics:** View DAU (Daily Active Users), ARPU (Average Revenue Per User), and retention cohorts.

---

## 7. Security Best Practices

1. **Server-Authoritative Economy:** Never trust the client to tell the server how many coins the user has. All calculations happen on the backend.
2. **Rate Limiting:** Protect `session/end` and `shop/purchase` with strict rate limits (Redis/IP-based).
3. **Data Validation:** Use Zod or Joi schemas for every incoming request.
4. **Environment Secrets:** API Keys (Stripe, Courier, Firebase Admin) stored in Google Secret Manager.

---

## 8. Scalable Hosting Options

- **Frontend/Assets:** Firebase Hosting + Global CDN.
- **API Runtime:** **Google Cloud Run** (Auto-scaling to zero, handles sudden viral spikes efficiently).
- **Database:** **Firestore Enterprise** (Built-in global scaling).
- **Background Tasks:** **Cloud Tasks** (for delayed delivery) and **Cloud Functions** (Event-driven logic).
